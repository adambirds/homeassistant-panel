import { describe, expect, it } from "vitest";

import {
  type AutomationConfig,
  type TraceSummary,
  automations,
  lastResult,
  nextRun,
  previousRun,
  problems,
  tracesById,
} from "../src/lib/automations";
import { entity, fakeHass } from "./fixtures";

// Thursday 18 December 2025, 02:00 in London (GMT, so UTC too).
const NOW = new Date("2025-12-18T02:00:00Z");

function trace(item_id: string, start: string, script_execution: string | null, extra: Partial<TraceSummary> = {}): TraceSummary {
  return { item_id, run_id: start, state: "stopped", script_execution, timestamp: { start, finish: start }, ...extra };
}

const feeder: AutomationConfig = {
  triggers: [
    { trigger: "time", at: "08:00:00" },
    { trigger: "time", at: "17:00:00" },
  ],
};

describe("nextRun", () => {
  const hass = fakeHass();

  it("picks the soonest daily time", () => {
    expect(nextRun(feeder, hass, NOW)).toEqual({ at: new Date("2025-12-18T08:00:00Z"), label: "08:00" });
    expect(nextRun(feeder, hass, new Date("2025-12-18T09:00:00Z"))?.at).toEqual(new Date("2025-12-18T17:00:00Z"));
    expect(nextRun(feeder, hass, new Date("2025-12-18T18:00:00Z"))?.at).toEqual(new Date("2025-12-19T08:00:00Z"));
  });

  it("uses Home Assistant's time zone, including summer time", () => {
    const summer = new Date("2025-07-01T02:00:00Z");
    expect(nextRun(feeder, hass, summer)?.at).toEqual(new Date("2025-07-01T07:00:00Z"));
    const tokyo = fakeHass({ config: { latitude: 0, longitude: 0, time_zone: "Asia/Tokyo" } });
    expect(nextRun(feeder, tokyo, NOW)?.at).toEqual(new Date("2025-12-18T08:00:00Z"));
  });

  it("respects weekdays, lists of times and the old trigger keys", () => {
    const weekend: AutomationConfig = { trigger: { platform: "time", at: ["07:30", "09:00"], weekday: ["sat", "sun"] } };
    expect(nextRun(weekend, hass, NOW)).toEqual({ at: new Date("2025-12-20T07:30:00Z"), label: "07:30" });
  });

  it("ignores disabled and event triggers", () => {
    const config: AutomationConfig = {
      triggers: [{ trigger: "time", at: "03:00", enabled: false }, { trigger: "state" }],
    };
    expect(nextRun(config, hass, NOW)).toBeNull();
  });

  it("reads times from helpers and timestamp sensors", () => {
    const helpers = fakeHass({
      stateList: [
        entity("input_datetime.wake", "06:45:00", { has_date: false, has_time: true }),
        entity("sensor.alarm", "2025-12-18T05:00:00+00:00", { device_class: "timestamp" }),
      ],
    });
    expect(nextRun({ triggers: [{ trigger: "time", at: "input_datetime.wake" }] }, helpers, NOW)?.at).toEqual(
      new Date("2025-12-18T06:45:00Z"),
    );
    const sensor: AutomationConfig = { triggers: [{ trigger: "time", at: { entity_id: "sensor.alarm", offset: "-00:30:00" } }] };
    expect(nextRun(sensor, helpers, NOW)?.at).toEqual(new Date("2025-12-18T04:30:00Z"));
  });

  it("handles sun triggers with an offset", () => {
    const sunny = fakeHass({ stateList: [entity("sun.sun", "below_horizon", { next_setting: "2025-12-18T15:50:00Z" })] });
    expect(nextRun({ triggers: [{ trigger: "sun", event: "sunset", offset: "-00:30:00" }] }, sunny, NOW)).toEqual({
      at: new Date("2025-12-18T15:20:00Z"),
      label: "30 min before sunset",
    });
  });

  it("handles time patterns", () => {
    const every5: AutomationConfig = { triggers: [{ trigger: "time_pattern", minutes: "/5" }] };
    expect(nextRun(every5, hass, new Date("2025-12-18T02:03:10Z"))).toEqual({
      at: new Date("2025-12-18T02:05:00Z"),
      label: "Every 5 min",
    });
    const hourly: AutomationConfig = { triggers: [{ trigger: "time_pattern", hours: "/2" }] };
    expect(nextRun(hourly, hass, NOW)?.at).toEqual(new Date("2025-12-18T04:00:00Z"));
  });
});

