/** Find connected appliances (oven, dishwasher, washer) and read their state. */
import { deviceEntities, deviceName, domainOf, findBySuffix, isAvailable } from "./entities";
import type { HassEntity, HomeAssistant } from "./types";

export interface Appliance {
  deviceId: string;
  name: string;
  state?: HassEntity;
  job?: HassEntity;
  programme?: HassEntity;
  progress?: HassEntity;
  finish?: HassEntity;
  door?: HassEntity;
  temperature?: HassEntity;
  power?: HassEntity;
  energy?: HassEntity;
  powerUse?: HassEntity;
  stop?: HassEntity;
  alerts: HassEntity[];
}

const STATE_SUFFIXES = ["_operation_state", "_machine_state"];
const RUNNING = new Set(["run", "running", "active", "delayedstart", "pause", "paused"]);
const QUIET = new Set(["off", "unknown", "unavailable", "absent", "inactive", "none", ""]);
// Job states that mean the programme is over. SmartThings can leave a Samsung
// washer's machine state on "run" after the job reaches "finish", so these win.
export const DONE = new Set(["finish", "finished", "end", "ready"]);

export type ApplianceKind = "dishwasher" | "oven" | "washer" | "dryer" | "fridge" | "other";

function deviceClass(entity: HassEntity): string | undefined {
  const value = entity.attributes["device_class"];
  return typeof value === "string" ? value : undefined;
}

/** Devices that report an operation or machine state. */
export function findAppliances(hass: HomeAssistant): Appliance[] {
  const devices = new Set<string>();
  for (const entry of Object.values(hass.entities)) {
    if (!entry?.device_id || domainOf(entry.entity_id) !== "sensor") continue;
    if (STATE_SUFFIXES.some((suffix) => entry.entity_id.endsWith(suffix))) devices.add(entry.device_id);
  }
  return [...devices]
    .map((deviceId) => readAppliance(hass, deviceId))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function readAppliance(hass: HomeAssistant, deviceId: string): Appliance {
  const entities = deviceEntities(hass, deviceId);
  const sensors = entities.filter((entity) => domainOf(entity.entity_id) === "sensor");
  const energy = sensors.filter((entity) => deviceClass(entity) === "energy");
  return {
    deviceId,
    name: deviceName(hass, deviceId),
    state: findBySuffix(entities, "sensor", STATE_SUFFIXES),
    job: findBySuffix(entities, "sensor", ["_job_state"]),
    programme: findBySuffix(entities, "select", ["_active_programme", "_selected_programme"]),
    progress: sensors.find((entity) => entity.entity_id.includes("progress")),
    finish: sensors.find((entity) => /finish_time|completion_time/.test(entity.entity_id)),
    door: findBySuffix(entities, "sensor", ["_door"]),
    temperature: sensors.find((entity) => deviceClass(entity) === "temperature"),
    power: findBySuffix(entities, "switch", ["_power"]),
    // The plain running total, not "energy saved" or "difference" sensors.
    energy:
      energy.find((entity) => entity.entity_id.endsWith("_energy")) ?? energy[0],
    powerUse: sensors.find((entity) => deviceClass(entity) === "power"),
    stop: entities.find(
      (entity) => domainOf(entity.entity_id) === "button" && entity.entity_id.includes("stop"),
    ),
    alerts: sensors.filter(
      (entity) =>
        /nearly_empty|aborted|_error|_fault/.test(entity.entity_id) && !QUIET.has(entity.state),
    ),
  };
}

/** What sort of appliance it is, from its name and entity IDs. */
export function applianceKind(appliance: Appliance): ApplianceKind {
  const text = `${appliance.name} ${appliance.state?.entity_id ?? ""}`.toLowerCase();
  if (text.includes("dishwasher")) return "dishwasher";
  if (/dryer|drier/.test(text)) return "dryer";
  if (text.includes("wash")) return "washer";
  if (/oven|hob|cooker|stove/.test(text)) return "oven";
  if (/fridge|freezer|refrigerator/.test(text)) return "fridge";
  return "other";
}

/** The programme has ended but the appliance hasn't gone back to idle yet. */
export function isFinished(appliance: Appliance): boolean {
  return DONE.has(appliance.job?.state.toLowerCase() ?? "");
}

export function isRunning(appliance: Appliance): boolean {
  const state = appliance.state?.state.toLowerCase() ?? "";
  const job = appliance.job?.state.toLowerCase() ?? "";
  if (DONE.has(job)) return false;
  return RUNNING.has(state) || (job !== "" && !QUIET.has(job));
}

/** Progress as 0–100, or null when the appliance doesn't report it. */
export function progressPercent(appliance: Appliance): number | null {
  if (!isAvailable(appliance.progress)) return null;
  const value = Number.parseFloat(appliance.progress.state);
  return Number.isFinite(value) ? Math.max(0, Math.min(100, value)) : null;
}

/** When the running programme ends, if that's in the future. */
export function finishTime(appliance: Appliance, now: Date): Date | null {
  if (!isAvailable(appliance.finish)) return null;
  const when = new Date(appliance.finish.state);
  return Number.isFinite(when.getTime()) && when > now ? when : null;
}
