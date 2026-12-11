/**
 * Pet feeders and the pet camera.
 *
 * Feeders are found by their entities, as Zigbee (ZHA) exposes the Aqara
 * pet feeder: a "Feed" button, a "Serving to dispense" number and
 * "Portions dispensed today". Feeding sets the serving size and then
 * presses the button, which is what the feeder's own button does.
 */
import { deviceEntities, deviceName, domainOf } from "./entities";
import type { HassEntity, HomeAssistant } from "./types";

export interface Feeder {
  deviceId: string;
  name: string;
  feed: HassEntity;
  servings?: HassEntity;
  portionWeight?: HassEntity;
  mode?: HassEntity;
  portionsToday?: HassEntity;
  weightToday?: HassEntity;
  lastSource?: HassEntity;
  lastSize?: HassEntity;
  problem?: HassEntity;
  childLock?: HassEntity;
  led?: HassEntity;
}

export interface Feed {
  /** Milliseconds since the epoch. */
  time: number;
  portions: number;
}

export const MAX_SERVINGS = 10;

function bySuffix(entities: HassEntity[], domain: string, suffix: string): HassEntity | undefined {
  return entities.find((entity) => domainOf(entity.entity_id) === domain && entity.entity_id.endsWith(suffix));
}

/** Every pet feeder Home Assistant knows about. */
export function readFeeders(hass: HomeAssistant): Feeder[] {
  const feeders: Feeder[] = [];
  const seen = new Set<string>();
  for (const entry of Object.values(hass.entities)) {
    if (!entry) continue;
    const deviceId = entry.device_id;
    if (!deviceId || seen.has(deviceId)) continue;
    if (domainOf(entry.entity_id) !== "button" || !entry.entity_id.endsWith("_feed")) continue;
    const entities = deviceEntities(hass, deviceId);
    const portionsToday = bySuffix(entities, "sensor", "_portions_dispensed_today");
    const feed = bySuffix(entities, "button", "_feed");
    if (!feed || !portionsToday) continue;
    seen.add(deviceId);
    feeders.push({
      deviceId,
      name: deviceName(hass, deviceId),
      feed,
      servings: bySuffix(entities, "number", "_serving_to_dispense"),
      portionWeight: bySuffix(entities, "number", "_portion_weight"),
      mode: bySuffix(entities, "select", "_mode"),
      portionsToday,
      weightToday: bySuffix(entities, "sensor", "_weight_dispensed_today"),
      lastSource: bySuffix(entities, "sensor", "_last_feeding_source"),
      lastSize: bySuffix(entities, "sensor", "_last_feeding_size"),
      problem: bySuffix(entities, "binary_sensor", "_problem"),
      childLock: bySuffix(entities, "switch", "_child_lock"),
      led: bySuffix(entities, "switch", "_led_indicator"),
    });
  }
  return feeders.sort((a, b) => a.name.localeCompare(b.name));
}

/** A number from an entity's state, or null when it has none. */
export function reading(entity: HassEntity | undefined): number | null {
  if (!entity) return null;
  const value = Number.parseFloat(entity.state);
  return Number.isFinite(value) ? value : null;
}

/**
 * Feeds from the history of "Portions dispensed today": each rise is a feed.
 * A drop is the daily reset, so the next reading counts from zero.
 */
export function feedsFromHistory(rows: { s: string; lu: number }[]): Feed[] {
  const feeds: Feed[] = [];
  let last: number | null = null;
  for (const row of [...rows].sort((a, b) => a.lu - b.lu)) {
    const value = Number.parseFloat(row.s);
    if (!Number.isFinite(value)) continue;
    if (last !== null && value > last) feeds.push({ time: row.lu * 1000, portions: value - last });
    else if (last !== null && value < last && value > 0) feeds.push({ time: row.lu * 1000, portions: value });
    last = value;
  }
  return feeds;
}

/** Whole servings within what the feeder accepts. */
export function clampServings(value: number, entity?: HassEntity): number {
  const min = Number(entity?.attributes["min"] ?? 1) || 1;
  const max = Math.min(Number(entity?.attributes["max"] ?? MAX_SERVINGS) || MAX_SERVINGS, MAX_SERVINGS);
  return Math.min(max, Math.max(min, Math.round(value)));
}

/** Readable text for the feeder's "last feeding source" sensor. */
export function sourceLabel(state: string | undefined): string | null {
  if (!state || state === "unknown" || state === "unavailable") return null;
  const known: Record<string, string> = {
    manual: "button on the feeder",
    schedule: "schedule",
    remote: "Home Assistant",
    feeding: "Home Assistant",
  };
  return known[state.toLowerCase()] ?? state.replace(/_/g, " ").toLowerCase();
}

/** The motion sensor that belongs with a camera: same device, or a device with the camera's name. */
export function cameraMotion(hass: HomeAssistant, cameraId: string | null): HassEntity | undefined {
  if (!cameraId) return undefined;
  const camera = hass.states[cameraId];
  const own = hass.entities[cameraId]?.device_id;
  const name = camera?.attributes["friendly_name"];
  const devices = Object.values(hass.devices).filter(
    (device): device is NonNullable<typeof device> =>
      !!device && (device.id === own || (typeof name === "string" && (device.name_by_user ?? device.name) === name)),
  );
  for (const device of devices) {
    const motion = deviceEntities(hass, device.id).find(
      (entity) =>
        domainOf(entity.entity_id) === "binary_sensor" &&
        (entity.attributes["device_class"] === "motion" || entity.entity_id.endsWith("_motion_sensor")),
    );
    if (motion) return motion;
  }
  return undefined;
}

/** Feeders report offline as "unavailable"; the Feed button is "unknown" until first pressed. */
export function feederOffline(feeder: Feeder): boolean {
  return feeder.feed.state === "unavailable";
}
