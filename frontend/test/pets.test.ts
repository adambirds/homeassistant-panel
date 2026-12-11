import { describe, expect, it } from "vitest";

import { cameraMotion, clampServings, feederOffline, feedsFromHistory, readFeeders, reading, sourceLabel } from "../src/lib/pets";
import { entity, fakeHass } from "./fixtures";

const feederStates = [
  entity("button.pet_feeder_feed", "unknown"),
  entity("number.pet_feeder_serving_to_dispense", "1", { min: 1, max: 10 }),
  entity("number.pet_feeder_portion_weight", "8"),
  entity("select.pet_feeder_mode", "Manual", { options: ["Manual", "Schedule"] }),
  entity("sensor.pet_feeder_portions_dispensed_today", "3"),
  entity("sensor.pet_feeder_weight_dispensed_today", "24"),
  entity("binary_sensor.pet_feeder_problem", "off"),
  entity("switch.pet_feeder_child_lock", "off"),
];

function hassWith(states = feederStates, extra: Partial<Parameters<typeof fakeHass>[0]> = {}) {
  return fakeHass({
    stateList: states,
    entities: Object.fromEntries(states.map((s) => [s.entity_id, { entity_id: s.entity_id, device_id: "f1" }])),
    devices: { f1: { id: "f1", name: "Aqara feeder", name_by_user: "Pet Feeder" } },
    ...extra,
  });
}

describe("readFeeders", () => {
  it("finds a feeder by its entities", () => {
    const [feeder] = readFeeders(hassWith());
    expect(feeder?.name).toBe("Pet Feeder");
    expect(feeder?.feed.entity_id).toBe("button.pet_feeder_feed");
    expect(feeder?.servings?.entity_id).toBe("number.pet_feeder_serving_to_dispense");
    expect(feeder?.childLock?.entity_id).toBe("switch.pet_feeder_child_lock");
  });

  it("ignores devices with only a feed button", () => {
    expect(readFeeders(hassWith([entity("button.fish_feed", "unknown")]))).toEqual([]);
  });
});

describe("feedsFromHistory", () => {
  it("turns rises into feeds and survives the midnight reset", () => {
    const rows = [
      { s: "0", lu: 100 },
      { s: "2", lu: 200 },
      { s: "unavailable", lu: 250 },
      { s: "3", lu: 300 },
      { s: "0", lu: 400 },
      { s: "1", lu: 500 },
    ];
    expect(feedsFromHistory(rows)).toEqual([
      { time: 200_000, portions: 2 },
      { time: 300_000, portions: 1 },
      { time: 500_000, portions: 1 },
    ]);
  });
});

describe("helpers", () => {
  it("clamps servings to the feeder's range", () => {
    const servings = entity("number.x", "1", { min: 1, max: 10 });
    expect(clampServings(0, servings)).toBe(1);
    expect(clampServings(4.4, servings)).toBe(4);
    expect(clampServings(50, servings)).toBe(10);
  });

  it("reads numbers and labels sources", () => {
    expect(reading(entity("sensor.x", "24"))).toBe(24);
    expect(reading(entity("sensor.x", "unknown"))).toBeNull();
    expect(sourceLabel("schedule")).toBe("schedule");
    expect(sourceLabel("unknown")).toBeNull();
  });

  it("finds the camera's motion sensor through a device with the same name", () => {
    const states = [
      entity("camera.cat_camera", "idle", { friendly_name: "Cat Camera" }),
      entity("binary_sensor.bedroom_cat_camera_motion_sensor", "on", { device_class: "motion" }),
    ];
    const hass = fakeHass({
      stateList: states,
      entities: {
        "camera.cat_camera": { entity_id: "camera.cat_camera" },
        "binary_sensor.bedroom_cat_camera_motion_sensor": {
          entity_id: "binary_sensor.bedroom_cat_camera_motion_sensor",
          device_id: "c1",
        },
      },
      devices: { c1: { id: "c1", name: "Camera-Hub", name_by_user: "Cat Camera" } },
    });
    expect(cameraMotion(hass, "camera.cat_camera")?.state).toBe("on");
    expect(cameraMotion(hass, null)).toBeUndefined();
  });
});

describe("feederOffline", () => {
  it("treats a never-pressed button as online", () => {
    const [feeder] = readFeeders(hassWith());
    expect(feeder && feederOffline(feeder)).toBe(false);
  });
});
