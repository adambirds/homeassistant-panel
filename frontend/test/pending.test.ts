import { describe, expect, it } from "vitest";

import { PENDING_TIMEOUT_MS, nextTarget, settle } from "../src/lib/pending";
import { entity } from "./fixtures";

describe("settle", () => {
  const heater = entity("climate.bedroom_heater", "heat", { temperature: 21 });

  it("is done once HA shows the change", () => {
    expect(settle({ target: 21, since: 0 }, heater, 1000)).toBe("done");
    expect(settle({ mode: "heat", target: 21, since: 0 }, heater, 1000)).toBe("done");
  });

  it("waits, then gives up", () => {
    expect(settle({ target: 23, since: 0 }, heater, 1000)).toBe("waiting");
    expect(settle({ mode: "off", since: 0 }, heater, PENDING_TIMEOUT_MS + 1)).toBe("failed");
  });
});

describe("nextTarget", () => {
  it("builds on what is showing and stays in range", () => {
    expect(nextTarget(21, 1, 5, 35)).toBe(22);
    expect(nextTarget(35, 1, 5, 35)).toBe(35);
    expect(nextTarget(20.5, -0.5, 5, 35)).toBe(20);
  });
});
