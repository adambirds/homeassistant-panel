import { mdiPause, mdiPlay, mdiStop } from "@mdi/js";
import { LitElement, css, html, nothing } from "lit";

import { define } from "../lib/define";
import { clock } from "../lib/format";
import { icon } from "../lib/icons";
import type { HomeAssistant } from "../lib/types";
import {
  bubbleSoakCommand,
  cycleCommand,
  delayMinutes,
  delayProblem,
  duration,
  machineCommand,
  readWasher,
  settingCommand,
  startCommands,
  type Washer,
  type WasherCommand,
  type WasherSetting,
  type WasherStatus,
  washerPhase,
} from "../lib/washer";
import { theme, views } from "../styles";

const POLL_MS = 15_000;
const SETTLE_MS = 2_500;
const CONFIRM_MS = 4_000;

/** Cycle, settings, Delay End and start/pause/stop for a Samsung washer. */
export class HpWasherControls extends LitElement {
  static override properties = {
    hass: { attribute: false },
    deviceId: { attribute: false },
    _washer: { state: true },
    _error: { state: true },
    _busy: { state: true },
    _finish: { state: true },
    _confirmStop: { state: true },
  };

  declare hass: HomeAssistant;
  declare deviceId: string;
  declare _washer?: Washer;
  declare _error?: string;
  declare _busy: boolean;
  declare _finish: string;
  declare _confirmStop: boolean;

  private _timer?: number;
  private _confirmTimer?: number;

  constructor() {
    super();
    this._busy = false;
    this._finish = "";
    this._confirmStop = false;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    void this._load();
    this._timer = window.setInterval(() => void this._load(), POLL_MS);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    window.clearInterval(this._timer);
    window.clearTimeout(this._confirmTimer);
  }

  private async _load(): Promise<void> {
    if (!this.hass || !this.deviceId) return;
    try {
      const result = await this.hass.callWS<{ status: WasherStatus }>({
        type: "home_panel/appliance/status",
        device_id: this.deviceId,
      });
      this._washer = readWasher(result.status);
      if (!this._busy) this._error = undefined;
    } catch (err) {
      console.warn("home-panel: washer status", err);
      this._error = "Couldn't reach SmartThings";
    }
  }

  private async _send(commands: WasherCommand[]): Promise<void> {
    this._busy = true;
    this._error = undefined;
    try {
      for (const command of commands) {
        await this.hass.callWS({ type: "home_panel/appliance/command", device_id: this.deviceId, ...command });
      }
    } catch (err) {
      const message = err && typeof err === "object" && "message" in err ? String(err.message) : "";
      this._error = message || "The washer refused that";
    } finally {
      // SmartThings takes a moment to report the change back.
      await new Promise((resolve) => window.setTimeout(resolve, SETTLE_MS));
      await this._load();
      this._busy = false;
    }
  }

  private _stop(): void {
    if (!this._confirmStop) {
      this._confirmStop = true;
      window.clearTimeout(this._confirmTimer);
      this._confirmTimer = window.setTimeout(() => {
        this._confirmStop = false;
      }, CONFIRM_MS);
      return;
    }
    this._confirmStop = false;
    void this._send([machineCommand("stop")]);
  }

  private _start(washer: Washer, delay: number | null): void {
    this._finish = "";
    void this._send(startCommands(washer, delay));
  }

  private _setting(setting: WasherSetting) {
    const washer = this._washer;
    const locked = !washer?.remote || this._busy;
    return html`<label class="field">
      <span class="label">${setting.label}</span>
      <select
        ?disabled=${locked}
        @change=${(ev: Event) => void this._send([settingCommand(setting, (ev.target as HTMLSelectElement).value)])}
      >
        ${setting.value === null ? html`<option selected disabled value="">–</option>` : nothing}
        ${setting.choices.map(
          (choice) => html`<option value=${choice.value} ?selected=${choice.value === setting.value}>${choice.label}</option>`,
        )}
      </select>
    </label>`;
  }

