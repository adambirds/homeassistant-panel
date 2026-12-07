import { mdiCalendarMonth, mdiMapMarkerOutline } from "@mdi/js";
import { LitElement, css, html, nothing, type PropertyValues } from "lit";

import { groupByDay, toAgendaEvent, type AgendaEvent } from "../lib/calendar";
import { friendlyName } from "../lib/entities";
import { clock, dayHeading } from "../lib/format";
import { icon } from "../lib/icons";
import type { CalendarEvent, HomeAssistant, PanelConfig } from "../lib/types";
import { theme, views } from "../styles";
import { define } from "../lib/define";

const DAYS = 14;
const REFRESH_MS = 15 * 60_000;
const COLOURS = ["#38e1ff", "#ffb547", "#b78cff", "#3df5a0", "#ff7eb6", "#f4f1a6"];

export class HpCalendarView extends LitElement {
  static override properties = {
    hass: { attribute: false },
    config: { attribute: false },
    now: { attribute: false },
    _events: { state: true },
    _failed: { state: true },
  };

  declare hass: HomeAssistant;
  declare config: PanelConfig;
  declare now: Date;
  declare _events?: AgendaEvent[];
  declare _failed: string[];

  private _timer?: number;
  private _key = "";

  constructor() {
    super();
    this.now = new Date();
    this._failed = [];
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this._timer = window.setInterval(() => void this._load(), REFRESH_MS);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    window.clearInterval(this._timer);
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (!changed.has("config") && !changed.has("hass")) return;
    const key = this.config.calendar_entities.join(",");
    if (this.hass && key !== this._key) {
      this._key = key;
      void this._load();
    }
  }

  private async _load(): Promise<void> {
    const ids = this.config.calendar_entities;
    if (ids.length === 0) {
      this._events = [];
      return;
    }
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    const end = new Date(start);
    end.setDate(start.getDate() + DAYS);
    const query = `start=${encodeURIComponent(start.toISOString())}&end=${encodeURIComponent(end.toISOString())}`;
    const failed: string[] = [];
    const lists = await Promise.all(
      ids.map(async (id) => {
        try {
          const events = await this.hass.callApi<CalendarEvent[]>("GET", `calendars/${id}?${query}`);
          return events.map((event) => toAgendaEvent(id, event)).filter((event): event is AgendaEvent => event !== null);
        } catch (err) {
          console.warn(`home-panel: calendar ${id}`, err);
          failed.push(id);
          return [];
        }
      }),
    );
    this._events = lists.flat();
    this._failed = failed;
  }

  private _colour(calendar: string): string {
    const index = this.config.calendar_entities.indexOf(calendar);
    return COLOURS[(index < 0 ? 0 : index) % COLOURS.length] ?? COLOURS[0]!;
  }

  private _calendarName(id: string): string {
    const entity = this.hass.states[id];
    return entity ? friendlyName(entity) : id;
  }

  private _setup() {
    return html`<section class="panel empty-card">
      <p class="row"><span class="cyan">${icon(mdiCalendarMonth, 26)}</span><b>Connect your iCloud calendar</b></p>
      <ol>
        <li>Create an app-specific password at account.apple.com → Sign-In and Security → App-Specific Passwords.</li>
        <li>In Home Assistant go to Settings → Devices & services → Add integration → <b>CalDAV</b>.</li>
        <li>Use the URL <b>https://caldav.icloud.com</b>, your Apple ID and the app-specific password.</li>
        <li>Open Home Panel's settings (Configure → Entities) and pick the calendars to show.</li>
      </ol>
    </section>`;
  }

  private _event(event: AgendaEvent, day: Date) {
    const zone = this.hass.config.time_zone;
    const startsToday = event.start.toDateString() === day.toDateString();
    const time = event.allDay
      ? "All day"
      : startsToday
        ? `${clock(event.start, zone)} – ${clock(event.end, zone)}`
        : `Until ${clock(event.end, zone)}`;
    const past = !event.allDay && event.end < this.now;
    return html`<div class="event ${past ? "past" : ""}" style="--c:${this._colour(event.calendar)}">
      <span class="time small">${time}</span>
      <div class="grow">
        <p class="title">${event.summary}</p>
        ${event.location ? html`<p class="muted tiny row">${icon(mdiMapMarkerOutline, 13)} <span class="ellipsis">${event.location}</span></p>` : nothing}
      </div>
    </div>`;
  }

  protected override render() {
    if (this.config.calendar_entities.length === 0) return this._setup();
    const zone = this.hass.config.time_zone;
    const days = this._events ? groupByDay(this._events, this.now, DAYS, zone) : [];
    const busy = days.filter((day) => day.events.length > 0);
    return html`
      <section class="panel card">
        <div class="row">
          <span class="cyan">${icon(mdiCalendarMonth, 26)}</span>
          <h2 class="heading">Calendar</h2>
          <span class="spacer"></span>
          ${this.config.calendar_entities.map(
            (id) => html`<span class="chip" style="color:${this._colour(id)};border-color:${this._colour(id)}">${this._calendarName(id)}</span>`,
          )}
        </div>
        ${this._failed.length
          ? html`<p class="small amber">Couldn't load ${this._failed.map((id) => this._calendarName(id)).join(", ")}.</p>`
          : nothing}
      </section>
      ${!this._events
        ? html`<section class="panel empty-card">Loading…</section>`
        : busy.length === 0
          ? html`<section class="panel empty-card">Nothing in the next ${DAYS} days.</section>`
          : html`<div class="days">
              ${busy.map((day) => {
                const heading = dayHeading(day.date, this.now, zone);
                return html`<section class="panel card day ${heading === "Today" ? "today" : ""}">
                  <h3 class="heading small-heading">${heading}</h3>
                  <div class="list">${day.events.map((event) => this._event(event, day.date))}</div>
                </section>`;
              })}
            </div>`}
    `;
  }

  static override styles = [
    theme,
    views,
    css`
      .grow {
        flex: 1;
        min-width: 0;
      }
      .row {
        flex-wrap: wrap;
      }
      .days {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
        gap: 14px;
        align-items: start;
      }
      .day.today {
        border-color: rgba(56, 225, 255, 0.6);
        box-shadow: 0 0 22px rgba(56, 225, 255, 0.18);
      }
      .small-heading {
        font-size: 15px;
      }
      .event {
        display: flex;
        gap: 12px;
        padding: 10px 12px;
        border-radius: 10px;
        border: 1px solid var(--hp-line-soft);
        border-left: 3px solid var(--c);
        background: rgba(7, 16, 28, 0.6);
      }
      .event.past {
        opacity: 0.5;
      }
      .time {
        width: 96px;
        flex: none;
        color: var(--c);
      }
      .title {
        font-weight: 600;
        font-size: 14px;
      }
    `,
  ];
}

define("hp-calendar-view", HpCalendarView);

declare global {
  interface HTMLElementTagNameMap {
    "hp-calendar-view": HpCalendarView;
  }
}
