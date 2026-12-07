import { describe, expect, it } from "vitest";

import { compassPoint, conditionLabel, greeting, relativeTime, temperature } from "../src/lib/format";

describe("relativeTime", () => {
  const now = new Date("2026-12-07T12:00:00Z");

  it.each([
    ["2026-12-07T11:59:30Z", "just now"],
    ["2026-12-07T11:55:00Z", "5 min ago"],
    ["2026-12-07T09:00:00Z", "3 h ago"],
    ["2026-12-06T12:00:00Z", "1 day ago"],
    ["2026-11-20T12:00:00Z", "20 Nov"],
    ["unknown", "never"],
  ])("%s → %s", (iso, expected) => {
    expect(relativeTime(iso, now)).toBe(expected);
  });
});

describe("greeting", () => {
  it("follows Home Assistant's time zone", () => {
    expect(greeting(new Date("2026-12-07T08:00:00Z"), "Europe/London")).toBe("Good morning");
    expect(greeting(new Date("2026-12-07T19:00:00Z"), "Europe/London")).toBe("Good evening");
    expect(greeting(new Date("2026-12-07T02:00:00Z"), "Europe/London")).toBe("Good night");
  });
});

describe("small formatters", () => {
  it("formats temperatures and wind", () => {
    expect(temperature(21.25)).toBe("21.3°");
    expect(temperature(null)).toBe("–");
    expect(compassPoint(178)).toBe("S");
    expect(compassPoint(350)).toBe("N");
    expect(compassPoint(-90)).toBe("W");
  });

  it("names weather conditions", () => {
    expect(conditionLabel("partlycloudy")).toBe("Partly cloudy");
    expect(conditionLabel("mystery")).toBe("mystery");
    expect(conditionLabel(undefined)).toBe("");
  });
});
