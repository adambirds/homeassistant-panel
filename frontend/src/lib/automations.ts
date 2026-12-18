/**
 * Automations: when each one runs next and what has gone wrong with it.
 *
 * The schedule is read from the automation's own triggers (time, sun and
 * time pattern), so nothing has to be kept in step by hand. Problems come
 * from the automation's state and its stored traces.
 */
import { attr, domainOf, friendlyName } from "./entities";
import type { HassEntity, HomeAssistant } from "./types";

export interface AutomationTrigger {
  trigger?: string;
  /** The trigger key before 2024.10. */
  platform?: string;
  enabled?: boolean;
  at?: unknown;
  weekday?: string | string[];
  event?: string;
  offset?: string | number;
  hours?: string | number;
  minutes?: string | number;
  seconds?: string | number;
}

export interface AutomationConfig {
  id?: string;
  alias?: string;
  triggers?: AutomationTrigger | AutomationTrigger[];
  /** The triggers key before 2024.10. */
  trigger?: AutomationTrigger | AutomationTrigger[];
}

/** One entry of Home Assistant's trace/list answer. */
export interface TraceSummary {
  item_id: string;
  run_id: string;
  state: string;
  script_execution: string | null;
  timestamp: { start: string; finish: string | null };
  error?: string;
  not_triggered?: boolean;
}

export interface NextRun {
  at: Date;
  /** What the trigger is: "08:00", "Sunset", "Every 5 min". */
  label: string;
}

export type ProblemKind = "unavailable" | "error" | "missed" | "skipped";

export interface Problem {
  kind: ProblemKind;
  message: string;
  /** When it happened, if known. */
  at?: string;
}

export interface LastResult {
  label: string;
  tone: "good" | "warm" | "bad" | "muted";
}

/** A missed run is only reported once this long has passed since its time. */
const MISSED_GRACE_MS = 5 * 60_000;
const DAY_MS = 86_400_000;
const WEEKDAYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];

export function automations(hass: HomeAssistant): HassEntity[] {
  return Object.values(hass.states)
    .filter((entity): entity is HassEntity => entity !== undefined && domainOf(entity.entity_id) === "automation")
    .sort((a, b) => friendlyName(a).localeCompare(friendlyName(b)));
}

/** The automation's config id, which its traces are filed under. */
export function automationId(entity: HassEntity): string | undefined {
  return attr<string>(entity, "id");
}

export function isRunning(entity: HassEntity): boolean {
  return (attr<number>(entity, "current") ?? 0) > 0;
}

function triggerList(config: AutomationConfig): AutomationTrigger[] {
  const raw = config.triggers ?? config.trigger ?? [];
  return (Array.isArray(raw) ? raw : [raw]).filter((trigger) => trigger.enabled !== false);
}

function kindOf(trigger: AutomationTrigger): string {
  return trigger.trigger ?? trigger.platform ?? "";
}

// --- Time zone arithmetic ---------------------------------------------------
// Times in triggers are wall-clock times in Home Assistant's zone, which may
// not be the browser's. "Wall" dates hold those wall-clock fields in UTC.

function offsetMs(date: Date, zone: string): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: zone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(date);
  const get = (type: string) => Number(parts.find((part) => part.type === type)?.value ?? 0);
  const wall = Date.UTC(get("year"), get("month") - 1, get("day"), get("hour"), get("minute"), get("second"));
  return wall - Math.floor(date.getTime() / 1000) * 1000;
}

function toWall(date: Date, zone: string): Date {
  return new Date(date.getTime() + offsetMs(date, zone));
}

function fromWall(wall: Date, zone: string): Date {
  const guess = new Date(wall.getTime() - offsetMs(wall, zone));
  return new Date(wall.getTime() - offsetMs(guess, zone));
}

