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

/** A local date as YYYY-MM-DD. */
export function isoDate(date: Date): string {
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function sameDay(a: Date, b: Date): boolean {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

/**
 * The six weeks shown for a month, Monday first: 42 local midnights starting
 * on the Monday on or before the 1st.
 */
export function monthGrid(year: number, month: number): Date[] {
  const first = new Date(year, month, 1);
  const back = (first.getDay() + 6) % 7;
  return Array.from({ length: 42 }, (_, index) => new Date(year, month, 1 - back + index));
}

export interface NewEvent {
  calendar: string;
  summary: string;
  allDay: boolean;
  startDate: string;
  startTime: string;
  endDate: string;
  endTime: string;
  location: string;
  description: string;
}

export type CreateEvent =
  | { ok: true; entityId: string; data: Record<string, string> }
  | { ok: false; error: string };

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const TIME = /^\d{2}:\d{2}$/;

function nextDay(value: string): string {
  const [year, month, day] = value.split("-").map(Number);
  return isoDate(new Date(year ?? 0, (month ?? 1) - 1, (day ?? 1) + 1));
}

/**
 * Turn the add-event form into calendar.create_event data. Times are local to
 * Home Assistant; an all-day event's end date is exclusive, as HA expects.
 */
export function createEvent(form: NewEvent): CreateEvent {
  const summary = form.summary.trim();
  if (!summary) return { ok: false, error: "Give the event a title" };
  if (!form.calendar) return { ok: false, error: "Pick a calendar" };
  const endDate = form.endDate || form.startDate;
  if (!DATE.test(form.startDate) || !DATE.test(endDate)) return { ok: false, error: "Pick a date" };
  const data: Record<string, string> = { summary };
  if (form.allDay) {
    if (endDate < form.startDate) return { ok: false, error: "The end date is before the start" };
    data["start_date"] = form.startDate;
    data["end_date"] = nextDay(endDate);
  } else {
    if (!TIME.test(form.startTime) || !TIME.test(form.endTime)) return { ok: false, error: "Pick a start and end time" };
    const start = `${form.startDate} ${form.startTime}:00`;
    const end = `${endDate} ${form.endTime}:00`;
    if (end <= start) return { ok: false, error: "The event must end after it starts" };
    data["start_date_time"] = start;
    data["end_date_time"] = end;
  }
  if (form.location.trim()) data["location"] = form.location.trim();
  if (form.description.trim()) data["description"] = form.description.trim();
  return { ok: true, entityId: form.calendar, data };
}

/** Sensible times for a new event on `day`: the next hour if it's today, else 09:00. */
export function defaultTimes(day: Date, now: Date): { start: string; end: string } {
  const hour = sameDay(day, now) ? Math.min(now.getHours() + 1, 23) : 9;
  const pad = (value: number) => String(value).padStart(2, "0");
  return { start: `${pad(hour)}:00`, end: hour === 23 ? "23:59" : `${pad(hour + 1)}:00` };
}
