/** Helpers for reading entities, devices and their states. */
import type { HassEntity, HomeAssistant } from "./types";

export const UNAVAILABLE = new Set(["unavailable", "unknown"]);

export function attr<T>(entity: HassEntity | undefined, key: string): T | undefined {
  return entity?.attributes[key] as T | undefined;
}

export function friendlyName(entity: HassEntity): string {
  return attr<string>(entity, "friendly_name") ?? entity.entity_id;
}

export function domainOf(entityId: string): string {
  return entityId.split(".", 1)[0] ?? "";
}

export function isAvailable(entity: HassEntity | undefined): entity is HassEntity {
  return entity !== undefined && !UNAVAILABLE.has(entity.state);
}

export function deviceName(hass: HomeAssistant, deviceId: string): string {
  const device = hass.devices[deviceId];
  return device?.name_by_user || device?.name || "Device";
}

/** Every entity of a device that has a state, sorted by entity id. */
export function deviceEntities(hass: HomeAssistant, deviceId: string): HassEntity[] {
  const found: HassEntity[] = [];
  for (const entry of Object.values(hass.entities)) {
    if (entry?.device_id !== deviceId) continue;
    const entity = hass.states[entry.entity_id];
    if (entity) found.push(entity);
  }
  return found.sort((a, b) => a.entity_id.localeCompare(b.entity_id));
}

/** The first entity of a domain whose id ends with one of the suffixes. */
export function findBySuffix(
  entities: HassEntity[],
  domain: string,
  suffixes: string[],
): HassEntity | undefined {
  for (const suffix of suffixes) {
    const match = entities.find(
      (entity) => domainOf(entity.entity_id) === domain && entity.entity_id.endsWith(suffix),
    );
    if (match) return match;
  }
  return undefined;
}

/** Entity ids in a domain. */
export function idsInDomain(hass: HomeAssistant, domain: string): string[] {
  return Object.keys(hass.states)
    .filter((id) => domainOf(id) === domain)
    .sort();
}

/** Ask Home Assistant to open its own more-info dialog for an entity. */
export function moreInfo(from: HTMLElement, entityId: string): void {
  from.dispatchEvent(
    new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }),
  );
}

/** "Living Room Heater" → "Heater" when shown inside the Living Room card. */
export function shortName(name: string, prefix: string): string {
  if (!prefix || !name.toLowerCase().startsWith(prefix.toLowerCase())) return name;
  const rest = name.slice(prefix.length).trim();
  return rest ? rest.charAt(0).toUpperCase() + rest.slice(1) : name;
}
