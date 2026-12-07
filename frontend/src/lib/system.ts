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
