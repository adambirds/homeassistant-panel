import { describe, expect, it } from "vitest";

import { dishwasherStart, ovenStart, programmeLabel, readHomeConnect, secondsUntil } from "../src/lib/homeconnect";
import { entity, fakeHass } from "./fixtures";

const PROGRAMMES = ["dishcare_dishwasher_program_eco_50", "dishcare_dishwasher_program_quick_45"];

function kitchen(platform = "home_connect", remote = "on") {
  const states = [
    entity("select.dishwasher_selected_programme", "dishcare_dishwasher_program_eco_50", { options: PROGRAMMES }),
    entity("select.dishwasher_active_programme", "unknown", { options: PROGRAMMES }),
    entity("binary_sensor.dishwasher_remote_start", remote),
    entity("switch.dishwasher_power", "off"),
    entity("switch.dishwasher_hygiene", "off"),
    entity("switch.dishwasher_intensive_zone", "unavailable"),
    entity("switch.dishwasher_child_lock", "off"),
    entity("switch.dishwasher_program_eco50", "off"),
  ];
  return fakeHass({
    stateList: states,
    entities: Object.fromEntries(
      states.map((s) => [s.entity_id, { entity_id: s.entity_id, device_id: "dw", platform }]),
    ),
    devices: { dw: { id: "dw", name: "Dishwasher " } },
  });
}

describe("readHomeConnect", () => {
  it("reads programmes, remote start and programme options", () => {
    const dishwasher = readHomeConnect(kitchen(), "dw", "dishwasher");
    expect(dishwasher?.programmes).toEqual(PROGRAMMES);
    expect(dishwasher?.remoteStart).toBe(true);
    expect(dishwasher?.power?.entity_id).toBe("switch.dishwasher_power");
    expect(dishwasher?.options.map((o) => o.entity_id)).toEqual(["switch.dishwasher_hygiene"]);
  });

  it("ignores other integrations and other kinds", () => {
    expect(readHomeConnect(kitchen("smartthings"), "dw", "dishwasher")).toBeNull();
    expect(readHomeConnect(kitchen(), "dw", "washer")).toBeNull();
  });

  it("reports remote start being off", () => {
    expect(readHomeConnect(kitchen("home_connect", "off"), "dw", "dishwasher")?.remoteStart).toBe(false);
  });
});

describe("programmeLabel", () => {
  it("strips the Home Connect prefix", () => {
    expect(programmeLabel("dishcare_dishwasher_program_eco_50")).toBe("Eco 50");
    expect(programmeLabel("cooking_oven_program_heating_mode_hot_air")).toBe("Hot air");
  });

  it("prefers Home Assistant's translation", () => {
    const hass = fakeHass({ formatEntityState: () => "Eco 50°C" });
    expect(programmeLabel("dishcare_dishwasher_program_eco_50", hass, entity("select.x", ""))).toBe("Eco 50°C");
  });
});

describe("secondsUntil", () => {
  const now = new Date(2026, 11, 9, 20, 0, 0);
  it("counts to later today", () => expect(secondsUntil("22:30", now)).toBe(2.5 * 3600));
  it("rolls past times to tomorrow", () => expect(secondsUntil("06:00", now)).toBe(10 * 3600));
  it("rejects nonsense", () => expect(secondsUntil("soon", now)).toBeNull());
});

describe("dishwasherStart", () => {
  const now = new Date(2026, 11, 9, 20, 0, 0);
  it("starts now without a time", () => {
    expect(dishwasherStart("dw", "", now)).toEqual({ ok: true, data: { device_id: "dw" } });
  });
  it("adds a start delay", () => {
    expect(dishwasherStart("dw", "21:00", now)).toEqual({
      ok: true,
      data: { device_id: "dw", b_s_h_common_option_start_in_relative: 3600 },
    });
  });
});

describe("ovenStart", () => {
  const form = { programme: "cooking_oven_program_heating_mode_hot_air", temperature: "180", minutes: "", fastPreheat: false };

  it("sends the programme and temperature", () => {
    expect(ovenStart("ov", form)).toEqual({
      ok: true,
      data: {
        device_id: "ov",
        affects_to: "active_program",
        program: "cooking_oven_program_heating_mode_hot_air",
        cooking_oven_option_setpoint_temperature: 180,
      },
    });
  });

  it("adds a timer and fast pre-heat", () => {
    const result = ovenStart("ov", { ...form, minutes: "25", fastPreheat: true });
    expect(result.ok && result.data).toMatchObject({
      b_s_h_common_option_duration: 1500,
      cooking_oven_option_fast_pre_heat: true,
    });
  });

  it("rejects bad input", () => {
    expect(ovenStart("ov", { ...form, temperature: "900" }).ok).toBe(false);
    expect(ovenStart("ov", { ...form, minutes: "0" }).ok).toBe(false);
    expect(ovenStart("ov", { ...form, temperature: "80", fastPreheat: true }).ok).toBe(false);
    expect(ovenStart("ov", { ...form, programme: "" }).ok).toBe(false);
  });
});
