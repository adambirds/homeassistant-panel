import { mdiAlarm, mdiAlarmOff, mdiLock, mdiLockOpenVariant, mdiMinus, mdiPlay, mdiPlus } from "@mdi/js";
import { LitElement, css, html, nothing } from "lit";

import { define } from "../lib/define";
import { deviceName, friendlyName, isAvailable, shortName } from "../lib/entities";
import { clock, duration } from "../lib/format";
import {
  OVEN_MAX,
  OVEN_MIN,
  alarmEnds,
  alarmSetting,
  dishwasherStart,
  errorMessage,
  ovenStart,
  programmeLabel,
  programmeOptions,
  secondsUntil,
  type HomeConnect,
  type OvenForm,
} from "../lib/homeconnect";
import { icon } from "../lib/icons";
import type { HomeAssistant } from "../lib/types";
import { theme, views } from "../styles";

const CONFIRM_MS = 4_000;
const POWER_ON_WAIT_MS = 3_000;
const DEFAULT_OVEN: OvenForm = {
  programme: "cooking_oven_program_heating_mode_hot_air",
  temperature: "180",
  minutes: "",
  fastPreheat: false,
  startAt: "",
};

/** Programme, options and Start for a Home Connect dishwasher or oven. */
export class HpHomeConnectControls extends LitElement {
  static override properties = {
    hass: { attribute: false },
    appliance: { attribute: false },
    running: { attribute: false },
    _busy: { state: true },
    _error: { state: true },
    _startAt: { state: true },
    _oven: { state: true },
    _confirm: { state: true },
    _alarmMinutes: { state: true },
  };

  declare hass: HomeAssistant;
  declare appliance: HomeConnect;
  declare running: boolean;
  declare _busy: boolean;
  declare _error?: string;
  declare _startAt: string;
  declare _oven: OvenForm;
  declare _confirm: boolean;
  declare _alarmMinutes: string;

  private _confirmTimer?: number;

  constructor() {
    super();
    this.running = false;
    this._busy = false;
    this._startAt = "";
    this._oven = { ...DEFAULT_OVEN };
    this._confirm = false;
    this._alarmMinutes = "";
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    window.clearTimeout(this._confirmTimer);
  }

  private async _run(action: () => Promise<unknown>, fallback: string): Promise<void> {
    this._busy = true;
    this._error = undefined;
    try {
      await action();
    } catch (err) {
      this._error = errorMessage(err, fallback);
    } finally {
      this._busy = false;
    }
  }

  /** Home Connect won't start a programme on an appliance that's off. */
  private async _powerOn(): Promise<void> {
    const power = this.appliance.power;
    if (!power || power.state === "on") return;
    await this.hass.callService("switch", "turn_on", {}, { entity_id: power.entity_id });
    await new Promise((resolve) => window.setTimeout(resolve, POWER_ON_WAIT_MS));
  }

  private _select(programme: string): void {
    const selected = this.appliance.selected;
    if (!selected) return;
    void this._run(
      () => this.hass.callService("select", "select_option", { option: programme }, { entity_id: selected.entity_id }),
      "The appliance refused that programme",
    );
  }

  private _toggleOption(entityId: string, on: boolean): void {
    void this._run(
      () => this.hass.callService("switch", on ? "turn_off" : "turn_on", {}, { entity_id: entityId }),
      "The appliance refused that option",
    );
  }

  /** Starting the oven needs a second tap, like stopping a programme. */
  private _armed(): boolean {
    if (this._confirm) {
      this._confirm = false;
      window.clearTimeout(this._confirmTimer);
      return true;
    }
    this._confirm = true;
    window.clearTimeout(this._confirmTimer);
    this._confirmTimer = window.setTimeout(() => {
      this._confirm = false;
    }, CONFIRM_MS);
    return false;
  }

  private _startDishwasher(): void {
    const result = dishwasherStart(this.appliance.deviceId, this._startAt, new Date());
    if (!result.ok) {
      this._error = result.error;
      return;
    }
    void this._run(async () => {
      await this._powerOn();
      await this.hass.callService("home_connect", "start_selected_program", result.data);
      this._startAt = "";
    }, "The dishwasher didn't start");
  }

