import {
  mdiAlertCircleOutline,
  mdiBattery,
  mdiBatteryCharging,
  mdiDotsHorizontal,
  mdiHomeImportOutline,
  mdiMapMarkerRadiusOutline,
  mdiPause,
  mdiPlay,
  mdiRobotVacuum,
  mdiStop,
  mdiTrashCanOutline,
  mdiWifi,
} from "@mdi/js";
import { LitElement, css, html, nothing } from "lit";

import { activityLabel, findVacuums, signalLabel, type Vacuum } from "../lib/cleaning";
import { define } from "../lib/define";
import { attr, isAvailable, moreInfo } from "../lib/entities";
import { icon } from "../lib/icons";
import type { HomeAssistant } from "../lib/types";
import { theme, views } from "../styles";

const SPEED_LABELS: Record<string, string> = { eco: "Eco", normal: "Normal", max: "Max" };

function speedLabel(speed: string): string {
  return SPEED_LABELS[speed] ?? speed.charAt(0).toUpperCase() + speed.slice(1);
}

export class HpCleaningView extends LitElement {
  static override properties = {
    hass: { attribute: false },
    _sent: { state: true },
  };

  declare hass: HomeAssistant;
  /** The room button last pressed, shown as "Sent" for a few seconds. */
  declare _sent?: string;

