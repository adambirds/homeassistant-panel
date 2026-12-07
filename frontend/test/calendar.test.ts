import { describe, expect, it } from "vitest";

import { groupByDay, toAgendaEvent } from "../src/lib/calendar";

describe("groupByDay", () => {
  it("spreads multi-day events and puts all-day events first", () => {
    const from = new Date(2026, 11, 7, 9, 0);
    const events = [
      toAgendaEvent("calendar.home", {
        summary: "Dentist",
        start: { dateTime: new Date(2026, 11, 7, 14, 0).toISOString() },
        end: { dateTime: new Date(2026, 11, 7, 15, 0).toISOString() },
      }),
      toAgendaEvent("calendar.home", {
        summary: "Holiday",
        start: { date: "2026-12-07" },
        end: { date: "2026-12-09" },
      }),
      toAgendaEvent("calendar.home", {
        summary: "Finished",
        start: { dateTime: new Date(2026, 11, 7, 7, 0).toISOString() },
        end: { dateTime: new Date(2026, 11, 7, 8, 0).toISOString() },
      }),
    ].filter((event) => event !== null);

    const days = groupByDay(events, from, 3);

    expect(days).toHaveLength(3);
    expect(days[0]?.events.map((e) => e.summary)).toEqual(["Holiday", "Dentist"]);
    expect(days[1]?.events.map((e) => e.summary)).toEqual(["Holiday"]);
    // The all-day event ends at midnight on the 9th, so it isn't on the 9th.
    expect(days[2]?.events).toEqual([]);
  });

  it("skips events without dates", () => {
    expect(toAgendaEvent("calendar.a", { summary: "x", start: {}, end: {} })).toBeNull();
  });
});