describe("previousRun", () => {
  it("finds the last daily time that has passed", () => {
    expect(previousRun(feeder, fakeHass(), NOW)).toEqual(new Date("2025-12-17T17:00:00Z"));
  });
});

describe("problems", () => {
  const hass = fakeHass();
  const on = (lastTriggered: string | null) =>
    entity("automation.feeder", "on", { id: "feeder", last_triggered: lastTriggered });

  it("reports an automation that didn't load", () => {
    expect(problems(entity("automation.x", "unavailable"), undefined, [], hass, NOW).map((p) => p.kind)).toEqual(["unavailable"]);
  });

  it("reports a last run that failed, until a later run succeeds", () => {
    const failed = trace("feeder", "2025-12-17T17:00:00Z", "error", { error: "Service not found" });
    expect(problems(on("2025-12-17T17:00:00Z"), feeder, [failed], hass, NOW)).toEqual([
      { kind: "error", message: "Service not found", at: "2025-12-17T17:00:00Z" },
    ]);
    const ok = trace("feeder", "2025-12-17T17:00:00Z", "finished");
    expect(problems(on("2025-12-17T17:00:00Z"), feeder, [ok, failed], hass, NOW)).toEqual([]);
  });

  it("reports a missed scheduled run", () => {
    const old = trace("feeder", "2025-12-17T08:00:00Z", "finished");
    expect(problems(on("2025-12-17T08:00:00Z"), feeder, [old], hass, NOW)).toEqual([
      { kind: "missed", message: "Didn't run at its scheduled time.", at: "2025-12-17T17:00:00.000Z" },
    ]);
  });

  it("doesn't count failed conditions, new automations or ones turned off as missed", () => {
    const checked = trace("feeder", "2025-12-17T17:00:01Z", "failed_conditions");
    expect(problems(on("2025-12-17T08:00:00Z"), feeder, [checked], hass, NOW)).toEqual([]);
    expect(problems(on(null), feeder, [], hass, NOW)).toEqual([]);
    const off = entity("automation.feeder", "off", { id: "feeder", last_triggered: "2025-12-10T08:00:00Z" });
    expect(problems(off, feeder, [], hass, NOW)).toEqual([]);
  });

  it("gives a missed run a few minutes' grace", () => {
    const old = trace("feeder", "2025-12-17T08:00:00Z", "finished");
    expect(problems(on("2025-12-17T08:00:00Z"), feeder, [old], hass, new Date("2025-12-17T17:03:00Z"))).toEqual([]);
  });
});

describe("traces", () => {
  it("groups by automation, newest first, without not-triggered traces", () => {
    const byId = tracesById([
      trace("a", "2025-12-17T01:00:00Z", "finished"),
      trace("a", "2025-12-17T03:00:00Z", "error"),
      trace("a", "2025-12-17T04:00:00Z", null, { not_triggered: true }),
      trace("b", "2025-12-17T02:00:00Z", "failed_conditions"),
    ]);
    expect(byId.get("a")?.map((t) => t.timestamp.start)).toEqual(["2025-12-17T03:00:00Z", "2025-12-17T01:00:00Z"]);
    expect(lastResult(byId.get("a")?.[0])).toEqual({ label: "Failed", tone: "bad" });
    expect(lastResult(byId.get("b")?.[0])).toEqual({ label: "Conditions not met", tone: "muted" });
    expect(lastResult(undefined)).toBeNull();
  });

  it("lists automation entities by name", () => {
    const hass = fakeHass({
      stateList: [entity("automation.b", "on", { friendly_name: "Beta" }), entity("light.x", "on"), entity("automation.a", "on", { friendly_name: "Alpha" })],
    });
    expect(automations(hass).map((a) => a.entity_id)).toEqual(["automation.a", "automation.b"]);
  });
});
