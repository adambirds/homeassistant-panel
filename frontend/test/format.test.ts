import { describe, expect, it } from "vitest";

import {
  bytes,
  compassPoint,
  conditionLabel,
  dayHeading,
  duration,
  greeting,
  relativeTime,
  temperature,
  untilTime,
} from "../src/lib/format";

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

describe("size and time formatting", () => {
  it("formats bytes", () => {
    expect(bytes(0)).toBe("0 B");
    expect(bytes(1536)).toBe("1.5 KB");
    expect(bytes(5 * 1024 ** 4)).toBe("5.0 TB");
  });

  it("formats durations", () => {
    expect(duration(30)).toBe("under a minute");
    expect(duration(3725)).toBe("1 h 2 min");
    expect(duration(90_000)).toBe("1 d 1 h");
  });

  it("names nearby days", () => {
    const now = new Date("2026-12-07T10:00:00Z");
    expect(dayHeading(new Date("2026-12-07T18:00:00Z"), now, "Europe/London")).toBe("Today");
    expect(dayHeading(new Date("2026-12-08T09:00:00Z"), now, "Europe/London")).toBe("Tomorrow");
    expect(dayHeading(new Date("2026-12-10T09:00:00Z"), now, "Europe/London")).toBe("Thu 10 Dec");
  });

  it("describes time until an event", () => {
    const now = new Date("2026-12-07T10:00:00Z");
    expect(untilTime(new Date("2026-12-07T10:25:00Z"), now)).toBe("in 25 min");
    expect(untilTime(new Date("2026-12-07T11:30:00Z"), now)).toBe("in 1 h 30 min");
  });
});
