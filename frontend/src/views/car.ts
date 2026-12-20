import {
  mdiAlertOutline,
  mdiCarDoor,
  mdiCarInfo,
  mdiCarWindshieldOutline,
  mdiCheckCircleOutline,
  mdiEngine,
  mdiFan,
  mdiGasStation,
  mdiLock,
  mdiLockOpenVariant,
  mdiMapMarkerOutline,
  mdiMinus,
  mdiPlus,
  mdiRefresh,
  mdiSpeedometer,
  mdiStop,
} from "@mdi/js";
import { LitElement, css, html, nothing } from "lit";

import "../components/car-diagram";
import "../components/car-map";
import {
  type Car,
  activeWarnings,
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
import { attr, isAvailable, moreInfo } from "../lib/entities";
import { relativeTime } from "../lib/format";
import { icon } from "../lib/icons";
import type { HomeAssistant } from "../lib/types";
import { theme, views } from "../styles";

const CONFIRM_MS = 4_000;
const DEFAULT_CLIMATE = 21;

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
    _target: { state: true },
  };

  declare hass: HomeAssistant;
  declare now: Date;
  /** The action waiting for a second tap, as "<deviceId>:<action>". */
  declare _confirm: string | null;
  declare _busy: boolean;
  declare _message: string | null;
  declare _error: string | null;
  declare _target: number | null;

  private _confirmTimer?: number;

  constructor() {
    super();
    this.now = new Date();
    this._confirm = null;
    this._busy = false;
    this._message = null;
    this._error = null;
    this._target = null;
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

  private _climateTarget(car: Car): number {
    if (this._target !== null) return this._target;
    const set = attr<number>(car.climate, "temperature");
    return typeof set === "number" ? set : DEFAULT_CLIMATE;
  }

  private _stepTarget(car: Car, delta: number): void {
    const min = attr<number>(car.climate, "min_temp") ?? 14;
    const max = attr<number>(car.climate, "max_temp") ?? 30;
    this._target = Math.min(max, Math.max(min, this._climateTarget(car) + delta));
  }

  private _climate(car: Car, start: boolean): void {
    const climate = car.climate;
    if (!climate) return;
    if (start && !this._armed(`${car.deviceId}:climate`)) return;
    const temperature = this._climateTarget(car);
    void this._run(
      () =>
        start
          ? this.hass.callService("climate", "set_temperature", { temperature, hvac_mode: "auto" }, { entity_id: climate.entity_id })
          : this.hass.callService("climate", "set_hvac_mode", { hvac_mode: "off" }, { entity_id: climate.entity_id }),
      start ? `Climate start sent at ${temperature} °C.` : "Climate stop sent.",
      start ? "The car didn't start the climate" : "The car didn't stop the climate",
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

  private _health(car: Car) {
    const warnings = activeWarnings(car);
    const battery = value(car.battery12v);
    return html`<section class="panel card">
      <div class="row">
        <span class=${warnings.length ? "red" : "green"}>${icon(warnings.length ? mdiAlertOutline : mdiCheckCircleOutline, 24)}</span>
        <h2 class="heading">Health</h2>
        <span class="spacer"></span>
        <span class="chip ${warnings.length ? "bad" : "good"}">${warnings.length ? `${warnings.length} warning${warnings.length === 1 ? "" : "s"}` : "All good"}</span>
      </div>
      ${warnings.length
        ? html`<div class="list">
            ${warnings.map(
              (warning) => html`<button class="item link" @click=${() => moreInfo(this, warning.entity.entity_id)}>
                <span class="red">${icon(mdiAlertOutline, 18)}</span>
                <span class="grow">${warning.label}</span>
                <span class="muted tiny">since ${relativeTime(warning.entity.last_changed, this.now)}</span>
              </button>`,
            )}
          </div>`
        : html`<p class="empty">No warnings from the car.</p>`}
      ${battery !== null
        ? html`<div class="tile">
            <div class="row"><span class="label grow">12V battery</span><b class=${battery < 50 ? "red" : ""}>${Math.round(battery)} %</b></div>
            <div class="meter ${battery < 50 ? "bad" : battery < 70 ? "warm" : ""}"><div style="width:${battery}%"></div></div>
          </div>`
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

  private _climateCard(car: Car) {
    const climate = car.climate;
    if (!climate) return nothing;
    const on = isAvailable(climate) && climate.state !== "off";
    const target = this._climateTarget(car);
    const confirming = this._confirm === `${car.deviceId}:climate`;
    return html`<section class="panel card">
      <div class="row">
        <span class=${on ? "cyan" : "muted"}>${icon(mdiFan, 24)}</span>
        <h2 class="heading">Climate</h2>
        <span class="spacer"></span>
        <span class="chip ${on ? "on" : ""}">${on ? "Running" : "Off"}</span>
      </div>
      <div class="climate-row">
        <div class="stepper" role="group" aria-label="Cabin temperature">
          <button class="btn round" aria-label="Cooler" ?disabled=${this._busy} @click=${() => this._stepTarget(car, -0.5)}>${icon(mdiMinus, 18)}</button>
          <span class="display figure">${target.toFixed(1)} °C</span>
          <button class="btn round" aria-label="Warmer" ?disabled=${this._busy} @click=${() => this._stepTarget(car, 0.5)}>${icon(mdiPlus, 18)}</button>
        </div>
        ${on
          ? html`<button class="btn danger" ?disabled=${this._busy} @click=${() => this._climate(car, false)}>${icon(mdiStop, 18)} Stop</button>`
          : html`<button class="btn warm ${confirming ? "on" : ""}" ?disabled=${this._busy || !isAvailable(climate)} @click=${() => this._climate(car, true)}>
              ${icon(mdiFan, 18)} ${confirming ? "Tap again to start" : "Start climate"}
            </button>`}
      </div>
      <p class="muted tiny">Runs the engine to heat or cool the cabin, if the car allows remote climate.</p>
    </section>`;
  }

  protected override render() {
    const cars = readCars(this.hass);
    if (!cars.length) {
      return html`<section class="panel empty-card">Add the Kia Uvo / Hyundai Bluelink integration and your car will appear here.</section>`;
    }
    return html`${cars.map(
      (car) => html`<div class="columns">
        ${this._hero(car)}
        <div class="stack">${this._location(car)} ${this._openings(car)} ${this._health(car)} ${this._economy(car)} ${this._climateCard(car)}</div>
      </div>`,
    )}`;
  }

  static override styles = [
    theme,
    views,
    css`
      .columns > .hero {
        flex: 2 1 520px;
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
      .climate-row {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }
      .stepper {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .figure {
        font-size: 24px;
        min-width: 86px;
        text-align: center;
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
