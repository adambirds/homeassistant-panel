import { describe, expect, it } from "vitest";

import { activitySensor, kindOf, lastActivity, mergeActivity, polledActivity, isNewRing } from "../src/lib/doorbell";
import { entity, fakeHass } from "./fixtures";

const ding = entity("event.front_door_ding", "2026-05-26T17:47:54.098+00:00", { event_type: "ding" });
const motion = entity("event.front_door_motion", "2026-05-27T04:16:17.433+00:00");
const sensor = entity("sensor.front_door_last_activity", "2026-12-07T14:38:09+00:00", { category: "motion" });
const battery = entity("sensor.front_door_battery", "58", { device_class: "battery" });

function hass() {
  const ids = [ding, motion, sensor, battery].map((e) => e.entity_id);
  return fakeHass({
    stateList: [ding, motion, sensor, battery],
    entities: Object.fromEntries(ids.map((id) => [id, { entity_id: id, device_id: "door" }])),
  });
}

describe("activitySensor", () => {
  it("finds the polled sensor on the doorbell's device", () => {
    expect(activitySensor(hass(), [null, "event.front_door_ding"])?.entity_id).toBe("sensor.front_door_last_activity");
  });

  it("finds nothing without a device", () => {
    expect(activitySensor(hass(), ["camera.unknown", undefined])).toBeUndefined();
  });
});

describe("lastActivity", () => {
  it("uses the polled sensor when push events have stopped", () => {
    expect(lastActivity("motion", motion, sensor)?.toISOString()).toBe("2026-12-07T14:38:09.000Z");
  });

  it("only uses the sensor for its own category", () => {
    expect(lastActivity("ring", ding, sensor)?.toISOString()).toBe("2026-05-26T17:47:54.098Z");
  });

  it("prefers a newer event", () => {
    const fresh = entity("event.front_door_motion", "2026-12-07T15:00:00+00:00");
    expect(lastActivity("motion", fresh, sensor)?.toISOString()).toBe("2026-12-07T15:00:00.000Z");
  });

  it("copes with missing or unknown values", () => {
    expect(lastActivity("ring", undefined, undefined)).toBeNull();
    expect(lastActivity("ring", entity("event.x", "unknown"), undefined)).toBeNull();
  });
});

describe("activity lists", () => {
  it("maps Ring categories", () => {
    expect(kindOf("ding")).toBe("ring");
    expect(kindOf("motion")).toBe("motion");
    expect(kindOf("on_demand")).toBeNull();
  });

  it("reads the sensor's history, carrying the category forward", () => {
    const rows = [
      { s: "2026-12-07T10:00:00+00:00", a: { category: "ding" } },
      { s: "2026-12-07T11:00:00+00:00", a: { category: "motion" } },
      { s: "unavailable" },
      { s: "2026-12-07T12:00:00+00:00", a: { category: "on_demand" } },
    ];
    expect(polledActivity(rows).map((a) => [a.kind, a.when.toISOString()])).toEqual([
      ["ring", "2026-12-07T10:00:00.000Z"],
      ["motion", "2026-12-07T11:00:00.000Z"],
    ]);
  });

  it("merges, dropping polled duplicates of push events", () => {
    const at = (iso: string) => new Date(iso);
    const merged = mergeActivity(
      [{ kind: "ring", when: at("2026-12-07T10:00:01Z") }],
      [
        { kind: "ring", when: at("2026-12-07T10:00:00Z") },
        { kind: "motion", when: at("2026-12-07T10:00:30Z") },
        { kind: "motion", when: at("2026-12-07T11:00:00Z") },
      ],
    );
    expect(merged.map((a) => [a.kind, a.when.toISOString()])).toEqual([
      ["motion", "2026-12-07T11:00:00.000Z"],
      ["motion", "2026-12-07T10:00:30.000Z"],
      ["ring", "2026-12-07T10:00:01.000Z"],
    ]);
  });
});

describe("isNewRing", () => {
  const now = new Date("2026-12-11T12:00:00Z");
  it("ignores the first value seen", () => {
    expect(isNewRing(undefined, "2026-12-11T11:59:55Z", now)).toBe(false);
  });
  it("announces a fresh, changed timestamp", () => {
    expect(isNewRing("2026-12-10T09:00:00Z", "2026-12-11T11:59:55Z", now)).toBe(true);
  });
  it("ignores an unchanged or stale value", () => {
    expect(isNewRing("2026-12-11T11:59:55Z", "2026-12-11T11:59:55Z", now)).toBe(false);
    expect(isNewRing("2026-12-10T09:00:00Z", "2026-12-11T10:00:00Z", now)).toBe(false);
  });
  it("ignores unavailable", () => {
    expect(isNewRing("2026-12-10T09:00:00Z", "unavailable", now)).toBe(false);
  });
});
