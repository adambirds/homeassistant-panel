import { describe, expect, it } from "vitest";

import { dailyEnergy, energySensors, totalsBySensor } from "../src/lib/energy";
import { batteries, offlineDevices, pendingUpdates } from "../src/lib/system";
import { entity, fakeHass } from "./fixtures";

describe("system", () => {
  const states = [
    entity("sensor.door_battery", "58", { device_class: "battery" }),
    entity("sensor.phone_battery", "9", { device_class: "battery" }),
    entity("sensor.plug_power", "unavailable"),
    entity("switch.plug", "unavailable"),
    entity("sensor.plug_signal", "unavailable"),
    entity("switch.lamp", "on"),
    entity("sensor.lamp_signal", "unavailable"),
    entity("update.core", "on", { friendly_name: "Core" }),
    entity("update.os", "off"),
  ];
  const hass = fakeHass({
    stateList: states,
    entities: {
      "sensor.door_battery": { entity_id: "sensor.door_battery", device_id: "door" },
      "sensor.plug_power": { entity_id: "sensor.plug_power", device_id: "plug" },
      "switch.plug": { entity_id: "switch.plug", device_id: "plug" },
      "sensor.plug_signal": { entity_id: "sensor.plug_signal", device_id: "plug", entity_category: "diagnostic" },
      "switch.lamp": { entity_id: "switch.lamp", device_id: "lamp" },
      "sensor.lamp_signal": { entity_id: "sensor.lamp_signal", device_id: "lamp", entity_category: "diagnostic" },
    },
    devices: {
      door: { id: "door", name: "Front door" },
      plug: { id: "plug", name: "Plug", name_by_user: "Wheelchair plug" },
      lamp: { id: "lamp", name: "Lamp" },
    },
  });

  it("lists batteries lowest first, named by device", () => {
    expect(batteries(hass).map((b) => [b.name, b.level])).toEqual([
      ["sensor.phone_battery", 9],
      ["Front door", 58],
    ]);
  });

  it("finds devices whose main entities are all unavailable", () => {
    expect(offlineDevices(hass).map((d) => d.name)).toEqual(["Wheelchair plug"]);
  });

  it("lists pending updates", () => {
    expect(pendingUpdates(hass).map((u) => u.entity_id)).toEqual(["update.core"]);
  });
});

describe("energy", () => {
  it("picks running-total energy sensors only", () => {
    const hass = fakeHass({
      stateList: [
        entity("sensor.washer_energy", "5", { device_class: "energy", state_class: "total_increasing" }),
        entity("sensor.washer_energy_saved", "1", { device_class: "energy", state_class: "total_increasing" }),
        entity("sensor.heater_energy", "1", { device_class: "energy", state_class: "total" }),
        entity("sensor.instant", "1", { device_class: "energy" }),
      ],
    });
    expect(energySensors(hass)).toEqual(["sensor.heater_energy", "sensor.washer_energy"]);
  });

  it("adds daily changes across sensors", () => {
    const days = dailyEnergy({
      "sensor.a": [
        { start: 2000, change: 1.5 },
        { start: 1000, change: 0.5 },
      ],
      "sensor.b": [{ start: 2000, change: -3 }, { start: 2000, change: 3 }],
    });
    expect(days.map((d) => [d.start.getTime(), d.total])).toEqual([
      [1000, 0.5],
      [2000, 4.5],
    ]);
    expect(totalsBySensor(days)).toEqual([
      ["sensor.b", 3],
      ["sensor.a", 2],
    ]);
  });
});