  private _startOven(): void {
    const result = ovenStart(this.appliance.deviceId, this._oven);
    if (!result.ok) {
      this._error = result.error;
      return;
    }
    if (!this._armed()) return;
    void this._run(async () => {
      await this._powerOn();
      await this.hass.callService("home_connect", "set_program_and_options", result.data);
    }, "The oven didn't start");
  }

  private _nudgeSetpoint(delta: number): void {
    const setpoint = this.appliance.setpoint;
    const current = Number(setpoint?.state);
    if (!setpoint || !Number.isFinite(current)) return;
    const value = Math.min(OVEN_MAX, Math.max(OVEN_MIN, current + delta));
    void this._run(
      () => this.hass.callService("number", "set_value", { value }, { entity_id: setpoint.entity_id }),
      "The oven refused that temperature",
    );
  }

  private _remoteNotice() {
    if (this.appliance.remoteStart !== false) return nothing;
    return this.appliance.kind === "oven"
      ? html`<p class="notice">Turn on <b>Remote Start</b> on the oven to start it from here.</p>`
      : html`<p class="notice">Press <b>Remote Start</b> on the dishwasher to start it from here.</p>`;
  }

  private _programmeSelect(value: string, onChange: (value: string) => void, disabled: boolean) {
    const entity = this.appliance.selected;
    return html`<label class="field wide">
      <span class="label">${this.appliance.kind === "oven" ? "Heating mode" : "Programme"}</span>
      <select ?disabled=${disabled} @change=${(ev: Event) => onChange((ev.target as HTMLSelectElement).value)}>
        ${value && this.appliance.programmes.includes(value) ? nothing : html`<option selected disabled value="">–</option>`}
        ${this.appliance.programmes.map(
          (programme) =>
            html`<option value=${programme} ?selected=${programme === value}>
              ${programmeLabel(programme, this.hass, entity)}
            </option>`,
        )}
      </select>
    </label>`;
  }

  private _dishwasher() {
    const selected = this.appliance.selected?.state ?? "";
    const locked = this._busy || this.running;
    const canStart = this.appliance.remoteStart !== false && Boolean(selected) && !locked;
    const seconds = this._startAt ? secondsUntil(this._startAt, new Date()) : null;
    const zone = this.hass.config.time_zone;
    return html`
      <div class="grid">
        ${this._programmeSelect(selected, (value) => this._select(value), locked)}
        ${programmeOptions(this.appliance.options, this.appliance.switches).map(({ entity, label, disabled }) => {
          const on = entity.state === "on";
          const name = label ?? shortName(friendlyName(entity), deviceName(this.hass, this.appliance.deviceId).trim());
          return html`<label class="field">
            <span class="label">${name}</span>
            <button
              class="btn ${on ? "on" : ""}"
              ?disabled=${locked || disabled}
              title=${disabled ? "Only while a programme is running" : ""}
              aria-pressed=${on ? "true" : "false"}
              @click=${() => this._toggleOption(entity.entity_id, on)}
            >
              ${disabled ? "Running only" : on ? "On" : "Off"}
            </button>
          </label>`;
        })}
        ${this.running
          ? nothing
          : html`<label class="field">
              <span class="label">Start at</span>
              <input
                type="time"
                step="300"
                .value=${this._startAt}
                ?disabled=${this._busy}
                @change=${(ev: Event) => {
                  this._startAt = (ev.target as HTMLInputElement).value;
                }}
              />
            </label>`}
      </div>
      ${seconds !== null && !this.running
        ? html`<p class="small muted">
            Starts at ${clock(new Date(Date.now() + seconds * 1000), zone)}, in ${duration(seconds)}
          </p>`
        : nothing}
      ${this.running
        ? nothing
        : html`<div class="row buttons">
            <button class="btn warm" ?disabled=${!canStart} @click=${() => this._startDishwasher()}>
              ${icon(mdiPlay, 18)} ${this._startAt ? "Start later" : "Start"}
            </button>
            ${this._startAt
              ? html`<button class="btn" @click=${() => (this._startAt = "")}>Start now instead</button>`
              : nothing}
          </div>`}
    `;
  }

