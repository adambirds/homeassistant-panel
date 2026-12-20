import {
  mdiCarDoor,
  mdiCarInfo,
  mdiCarWindshieldOutline,
  mdiClipboardPulseOutline,
  mdiEngine,
  mdiGasStation,
  mdiLock,
  mdiLockOpenVariant,
  mdiMapMarkerOutline,
  mdiRefresh,
  mdiSpeedometer,
} from "@mdi/js";
import { LitElement, css, html, nothing } from "lit";

import "../components/car-diagram";
import "../components/car-map";
import {
  type Car,
  carCallouts,
  lockState,
  miles,
  openNow,
  readCars,
  value,
  whereLabel,
  whereabouts,
} from "../lib/car";
import { define } from "../lib/define";
import { isAvailable, moreInfo } from "../lib/entities";
import { relativeTime } from "../lib/format";
import { icon } from "../lib/icons";
import type { HomeAssistant } from "../lib/types";
import { theme, views } from "../styles";

const CONFIRM_MS = 4_000;

function round(n: number | null): string {
  return n === null ? "–" : Math.round(n).toLocaleString("en-GB");
}

export class HpCarView extends LitElement {
  static override properties = {
    hass: { attribute: false },
    now: { attribute: false },
    _confirm: { state: true },
    _busy: { state: true },
    _message: { state: true },
    _error: { state: true },
  };

  declare hass: HomeAssistant;
  declare now: Date;
  /** The action waiting for a second tap, as "<deviceId>:<action>". */
  declare _confirm: string | null;
  declare _busy: boolean;
  declare _message: string | null;
  declare _error: string | null;

  private _confirmTimer?: number;

  constructor() {
    super();
    this.now = new Date();
    this._confirm = null;
    this._busy = false;
    this._message = null;
    this._error = null;
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    window.clearTimeout(this._confirmTimer);
  }

  /** True on the second tap; the first arms the button for a few seconds. */
  private _armed(key: string): boolean {
    if (this._confirm === key) {
      this._confirm = null;
      return true;
    }
    this._confirm = key;
    window.clearTimeout(this._confirmTimer);
    this._confirmTimer = window.setTimeout(() => (this._confirm = null), CONFIRM_MS);
    return false;
  }

  private async _run(action: () => Promise<unknown>, sent: string, failure: string): Promise<void> {
    this._busy = true;
    this._error = null;
    this._message = null;
    try {
      await action();
      this._message = sent;
    } catch (err) {
      const message = err instanceof Error ? err.message : (err as { message?: string })?.message;
      this._error = message ? `${failure}: ${message}` : failure;
    } finally {
      this._busy = false;
    }
  }

  private _lock(car: Car): void {
    const lock = car.lock;
    if (!lock) return;
    const locked = lockState(car) === "locked";
    // Unlocking from a wall panel needs a second tap; locking doesn't.
    if (locked && !this._armed(`${car.deviceId}:unlock`)) return;
    void this._run(
      () => this.hass.callService("lock", locked ? "unlock" : "lock", {}, { entity_id: lock.entity_id }),
      locked ? "Unlock sent. The car can take up to a minute to answer." : "Lock sent. The car can take up to a minute to answer.",
      locked ? "The car didn't unlock" : "The car didn't lock",
    );
  }

  private _refresh(car: Car): void {
    const button = car.refresh;
    if (!button) return;
    void this._run(
      () => this.hass.callService("button", "press", {}, { entity_id: button.entity_id }),
      "Asked the car for fresh data. It wakes the car, so it can take a minute or two.",
      "Couldn't reach the car",
    );
  }

  private _closeWindows(car: Car): void {
    const button = car.closeWindows;
    if (!button) return;
    void this._run(
      () => this.hass.callService("button", "press", {}, { entity_id: button.entity_id }),
      "Asked the car to close its windows.",
      "The car didn't close its windows",
    );
  }

