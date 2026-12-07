import { describe, expect, it } from "vitest";

import {
  cycleName,
  delayMinutes,
  delayProblem,
  duration,
  humanise,
  isSamsungWasher,
  normaliseCycle,
  readWasher,
  startCommands,
  type WasherStatus,
  washerPhase,
} from "../src/lib/washer";
import { fakeHass } from "./fixtures";

const STATUS: WasherStatus = {
  remoteControlStatus: { remoteControlEnabled: "true" },
  washerOperatingState: { machineState: "stop" },
  "samsungce.washerOperatingState": { operatingState: "ready" },
  "samsungce.washerCycle": {
    washerCycle: "Table_02_Course_1C",
    supportedCycles: [{ cycle: "1B" }, { cycle: "1C" }, { cycle: "1c" }, { cycle: "FE" }],
    referenceTable: { id: "Table_02" },
  },
  "custom.washerSpinLevel": { washerSpinLevel: "1400", supportedWasherSpinLevel: ["rinseHold", "noSpin", "800", "1400"] },
  "custom.washerWaterTemperature": { washerWaterTemperature: "40", supportedWasherWaterTemperature: ["cold", "20", "40"] },
  "custom.washerRinseCycles": { washerRinseCycles: "2", supportedWasherRinseCycles: ["1", "2", "3"] },
  "custom.washerSoilLevel": { washerSoilLevel: "normal", supportedWasherSoilLevel: [] },
  "samsungce.washerBubbleSoak": { status: "off" },
  "samsungce.washerDelayEnd": { remainingTime: 0, minimumReservableTime: 214 },
};

describe("normaliseCycle", () => {
  it("accepts every form SmartThings uses", () => {
    expect(normaliseCycle("Table_02_Course_1c")).toBe("Course_1C");
    expect(normaliseCycle("Course_1B")).toBe("Course_1B");
    expect(normaliseCycle("25")).toBe("Course_25");
    expect(normaliseCycle("")).toBeNull();
    expect(normaliseCycle(null)).toBeNull();
  });
});

describe("readWasher", () => {
  it("reads cycles, settings and Delay End", () => {
    const washer = readWasher(STATUS);
    expect(washer.remote).toBe(true);
    expect(washer.machine).toBe("stop");
    expect(washer.cycle).toBe("Course_1C");
    expect(washer.cycles).toEqual([
      { value: "Course_1B", label: "Cotton" },
      { value: "Course_1C", label: "Eco 40-60" },
      { value: "Course_FE", label: "Cycle FE" },
    ]);
    expect(washer.settings.map((s) => s.key)).toEqual(["temperature", "spin", "rinse"]);
    const [temperature, spin, rinse] = washer.settings;
    expect(temperature?.choices.map((c) => c.label)).toEqual(["Cold", "20°C", "40°C"]);
    expect(spin?.choices.map((c) => c.label)).toEqual(["Rinse hold", "No spin", "800 rpm", "1400 rpm"]);
    expect(rinse?.value).toBe("2");
    expect(rinse?.choices[0]?.label).toBe("1 rinse");
    expect(washer.bubbleSoak).toBe(false);
    expect(washer.delaySupported).toBe(true);
    expect(washer.delayRemaining).toBeNull();
    expect(washer.delayMinimum).toBe(214);
    expect(washer.samsungStart).toBe(true);
  });

  it("copes with a washer that reports little", () => {
    const washer = readWasher({ remoteControlStatus: { remoteControlEnabled: "false" } });
    expect(washer.remote).toBe(false);
    expect(washer.cycles).toEqual([]);
    expect(washer.settings).toEqual([]);
    expect(washer.bubbleSoak).toBeNull();
    expect(washer.delaySupported).toBe(false);
    expect(washer.samsungStart).toBe(false);
  });

  it("infers the table when the washer doesn't name it", () => {
    const washer = readWasher({
      "samsungce.washerCycle": { washerCycle: "Course_D0", supportedCycles: ["D0", "DB"] },
    });
    expect(washer.cycles.map((c) => c.label)).toEqual(["Cotton", "Super Speed"]);
  });

  it("shows a counting-down Delay End", () => {
    const washer = readWasher({ "samsungce.washerDelayEnd": { remainingTime: { value: 95, unit: "min" } } });
    expect(washer.delayRemaining).toBe(95);
  });
});

describe("Delay End", () => {
  const now = new Date(2026, 11, 7, 16, 32, 10);

  it("rounds down to 5 minutes and rolls to tomorrow", () => {
    expect(delayMinutes("22:00", now)).toBe(325);
    expect(delayMinutes("07:30", now)).toBe(895);
    expect(delayMinutes("nope", now)).toBeNull();
  });

  it("explains finish times the washer can't do", () => {
    const washer = readWasher(STATUS);
    expect(delayProblem(120, washer)).toBe("Too soon: this cycle needs at least 3 h 34 min");
    expect(delayProblem(325, washer)).toBeNull();
    expect(delayProblem(1500, washer)).toBe("Delay End only reaches 24 hours ahead");
  });

  it("formats durations", () => {
    expect(duration(45)).toBe("45 min");
    expect(duration(120)).toBe("2 h");
    expect(duration(214)).toBe("3 h 34 min");
  });
});

describe("startCommands", () => {
  it("sets Delay End before starting", () => {
    expect(startCommands(readWasher(STATUS), 325)).toEqual([
      { capability: "samsungce.washerDelayEnd", command: "setDelayTime", arguments: [325] },
      { capability: "samsungce.washerOperatingState", command: "start", arguments: [] },
    ]);
  });

  it("falls back to the standard machine state", () => {
    expect(startCommands(readWasher({}), null)).toEqual([
      { capability: "washerOperatingState", command: "setMachineState", arguments: ["run"] },
    ]);
  });
});

describe("helpers", () => {
  it("names cycles and humanises values", () => {
    expect(cycleName("Course_1B", "table_02")).toBe("Cotton");
    expect(cycleName("Course_1B", "table_99")).toBe("Cycle 1B");
    expect(humanise("extraLight")).toBe("Extra light");
  });

  it("spots Samsung washers", () => {
    const hass = fakeHass({
      devices: {
        washer: { id: "washer", name: "Washing machine", manufacturer: "Samsung Electronics", model: "DA_WM_TP2_20_COMMON" },
        oven: { id: "oven", name: "Oven", manufacturer: "BSH", model: "HB" },
      },
    });
    expect(isSamsungWasher(hass, "washer")).toBe(true);
    expect(isSamsungWasher(hass, "oven")).toBe(false);
    expect(isSamsungWasher(hass, "missing")).toBe(false);
  });
});

describe("washerPhase", () => {
  it("treats a finished job as stopped even while the machine says run", () => {
    const phase = (machineState: string, washerJobState: string) =>
      washerPhase(readWasher({ washerOperatingState: { machineState, washerJobState } }));
    expect(phase("run", "finish")).toBe("stopped");
    expect(phase("run", "spin")).toBe("running");
    expect(phase("pause", "wash")).toBe("paused");
    expect(phase("stop", "none")).toBe("stopped");
  });
});
