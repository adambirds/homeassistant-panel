/** House-keeping: batteries, offline devices and updates. */
import { attr, deviceName, domainOf, friendlyName } from "./entities";
import type { HassEntity, HomeAssistant } from "./types";

export const LOW_BATTERY = 20;

export interface Battery {
  entity: HassEntity;
  name: string;
  level: number;
}

export interface OfflineDevice {
  deviceId: string | null;
  name: string;
  entities: string[];
}

/** Battery levels, lowest first. */
export function batteries(hass: HomeAssistant): Battery[] {
  const found: Battery[] = [];
  for (const entity of Object.values(hass.states)) {
    if (!entity || domainOf(entity.entity_id) !== "sensor") continue;
    if (attr<string>(entity, "device_class") !== "battery") continue;
    const level = Number.parseFloat(entity.state);
    if (!Number.isFinite(level)) continue;
    const deviceId = hass.entities[entity.entity_id]?.device_id;
    found.push({
      entity,
      name: deviceId ? deviceName(hass, deviceId) : friendlyName(entity),
      level,
    });
  }
  return found.sort((a, b) => a.level - b.level);
}

const IGNORED_DOMAINS = new Set(["update", "button", "event", "scene", "notify", "image", "tts", "stt"]);

/**
 * Devices whose main entities are all unavailable. Diagnostic and config
 * entities are ignored, as many integrations leave those unavailable.
 */
export function offlineDevices(hass: HomeAssistant): OfflineDevice[] {
  const byDevice = new Map<string, { total: number; down: string[] }>();
  for (const entry of Object.values(hass.entities)) {
    if (!entry?.device_id || entry.entity_category || entry.hidden) continue;
    if (IGNORED_DOMAINS.has(domainOf(entry.entity_id))) continue;
    const entity = hass.states[entry.entity_id];
    if (!entity) continue;
    const counts = byDevice.get(entry.device_id) ?? { total: 0, down: [] };
    counts.total += 1;
    if (entity.state === "unavailable") counts.down.push(entity.entity_id);
    byDevice.set(entry.device_id, counts);
  }
  const offline: OfflineDevice[] = [];
  for (const [deviceId, counts] of byDevice) {
    if (counts.total > 0 && counts.down.length === counts.total) {
      offline.push({ deviceId, name: deviceName(hass, deviceId), entities: counts.down });
    }
  }
  return offline.sort((a, b) => a.name.localeCompare(b.name));
}

/** Update entities with a new version waiting. */
export function pendingUpdates(hass: HomeAssistant): HassEntity[] {
  return Object.values(hass.states)
    .filter(
      (entity): entity is HassEntity =>
        entity !== undefined && domainOf(entity.entity_id) === "update" && entity.state === "on",
    )
    .sort((a, b) => friendlyName(a).localeCompare(friendlyName(b)));
}

/** Bits per second for each data-rate unit Home Assistant uses. */
const BITS_PER_UNIT: Record<string, number> = {
  "bit/s": 1,
  "kbit/s": 1e3,
  "Mbit/s": 1e6,
  "Gbit/s": 1e9,
  "B/s": 8,
  "kB/s": 8e3,
  "MB/s": 8e6,
  "GB/s": 8e9,
  "KiB/s": 8 * 1024,
  "MiB/s": 8 * 1024 ** 2,
  "GiB/s": 8 * 1024 ** 3,
};

/** A data-rate sensor's value in bits per second, or null when unknown. */
export function bitsPerSecond(entity: HassEntity | undefined): number | null {
  if (!entity) return null;
  const value = Number.parseFloat(entity.state);
  const scale = BITS_PER_UNIT[attr<string>(entity, "unit_of_measurement") ?? ""];
  return Number.isFinite(value) && scale !== undefined ? value * scale : null;
}

export interface Internet {
  wan?: HassEntity;
  /** Traffic through the router right now. */
  download?: HassEntity;
  upload?: HassEntity;
  /** The line's capacity from the last Speedtest.net run. */
  test?: { download?: HassEntity; upload?: HassEntity; ping?: HassEntity };
}

/** The Speedtest.net integration's download, upload and ping sensors. */
function speedTest(hass: HomeAssistant, states: HassEntity[]): Internet["test"] {
  const mine = states.filter((entity) => hass.entities[entity.entity_id]?.platform === "speedtestdotnet");
  if (mine.length === 0) return undefined;
  const find = (word: string) => mine.find((entity) => entity.entity_id.includes(word));
  return { download: find("download"), upload: find("upload"), ping: find("ping") };
}

/**
 * The router's WAN status and its download and upload speeds. Only sensors on
 * the router's own device count, so other data-rate sensors (qBittorrent and
 * the like) never show up as internet speeds.
 */
export function internet(hass: HomeAssistant): Internet {
  const states = Object.values(hass.states).filter((entity): entity is HassEntity => entity !== undefined);
  const wan = states.find((entity) => domainOf(entity.entity_id) === "binary_sensor" && entity.entity_id.includes("wan_status"));
  const test = speedTest(hass, states);
  const routerId = wan ? hass.entities[wan.entity_id]?.device_id : undefined;
  if (!routerId) return { wan, test };
  const rates = states.filter(
    (entity) =>
      domainOf(entity.entity_id) === "sensor" &&
      attr<string>(entity, "device_class") === "data_rate" &&
      hass.entities[entity.entity_id]?.device_id === routerId,
  );
  const find = (word: string) => rates.find((entity) => entity.entity_id.includes(word));
  return { wan, download: find("download"), upload: find("upload"), test };
}

/**
 * A ping sensor's value in whole milliseconds, or null when unknown. The
 * speedtest library reports a placeholder (30 minutes) when it can't measure
 * latency, so anything over 10 seconds counts as unknown.
 */
export function pingMs(entity: HassEntity | undefined): number | null {
  const value = entity ? Number.parseFloat(entity.state) : Number.NaN;
  return Number.isFinite(value) && value >= 0 && value <= 10_000 ? Math.round(value) : null;
}