  private _sentTimer?: number;

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    window.clearTimeout(this._sentTimer);
  }

  private _vacuum(vacuum: Vacuum, service: string, data: Record<string, unknown> = {}): void {
    void this.hass.callService("vacuum", service, data, { entity_id: vacuum.entity.entity_id });
  }

  private _room(button: string): void {
    void this.hass.callService("button", "press", {}, { entity_id: button });
    this._sent = button;
    window.clearTimeout(this._sentTimer);
    this._sentTimer = window.setTimeout(() => {
      this._sent = undefined;
    }, 4_000);
  }

  private _controls(vacuum: Vacuum) {
    const online = vacuum.activity !== "offline";
    const busy = vacuum.activity === "cleaning" || vacuum.activity === "returning";
    const paused = vacuum.activity === "paused";
    return html`<div class="controls">
      ${busy
        ? html`<button class="btn warm" @click=${() => this._vacuum(vacuum, "pause")}>${icon(mdiPause, 20)} Pause</button>`
        : html`<button class="btn on" ?disabled=${!online} @click=${() => this._vacuum(vacuum, "start")}>
            ${icon(mdiPlay, 20)} ${paused ? "Resume" : "Clean everywhere"}
          </button>`}
      ${busy || paused
        ? html`<button class="btn" @click=${() => this._vacuum(vacuum, "stop")}>${icon(mdiStop, 20)} Stop</button>`
        : nothing}
      <button
        class="btn"
        ?disabled=${!online || vacuum.activity === "docked" || vacuum.activity === "returning"}
        @click=${() => this._vacuum(vacuum, "return_to_base")}
      >
        ${icon(mdiHomeImportOutline, 20)} Dock
      </button>
      <button class="btn" ?disabled=${!online} @click=${() => this._vacuum(vacuum, "locate")}>
        ${icon(mdiMapMarkerRadiusOutline, 20)} Find
      </button>
    </div>`;
  }

  private _settings(vacuum: Vacuum) {
    const online = vacuum.activity !== "offline";
    const mode = vacuum.cleanMode;
    const modes = mode ? (attr<string[]>(mode, "options") ?? []) : [];
    return html`
      ${vacuum.fanSpeeds.length
        ? html`<div class="setting">
            <p class="label">Suction</p>
            <div class="chips">
              ${vacuum.fanSpeeds.map(
                (speed) => html`<button
                  class="chip ${speed === vacuum.fanSpeed ? "on" : ""}"
                  aria-pressed=${speed === vacuum.fanSpeed ? "true" : "false"}
                  ?disabled=${!online}
                  @click=${() => this._vacuum(vacuum, "set_fan_speed", { fan_speed: speed })}
                >
                  ${speedLabel(speed)}
                </button>`,
              )}
            </div>
          </div>`
        : nothing}
      ${mode && modes.length
        ? html`<div class="setting">
            <p class="label">Room cleans</p>
            <div class="chips">
              ${modes.map(
                (option) => html`<button
                  class="chip ${option === mode.state ? "on" : ""}"
                  aria-pressed=${option === mode.state ? "true" : "false"}
                  ?disabled=${!isAvailable(mode)}
                  @click=${() =>
                    void this.hass.callService("select", "select_option", { option }, { entity_id: mode.entity_id })}
                >
                  ${option === "Matrix" ? "Matrix (two passes)" : option === "Normal" ? "Single pass" : option}
                </button>`,
              )}
            </div>
          </div>`
        : nothing}
    `;
  }

  private _status(vacuum: Vacuum) {
    const battery = vacuum.battery;
    const low = battery !== undefined && battery <= 20;
    return html`<section class="panel card main ${vacuum.activity}">
      <div class="row">
        <h2 class="heading">${vacuum.name}</h2>
        <span class="spacer"></span>
        <button class="btn round" aria-label="More options" @click=${() => moreInfo(this, vacuum.entity.entity_id)}>
          ${icon(mdiDotsHorizontal, 18)}
        </button>
      </div>
      <div class="hero">
        <span class="robot">${icon(mdiRobotVacuum, 64)}</span>
        <div>
          <p class="display state">${activityLabel(vacuum.activity)}</p>
          <p class="muted small">
            ${vacuum.emptyingBin ? "Emptying its bin" : vacuum.charging ? "Charging" : vacuum.activity === "docked" ? "Ready to go" : ""}
          </p>
        </div>
      </div>
      ${vacuum.error
        ? html`<p class="chip bad alert">${icon(mdiAlertCircleOutline, 16)} ${vacuum.error}</p>`
        : vacuum.warning
          ? html`<p class="chip warm alert">${icon(mdiAlertCircleOutline, 16)} Check the vacuum in the Shark app</p>`
          : nothing}
      <div class="facts">
        <div class="tile">
          <p class="label">${icon(vacuum.charging ? mdiBatteryCharging : mdiBattery, 14)} Battery</p>
          <p class="stat">${battery !== undefined ? `${battery}%` : "–"}</p>
          ${battery !== undefined
            ? html`<div class="meter ${low ? "bad" : ""}"><div style="width:${Math.max(0, Math.min(100, battery))}%"></div></div>`
            : nothing}
        </div>
        <div class="tile">
          <p class="label">${icon(mdiWifi, 14)} Wi-Fi</p>
          <p class="stat">${vacuum.wifi !== undefined ? signalLabel(vacuum.wifi) : "–"}</p>
          ${vacuum.wifi !== undefined ? html`<p class="muted tiny">${vacuum.wifi} dBm</p>` : nothing}
        </div>
        <div class="tile">
          <p class="label">${icon(mdiTrashCanOutline, 14)} Bin</p>
          <p class="stat">${vacuum.emptyingBin ? "Emptying" : "OK"}</p>
        </div>
      </div>
      ${this._controls(vacuum)} ${this._settings(vacuum)}
    </section>`;
  }

  private _rooms(vacuum: Vacuum) {
    const online = vacuum.activity !== "offline";
    return html`<section class="panel card">
      <div class="row"><h2 class="heading">Rooms</h2></div>
      ${vacuum.rooms.length === 0
        ? html`<p class="empty">No rooms yet. Draw them on the map in the SharkClean app.</p>`
        : html`<div class="rooms">
            ${vacuum.rooms.map(
              (room) => html`<button class="room" ?disabled=${!online} @click=${() => this._room(room.button)}>
                <b>${room.name}</b>
                <span class="muted tiny">${this._sent === room.button ? "Sent" : "Tap to clean"}</span>
              </button>`,
            )}
          </div>`}
      ${vacuum.rooms.length === 1
        ? html`<p class="muted tiny">The map is one big room. Split it in the SharkClean app to clean rooms on their own.</p>`
        : nothing}
    </section>`;
  }

  private _plan(vacuum: Vacuum) {
    const plan = vacuum.floorPlan;
    const picture = plan ? attr<string>(plan, "entity_picture") : undefined;
    if (!plan || !picture || !isAvailable(plan)) return nothing;
    return html`<section class="panel card">
      <div class="row"><h2 class="heading">Floor plan</h2></div>
      <button class="plan" aria-label="Open the floor plan" @click=${() => moreInfo(this, plan.entity_id)}>
        <img src=${this.hass.hassUrl(picture)} alt=${`${vacuum.name} floor plan`} />
      </button>
    </section>`;
  }

  protected override render() {
    const vacuums = findVacuums(this.hass);
    if (vacuums.length === 0) {
      return html`<section class="panel card empty-card">
        ${icon(mdiRobotVacuum, 40)}
        <p>No robot vacuums yet.</p>
        <p class="muted small">Add your vacuum's integration to Home Assistant and it will show up here.</p>
      </section>`;
    }
    return html`${vacuums.map(
      (vacuum) => html`<div class="columns">
        ${this._status(vacuum)}
        <div class="stack">${this._rooms(vacuum)} ${this._plan(vacuum)}</div>
      </div>`,
    )}`;
  }

  static override styles = [
    theme,
    views,
    css`
      :host {
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      .columns > .main {
        flex: 3 1 480px;
      }
      .columns > .stack {
        flex: 2 1 320px;
      }
      .stack {
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      .hero {
        display: flex;
        align-items: center;
        gap: 18px;
        padding: 6px 0;
      }
      .robot {
        width: 96px;
        height: 96px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        flex: none;
        color: var(--hp-muted);
        border: 2px solid var(--hp-line);
        background: radial-gradient(circle, rgba(56, 225, 255, 0.08), transparent 70%);
      }
      .cleaning .robot,
      .returning .robot {
        color: var(--hp-cyan);
        border-color: var(--hp-cyan);
        box-shadow: 0 0 24px rgba(56, 225, 255, 0.45);
        animation: spin 6s linear infinite;
      }
      .docked .robot {
        color: var(--hp-green);
        border-color: rgba(61, 245, 160, 0.6);
      }
      .paused .robot {
        color: var(--hp-amber);
        border-color: rgba(255, 181, 71, 0.6);
      }
      .error .robot {
        color: var(--hp-red);
        border-color: rgba(255, 107, 74, 0.7);
        box-shadow: 0 0 20px rgba(255, 107, 74, 0.35);
      }
      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .robot {
          animation: none !important;
        }
      }
      .state {
        font-size: 30px;
        margin: 0;
      }
      .alert {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        align-self: flex-start;
      }
      .facts {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 8px;
      }
      .facts .label {
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
      .controls {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .controls .btn {
        min-height: 48px;
        padding: 0 18px;
      }
      .setting {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .chips {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .chips .chip {
        cursor: pointer;
        padding: 8px 16px;
        font-size: 13px;
        font-family: inherit;
        color: var(--hp-muted);
        background: rgba(56, 225, 255, 0.04);
      }
      .chips .chip.on {
        color: var(--hp-cyan);
        background: rgba(56, 225, 255, 0.12);
        box-shadow: 0 0 12px rgba(56, 225, 255, 0.3);
      }
      .chips .chip[disabled] {
        opacity: 0.5;
        cursor: default;
      }
      .rooms {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
        gap: 8px;
      }
      .room {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 4px;
        padding: 14px;
        border-radius: 12px;
        border: 1px solid var(--hp-line);
        background: rgba(56, 225, 255, 0.04);
        color: inherit;
        font: inherit;
        cursor: pointer;
        text-align: left;
      }
      .room:hover:not([disabled]) {
        border-color: rgba(56, 225, 255, 0.6);
      }
      .room[disabled] {
        opacity: 0.5;
        cursor: default;
      }
      .plan {
        padding: 0;
        border: 1px solid var(--hp-line);
        border-radius: 12px;
        overflow: hidden;
        background: #f4f6f8;
        cursor: zoom-in;
      }
      .plan img {
        display: block;
        width: 100%;
        max-height: 360px;
        object-fit: contain;
      }
      @media (max-width: 520px) {
        .facts {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
        .hero .robot {
          width: 72px;
          height: 72px;
        }
      }
    `,
  ];
}

define("hp-cleaning-view", HpCleaningView);
