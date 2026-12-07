import { describe, expect, it } from "vitest";

import { createEvent, defaultTimes, groupByDay, isoDate, monthGrid, toAgendaEvent, type NewEvent } from "../src/lib/calendar";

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

describe("month view", () => {
  it("builds six Monday-first weeks around the month", () => {
    const days = monthGrid(2026, 11);
    expect(days).toHaveLength(42);
    // 1 December 2026 is a Tuesday, so the grid starts on Monday 30 November.
    expect(isoDate(days[0]!)).toBe("2026-11-30");
    expect(isoDate(days[1]!)).toBe("2026-12-01");
    expect(days[0]!.getDay()).toBe(1);
  });

  it("starts on the 1st when the month begins on a Monday", () => {
    expect(isoDate(monthGrid(2027, 1)[0]!)).toBe("2027-02-01");
  });
});

describe("createEvent", () => {
  const base: NewEvent = {
    calendar: "calendar.home",
    summary: " Dentist ",
    allDay: false,
    startDate: "2026-12-09",
    startTime: "14:00",
    endDate: "",
    endTime: "15:00",
    location: "",
    description: "",
  };

  it("builds timed events", () => {
    expect(createEvent(base)).toEqual({
      ok: true,
      entityId: "calendar.home",
      data: { summary: "Dentist", start_date_time: "2026-12-09 14:00:00", end_date_time: "2026-12-09 15:00:00" },
    });
  });

  it("makes an all-day end date exclusive, across months too", () => {
    const result = createEvent({ ...base, allDay: true, endDate: "2026-12-31", location: "Home" });
    expect(result).toEqual({
      ok: true,
      entityId: "calendar.home",
      data: { summary: "Dentist", start_date: "2026-12-09", end_date: "2027-01-01", location: "Home" },
    });
  });

  it("refuses bad input", () => {
    expect(createEvent({ ...base, summary: " " })).toMatchObject({ ok: false });
    expect(createEvent({ ...base, endTime: "13:00" })).toMatchObject({ ok: false });
    expect(createEvent({ ...base, calendar: "" })).toMatchObject({ ok: false });
    expect(createEvent({ ...base, allDay: true, endDate: "2026-12-01" })).toMatchObject({ ok: false });
  });

  it("suggests the next hour today and 9am otherwise", () => {
    const now = new Date(2026, 11, 7, 14, 20);
    expect(defaultTimes(now, now)).toEqual({ start: "15:00", end: "16:00" });
    expect(defaultTimes(new Date(2026, 11, 9), now)).toEqual({ start: "09:00", end: "10:00" });
  });
});
