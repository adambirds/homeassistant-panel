import { describe, expect, it } from "vitest";

import { brightnessPercent, lightFloors, roomOn, supportsBrightness } from "../src/lib/lighting";
import { entity, fakeHass } from "./fixtures";

describe("lightFloors", () => {
  it("groups bulbs, groups and scenes by floor and room", () => {
    const states = [
      entity("light.kitchen_lights", "on", { entity_id: ["light.kitchen_bulb"] }),
      entity("light.kitchen_bulb", "on", { brightness: 128, supported_color_modes: ["brightness"] }),
      entity("select.kitchen_scene", "Relax", { options: ["Relax", "Bright"] }),
      entity("light.bedroom_bulb", "off", { supported_color_modes: ["onoff"] }),
      entity("light.no_area", "on"),
    ];
    const hass = fakeHass({
      stateList: states,
      areas: {
        kitchen: { area_id: "kitchen", name: "Kitchen", floor_id: "down" },
        bedroom: { area_id: "bedroom", name: "Bedroom", floor_id: "up" },
      },
      floors: {
        up: { floor_id: "up", name: "Upstairs", level: 1 },
        down: { floor_id: "down", name: "Downstairs", level: 0 },
      },
      entities: {
        "light.kitchen_lights": { entity_id: "light.kitchen_lights", area_id: "kitchen" },
        "light.kitchen_bulb": { entity_id: "light.kitchen_bulb", area_id: "kitchen" },
        "select.kitchen_scene": { entity_id: "select.kitchen_scene", area_id: "kitchen" },
        "light.bedroom_bulb": { entity_id: "light.bedroom_bulb", area_id: "bedroom" },
        "light.no_area": { entity_id: "light.no_area" },
      },
    });

    const floors = lightFloors(hass);

    expect(floors.map((f) => f.name)).toEqual(["Downstairs", "Upstairs"]);
    const kitchen = floors[0]?.rooms[0];
    expect(kitchen?.group?.entity_id).toBe("light.kitchen_lights");
    expect(kitchen?.bulbs.map((b) => b.entity_id)).toEqual(["light.kitchen_bulb"]);
    expect(kitchen?.scene?.entity_id).toBe("select.kitchen_scene");
    expect(kitchen && roomOn(kitchen)).toBe(true);
    const bedroom = floors[1]?.rooms[0];
    expect(bedroom && roomOn(bedroom)).toBe(false);
  });

  it("reads brightness", () => {
    expect(brightnessPercent(entity("light.a", "on", { brightness: 255 }))).toBe(100);
    expect(brightnessPercent(entity("light.a", "on"))).toBe(100);
    expect(brightnessPercent(entity("light.a", "off", { brightness: 255 }))).toBe(0);
    expect(supportsBrightness(entity("light.a", "on", { supported_color_modes: ["onoff"] }))).toBe(false);
    expect(supportsBrightness(entity("light.a", "on", { supported_color_modes: ["color_temp"] }))).toBe(true);
  });
});