  private _ovenControls() {
    const setpoint = this.appliance.setpoint;
    if (this.running) {
      const value = Number(setpoint?.state);
      return Number.isFinite(value)
        ? html`<div class="row buttons">
            <span class="label">Temperature</span>
            <button class="btn round" ?disabled=${this._busy} aria-label="Cooler" @click=${() => this._nudgeSetpoint(-5)}>
              ${icon(mdiMinus, 18)}
            </button>
            <span class="figure">${Math.round(value)}°C</span>
            <button class="btn round" ?disabled=${this._busy} aria-label="Hotter" @click=${() => this._nudgeSetpoint(5)}>
              ${icon(mdiPlus, 18)}
            </button>
          </div>`
        : nothing;
    }
    const form = this._oven;
    const update = (patch: Partial<OvenForm>) => {
      this._oven = { ...this._oven, ...patch };
      this._confirm = false;
    };
    const canStart = this.appliance.remoteStart !== false && !this._busy;
    return html`
      <div class="grid">
        ${this._programmeSelect(form.programme, (value) => update({ programme: value }), this._busy)}
        <label class="field">
          <span class="label">Temperature °C</span>
          <input
            type="number"
            inputmode="numeric"
            min=${OVEN_MIN}
            max=${OVEN_MAX}
            step="5"
            .value=${form.temperature}
            ?disabled=${this._busy}
            @input=${(ev: Event) => update({ temperature: (ev.target as HTMLInputElement).value })}
          />
        </label>
        <label class="field">
          <span class="label">Timer (min)</span>
          <input
            type="number"
            inputmode="numeric"
            min="1"
            max="1440"
            placeholder="None"
            .value=${form.minutes}
            ?disabled=${this._busy}
            @input=${(ev: Event) => update({ minutes: (ev.target as HTMLInputElement).value })}
          />
        </label>
        <label class="field">
          <span class="label">Fast pre-heat</span>
          <button
            class="btn ${form.fastPreheat ? "on" : ""}"
            ?disabled=${this._busy}
            aria-pressed=${form.fastPreheat ? "true" : "false"}
            @click=${() => update({ fastPreheat: !form.fastPreheat })}
          >
            ${form.fastPreheat ? "On" : "Off"}
          </button>
        </label>
        <label class="field">
          <span class="label">Start at</span>
          <input
            type="time"
            step="300"
            .value=${form.startAt ?? ""}
            ?disabled=${this._busy}
            @change=${(ev: Event) => update({ startAt: (ev.target as HTMLInputElement).value })}
          />
        </label>
      </div>
      <div class="row buttons">
        <button class="btn warm" ?disabled=${!canStart} @click=${() => this._startOven()}>
          ${icon(mdiPlay, 18)}
          ${this._confirm ? "Tap again to start the oven" : form.startAt ? `Start at ${form.startAt}` : "Start oven"}
        </button>
      </div>
    `;
  }

  private _setAlarm(minutes: number): void {
    const data = alarmSetting(this.appliance.deviceId, minutes);
    void this._run(async () => {
      await this.hass.callService("home_connect", "change_setting", data);
      this._alarmMinutes = "";
    }, "The oven refused that alarm");
  }

  private _toggleChildLock(): void {
    const lock = this.appliance.childLock;
    if (!lock) return;
    void this._run(
      () => this.hass.callService("switch", lock.state === "on" ? "turn_off" : "turn_on", {}, { entity_id: lock.entity_id }),
      "The oven refused that",
    );
  }

