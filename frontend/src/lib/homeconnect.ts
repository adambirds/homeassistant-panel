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
  /** Every switch of the appliance, for options that are only sometimes available. */
  switches: HassEntity[];
  /** Oven setpoint of the running programme. */
  setpoint?: HassEntity;
  childLock?: HassEntity;
  /** Kitchen timer, in seconds (0 when not set). */
  alarm?: HassEntity;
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
    programmes: sortProgrammes(
      Array.isArray(options) ? options.filter((o): o is string => typeof o === "string") : [],
    ),
    remoteStart: remote && remote.state !== "unavailable" ? remote.state === "on" : null,
    power: entities.find((entity) => domainOf(entity.entity_id) === "switch" && entity.entity_id.endsWith("_power")),
    options: entities.filter(
      (entity) =>
        domainOf(entity.entity_id) === "switch" &&
        !NOT_OPTIONS.test(entity.entity_id) &&
        entity.state !== "unavailable" &&
        entity.state !== "unknown",
    ),
    switches: entities.filter((entity) => domainOf(entity.entity_id) === "switch"),
    setpoint: entities.find(
      (entity) => domainOf(entity.entity_id) === "number" && entity.entity_id.endsWith("_target_temperature"),
    ),
    childLock: entities.find((entity) => domainOf(entity.entity_id) === "switch" && entity.entity_id.endsWith("_child_lock")),
    alarm: entities.find((entity) => domainOf(entity.entity_id) === "number" && entity.entity_id.endsWith("_alarm_clock")),
  };
}

/**
 * Names the Home Connect app uses, which differ from Home Assistant's
 * (HA calls Chef 70 "Intensive power"). Listed in the app's order.
 */
const PROGRAMME_NAMES: [string, string][] = [
  ["dishcare_dishwasher_program_eco_50", "Eco 50°"],
  ["dishcare_dishwasher_program_auto_2", "Auto 45–65°"],
  ["dishcare_dishwasher_program_intensiv_power", "Chef 70°"],
  ["dishcare_dishwasher_program_kurz_60", "Classic 60°"],
  ["dishcare_dishwasher_program_glas_40", "Glass 40°"],
  ["dishcare_dishwasher_program_machine_care", "Easy Clean"],
  ["dishcare_dishwasher_program_pre_rinse", "Pre-rinse"],
  ["dishcare_dishwasher_program_night_wash", "Silence"],
  ["dishcare_dishwasher_program_mixed_load", "Mixed Load"],
  ["dishcare_dishwasher_program_quick_45", "Quick wash 45°"],
  ["dishcare_dishwasher_program_quick_d", "Quick Wash and Dry"],
  ["dishcare_dishwasher_program_learning_dishwasher", "Intelligent"],
  ["dishcare_dishwasher_program_super_60", "Super 60°"],
  // Ovens, as the app lists them.
  ["cooking_oven_program_heating_mode_let_rest", "Let rest"],
  ["cooking_oven_program_heating_mode_pre_heating", "Preheat"],
  ["cooking_oven_program_heating_mode_pizza_setting", "Circotherm intensive"],
  ["cooking_oven_program_heating_mode_hot_air_gentle", "CircoTherm gentle"],
  ["cooking_oven_program_heating_mode_bread_baking", "Bread-baking"],
  ["cooking_oven_program_heating_mode_bottom_heating", "Bottom heating"],
  ["cooking_oven_program_heating_mode_grill_large_area", "Grill, large area"],
  ["cooking_oven_program_heating_mode_hot_air_grilling", "Circo-roasting"],
  ["cooking_oven_program_heating_mode_top_bottom_heating", "Top and bottom heat"],
  ["cooking_oven_program_heating_mode_hot_air", "3D Hot air"],
  ["cooking_oven_program_heating_mode_sabbath_programme", "Sabbath programme"],
];
const PROGRAMME_ORDER = new Map(PROGRAMME_NAMES.map(([key], index) => [key, index]));
const PROGRAMME_LABELS = new Map(PROGRAMME_NAMES);

/** Dishwasher options by entity id suffix, with the app's names, in its order. */
const OPTION_NAMES: [string, string][] = [
  ["_vario_speed", "Extra Speed"],
  ["_silence_on_demand", "Quiet now"],
  ["_hygiene", "Extra Hygiene"],
  ["_brilliance_dry", "Extra Shine"],
  ["_intensive_zone", "Intensive Zone"],
  ["_half_load", "Half Load"],
  ["_extra_dry", "Extra Dry"],
  ["_eco_dry", "Eco Dry"],
  ["_zeolite_dry", "Zeolite Dry"],
];
/** Options the appliance only offers while a programme runs. */
const RUNNING_ONLY = new Set(["_silence_on_demand"]);

export interface ProgrammeOption {
  entity: HassEntity;
  label: string | null;
  /** Shown but can't be changed now. */
  disabled: boolean;
}

/** The dishwasher's option switches to show, in the app's order. */
export function programmeOptions(options: HassEntity[], all: HassEntity[]): ProgrammeOption[] {
  const shown: ProgrammeOption[] = [];
  for (const [suffix, label] of OPTION_NAMES) {
    const available = options.find((entity) => entity.entity_id.endsWith(suffix));
    if (available) {
      shown.push({ entity: available, label, disabled: false });
      continue;
    }
    const idle = RUNNING_ONLY.has(suffix) ? all.find((entity) => entity.entity_id.endsWith(suffix)) : undefined;
    if (idle) shown.push({ entity: idle, label, disabled: true });
  }
  for (const entity of options) {
    if (!shown.some((option) => option.entity === entity)) shown.push({ entity, label: null, disabled: false });
  }
  return shown;
}

/** Programmes sorted as the Home Connect app lists them. */
export function sortProgrammes(programmes: string[]): string[] {
  const order = (key: string) => PROGRAMME_ORDER.get(key) ?? PROGRAMME_NAMES.length;
  return [...programmes].sort((a, b) => order(a) - order(b));
}

/** The app's name for a programme, else HA's translation, else a tidied key. */
export function programmeLabel(value: string, hass?: HomeAssistant, entity?: HassEntity): string {
  const known = PROGRAMME_LABELS.get(value);
  if (known) return known;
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
  /** HH:MM to start at; blank starts now. */
  startAt?: string;
}

export const OVEN_MIN = 30;
export const OVEN_MAX = 300;

/** Data for home_connect.set_program_and_options, or why it can't be sent. */
export function ovenStart(
  deviceId: string,
  form: OvenForm,
  now: Date = new Date(),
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
  if (form.startAt) {
    const seconds = secondsUntil(form.startAt, now);
    if (seconds === null) return { ok: false, error: "Pick a valid start time" };
    data["b_s_h_common_option_start_in_relative"] = seconds;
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

/** When a kitchen timer set to `seconds` at `setAt` goes off, if it hasn't yet. */
export function alarmEnds(seconds: number, setAt: string, now: Date): Date | null {
  if (!Number.isFinite(seconds) || seconds <= 0) return null;
  const end = new Date(new Date(setAt).getTime() + seconds * 1000);
  return Number.isFinite(end.getTime()) && end > now ? end : null;
}

/** Data for home_connect.change_setting to set (or with 0, cancel) the alarm. */
export function alarmSetting(deviceId: string, minutes: number): Record<string, unknown> {
  return {
    device_id: deviceId,
    key: "BSH.Common.Setting.AlarmClock",
    value: Math.max(0, Math.round(minutes * 60)),
  };
}