/** "08:00" or "08:00:30" → seconds after midnight. */
function secondsOfDay(value: string): number | null {
  const match = /^(-)?(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(value.trim());
  if (!match) return null;
  const seconds = Number(match[2]) * 3600 + Number(match[3]) * 60 + Number(match[4] ?? 0);
  return match[1] ? -seconds : seconds;
}

function offsetSeconds(offset: string | number | undefined): number {
  if (offset === undefined) return 0;
  if (typeof offset === "number") return offset;
  return secondsOfDay(offset) ?? 0;
}

function timeLabel(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

function weekdayFilter(trigger: AutomationTrigger): Set<string> | null {
  if (!trigger.weekday) return null;
  return new Set(Array.isArray(trigger.weekday) ? trigger.weekday : [trigger.weekday]);
}

/** The runs of a daily time, `days` either side of now, oldest first. */
function dailyRuns(seconds: number, weekdays: Set<string> | null, now: Date, zone: string, days: number): Date[] {
  const wallNow = toWall(now, zone);
  const midnight = Date.UTC(wallNow.getUTCFullYear(), wallNow.getUTCMonth(), wallNow.getUTCDate());
  const runs: Date[] = [];
  for (let day = -days; day <= days; day += 1) {
    const wall = new Date(midnight + day * DAY_MS + seconds * 1000);
    if (weekdays && !weekdays.has(WEEKDAYS[wall.getUTCDay()] ?? "")) continue;
    runs.push(fromWall(wall, zone));
  }
  return runs;
}

interface TimeSpec {
  /** A daily time of day, in seconds. */
  daily?: number;
  /** A single moment, such as a timestamp sensor. */
  once?: Date;
}

/** What one `at:` value of a time trigger means right now. */
function timeSpec(value: unknown, hass: HomeAssistant): TimeSpec | null {
  let entityId: string | undefined;
  let offset = 0;
  if (typeof value === "string") {
    const seconds = secondsOfDay(value);
    if (seconds !== null) return { daily: seconds };
    entityId = value;
  } else if (value && typeof value === "object" && "entity_id" in value) {
    const spec = value as { entity_id: unknown; offset?: string | number };
    if (typeof spec.entity_id === "string") entityId = spec.entity_id;
    offset = offsetSeconds(spec.offset);
  }
  const entity = entityId ? hass.states[entityId] : undefined;
  if (!entity) return null;
  if (domainOf(entity.entity_id) === "input_datetime") {
    const hasDate = attr<boolean>(entity, "has_date") === true;
    const hasTime = attr<boolean>(entity, "has_time") === true;
    if (hasTime && !hasDate) {
      const seconds = secondsOfDay(entity.state);
      return seconds === null ? null : { daily: seconds + offset };
    }
    const stamp = attr<number>(entity, "timestamp");
    return typeof stamp === "number" ? { once: new Date((stamp + offset) * 1000) } : null;
  }
  const when = new Date(entity.state);
  return Number.isFinite(when.getTime()) ? { once: new Date(when.getTime() + offset * 1000) } : null;
}

function timeValues(trigger: AutomationTrigger): unknown[] {
  return Array.isArray(trigger.at) ? trigger.at : [trigger.at];
}

// --- Time pattern -----------------------------------------------------------

type PatternField = { every: number } | { exact: number } | "any";

function patternField(value: string | number | undefined): PatternField {
  if (value === undefined || value === "*") return "any";
  const text = String(value).trim();
  if (text.startsWith("/")) return { every: Math.max(1, Number(text.slice(1)) || 1) };
  return { exact: Number(text) };
}

function matches(field: PatternField, value: number): boolean {
  if (field === "any") return true;
  return "every" in field ? value % field.every === 0 : value === field.exact;
}

function patternLabel(hours: PatternField, minutes: PatternField, seconds: PatternField): string {
  if (seconds !== "any" && "every" in seconds) return `Every ${seconds.every} s`;
  if (minutes !== "any" && "every" in minutes) return `Every ${minutes.every} min`;
  if (hours !== "any" && "every" in hours) return `Every ${hours.every} h`;
  if (hours === "any" && minutes !== "any" && "exact" in minutes) return `Hourly at :${String(minutes.exact).padStart(2, "0")}`;
  return "Repeating";
}

function nextPatternRun(trigger: AutomationTrigger, now: Date, zone: string): NextRun | null {
  // Home Assistant defaults smaller units to zero when a larger one is set.
  let minutesValue = trigger.minutes;
  let secondsValue = trigger.seconds;
  if (minutesValue === undefined && trigger.hours !== undefined) minutesValue = 0;
  if (secondsValue === undefined && minutesValue !== undefined) secondsValue = 0;
  const hours = patternField(trigger.hours);
  const minutes = patternField(minutesValue);
  const seconds = patternField(secondsValue);
  const wallNow = toWall(now, zone);
  const startMinute = Math.floor(wallNow.getTime() / 60_000) * 60_000;
  for (let step = 0; step <= 2 * 24 * 60; step += 1) {
    const minute = new Date(startMinute + step * 60_000);
    if (!matches(hours, minute.getUTCHours()) || !matches(minutes, minute.getUTCMinutes())) continue;
    for (let second = 0; second < 60; second += 1) {
      if (!matches(seconds, second)) continue;
      const wall = new Date(minute.getTime() + second * 1000);
      if (wall.getTime() > wallNow.getTime()) {
        return { at: fromWall(wall, zone), label: patternLabel(hours, minutes, seconds) };
      }
    }
  }
  return null;
}

// --- Next and previous runs -------------------------------------------------

function nextSunRun(trigger: AutomationTrigger, hass: HomeAssistant, now: Date): NextRun | null {
  const sun = hass.states["sun.sun"];
  const rising = trigger.event === "sunrise";
  const base = attr<string>(sun, rising ? "next_rising" : "next_setting");
  if (!base) return null;
  const offset = offsetSeconds(trigger.offset);
  let at = new Date(new Date(base).getTime() + offset * 1000);
  if (!Number.isFinite(at.getTime())) return null;
  // A negative offset can put today's run in the past; then it is tomorrow's.
  if (at.getTime() <= now.getTime()) at = new Date(at.getTime() + DAY_MS);
  const minutes = Math.round(Math.abs(offset) / 60);
  const name = rising ? "Sunrise" : "Sunset";
  const label = minutes ? `${minutes} min ${offset < 0 ? "before" : "after"} ${name.toLowerCase()}` : name;
  return { at, label };
}

function triggerRuns(trigger: AutomationTrigger, hass: HomeAssistant, now: Date): NextRun[] {
  const zone = hass.config.time_zone;
  switch (kindOf(trigger)) {
    case "time": {
      const runs: NextRun[] = [];
      for (const value of timeValues(trigger)) {
        const spec = timeSpec(value, hass);
        if (spec?.daily !== undefined) {
          const next = dailyRuns(spec.daily, weekdayFilter(trigger), now, zone, 8).find((run) => run > now);
          if (next) runs.push({ at: next, label: timeLabel(spec.daily) });
        } else if (spec?.once && spec.once > now) {
          runs.push({ at: spec.once, label: "Set time" });
        }
      }
      return runs;
    }
    case "sun": {
      const run = nextSunRun(trigger, hass, now);
      return run ? [run] : [];
    }
    case "time_pattern": {
      const run = nextPatternRun(trigger, now, zone);
      return run ? [run] : [];
    }
    default:
      return [];
  }
}

/** The automation's next scheduled run, or null when nothing in it is scheduled. */
export function nextRun(config: AutomationConfig, hass: HomeAssistant, now: Date): NextRun | null {
  let soonest: NextRun | null = null;
  for (const trigger of triggerList(config)) {
    for (const run of triggerRuns(trigger, hass, now)) {
      if (!soonest || run.at < soonest.at) soonest = run;
    }
  }
  return soonest;
}

/** The most recent daily time-of-day run that has already passed. */
export function previousRun(config: AutomationConfig, hass: HomeAssistant, now: Date): Date | null {
  const zone = hass.config.time_zone;
  let latest: Date | null = null;
  for (const trigger of triggerList(config)) {
    if (kindOf(trigger) !== "time") continue;
    for (const value of timeValues(trigger)) {
      const spec = timeSpec(value, hass);
      if (spec?.daily === undefined) continue;
      const runs = dailyRuns(spec.daily, weekdayFilter(trigger), now, zone, 8).filter((run) => run <= now);
      const last = runs[runs.length - 1];
      if (last && (!latest || last > latest)) latest = last;
    }
  }
  return latest;
}

// --- Traces and problems ----------------------------------------------------

/** Each automation's traces, newest first, keyed by config id. Not-triggered traces are left out. */
export function tracesById(traces: TraceSummary[]): Map<string, TraceSummary[]> {
  const byId = new Map<string, TraceSummary[]>();
  for (const trace of traces) {
    if (trace.not_triggered) continue;
    const list = byId.get(trace.item_id) ?? [];
    list.push(trace);
    byId.set(trace.item_id, list);
  }
  for (const list of byId.values()) {
    list.sort((a, b) => b.timestamp.start.localeCompare(a.timestamp.start));
  }
  return byId;
}

/** What the latest trace says about the last run. */
export function lastResult(trace: TraceSummary | undefined): LastResult | null {
  if (!trace) return null;
  if (trace.state === "running") return { label: "Running", tone: "warm" };
  if (trace.error || trace.script_execution === "error") return { label: "Failed", tone: "bad" };
  switch (trace.script_execution) {
    case "finished":
      return { label: "Ran", tone: "good" };
    case "failed_conditions":
      return { label: "Conditions not met", tone: "muted" };
    case "failed_single":
    case "failed_max_runs":
      return { label: "Skipped, already running", tone: "warm" };
    case "cancelled":
      return { label: "Cancelled", tone: "muted" };
    case "aborted":
      return { label: "Stopped", tone: "muted" };
    default:
      return { label: "Ran", tone: "good" };
  }
}

/** Whether a scheduled run went by with no trace and no trigger. */
function missedRun(
  entity: HassEntity,
  config: AutomationConfig | undefined,
  traces: TraceSummary[],
  hass: HomeAssistant,
  now: Date,
): Date | null {
  if (!config || entity.state !== "on") return null;
  const lastTriggered = attr<string>(entity, "last_triggered");
  // A new automation that has never run is waiting for its first run.
  if (!lastTriggered && traces.length === 0) return null;
  const slot = previousRun(config, hass, now);
  if (!slot || now.getTime() - slot.getTime() < MISSED_GRACE_MS) return null;
  const from = slot.getTime() - 60_000;
  if (lastTriggered && new Date(lastTriggered).getTime() >= from) return null;
  if (traces.some((trace) => new Date(trace.timestamp.start).getTime() >= from)) return null;
  return slot;
}

export function problems(
  entity: HassEntity,
  config: AutomationConfig | undefined,
  traces: TraceSummary[],
  hass: HomeAssistant,
  now: Date,
): Problem[] {
  if (entity.state === "unavailable" || entity.state === "unknown") {
    return [{ kind: "unavailable", message: "Didn't load. Its configuration has an error." }];
  }
  const found: Problem[] = [];
  const latest = traces[0];
  if (latest && (latest.error || latest.script_execution === "error")) {
    found.push({ kind: "error", message: latest.error ?? "The last run stopped with an error.", at: latest.timestamp.start });
  } else if (latest && (latest.script_execution === "failed_single" || latest.script_execution === "failed_max_runs")) {
    found.push({ kind: "skipped", message: "Last trigger was skipped because it was still running.", at: latest.timestamp.start });
  }
  const missed = missedRun(entity, config, traces, hass, now);
  if (missed) found.push({ kind: "missed", message: "Didn't run at its scheduled time.", at: missed.toISOString() });
  return found;
}
