import { describe, expect, it } from "vitest";

import {
  alarmEnds,
  alarmSetting,
  dishwasherStart,
  ovenStart,
  programmeLabel,
  programmeOptions,
  readHomeConnect,
  secondsUntil,
  sortProgrammes,
} from "../src/lib/homeconnect";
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
  it("uses the Home Connect app's names", () => {
    expect(programmeLabel("dishcare_dishwasher_program_intensiv_power")).toBe("Chef 70°");
    expect(programmeLabel("dishcare_dishwasher_program_night_wash")).toBe("Silence");
  });

  it("falls back to Home Assistant's translation, then a tidied key", () => {
    const hass = fakeHass({ formatEntityState: () => "Intensive 45ºC" });
    expect(programmeLabel("dishcare_dishwasher_program_intensiv_45", hass, entity("select.x", ""))).toBe("Intensive 45ºC");
    expect(programmeLabel("cooking_oven_program_cleaning_pyrolysis")).toBe("Cleaning pyrolysis");
  });
});

describe("sortProgrammes", () => {
  it("follows the app's order", () => {
    expect(
      sortProgrammes([
        "dishcare_dishwasher_program_super_60",
        "dishcare_dishwasher_program_intensiv_power",
        "dishcare_dishwasher_program_eco_50",
      ]),
    ).toEqual([
      "dishcare_dishwasher_program_eco_50",
      "dishcare_dishwasher_program_intensiv_power",
      "dishcare_dishwasher_program_super_60",
    ]);
  });
});

describe("programmeOptions", () => {
  it("names options as the app does, in its order, with Quiet now greyed out", () => {
    const options = [
      entity("switch.dishwasher_brilliance_dry", "off"),
      entity("switch.dishwasher_hygiene", "on"),
      entity("switch.dishwasher_vario_speed", "off"),
    ];
    const quiet = entity("switch.dishwasher_silence_on_demand", "unavailable");
    const zone = entity("switch.dishwasher_intensive_zone", "unavailable");
    const shown = programmeOptions(options, [...options, quiet, zone]);
    expect(shown.map((o) => [o.label, o.disabled])).toEqual([
      ["Extra Speed", false],
      ["Quiet now", true],
      ["Extra Hygiene", false],
      ["Extra Shine", false],
    ]);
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

describe("oven extras", () => {
  it("uses the app's heating mode names", () => {
    expect(programmeLabel("cooking_oven_program_heating_mode_hot_air")).toBe("3D Hot air");
    expect(programmeLabel("cooking_oven_program_heating_mode_pizza_setting")).toBe("Circotherm intensive");
  });

  it("adds a start time to the oven", () => {
    const now = new Date(2026, 11, 9, 17, 0, 0);
    const result = ovenStart(
      "ov",
      { programme: "cooking_oven_program_heating_mode_hot_air", temperature: "180", minutes: "", fastPreheat: false, startAt: "17:30" },
      now,
    );
    expect(result.ok && result.data["b_s_h_common_option_start_in_relative"]).toBe(1800);
  });

  it("works out when the alarm rings", () => {
    const now = new Date("2026-12-09T17:05:00Z");
    expect(alarmEnds(600, "2026-12-09T17:00:00Z", now)?.toISOString()).toBe("2026-12-09T17:10:00.000Z");
    expect(alarmEnds(60, "2026-12-09T17:00:00Z", now)).toBeNull();
    expect(alarmEnds(0, "2026-12-09T17:00:00Z", now)).toBeNull();
  });

  it("sets and cancels the alarm through the setting", () => {
    expect(alarmSetting("ov", 10)).toEqual({ device_id: "ov", key: "BSH.Common.Setting.AlarmClock", value: 600 });
    expect(alarmSetting("ov", 0).value).toBe(0);
  });
});
