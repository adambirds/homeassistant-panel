/**
 * Programme controls for Home Connect appliances (Bosch, Siemens, Neff…).
 *
 * Everything goes through HA's own Home Connect entities and actions:
 * - the dishwasher's programme is picked with its "Selected programme" select,
 *   its option switches act on that programme, and
 *   `home_connect.start_selected_program` starts it (optionally delayed);
 * - the oven is started in one go with `home_connect.set_program_and_options`,
 *   so the temperature and duration are sent with the programme.
 *
 * Both need Remote Start enabled on the appliance itself, which Home Connect
 * enforces for safety; the panel only reports it.
 */
import { deviceEntities, domainOf } from "./entities";
import type { HassEntity, HomeAssistant } from "./types";

export type HomeConnectKind = "dishwasher" | "oven";

export interface HomeConnect {
  deviceId: string;
  kind: HomeConnectKind;
  selected?: HassEntity;
  active?: HassEntity;
  programmes: string[];
  /** null when the appliance doesn't report it. */
  remoteStart: boolean | null;
  power?: HassEntity;
  /** Programme option switches that the current programme supports. */
  options: HassEntity[];
  /** Oven setpoint of the running programme. */
  setpoint?: HassEntity;
}

/** Switches that are settings of the appliance, not options of a programme. */
const NOT_OPTIONS = /_power$|_child_lock$|_sabbath_mode$|_program_|_fast_pre_heat$/;

const PREFIXES = [
  "dishcare_dishwasher_program_",
  "cooking_oven_program_heating_mode_",
  "cooking_oven_program_",
];

/** Home Connect appliances the panel can drive, or null for anything else. */
export function readHomeConnect(hass: HomeAssistant, deviceId: string, kind: string): HomeConnect | null {
  if (kind !== "dishwasher" && kind !== "oven") return null;
  const entities = deviceEntities(hass, deviceId);
  const homeConnect = entities.some((entity) => hass.entities[entity.entity_id]?.platform === "home_connect");
  const selected = entities.find(
    (entity) => domainOf(entity.entity_id) === "select" && entity.entity_id.endsWith("_selected_programme"),
  );
  if (!homeConnect || !selected) return null;
  const active = entities.find(
    (entity) => domainOf(entity.entity_id) === "select" && entity.entity_id.endsWith("_active_programme"),
  );
  const options = selected.attributes["options"];
  const remote = entities.find(
    (entity) => domainOf(entity.entity_id) === "binary_sensor" && entity.entity_id.endsWith("_remote_start"),
  );
  return {
    deviceId,
    kind,
    selected,
    active,
    programmes: Array.isArray(options) ? options.filter((o): o is string => typeof o === "string") : [],
    remoteStart: remote && remote.state !== "unavailable" ? remote.state === "on" : null,
    power: entities.find((entity) => domainOf(entity.entity_id) === "switch" && entity.entity_id.endsWith("_power")),
    options: entities.filter(
      (entity) =>
        domainOf(entity.entity_id) === "switch" &&
        !NOT_OPTIONS.test(entity.entity_id) &&
        entity.state !== "unavailable" &&
        entity.state !== "unknown",
    ),
    setpoint: entities.find(
      (entity) => domainOf(entity.entity_id) === "number" && entity.entity_id.endsWith("_target_temperature"),
    ),
  };
}

/** "dishcare_dishwasher_program_eco_50" → "Eco 50" when HA has no translation. */
export function programmeLabel(value: string, hass?: HomeAssistant, entity?: HassEntity): string {
  const translated = entity && hass?.formatEntityState?.(entity, value);
  if (translated && translated !== value) return translated;
  const prefix = PREFIXES.find((p) => value.startsWith(p));
  const words = (prefix ? value.slice(prefix.length) : value).split("_").filter(Boolean);
  const text = words.join(" ");
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : value;
}

/** Seconds from now until the next HH:MM (today, or tomorrow if it has passed). */
export function secondsUntil(time: string, now: Date): number | null {
  const match = /^(\d{1,2}):(\d{2})$/.exec(time);
  if (!match) return null;
  const at = new Date(now);
  at.setHours(Number(match[1]), Number(match[2]), 0, 0);
  if (at <= now) at.setDate(at.getDate() + 1);
  return Math.round((at.getTime() - now.getTime()) / 1000);
}

export interface OvenForm {
  programme: string;
  temperature: string;
  /** Minutes; blank runs until stopped. */
  minutes: string;
  fastPreheat: boolean;
}

export const OVEN_MIN = 30;
export const OVEN_MAX = 300;

/** Data for home_connect.set_program_and_options, or why it can't be sent. */
export function ovenStart(
  deviceId: string,
  form: OvenForm,
): { ok: true; data: Record<string, unknown> } | { ok: false; error: string } {
  if (!form.programme) return { ok: false, error: "Pick a heating mode" };
  const temperature = Number(form.temperature);
  if (!Number.isFinite(temperature) || temperature < OVEN_MIN || temperature > OVEN_MAX) {
    return { ok: false, error: `Temperature must be ${OVEN_MIN}–${OVEN_MAX}°C` };
  }
  const data: Record<string, unknown> = {
    device_id: deviceId,
    affects_to: "active_program",
    program: form.programme,
    cooking_oven_option_setpoint_temperature: Math.round(temperature),
  };
  if (form.minutes.trim() !== "") {
    const minutes = Number(form.minutes);
    if (!Number.isInteger(minutes) || minutes < 1 || minutes > 24 * 60) {
      return { ok: false, error: "Timer must be 1–1440 minutes, or blank" };
    }
    data["b_s_h_common_option_duration"] = minutes * 60;
  }
  if (form.fastPreheat) {
    if (temperature < 100) return { ok: false, error: "Fast pre-heat needs 100°C or more" };
    data["cooking_oven_option_fast_pre_heat"] = true;
  }
  return { ok: true, data };
}

/** Data for home_connect.start_selected_program, with an optional start time. */
export function dishwasherStart(
  deviceId: string,
  startAt: string,
  now: Date,
): { ok: true; data: Record<string, unknown> } | { ok: false; error: string } {
  const data: Record<string, unknown> = { device_id: deviceId };
  if (startAt) {
    const seconds = secondsUntil(startAt, now);
    if (seconds === null) return { ok: false, error: "Pick a valid start time" };
    data["b_s_h_common_option_start_in_relative"] = seconds;
  }
  return { ok: true, data };
}

/** A readable message from a rejected service call. */
export function errorMessage(err: unknown, fallback: string): string {
  if (err && typeof err === "object" && "message" in err && typeof err.message === "string" && err.message) {
    return err.message;
  }
  return fallback;
}