  private _hero(car: Car) {
    const lock = lockState(car);
    const running = car.engine?.state === "on";
    const fuel = value(car.fuel);
    const range = miles(car.range);
    const updated = isAvailable(car.updatedAt) ? relativeTime(car.updatedAt.state, this.now) : null;
    const confirmingUnlock = this._confirm === `${car.deviceId}:unlock`;
    const fuelLow = car.fuelLow?.state === "on" || (fuel !== null && fuel <= 15);
    return html`<section class="panel card hero">
      <div class="row">
        <span class="cyan">${icon(mdiCarInfo, 24)}</span>
        <h2 class="heading">${car.name}</h2>
        <span class="spacer"></span>
        ${running ? html`<span class="chip on">${icon(mdiEngine, 14)} Engine on</span>` : nothing}
        <span class="chip ${lock === "locked" ? "good" : lock === "unlocked" ? "warm" : ""}">
          ${icon(lock === "unlocked" ? mdiLockOpenVariant : mdiLock, 14)} ${lock === "locked" ? "Locked" : lock === "unlocked" ? "Unlocked" : "Lock unknown"}
        </span>
      </div>
      <hp-car-diagram
        .name=${car.name}
        .callouts=${carCallouts(car)}
        .locked=${lock === "locked" ? true : lock === "unlocked" ? false : null}
        ?running=${running}
      ></hp-car-diagram>
      <div class="facts">
        <button class="tile link" @click=${() => car.fuel && moreInfo(this, car.fuel.entity_id)}>
          <p class="label">${icon(mdiGasStation, 14)} Fuel</p>
          <p class="stat ${fuelLow ? "red" : ""}">${fuel === null ? "–" : `${Math.round(fuel)} %`}</p>
          <div class="meter ${fuelLow ? "bad" : fuel !== null && fuel <= 30 ? "warm" : ""}"><div style="width:${fuel ?? 0}%"></div></div>
        </button>
        <button class="tile link" @click=${() => car.range && moreInfo(this, car.range.entity_id)}>
          <p class="label">Range</p>
          <p class="stat">${round(range)} <span class="muted small">miles</span></p>
        </button>
        <button class="tile link" @click=${() => car.odometer && moreInfo(this, car.odometer.entity_id)}>
          <p class="label">${icon(mdiSpeedometer, 14)} Mileage</p>
          <p class="stat">${round(miles(car.odometer))} <span class="muted small">miles</span></p>
        </button>
      </div>
      <div class="actions">
        ${car.lock
          ? html`<button
              class="btn ${lock === "locked" ? (confirmingUnlock ? "warm on" : "") : "warm"}"
              ?disabled=${this._busy || !isAvailable(car.lock)}
              @click=${() => this._lock(car)}
            >
              ${icon(lock === "locked" ? mdiLockOpenVariant : mdiLock, 18)}
              ${lock === "locked" ? (confirmingUnlock ? "Tap again to unlock" : "Unlock") : "Lock"}
            </button>`
          : nothing}
        ${car.refresh
          ? html`<button class="btn" ?disabled=${this._busy} @click=${() => this._refresh(car)}>${icon(mdiRefresh, 18)} Refresh from car</button>`
          : nothing}
        <span class="spacer"></span>
        ${updated ? html`<span class="muted tiny">Car data from ${updated}</span>` : nothing}
      </div>
      ${this._message ? html`<p class="small cyan">${this._message}</p>` : nothing}
      ${this._error ? html`<p class="small red">${this._error}</p>` : nothing}
    </section>`;
  }

