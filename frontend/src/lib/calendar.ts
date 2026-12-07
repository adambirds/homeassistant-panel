/** Calendar events grouped into days. */
import type { CalendarEvent } from "./types";

export interface AgendaEvent {
  calendar: string;
  summary: string;
  location: string | null;
  start: Date;
  end: Date;
  allDay: boolean;
}

export interface AgendaDay {
  key: string;
  date: Date;
  events: AgendaEvent[];
}

/** A YYYY-MM-DD key for the day a time falls on in a time zone. */
export function dayKey(date: Date, timeZone?: string): string {
  return date.toLocaleDateString("en-CA", { timeZone });
}

/** All-day events use a plain date; parse it as local midnight, not UTC. */
function parseDate(value: { dateTime?: string; date?: string }): Date | null {
  if (value.dateTime) return new Date(value.dateTime);
  if (value.date) {
    const [year, month, day] = value.date.split("-").map(Number);
    if (year && month && day) return new Date(year, month - 1, day);
  }
  return null;
}

export function toAgendaEvent(calendar: string, event: CalendarEvent): AgendaEvent | null {
  const start = parseDate(event.start);
  const end = parseDate(event.end);
  if (!start || !end) return null;
  return {
    calendar,
    summary: event.summary || "Busy",
    location: event.location || null,
    start,
    end,
    allDay: event.start.dateTime === undefined,
  };
}

/**
 * Group events by day, soonest first. Events lasting several days are listed
 * on every day they cover, from `from` onwards; all-day events come first.
 */
export function groupByDay(
  events: AgendaEvent[],
  from: Date,
  days: number,
  timeZone?: string,
): AgendaDay[] {
  const byDay = new Map<string, AgendaDay>();
  const first = new Date(from);
  first.setHours(0, 0, 0, 0);
  for (let offset = 0; offset < days; offset += 1) {
    const date = new Date(first);
    date.setDate(first.getDate() + offset);
    const key = dayKey(date, timeZone);
    byDay.set(key, { key, date, events: [] });
  }
  for (const event of events) {
    if (event.end <= from) continue;
    const cursor = new Date(Math.max(event.start.getTime(), first.getTime()));
    // An event ending at midnight doesn't cover the next day.
    const last = new Date(event.end.getTime() - 1);
    for (let guard = 0; cursor <= last && guard < days; guard += 1) {
      byDay.get(dayKey(cursor, timeZone))?.events.push(event);
      cursor.setDate(cursor.getDate() + 1);
      cursor.setHours(0, 0, 0, 0);
    }
  }
  for (const day of byDay.values()) {
    day.events.sort(
      (a, b) => Number(b.allDay) - Number(a.allDay) || a.start.getTime() - b.start.getTime(),
    );
  }
  return [...byDay.values()];
}
