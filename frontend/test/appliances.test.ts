import { describe, expect, it } from "vitest";

import { applianceKind, findAppliances, finishTime, isFinished, isRunning, progressPercent } from "../src/lib/appliances";
import { entity, fakeHass } from "./fixtures";

function kitchen(state = "run", washer = ["stop", "none"]) {
  const states = [
    entity("sensor.dishwasher_operation_state", state, { device_class: "enum" }),
    entity("sensor.dishwasher_programme_progress", "40"),
    entity("sensor.dishwasher_programme_finish_time", "2026-12-07T12:30:00Z", { device_class: "timestamp" }),
    entity("sensor.dishwasher_door", "closed"),
    entity("sensor.dishwasher_salt_nearly_empty", "present"),
    entity("sensor.dishwasher_rinse_aid_nearly_empty", "off"),
    entity("select.dishwasher_active_programme", "eco_50"),
    entity("button.dishwasher_stop_programme", "unknown"),
    entity("switch.dishwasher_power", "on"),
    entity("sensor.washer_machine_state", washer[0] ?? ""),
    entity("sensor.washer_job_state", washer[1] ?? ""),
    entity("sensor.washer_energy", "53.8", { device_class: "energy" }),
    entity("sensor.washer_energy_saved", "0", { device_class: "energy" }),
    entity("sensor.lamp_power", "4", { device_class: "power" }),
  ];
  const device = (id: string) => ({ entity_id: id, device_id: id.split(".")[1]?.split("_")[0] ?? "" });
  return fakeHass({
    stateList: states,
    entities: Object.fromEntries(states.map((s) => [s.entity_id, device(s.entity_id)])),
    devices: {
      dishwasher: { id: "dishwasher", name: "Dishwasher" },
      washer: { id: "washer", name: "Washing machine" },
      lamp: { id: "lamp", name: "Lamp" },
    },
  });
}

describe("findAppliances", () => {
  it("finds devices with an operation or machine state", () => {
    const appliances = findAppliances(kitchen());
    expect(appliances.map((a) => a.name)).toEqual(["Dishwasher", "Washing machine"]);
    const [dishwasher, washer] = appliances;
    expect(dishwasher?.programme?.state).toBe("eco_50");
    expect(dishwasher?.stop?.entity_id).toBe("button.dishwasher_stop_programme");
    expect(dishwasher?.alerts.map((a) => a.entity_id)).toEqual(["sensor.dishwasher_salt_nearly_empty"]);
    expect(washer?.energy?.entity_id).toBe("sensor.washer_energy");
  });

  it("reads running state, progress and finish time", () => {
    const [dishwasher, washer] = findAppliances(kitchen());
    expect(dishwasher && isRunning(dishwasher)).toBe(true);
    expect(washer && isRunning(washer)).toBe(false);
    expect(dishwasher && progressPercent(dishwasher)).toBe(40);
    const before = new Date("2026-12-07T12:00:00Z");
    const after = new Date("2026-12-07T13:00:00Z");
    expect(dishwasher && finishTime(dishwasher, before)?.toISOString()).toBe("2026-12-07T12:30:00.000Z");
    expect(dishwasher && finishTime(dishwasher, after)).toBeNull();
  });

  it("treats a finished job as done even if the machine still says run", () => {
    const [, finished] = findAppliances(kitchen("run", ["run", "finish"]));
    expect(finished && isRunning(finished)).toBe(false);
    const [, spinning] = findAppliances(kitchen("run", ["run", "spin"]));
    expect(spinning && isRunning(spinning)).toBe(true);
  });
});

describe("appliance kinds", () => {
  it("names each appliance's kind and spots a finished programme", () => {
    const [dishwasher, washer] = findAppliances(kitchen("run", ["run", "finish"]));
    expect(dishwasher && applianceKind(dishwasher)).toBe("dishwasher");
    expect(washer && applianceKind(washer)).toBe("washer");
    expect(washer && isFinished(washer)).toBe(true);
    expect(dishwasher && isFinished(dishwasher)).toBe(false);
  });
});
