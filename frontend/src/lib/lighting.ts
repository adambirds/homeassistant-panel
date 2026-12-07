/** Lights grouped by floor and room. */
import { attr, domainOf } from "./entities";
import { entityArea, isLightGroup } from "./rooms";
import type { HassEntity, HomeAssistant } from "./types";

export interface LightRoom {
  id: string;
  name: string;
  bulbs: HassEntity[];
  group?: HassEntity;
  scene?: HassEntity;
}

export interface LightFloor {
  id: string | null;
  name: string;
  level: number;
  rooms: LightRoom[];
}

/** Rooms with lights, grouped by floor (lowest floor first). */
export function lightFloors(hass: HomeAssistant): LightFloor[] {
  const rooms = new Map<string, LightRoom>();
  const room = (areaId: string): LightRoom | undefined => {
    const area = hass.areas[areaId];
    if (!area) return undefined;
    let found = rooms.get(areaId);
    if (!found) {
      found = { id: areaId, name: area.name, bulbs: [] };
      rooms.set(areaId, found);
    }
    return found;
  };

  for (const entity of Object.values(hass.states)) {
    if (!entity) continue;
    const domain = domainOf(entity.entity_id);
    if (domain !== "light" && domain !== "select") continue;
    const entry = hass.entities[entity.entity_id];
    if (!entry || entry.hidden || entry.entity_category) continue;
    const areaId = entityArea(hass, entity.entity_id);
    if (!areaId) continue;
    if (domain === "select") {
      if (entity.entity_id.endsWith("_scene")) {
        const target = room(areaId);
        if (target) target.scene = entity;
      }
      continue;
    }
    const target = room(areaId);
    if (!target) continue;
    if (isLightGroup(entity)) target.group = entity;
    else target.bulbs.push(entity);
  }

  const floors = new Map<string | null, LightFloor>();
  for (const value of rooms.values()) {
    if (value.bulbs.length === 0 && !value.group) continue;
    value.bulbs.sort((a, b) => a.entity_id.localeCompare(b.entity_id));
    const floorId = hass.areas[value.id]?.floor_id ?? null;
    const floor = floorId ? hass.floors[floorId] : undefined;
    let group = floors.get(floorId);
    if (!group) {
      group = {
        id: floorId,
        name: floor?.name ?? "Other",
        level: floor?.level ?? Number.MAX_SAFE_INTEGER,
        rooms: [],
      };
      floors.set(floorId, group);
    }
    group.rooms.push(value);
  }
  const sorted = [...floors.values()].sort((a, b) => a.level - b.level);
  for (const floor of sorted) floor.rooms.sort((a, b) => a.name.localeCompare(b.name));
  return sorted;
}

/** Brightness 0–100 of a light that is on, or 0. */
export function brightnessPercent(light: HassEntity): number {
  if (light.state !== "on") return 0;
  const value = attr<number>(light, "brightness");
  return value === undefined ? 100 : Math.round((value / 255) * 100);
}

export function supportsBrightness(light: HassEntity): boolean {
  const modes = attr<string[]>(light, "supported_color_modes") ?? [];
  return modes.some((mode) => mode !== "onoff");
}

/** The light's colour as CSS, for the glow behind its tile. */
export function lightColour(light: HassEntity): string {
  const rgb = attr<number[]>(light, "rgb_color");
  if (light.state !== "on") return "transparent";
  if (rgb && rgb.length === 3) return `rgb(${rgb.join(",")})`;
  return "#ffb547";
}

export function roomOn(room: LightRoom): boolean {
  return room.bulbs.some((bulb) => bulb.state === "on") || room.group?.state === "on";
}
