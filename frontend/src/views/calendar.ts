import { mdiCalendarMonth, mdiChevronLeft, mdiChevronRight, mdiClose, mdiMapMarkerOutline, mdiPlus } from "@mdi/js";
import { LitElement, css, html, nothing, type PropertyValues } from "lit";

import {
  createEvent,
  dayKey,
  defaultTimes,
  groupByDay,
  isoDate,
  monthGrid,
  sameDay,
  toAgendaEvent,
  type AgendaEvent,
  type NewEvent,
} from "../lib/calendar";
import { define } from "../lib/define";
import { friendlyName } from "../lib/entities";
import { clock } from "../lib/format";
import { icon } from "../lib/icons";
import type { CalendarEvent, HomeAssistant, PanelConfig } from "../lib/types";
import { theme, views } from "../styles";

const REFRESH_MS = 15 * 60_000;
const COLOURS = ["#38e1ff", "#ffb547", "#b78cff", "#3df5a0", "#ff7eb6", "#f4f1a6"];
const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const SHOWN_PER_DAY = 3;
const SWIPE_PX = 60;
/** CalendarEntityFeature.CREATE_EVENT */
const CAN_CREATE = 1;

export class HpCalendarView extends LitElement {
  static override properties = {
    hass: { attribute: false },
    config: { attribute: false },
    now: { attribute: false },
    _month: { state: true },
    _selected: { state: true },
    _events: { state: true },
    _failed: { state: true },
    _form: { state: true },
    _formError: { state: true },
    _saving: { state: true },
  };

  declare hass: HomeAssistant;
  declare config: PanelConfig;
  declare now: Date;
  /** The 1st of the month on show. */
  declare _month: Date;
  declare _selected: Date;
  declare _events?: AgendaEvent[];
  declare _failed: string[];
  declare _form?: NewEvent;
  declare _formError?: string;
  declare _saving: boolean;

  private _timer?: number;
  private _key = "";
  private _request = 0;
  private _touchX?: number;

  constructor() {
    super();
    this.now = new Date();
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    this._selected = today;
    this._month = new Date(today.getFullYear(), today.getMonth(), 1);
    this._failed = [];
    this._saving = false;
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
    if (!changed.has("config") && !changed.has("hass") && !changed.has("_month")) return;
    const key = `${this.config.calendar_entities.join(",")}|${isoDate(this._month)}`;
    if (this.hass && key !== this._key) {
      this._key = key;
      void this._load();
    }
  }

  private _grid(): Date[] {
    return monthGrid(this._month.getFullYear(), this._month.getMonth());
  }