  private _location(car: Car) {
    const where = whereabouts(this.hass, car);
    if (!where) return nothing;
    const seen = car.locationUpdated;
    return html`<section class="panel card">
      <div class="row">
        <span class="cyan">${icon(mdiMapMarkerOutline, 24)}</span>
        <h2 class="heading">Location</h2>
        <span class="spacer"></span>
        <span class="chip ${where.zone === "Home" || where.fromHome < 0.1 ? "good" : ""}">${whereLabel(where)}</span>
      </div>
      <hp-car-map
        .latitude=${where.latitude}
        .longitude=${where.longitude}
        .homeLatitude=${this.hass.config.latitude}
        .homeLongitude=${this.hass.config.longitude}
      ></hp-car-map>
      <div class="row">
        ${isAvailable(seen) ? html`<span class="muted tiny">Position from ${relativeTime(seen.state, this.now)}</span>` : nothing}
        <span class="spacer"></span>
        <a class="btn" href=${`https://www.google.com/maps/search/?api=1&query=${where.latitude},${where.longitude}`} target="_blank" rel="noreferrer">Open in Maps</a>
      </div>
    </section>`;
  }

  private _openings(car: Car) {
    if (!car.openings.length) return nothing;
    const open = openNow(car);
    const windowsOpen = open.some((opening) => opening.spot.startsWith("window"));
    return html`<section class="panel card">
      <div class="row">
        <span class=${open.length ? "amber" : "green"}>${icon(mdiCarDoor, 24)}</span>
        <h2 class="heading">Doors & windows</h2>
        <span class="spacer"></span>
        <span class="chip ${open.length ? "warm" : "good"}">${open.length ? `${open.length} open` : "All closed"}</span>
      </div>
      ${open.length
        ? html`<div class="list">
            ${open.map(
              (opening) => html`<button class="item link" @click=${() => moreInfo(this, opening.entity.entity_id)}>
                <span class="amber">${icon(opening.spot.startsWith("window") ? mdiCarWindshieldOutline : mdiCarDoor, 18)}</span>
                <span class="grow">${opening.label}</span>
                <span class="muted tiny">open ${relativeTime(opening.entity.last_changed, this.now)}</span>
              </button>`,
            )}
          </div>`
        : html`<p class="empty">Every door, window, the boot and the bonnet are shut.</p>`}
      ${windowsOpen && car.closeWindows
        ? html`<button class="btn" ?disabled=${this._busy} @click=${() => this._closeWindows(car)}>Close all windows</button>`
        : nothing}
    </section>`;
  }

  private _economy(car: Car) {
    const rows: [string, typeof car.economyTotal][] = [
      ["Last drive", car.economyDrive],
      ["Since refuel", car.economyRefuel],
      ["Overall", car.economyTotal],
    ];
    const shown = rows.filter(([, entity]) => value(entity) !== null);
    if (!shown.length) return nothing;
    const mode = isAvailable(car.driveMode) ? car.driveMode.state : null;
    return html`<section class="panel card">
      <div class="row">
        <span class="green">${icon(mdiGasStation, 24)}</span>
        <h2 class="heading">Fuel economy</h2>
        <span class="spacer"></span>
        ${mode ? html`<span class="chip">${mode} mode</span>` : nothing}
      </div>
      <div class="facts">
        ${shown.map(
          ([label, entity]) => html`<button class="tile link" @click=${() => moreInfo(this, entity!.entity_id)}>
            <p class="label">${label}</p>
            <p class="stat">${value(entity)!.toFixed(1)} <span class="muted small">mpg</span></p>
          </button>`,
        )}
      </div>
    </section>`;
  }

  private _diagnostics(car: Car) {
    if (!car.diagnostics.length) return nothing;
    const issues = car.diagnostics.flatMap((group) => group.rows).filter((row) => row.status === "warn").length;
    return html`<section class="panel card">
      <div class="row">
        <span class=${issues ? "red" : "green"}>${icon(mdiClipboardPulseOutline, 24)}</span>
        <h2 class="heading">Diagnostics</h2>
        <span class="spacer"></span>
        <span class="chip ${issues ? "bad" : "good"}">${issues ? `${issues} to check` : "All OK"}</span>
      </div>
      <table>
        ${car.diagnostics.map(
          (group) => html`<tbody>
            <tr class="group"><th colspan="3" scope="colgroup">${group.title}</th></tr>
            ${group.rows.map(
              (row) => html`<tr
                class=${row.entityId ? "clickable" : ""}
                @click=${() => row.entityId && moreInfo(this, row.entityId)}
              >
                <th scope="row">${row.label}</th>
                <td class="reading">${row.reading ?? html`<span class="muted">–</span>`}</td>
                <td class="status ${row.status}">${row.statusText}</td>
              </tr>`,
            )}
          </tbody>`,
        )}
      </table>
    </section>`;
  }

  protected override render() {
    const cars = readCars(this.hass);
    if (!cars.length) {
      return html`<section class="panel empty-card">Add the Kia Uvo / Hyundai Bluelink integration and your car will appear here.</section>`;
    }
    return html`${cars.map(
      (car) => html`<div class="columns">
        <div class="stack main">${this._hero(car)} ${this._diagnostics(car)}</div>
        <div class="stack">${this._location(car)} ${this._openings(car)} ${this._economy(car)}</div>
      </div>`,
    )}`;
  }

  static override styles = [
    theme,
    views,
    css`
      .columns > .main {
        flex: 2 1 520px;
      }
      table {
        width: 100%;
        border-collapse: collapse;
        font-size: 13px;
      }
      tr.group th {
        padding: 12px 4px 4px;
        text-align: left;
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 1.5px;
        text-transform: uppercase;
        color: var(--hp-cyan-soft);
        border-bottom: 1px solid var(--hp-line);
      }
      tbody:first-child tr.group th {
        padding-top: 0;
      }
      th[scope="row"],
      td {
        padding: 8px 4px;
        border-bottom: 1px solid var(--hp-line-soft);
        text-align: left;
        font-weight: 400;
      }
      td.reading {
        font-variant-numeric: tabular-nums;
        color: var(--hp-text);
      }
      td.status {
        text-align: right;
        font-weight: 600;
        white-space: nowrap;
      }
      td.status.ok {
        color: var(--hp-green);
      }
      td.status.warn {
        color: var(--hp-red);
      }
      td.status.unknown {
        color: var(--hp-muted);
        font-weight: 400;
      }
      tr.clickable {
        cursor: pointer;
      }
      tr.clickable:hover th,
      tr.clickable:hover td {
        background: rgba(56, 225, 255, 0.05);
      }
      .stack {
        flex: 1 1 340px;
        display: flex;
        flex-direction: column;
        gap: 14px;
        min-width: 0;
      }
      .facts {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
        gap: 8px;
      }
      .facts .label {
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
      .facts .meter {
        margin-top: 6px;
      }
      .link {
        width: 100%;
        text-align: left;
        color: inherit;
        text-decoration: none;
      }
      a.btn {
        width: auto;
        color: inherit;
        text-decoration: none;
      }
      .actions {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
      }
      .grow {
        flex: 1;
        min-width: 0;
      }
      .empty-card {
        padding: 24px;
        color: var(--hp-muted);
      }
    `,
  ];
}

define("hp-car-view", HpCarView);

declare global {
  interface HTMLElementTagNameMap {
    "hp-car-view": HpCarView;
  }
}
