import type { HassEntity, HomeAssistant } from "./types";

export interface Room {
  id: string;
  name: string;
  floor: string | null;
  floorLevel: number;
  temperature: number | null;
  humidity: number | null;
  lights: string[];
  lightsOn: number;
}

export function numericState(entity: HassEntity | undefined): number | null {
  if (!entity) return null;
  const value = Number.parseFloat(entity.state);
  return Number.isFinite(value) ? value : null;
}

/** Light groups (Hue rooms, HA groups) list their members in `entity_id`. */
export function isLightGroup(entity: HassEntity): boolean {
  return Array.isArray(entity.attributes["entity_id"]);
}

/** The area of an entity, falling back to its device's area. */
export function entityArea(hass: HomeAssistant, entityId: string): string | null {
  const entry = hass.entities[entityId];
  if (!entry) return null;
  if (entry.area_id) return entry.area_id;
  if (entry.device_id) return hass.devices[entry.device_id]?.area_id ?? null;
  return null;
}

/** Rooms with lights or a climate sensor, grouped by floor (lowest first). */
export function buildRooms(hass: HomeAssistant): Room[] {
  const lightsByArea = new Map<string, string[]>();
  for (const entityId of Object.keys(hass.states)) {
    if (!entityId.startsWith("light.")) continue;
    const entry = hass.entities[entityId];
    if (!entry || entry.hidden || entry.entity_category) continue;
    const area = entityArea(hass, entityId);
    if (!area) continue;
    lightsByArea.set(area, [...(lightsByArea.get(area) ?? []), entityId]);
  }

  const rooms: Room[] = [];
  for (const area of Object.values(hass.areas)) {
    if (!area) continue;
    const lights = (lightsByArea.get(area.area_id) ?? []).sort();
    const temperature = area.temperature_entity_id
      ? numericState(hass.states[area.temperature_entity_id])
      : null;
    const humidity = area.humidity_entity_id
      ? numericState(hass.states[area.humidity_entity_id])
      : null;
    if (lights.length === 0 && area.temperature_entity_id == null) continue;
    const floor = area.floor_id ? hass.floors[area.floor_id] : undefined;
    const lightsOn = lights.filter((id) => {
      const entity = hass.states[id];
      return entity?.state === "on" && !isLightGroup(entity);
    }).length;
    rooms.push({
      id: area.area_id,
      name: area.name,
      floor: floor?.name ?? null,
      floorLevel: floor?.level ?? Number.MAX_SAFE_INTEGER,
      temperature,
      humidity,
      lights,
      lightsOn,
    });
  }
  return rooms.sort(
    (a, b) => a.floorLevel - b.floorLevel || a.name.localeCompare(b.name),
  );
}

/** Individual bulbs that are on, not counting the groups that contain them. */
export function countLightsOn(hass: HomeAssistant): number {
  return Object.values(hass.states).filter(
    (entity) =>
      entity !== undefined &&
      entity.entity_id.startsWith("light.") &&
      entity.state === "on" &&
      !isLightGroup(entity),
  ).length;
}

export function roomLit(hass: HomeAssistant, room: Room): boolean {
  return room.lights.some((id) => hass.states[id]?.state === "on");
}

export function average(values: (number | null)[]): number | null {
  const known = values.filter((value): value is number => value !== null);
  if (known.length === 0) return null;
  return known.reduce((sum, value) => sum + value, 0) / known.length;
}

/** A climate entity or plug counts as heating when it is actively on. */
export function isHeating(entity: HassEntity | undefined): boolean {
  if (!entity) return false;
  if (entity.entity_id.startsWith("climate.")) {
    if (entity.state === "off" || entity.state === "unavailable") return false;
    const action = entity.attributes["hvac_action"];
    if (typeof action === "string") return action === "heating";
    return entity.state === "heat";
  }
  return entity.state === "on";
}
