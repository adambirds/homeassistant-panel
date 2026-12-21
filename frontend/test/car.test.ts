import { describe, expect, it } from "vitest";

import { activeWarnings, carCallouts, distanceMiles, hasCar, isCarEntity, lockState, miles, openNow, psi, readCars, whereLabel, whereabouts } from "../src/lib/car";
import { entity, fakeHass } from "./fixtures";

const ids: [string, string, Record<string, unknown>?][] = [
  ["lock.tucson_door_lock", "locked"],
  ["binary_sensor.tucson_engine", "off"],
  ["device_tracker.tucson_location", "not_home", { latitude: 52.4, longitude: -2.0 }],
  ["sensor.tucson_fuel_level", "51", { unit_of_measurement: "%" }],
  ["sensor.tucson_total_driving_range", "342.79", { unit_of_measurement: "km" }],
  ["sensor.tucson_odometer", "6932.6", { unit_of_measurement: "km" }],
  ["binary_sensor.tucson_front_left_door", "on", { device_class: "door" }],
  ["binary_sensor.tucson_trunk", "off", { device_class: "door" }],
  ["binary_sensor.tucson_front_right_window", "off", { device_class: "window" }],
  ["binary_sensor.tucson_washer_fluid_warning", "on", { device_class: "problem" }],
  ["binary_sensor.tucson_tire_pressure_all", "on", { device_class: "problem" }],
  ["binary_sensor.tucson_tire_pressure_rear_left", "on", { device_class: "problem" }],
  ["binary_sensor.tucson_tire_pressure_front_left", "off", { device_class: "problem" }],
  ["sensor.tucson_tire_pressure_front_left", "unknown", { unit_of_measurement: "kPa" }],
  ["binary_sensor.tucson_smart_key_battery_warning", "on", { device_class: "battery" }],
];

const hass = fakeHass({
  stateList: [...ids.map(([id, state, attrs]) => entity(id, state, attrs ?? {})), entity("sensor.other_fuel_level", "10")],
  entities: Object.fromEntries(ids.map(([id]) => [id, { entity_id: id, device_id: "car", platform: "kia_uvo" }])),
  devices: { car: { id: "car", name: "TUCSON", name_by_user: "Tucson" } },
  config: { latitude: 52.4, longitude: -2.0, time_zone: "Europe/London" },
});

describe("car", () => {
  const [car] = readCars(hass);

  it("tells the car's entities from the home's", () => {
    expect(isCarEntity(hass, "lock.tucson_door_lock")).toBe(true);
    expect(isCarEntity(hass, "sensor.other_fuel_level")).toBe(false);
  });

  it("finds the car from the kia_uvo integration", () => {
    expect(readCars(hass)).toHaveLength(1);
    expect(hasCar(hass)).toBe(true);
    expect(hasCar(fakeHass())).toBe(false);
    expect(car!.name).toBe("Tucson");
    expect(car!.fuel?.entity_id).toBe("sensor.tucson_fuel_level");
    expect(lockState(car!)).toBe("locked");
  });

  it("converts distances to miles", () => {
    expect(Math.round(miles(car!.range)!)).toBe(213);
    expect(Math.round(miles(car!.odometer)!)).toBe(4308);
    expect(miles(entity("sensor.x", "10", { unit_of_measurement: "mi" }))).toBe(10);
    expect(miles(entity("sensor.x", "unavailable", { unit_of_measurement: "km" }))).toBeNull();
  });

  it("lists what's open and the warnings, with the general tyre warning dropped when a tyre has one", () => {
    expect(openNow(car!).map((opening) => opening.label)).toEqual(["Front left door"]);
    expect(activeWarnings(car!).map((warning) => warning.label)).toEqual([
      "Washer fluid is low",
      "Key fob battery is low",
      "Rear left tyre pressure",
    ]);
  });

  it("points the diagram at open parts and faults that have a place on the car", () => {
    expect(carCallouts(car!)).toEqual([
      { spot: "door_fl", label: "Front left door open", kind: "open" },
      { spot: "bonnet", label: "Washer fluid is low", kind: "fault" },
      { spot: "tyre_rl", label: "Rear left tyre pressure", kind: "fault" },
    ]);
  });

  it("says where the car is", () => {
    const where = whereabouts(hass, car!)!;
    expect(whereLabel(where)).toBe("At home");
    expect(whereLabel({ ...where, zone: null, fromHome: 2.44 })).toBe("2.4 miles from home");
    expect(whereLabel({ ...where, zone: "Work", fromHome: 12 })).toBe("At Work");
    expect(Math.round(distanceMiles(51.5074, -0.1278, 52.4862, -1.8904))).toBe(101);
  });
});

describe("car diagnostics", () => {
  const [car] = readCars(hass);
  const rows = (title: string) => car!.diagnostics.find((group) => group.title === title)?.rows ?? [];

  it("groups tyres, fluids, electrical and lights, leaving out what the car lacks", () => {
    expect(car!.diagnostics.map((group) => group.title)).toEqual(["Tyres", "Fluids", "Electrical"]);
  });

  it("shows each tyre's warning, with the pressure in psi when the car sends one", () => {
    expect(rows("Tyres").map((row) => [row.label, row.reading, row.statusText])).toEqual([
      ["Front left", null, "OK"],
      ["Rear left", null, "Pressure low"],
    ]);
    expect(Math.round(psi(entity("sensor.x", "240", { unit_of_measurement: "kPa" }))!)).toBe(35);
    expect(Math.round(psi(entity("sensor.x", "2.4", { unit_of_measurement: "bar" }))!)).toBe(35);
    expect(psi(entity("sensor.x", "unknown", { unit_of_measurement: "kPa" }))).toBeNull();
  });

  it("flags low fluids and electrical warnings", () => {
    expect(rows("Fluids").map((row) => [row.label, row.reading, row.status])).toEqual([
      ["Washer fluid", null, "warn"],
    ]);
    expect(rows("Electrical").map((row) => [row.label, row.statusText])).toEqual([["Key fob battery", "Low"]]);
  });
});