  /** Alarm and child lock: these work without Remote Start. */
  private _ovenExtras() {
    const { alarm, childLock } = this.appliance;
    if (!alarm && !childLock) return nothing;
    const zone = this.hass.config.time_zone;
    const now = new Date();
    const ends = alarm && isAvailable(alarm) ? alarmEnds(Number(alarm.state), alarm.last_updated, now) : null;
    const minutes = Number(this._alarmMinutes);
    const validMinutes = Number.isInteger(minutes) && minutes >= 1 && minutes <= 23 * 60 + 59;
    const locked = childLock?.state === "on";
    return html`<div class="grid extras">
      ${alarm
        ? html`<label class="field">
              <span class="label">Alarm (min)</span>
              <input
                type="number"
                inputmode="numeric"
                min="1"
                max="1439"
                placeholder=${ends ? "Change" : "Minutes"}
                .value=${this._alarmMinutes}
                ?disabled=${this._busy || !isAvailable(alarm)}
                @input=${(ev: Event) => {
                  this._alarmMinutes = (ev.target as HTMLInputElement).value;
                }}
              />
            </label>
            <div class="field">
              <span class="label">${ends ? `Rings at ${clock(ends, zone)}` : "No alarm set"}</span>
              ${ends && !this._alarmMinutes
                ? html`<button class="btn" ?disabled=${this._busy} @click=${() => this._setAlarm(0)}>
                    ${icon(mdiAlarmOff, 18)} Cancel
                  </button>`
                : html`<button class="btn" ?disabled=${this._busy || !validMinutes} @click=${() => this._setAlarm(minutes)}>
                    ${icon(mdiAlarm, 18)} Set alarm
                  </button>`}
            </div>`
        : nothing}
      ${childLock
        ? html`<label class="field">
            <span class="label">Child lock</span>
            <button
              class="btn ${locked ? "on" : ""}"
              ?disabled=${this._busy || !isAvailable(childLock)}
              aria-pressed=${locked ? "true" : "false"}
              @click=${() => this._toggleChildLock()}
            >
              ${icon(locked ? mdiLock : mdiLockOpenVariant, 18)} ${locked ? "On" : "Off"}
            </button>
          </label>`
        : nothing}
    </div>`;
  }

  override render() {
    if (!this.appliance) return nothing;
    const oven = this.appliance.kind === "oven";
    return html`
      ${oven ? this._ovenExtras() : nothing}
      ${this.running ? nothing : this._remoteNotice()}
      ${oven ? this._ovenControls() : this._dishwasher()}
      ${this._error ? html`<p class="small red">${this._error}</p>` : nothing}
      ${this._busy ? html`<p class="small muted">Sending…</p>` : nothing}
    `;
  }

  static override styles = [
    theme,
    views,
    css`
      :host {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .notice {
        font-size: 13px;
        padding: 8px 10px;
        border-radius: 10px;
        border: 1px solid rgba(255, 181, 71, 0.5);
        background: rgba(255, 181, 71, 0.08);
        color: #ffe2b0;
      }
      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
        gap: 8px;
      }
      .field {
        display: flex;
        flex-direction: column;
        gap: 4px;
        min-width: 0;
      }
      .field.wide {
        grid-column: 1 / -1;
      }
      .label {
        font-size: 11px;
        letter-spacing: 1px;
        text-transform: uppercase;
        color: var(--hp-muted);
      }
      select,
      input {
        min-height: 40px;
        width: 100%;
        box-sizing: border-box;
        padding: 0 10px;
        border-radius: 10px;
        border: 1px solid rgba(56, 225, 255, 0.35);
        background: rgba(56, 225, 255, 0.06);
        color: inherit;
        font: inherit;
        font-size: 14px;
        color-scheme: dark;
      }
      select:disabled,
      input:disabled {
        opacity: 0.5;
      }
      option {
        background: #0b1622;
      }
      .buttons {
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
      }
      .extras {
        padding-bottom: 10px;
        border-bottom: 1px solid rgba(56, 225, 255, 0.15);
      }
      .figure {
        font-size: 20px;
        min-width: 70px;
        text-align: center;
      }
    `,
  ];
}

define("hp-homeconnect-controls", HpHomeConnectControls);

declare global {
  interface HTMLElementTagNameMap {
    "hp-homeconnect-controls": HpHomeConnectControls;
  }
}