  override render() {
    const washer = this._washer;
    if (!washer) {
      return html`<p class="small muted">${this._error ?? "Loading controls…"}</p>`;
    }
    const zone = this.hass.config.time_zone;
    const now = new Date();
    const phase = washerPhase(washer);
    const stopped = phase === "stopped";
    const running = phase === "running";
    const paused = phase === "paused";
    const locked = !washer.remote || this._busy;
    const delay = this._finish ? delayMinutes(this._finish, now) : null;
    const problem = delay === null ? null : delayProblem(delay, washer);
    const finishAt = delay === null ? null : new Date(now.getTime() + delay * 60_000);
    const pending = washer.delayRemaining !== null && !running;

    return html`
      ${washer.remote
        ? nothing
        : html`<p class="notice">Smart Control is off. Press <b>Smart Control</b> on the washer to control it from here.</p>`}
      ${pending && washer.delayRemaining !== null
        ? html`<p class="small amber">
            Delay End set: finishes ${clock(new Date(now.getTime() + washer.delayRemaining * 60_000), zone)}
            (in ${duration(washer.delayRemaining)})
          </p>`
        : nothing}
      <div class="grid">
        ${washer.cycles.length
          ? html`<label class="field wide">
              <span class="label">Cycle</span>
              <select
                ?disabled=${locked || !stopped}
                title=${stopped ? "" : "Stop the washer to change cycle"}
                @change=${(ev: Event) => void this._send([cycleCommand((ev.target as HTMLSelectElement).value)])}
              >
                ${washer.cycle === null ? html`<option selected disabled value="">–</option>` : nothing}
                ${washer.cycles.map(
                  (cycle) => html`<option value=${cycle.value} ?selected=${cycle.value === washer.cycle}>${cycle.label}</option>`,
                )}
              </select>
            </label>`
          : nothing}
        ${washer.settings.map((setting) => this._setting(setting))}
        ${washer.bubbleSoak === null
          ? nothing
          : html`<label class="field">
              <span class="label">Bubble Soak</span>
              <button
                class="btn ${washer.bubbleSoak ? "on" : ""}"
                ?disabled=${locked}
                aria-pressed=${washer.bubbleSoak ? "true" : "false"}
                @click=${() => void this._send([bubbleSoakCommand(!washer.bubbleSoak)])}
              >
                ${washer.bubbleSoak ? "On" : "Off"}
              </button>
            </label>`}
        ${washer.delaySupported && stopped
          ? html`<label class="field">
              <span class="label">Finish by</span>
              <input
                type="time"
                step="300"
                .value=${this._finish}
                ?disabled=${locked}
                @change=${(ev: Event) => {
                  this._finish = (ev.target as HTMLInputElement).value;
                }}
              />
            </label>`
          : nothing}
      </div>
      ${finishAt && stopped
        ? html`<p class="small ${problem ? "red" : "muted"}">
            ${problem ?? `Will finish at ${clock(finishAt, zone)}, in ${duration(delay ?? 0)}`}
          </p>`
        : nothing}
      ${this._error ? html`<p class="small red">${this._error}</p>` : nothing}
      <div class="row buttons">
        ${stopped && !pending
          ? html`<button
              class="btn warm"
              ?disabled=${locked || Boolean(problem)}
              @click=${() => this._start(washer, problem ? null : delay)}
            >
              ${icon(mdiPlay, 18)} ${delay !== null && !problem ? "Start with Delay End" : "Start"}
            </button>`
          : nothing}
        ${running
          ? html`<button class="btn" ?disabled=${locked} @click=${() => void this._send([machineCommand("pause")])}>
              ${icon(mdiPause, 18)} Pause
            </button>`
          : nothing}
        ${paused
          ? html`<button class="btn warm" ?disabled=${locked} @click=${() => void this._send([machineCommand("run")])}>
              ${icon(mdiPlay, 18)} Resume
            </button>`
          : nothing}
        ${running || paused || pending
          ? html`<button class="btn danger" ?disabled=${locked} @click=${() => this._stop()}>
              ${icon(mdiStop, 18)} ${this._confirmStop ? "Tap again to stop" : pending ? "Cancel" : "Stop"}
            </button>`
          : nothing}
        ${this._busy ? html`<span class="small muted">Sending…</span>` : nothing}
      </div>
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
      input[type="time"] {
        min-height: 40px;
        width: 100%;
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
        gap: 8px;
      }
    `,
  ];
}

define("hp-washer-controls", HpWasherControls);

declare global {
  interface HTMLElementTagNameMap {
    "hp-washer-controls": HpWasherControls;
  }
}
