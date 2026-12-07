import { describe, expect, it } from "vitest";

import { average, buildRooms, countLightsOn, isHeating, roomLit } from "../src/lib/rooms";
import type { HassEntity, HomeAssistant } from "../src/lib/types";

function entity(entity_id: string, state: string, attributes: Record<string, unknown> = {}): HassEntity {
  return { entity_id, state, attributes, last_changed: "", last_updated: "" };
}

function makeHass(): HomeAssistant {
  const states = [
    entity("light.kitchen_lights", "on", { entity_id: ["light.kitchen_bulb_1", "light.kitchen_bulb_2"] }),
    entity("light.kitchen_bulb_1", "on"),
    entity("light.kitchen_bulb_2", "on"),
    entity("light.bedroom_bulb_1", "off"),
    entity("light.hidden", "on"),
    entity("sensor.kitchen_temperature", "21.5"),
    entity("sensor.kitchen_humidity", "47"),
    entity("sensor.office_temperature", "unavailable"),
  ];
  return {
    states: Object.fromEntries(states.map((s) => [s.entity_id, s])),
    areas: {
      k: { area_id: "k", name: "Kitchen", floor_id: "down", temperature_entity_id: "sensor.kitchen_temperature", humidity_entity_id: "sensor.kitchen_humidity" },
      br: { area_id: "br", name: "Bedroom", floor_id: "up" },
      office: { area_id: "office", name: "Office", floor_id: "up", temperature_entity_id: "sensor.office_temperature" },
      outside: { area_id: "outside", name: "Outside" },
    },
    floors: {
      down: { floor_id: "down", name: "Downstairs", level: 0 },
      up: { floor_id: "up", name: "Upstairs", level: 1 },
    },
    entities: {
      "light.kitchen_lights": { entity_id: "light.kitchen_lights", area_id: "k" },
      "light.kitchen_bulb_1": { entity_id: "light.kitchen_bulb_1", device_id: "d1" },
      "light.kitchen_bulb_2": { entity_id: "light.kitchen_bulb_2", device_id: "d1" },
      "light.bedroom_bulb_1": { entity_id: "light.bedroom_bulb_1", area_id: "br" },
      "light.hidden": { entity_id: "light.hidden", area_id: "br", hidden: true },
    },
    devices: { d1: { id: "d1", area_id: "k" } },
    config: { latitude: 0, longitude: 0, time_zone: "Europe/London" },
    connection: { subscribeMessage: async () => () => undefined },
    callWS: async <T,>() => ({}) as T,
    callApi: async <T,>() => ({}) as T,
    callService: async () => undefined,
    hassUrl: (path = "") => path,
  };
}

describe("buildRooms", () => {
  it("groups lights by area, using the device's area as a fallback", () => {
    const rooms = buildRooms(makeHass());
    expect(rooms.map((room) => room.id)).toEqual(["k", "br", "office"]);
    const kitchen = rooms[0];
    expect(kitchen?.lights).toEqual(["light.kitchen_bulb_1", "light.kitchen_bulb_2", "light.kitchen_lights"]);
    expect(kitchen?.lightsOn).toBe(2);
    expect(kitchen?.temperature).toBe(21.5);
    expect(kitchen?.humidity).toBe(47);
    expect(kitchen?.floor).toBe("Downstairs");
  });

  it("skips hidden lights and areas with nothing to show", () => {
    const rooms = buildRooms(makeHass());
    expect(rooms.find((room) => room.id === "br")?.lights).toEqual(["light.bedroom_bulb_1"]);
    expect(rooms.find((room) => room.id === "outside")).toBeUndefined();
  });

  it("treats an unavailable sensor as unknown", () => {
    const office = buildRooms(makeHass()).find((room) => room.id === "office");
    expect(office?.temperature).toBeNull();
  });
});

describe("light counts", () => {
  it("counts bulbs, not the groups that contain them", () => {
    expect(countLightsOn(makeHass())).toBe(3);
  });

  it("knows whether a room is lit", () => {
    const hass = makeHass();
    const [kitchen, bedroom] = buildRooms(hass);
    expect(kitchen && roomLit(hass, kitchen)).toBe(true);
    expect(bedroom && roomLit(hass, bedroom)).toBe(false);
  });
});

describe("isHeating", () => {
  it("reads hvac_action when a heater reports it", () => {
    expect(isHeating(entity("climate.a", "heat", { hvac_action: "idle" }))).toBe(false);
    expect(isHeating(entity("climate.a", "heat", { hvac_action: "heating" }))).toBe(true);
  });

  it("falls back to the mode, and treats plugs as on/off", () => {
    expect(isHeating(entity("climate.adax", "heat"))).toBe(true);
    expect(isHeating(entity("climate.adax", "off"))).toBe(false);
    expect(isHeating(entity("switch.fan_heater", "on"))).toBe(true);
    expect(isHeating(undefined)).toBe(false);
  });
});

describe("average", () => {
  it("ignores unknown values", () => {
    expect(average([20, null, 22])).toBe(21);
    expect(average([null])).toBeNull();
  });
});
