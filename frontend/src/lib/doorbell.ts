/**
 * Doorbell activity. Ring's event entities depend on push notifications, which
 * can stop arriving while everything else works. Its "Last activity" sensor is
 * polled, so the panel uses whichever of the two is newer.
 */
import { attr, deviceEntities, domainOf } from "./entities";
import type { HassEntity, HomeAssistant } from "./types";

export type DoorKind = "ring" | "motion";

export interface Activity {
  kind: DoorKind;
  when: Date;
}

/** Events closer together than this are treated as the same one. */
const SAME_EVENT_MS = 90_000;

/** The polled activity sensor on the same device as any of these entities. */
export function activitySensor(hass: HomeAssistant, entityIds: (string | null | undefined)[]): HassEntity | undefined {
  for (const id of entityIds) {
    const deviceId = id ? hass.entities[id]?.device_id : undefined;
    if (!deviceId) continue;
    const found = deviceEntities(hass, deviceId).find(
      (e) => domainOf(e.entity_id) === "sensor" && attr<string>(e, "category") !== undefined,
    );
    if (found) return found;
  }
  return undefined;
}

/** Ring's activity category as a panel kind: "ding" is a ring. */
export function kindOf(category: unknown): DoorKind | null {
  if (category === "ding") return "ring";
  if (category === "motion") return "motion";
  return null;
}

function validDate(value: string | undefined): Date | null {
  if (!value) return null;
  const date = new Date(value);
  return Number.isFinite(date.getTime()) ? date : null;
}

/** When the last ring or motion happened, from the event entity or the polled sensor. */
export function lastActivity(
  kind: DoorKind,
  event: HassEntity | undefined,
  sensor: HassEntity | undefined,
): Date | null {
  const fromEvent = validDate(
    event ? (domainOf(event.entity_id) === "event" ? event.state : event.last_changed) : undefined,
  );
  const fromSensor = sensor && kindOf(attr(sensor, "category")) === kind ? validDate(sensor.state) : null;
  if (!fromEvent) return fromSensor;
  if (!fromSensor) return fromEvent;
  return fromSensor > fromEvent ? fromSensor : fromEvent;
}

/** Both lists newest first, dropping polled entries that duplicate an event. */
export function mergeActivity(events: Activity[], polled: Activity[]): Activity[] {
  const extra = polled.filter(
    (p) => !events.some((e) => e.kind === p.kind && Math.abs(e.when.getTime() - p.when.getTime()) < SAME_EVENT_MS),
  );
  const seen = new Set<string>();
  return [...events, ...extra]
    .filter((a) => {
      const key = `${a.kind}@${a.when.getTime()}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .sort((a, b) => b.when.getTime() - a.when.getTime());
}

interface HistoryRow {
  s: string;
  a?: Record<string, unknown>;
}

/** Activity from the sensor's history: one entry per distinct timestamp it reported. */
export function polledActivity(rows: HistoryRow[]): Activity[] {
  const found: Activity[] = [];
  let category: unknown;
  for (const row of rows) {
    if (row.a && "category" in row.a) category = row.a.category;
    const kind = kindOf(category);
    const when = validDate(row.s);
    if (kind && when) found.push({ kind, when });
  }
  return found;
}

/** How long after a ring the panel still treats it as new (covers a slow update). */
const FRESH_RING_MS = 60_000;

/**
 * Whether a doorbell event entity's state change is a new ring to announce.
 * An event entity's state is the time of its last event, so the first value the
 * panel sees is old news; only a later, recent, different value is a ring.
 */
export function isNewRing(previous: string | undefined, current: string | undefined, now: Date): boolean {
  if (previous === undefined || current === undefined || current === previous) return false;
  const when = validDate(current);
  if (!when) return false;
  const age = now.getTime() - when.getTime();
  return age >= -FRESH_RING_MS && age <= FRESH_RING_MS;
}