  private async _load(): Promise<void> {
    const ids = this.config.calendar_entities;
    if (ids.length === 0) {
      this._events = [];
      return;
    }
    const days = this._grid();
    const start = days[0]!;
    const end = new Date(days[days.length - 1]!);
    end.setDate(end.getDate() + 1);
    const query = `start=${encodeURIComponent(start.toISOString())}&end=${encodeURIComponent(end.toISOString())}`;
    const request = ++this._request;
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
    // A later month may have been asked for while this one loaded.
    if (request !== this._request) return;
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

  /** The panel's calendars that accept new events. */
  private _writable(): string[] {
    return this.config.calendar_entities.filter((id) => {
      const features = this.hass.states[id]?.attributes["supported_features"];
      return typeof features === "number" && (features & CAN_CREATE) !== 0;
    });
  }

  private _showMonth(year: number, month: number): void {
    const target = new Date(year, month, 1);
    if (target.getTime() === this._month.getTime()) return;
    this._month = target;
    this._events = undefined;
  }

  private _shift(months: number): void {
    this._showMonth(this._month.getFullYear(), this._month.getMonth() + months);
  }

  private _today(): void {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    this._select(today);
  }

  private _select(day: Date): void {
    this._selected = day;
    this._showMonth(day.getFullYear(), day.getMonth());
  }

  private _openForm(day: Date): void {
    const writable = this._writable();
    const times = defaultTimes(day, new Date());
    this._formError = undefined;
    this._form = {
      calendar: writable[0] ?? "",
      summary: "",
      allDay: false,
      startDate: isoDate(day),
      startTime: times.start,
      endDate: isoDate(day),
      endTime: times.end,
      location: "",
      description: "",
    };
  }

  private _edit(change: Partial<NewEvent>): void {
    if (!this._form) return;
    const form = { ...this._form, ...change };
    // Keep the end date from falling behind a moved start date.
    if (change.startDate && form.endDate < change.startDate) form.endDate = change.startDate;
    this._form = form;
  }

  private async _save(): Promise<void> {
    if (!this._form || this._saving) return;
    const result = createEvent(this._form);
    if (!result.ok) {
      this._formError = result.error;
      return;
    }
    this._saving = true;
    this._formError = undefined;
    try {
      await this.hass.callService("calendar", "create_event", result.data, { entity_id: result.entityId });
      const [year = 0, month = 1, day = 1] = this._form.startDate.split("-").map(Number);
      this._form = undefined;
      this._select(new Date(year, month - 1, day));
      await this._load();
    } catch (err) {
      const message = err && typeof err === "object" && "message" in err ? String(err.message) : "";
      this._formError = message || "The calendar refused that event";
    } finally {
      this._saving = false;
    }
  }

  private _touchStart(ev: TouchEvent): void {
    this._touchX = ev.touches[0]?.clientX;
  }

  private _touchEnd(ev: TouchEvent): void {
    const start = this._touchX;
    const end = ev.changedTouches[0]?.clientX;
    this._touchX = undefined;
    if (start === undefined || end === undefined) return;
    if (Math.abs(end - start) >= SWIPE_PX) this._shift(end < start ? 1 : -1);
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

  private _time(event: AgendaEvent, day: Date): string {
    const zone = this.hass.config.time_zone;
    if (event.allDay) return "All day";
    const startsToday = sameDay(event.start, day);
    const endsToday = sameDay(new Date(event.end.getTime() - 1), day);
    if (startsToday && endsToday) return `${clock(event.start, zone)} – ${clock(event.end, zone)}`;
    if (startsToday) return `From ${clock(event.start, zone)}`;
    if (endsToday) return `Until ${clock(event.end, zone)}`;
    return "All day";
  }

  private _cell(day: Date, events: AgendaEvent[]) {
    const zone = this.hass.config.time_zone;
    const outside = day.getMonth() !== this._month.getMonth();
    const today = sameDay(day, this.now);
    const selected = sameDay(day, this._selected);
    const extra = events.length - SHOWN_PER_DAY;
    const label = day.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
    return html`<button
      class="cell ${outside ? "outside" : ""} ${today ? "today" : ""} ${selected ? "selected" : ""}"
      aria-label="${label}, ${events.length} ${events.length === 1 ? "event" : "events"}"
      aria-pressed=${selected ? "true" : "false"}
      @click=${() => this._select(day)}
      @dblclick=${() => this._writable().length && this._openForm(day)}
    >
      <span class="date">${day.getDate()}</span>
      <span class="pills">
        ${events.slice(0, SHOWN_PER_DAY).map(
          (event) => html`<span class="pill ${event.allDay ? "allday" : ""}" style="--c:${this._colour(event.calendar)}">
            ${event.allDay || !sameDay(event.start, day) ? nothing : html`<span class="pill-time">${clock(event.start, zone)}</span>`}
            <span class="ellipsis">${event.summary}</span>
          </span>`,
        )}
        ${extra > 0 ? html`<span class="more">+${extra} more</span>` : nothing}
      </span>
    </button>`;
  }

  private _dayPanel(events: AgendaEvent[]) {
    const writable = this._writable();
    const past = (event: AgendaEvent) => !event.allDay && event.end < this.now;
    const heading = sameDay(this._selected, this.now)
      ? "Today"
      : this._selected.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
    return html`<section class="panel card day-panel">
      <div class="row">
        <h3 class="heading">${heading}</h3>
        <span class="spacer"></span>
        ${writable.length
          ? html`<button class="btn round" aria-label="Add an event on this day" @click=${() => this._openForm(this._selected)}>
              ${icon(mdiPlus, 20)}
            </button>`
          : nothing}
      </div>
      ${!this._events
        ? html`<p class="empty">Loading…</p>`
        : events.length === 0
          ? html`<p class="empty">Nothing planned.</p>`
          : html`<div class="list">
              ${events.map(
                (event) => html`<div class="event ${past(event) ? "past" : ""}" style="--c:${this._colour(event.calendar)}">
                  <span class="time small">${this._time(event, this._selected)}</span>
                  <div class="grow">
                    <p class="title">${event.summary}</p>
                    ${event.location
                      ? html`<p class="muted tiny where">${icon(mdiMapMarkerOutline, 13)} <span>${event.location}</span></p>`
                      : nothing}
                    ${this.config.calendar_entities.length > 1
                      ? html`<p class="tiny" style="color:var(--c)">${this._calendarName(event.calendar)}</p>`
                      : nothing}
                  </div>
                </div>`,
              )}
            </div>`}
    </section>`;
  }

  private _dialog(form: NewEvent) {
    const writable = this._writable();
    const value = (ev: Event) => (ev.target as HTMLInputElement).value;
    const close = () => {
      this._form = undefined;
    };
    return html`<div class="backdrop" @click=${(ev: Event) => ev.target === ev.currentTarget && close()}>
      <form
        class="panel dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="new-event"
        @submit=${(ev: Event) => {
          ev.preventDefault();
          void this._save();
        }}
        @keydown=${(ev: KeyboardEvent) => ev.key === "Escape" && close()}
      >
        <div class="row">
          <h2 class="heading" id="new-event">New event</h2>
          <span class="spacer"></span>
          <button type="button" class="btn round" aria-label="Close" @click=${close}>${icon(mdiClose, 18)}</button>
        </div>
        <label class="field">
          <span class="label">Title</span>
          <input type="text" autofocus .value=${form.summary} @input=${(ev: Event) => this._edit({ summary: value(ev) })} />
        </label>
        ${writable.length > 1
          ? html`<label class="field">
              <span class="label">Calendar</span>
              <select @change=${(ev: Event) => this._edit({ calendar: value(ev) })}>
                ${writable.map((id) => html`<option value=${id} ?selected=${id === form.calendar}>${this._calendarName(id)}</option>`)}
              </select>
            </label>`
          : nothing}
        <label class="toggle">
          <input type="checkbox" .checked=${form.allDay} @change=${(ev: Event) => this._edit({ allDay: (ev.target as HTMLInputElement).checked })} />
          <span>All day</span>
        </label>
        <div class="pair">
          <label class="field">
            <span class="label">Starts</span>
            <input type="date" .value=${form.startDate} @change=${(ev: Event) => this._edit({ startDate: value(ev) })} />
          </label>
          ${form.allDay
            ? nothing
            : html`<label class="field">
                <span class="label">At</span>
                <input type="time" step="300" .value=${form.startTime} @change=${(ev: Event) => this._edit({ startTime: value(ev) })} />
              </label>`}
        </div>
        <div class="pair">
          <label class="field">
            <span class="label">Ends</span>
            <input type="date" .value=${form.endDate} min=${form.startDate} @change=${(ev: Event) => this._edit({ endDate: value(ev) })} />
          </label>
          ${form.allDay
            ? nothing
            : html`<label class="field">
                <span class="label">At</span>
                <input type="time" step="300" .value=${form.endTime} @change=${(ev: Event) => this._edit({ endTime: value(ev) })} />
              </label>`}
        </div>
        <label class="field">
          <span class="label">Location</span>
          <input type="text" .value=${form.location} @input=${(ev: Event) => this._edit({ location: value(ev) })} />
        </label>
        <label class="field">
          <span class="label">Notes</span>
          <textarea rows="3" .value=${form.description} @input=${(ev: Event) => this._edit({ description: value(ev) })}></textarea>
        </label>
        ${this._formError ? html`<p class="small red">${this._formError}</p>` : nothing}
        <div class="row">
          <span class="spacer"></span>
          <button type="button" class="btn" @click=${close}>Cancel</button>
          <button type="submit" class="btn on" ?disabled=${this._saving}>${this._saving ? "Saving…" : "Add event"}</button>
        </div>
      </form>
    </div>`;
  }

  protected override render() {
    if (this.config.calendar_entities.length === 0) return this._setup();
    const zone = this.hass.config.time_zone;
    const grid = this._grid();
    const days = this._events ? groupByDay(this._events, grid[0]!, grid.length, zone) : [];
    const byKey = new Map(days.map((day) => [day.key, day.events]));
    const eventsOn = (day: Date) => byKey.get(dayKey(day, zone)) ?? [];
    const title = this._month.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
    const writable = this._writable();
    return html`
      <section class="panel card header">
        <div class="row">
          <span class="cyan">${icon(mdiCalendarMonth, 26)}</span>
          <h2 class="heading month">${title}</h2>
          <div class="nav">
            <button class="btn round" aria-label="Previous month" @click=${() => this._shift(-1)}>${icon(mdiChevronLeft, 20)}</button>
            <button class="btn" @click=${() => this._today()}>Today</button>
            <button class="btn round" aria-label="Next month" @click=${() => this._shift(1)}>${icon(mdiChevronRight, 20)}</button>
          </div>
          <span class="spacer"></span>
          ${this.config.calendar_entities.map(
            (id) => html`<span class="chip" style="color:${this._colour(id)};border-color:${this._colour(id)}">${this._calendarName(id)}</span>`,
          )}
          ${writable.length
            ? html`<button class="btn on" @click=${() => this._openForm(this._selected)}>${icon(mdiPlus, 18)} Add event</button>`
            : nothing}
        </div>
        ${this._failed.length
          ? html`<p class="small amber">Couldn't load ${this._failed.map((id) => this._calendarName(id)).join(", ")}.</p>`
          : nothing}
      </section>
      <div class="layout">
        <section
          class="panel month-card ${this._events ? "" : "loading"}"
          @touchstart=${(ev: TouchEvent) => this._touchStart(ev)}
          @touchend=${(ev: TouchEvent) => this._touchEnd(ev)}
        >
          <div class="weekdays">${WEEKDAYS.map((day) => html`<span class="label">${day}</span>`)}</div>
          <div class="cells">${grid.map((day) => this._cell(day, eventsOn(day)))}</div>
        </section>
        ${this._dayPanel(eventsOn(this._selected))}
      </div>
      ${this._form ? this._dialog(this._form) : nothing}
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
      .header .row {
        flex-wrap: wrap;
      }
      .month {
        min-width: 210px;
      }
      .nav {
        display: flex;
        gap: 6px;
      }
      .layout {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 360px;
        gap: 14px;
        align-items: start;
      }
      @media (max-width: 1100px) {
        .layout {
          grid-template-columns: minmax(0, 1fr);
        }
      }
      .month-card {
        padding: 12px;
        transition: opacity 0.2s;
      }
      .month-card.loading {
        opacity: 0.55;
      }
      .weekdays,
      .cells {
        display: grid;
        grid-template-columns: repeat(7, minmax(0, 1fr));
        gap: 6px;
      }
      .weekdays {
        padding: 0 4px 8px;
      }
      .cell {
        all: unset;
        box-sizing: border-box;
        cursor: pointer;
        min-height: 118px;
        padding: 8px;
        border-radius: 10px;
        border: 1px solid var(--hp-line-soft);
        background: rgba(7, 16, 28, 0.55);
        display: flex;
        flex-direction: column;
        gap: 6px;
        min-width: 0;
        transition: border-color 0.15s, background 0.15s;
      }
      .cell:hover {
        background: rgba(56, 225, 255, 0.06);
      }
      .cell:focus-visible {
        outline: 2px solid var(--hp-cyan);
      }
      .cell.outside {
        opacity: 0.4;
      }
      .cell.selected {
        border-color: rgba(56, 225, 255, 0.75);
        box-shadow: 0 0 16px rgba(56, 225, 255, 0.22);
      }
      .date {
        font-family: var(--hp-display);
        font-weight: 600;
        font-size: 16px;
        width: 28px;
        height: 28px;
        display: grid;
        place-items: center;
        border-radius: 50%;
      }
      .cell.today .date {
        background: var(--hp-cyan);
        color: #04080f;
        box-shadow: 0 0 12px rgba(56, 225, 255, 0.7);
      }
      .pills {
        display: flex;
        flex-direction: column;
        gap: 3px;
        min-width: 0;
      }
      .pill {
        display: flex;
        gap: 5px;
        align-items: center;
        font-size: 11.5px;
        line-height: 1.5;
        padding: 0 6px;
        border-radius: 5px;
        border-left: 3px solid var(--c);
        background: rgba(56, 225, 255, 0.05);
        min-width: 0;
      }
      .pill.allday {
        background: color-mix(in srgb, var(--c) 22%, transparent);
      }
      .pill-time {
        color: var(--c);
        flex: none;
      }
      .more {
        font-size: 11px;
        color: var(--hp-muted);
        padding-left: 6px;
      }
      @media (max-width: 700px) {
        .cell {
          min-height: 64px;
          padding: 4px;
        }
        .pill-time,
        .pill .ellipsis {
          display: none;
        }
        .pills {
          flex-direction: row;
          flex-wrap: wrap;
        }
        .pill {
          width: 8px;
          height: 8px;
          padding: 0;
          border: none;
          border-radius: 50%;
          background: var(--c);
        }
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
        width: 92px;
        flex: none;
        color: var(--c);
      }
      .title {
        font-weight: 600;
        font-size: 14px;
      }
      .where {
        display: flex;
        gap: 4px;
        align-items: flex-start;
        margin-top: 2px;
      }
      .backdrop {
        position: fixed;
        inset: 0;
        z-index: 10;
        background: rgba(2, 6, 12, 0.7);
        backdrop-filter: blur(4px);
        display: grid;
        place-items: center;
        padding: 16px;
      }
      .dialog {
        width: min(460px, 100%);
        max-height: calc(100vh - 32px);
        overflow-y: auto;
        padding: 18px;
        display: flex;
        flex-direction: column;
        gap: 12px;
        background: #0a1726;
        box-shadow: 0 0 40px rgba(56, 225, 255, 0.2);
      }
      .field {
        display: flex;
        flex-direction: column;
        gap: 4px;
        min-width: 0;
        flex: 1;
      }
      .pair {
        display: flex;
        gap: 10px;
      }
      .toggle {
        display: flex;
        gap: 8px;
        align-items: center;
        font-size: 14px;
      }
      .toggle input {
        width: 18px;
        height: 18px;
        accent-color: var(--hp-cyan);
      }
      input[type="text"],
      input[type="date"],
      input[type="time"],
      select,
      textarea {
        box-sizing: border-box;
        min-height: 40px;
        width: 100%;
        padding: 8px 10px;
        border-radius: 10px;
        border: 1px solid rgba(56, 225, 255, 0.35);
        background: rgba(56, 225, 255, 0.06);
        color: inherit;
        font: inherit;
        font-size: 14px;
        color-scheme: dark;
      }
      textarea {
        resize: vertical;
      }
      option {
        background: #0b1622;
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
