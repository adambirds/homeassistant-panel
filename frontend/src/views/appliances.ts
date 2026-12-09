import {
  mdiAlertOutline,
  mdiCheck,
  mdiDishwasher,
  mdiDotsHorizontal,
  mdiFridgeOutline,
  mdiLightningBolt,
  mdiPower,
  mdiPowerPlugOutline,
  mdiPowerSocketUk,
  mdiPrinter,
  mdiStop,
  mdiStove,
  mdiTumbleDryer,
  mdiWashingMachine,
} from "@mdi/js";
import { LitElement, css, html, nothing } from "lit";

import {
  applianceKind,
  findAppliances,
  finishTime,
  isFinished,
  isRunning,
  progressPercent,
  type Appliance,
  type ApplianceKind,
} from "../lib/appliances";
import { define } from "../lib/define";
import { dailyEnergy, energySensors, totalsBySensor, type EnergyDay, type StatisticsResponse } from "../lib/energy";
import { attr, deviceName, domainOf, friendlyName, isAvailable, moreInfo } from "../lib/entities";
import { clock, untilTime } from "../lib/format";
import { icon } from "../lib/icons";
import type { HassEntity, HomeAssistant, PanelConfig } from "../lib/types";
import { readHomeConnect } from "../lib/homeconnect";
import { isSamsungWasher } from "../lib/washer";
import { theme, views } from "../styles";
import "../components/homeconnect-controls";
import "../components/washer-controls";

const ENERGY_DAYS = 7;
const ENERGY_REFRESH_MS = 30 * 60_000;
const CONFIRM_MS = 4_000;
const RING_RADIUS = 40;
const RING_LENGTH = 2 * Math.PI * RING_RADIUS;

const KIND_ICONS: Record<ApplianceKind, string> = {
  dishwasher: mdiDishwasher,
  oven: mdiStove,
  washer: mdiWashingMachine,
  dryer: mdiTumbleDryer,
  fridge: mdiFridgeOutline,
  other: mdiPowerPlugOutline,
};

const INK_COLOURS: [RegExp, string, string][] = [
  [/cyan/, "#38e1ff", "Cyan"],
  [/magenta/, "#ff7eb6", "Magenta"],
  [/yellow/, "#f4e06d", "Yellow"],
  [/black|photo/, "#c9dcef", "Black"],
];

type Phase = "running" | "finished" | "idle" | "offline";

export class HpAppliancesView extends LitElement {
  static override properties = {
    hass: { attribute: false },
    config: { attribute: false },
    now: { attribute: false },
    _energy: { state: true },
    _energyError: { state: true },
    _confirm: { state: true },
  };

  declare hass: HomeAssistant;
  declare config: PanelConfig;
  declare now: Date;
  declare _energy?: EnergyDay[];
  declare _energyError: boolean;
  declare _confirm?: string;

  private _timer?: number;
  private _confirmTimer?: number;

  constructor() {
    super();
    this.now = new Date();
    this._energyError = false;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    void this._loadEnergy();
    this._timer = window.setInterval(() => void this._loadEnergy(), ENERGY_REFRESH_MS);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    window.clearInterval(this._timer);
    window.clearTimeout(this._confirmTimer);
  }

  private async _loadEnergy(): Promise<void> {
    if (!this.hass) return;
    const ids = energySensors(this.hass);
    if (ids.length === 0) {
      this._energy = [];
      return;
    }
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    start.setDate(start.getDate() - (ENERGY_DAYS - 1));
    try {
      const response = await this.hass.callWS<StatisticsResponse>({
        type: "recorder/statistics_during_period",
        start_time: start.toISOString(),
        period: "day",
        statistic_ids: ids,
        types: ["change"],
        units: { energy: "kWh" },
      });
      this._energy = dailyEnergy(response);
      this._energyError = false;
    } catch (err) {
      console.warn("home-panel: energy statistics", err);
      this._energyError = true;
    }
  }

  private _state(entity: HassEntity | undefined): string {
    if (!entity) return "–";
    return this.hass.formatEntityState?.(entity) ?? entity.state;
  }

  /** Stopping a programme needs a second tap within a few seconds. */
  private _stop(button: HassEntity): void {
    if (this._confirm !== button.entity_id) {
      this._confirm = button.entity_id;
      window.clearTimeout(this._confirmTimer);
      this._confirmTimer = window.setTimeout(() => {
        this._confirm = undefined;
      }, CONFIRM_MS);
      return;
    }
    this._confirm = undefined;
    void this.hass.callService("button", "press", {}, { entity_id: button.entity_id });
  }

  private _toggle(entity: HassEntity): void {
    void this.hass.callService("homeassistant", "toggle", {}, { entity_id: entity.entity_id });
  }

  private _phase(appliance: Appliance): Phase {
    if (!isAvailable(appliance.state)) return "offline";
    if (isFinished(appliance)) return "finished";
    return isRunning(appliance) ? "running" : "idle";
  }

  /** One line under the name: what it's doing now. */
  private _status(appliance: Appliance, phase: Phase): string {
    if (phase === "offline") return "Offline";
    if (phase === "finished") return "Programme finished";
    if (phase === "running" && isAvailable(appliance.job)) return this._state(appliance.job);
    return this._state(appliance.state);
  }

  private _ring(appliance: Appliance, phase: Phase) {
    const progress = progressPercent(appliance);
    const filled = phase === "finished" ? 100 : phase === "running" ? (progress ?? 0) : 0;
    const centre =
      phase === "finished"
        ? icon(mdiCheck, 34)
        : phase === "running" && progress !== null
          ? html`<span class="percent">${Math.round(progress)}<small>%</small></span>`
          : icon(KIND_ICONS[applianceKind(appliance)], 34);
    return html`<div class="ring ${phase}">
      <svg class="dial" viewBox="0 0 100 100" aria-hidden="true">
        <circle class="track" cx="50" cy="50" r=${RING_RADIUS}></circle>
        <circle
          class="fill"
          cx="50"
          cy="50"
          r=${RING_RADIUS}
          stroke-dasharray=${RING_LENGTH}
          stroke-dashoffset=${RING_LENGTH * (1 - filled / 100)}
        ></circle>
      </svg>
      <span class="centre">${centre}</span>
    </div>`;
  }

  private _appliance(appliance: Appliance) {
    const phase = this._phase(appliance);
    const finish = phase === "running" ? finishTime(appliance, this.now) : null;
    const zone = this.hass.config.time_zone;
    const facts: [string, string][] = [];
    if (phase === "running" && isAvailable(appliance.programme)) facts.push(["Programme", this._state(appliance.programme)]);
    if (appliance.door) facts.push(["Door", this._state(appliance.door)]);
    if (isAvailable(appliance.temperature)) facts.push(["Temperature", this._state(appliance.temperature)]);
    if (isAvailable(appliance.powerUse)) facts.push(["Using", this._state(appliance.powerUse)]);
    if (isAvailable(appliance.energy)) facts.push(["Energy to date", this._state(appliance.energy)]);
    const powerOn = appliance.power?.state === "on";
    const washer = isSamsungWasher(this.hass, appliance.deviceId);
    const connected = phase === "offline" ? null : readHomeConnect(this.hass, appliance.deviceId, applianceKind(appliance));
    // A running dishwasher has nothing to adjust; a running oven has its temperature.
    const homeConnect = connected && !(phase === "running" && connected.kind === "dishwasher") ? connected : null;
    const wide = washer || homeConnect !== null;
    const chip = { running: "Running", finished: "Finished", idle: "Idle", offline: "Offline" }[phase];
    const chipClass = { running: "warm", finished: "good", idle: "", offline: "bad" }[phase];
    return html`<section class="panel appliance ${phase} ${wide ? "wide" : ""}">
      <div class="status">
        <div class="summary">
          ${this._ring(appliance, phase)}
          <div class="grow">
            <div class="row top">
              <h3 class="name">${appliance.name}</h3>
              <span class="spacer"></span>
              <span class="chip ${chipClass}">${chip}</span>
            </div>
            <p class="state">${this._status(appliance, phase)}</p>
            ${finish
              ? html`<p class="small amber">Finishes ${untilTime(finish, this.now, zone)} · ${clock(finish, zone)}</p>`
              : phase === "finished"
                ? html`<p class="small green">Ready to empty</p>`
                : nothing}
          </div>
        </div>
        ${appliance.alerts.length
          ? html`<div class="alerts">
              ${appliance.alerts.map(
                (alert) =>
                  html`<span class="chip bad">${icon(mdiAlertOutline, 14)} ${friendlyName(alert).replace(appliance.name, "").trim()}</span>`,
              )}
            </div>`
          : nothing}
        ${facts.length
          ? html`<dl class="facts">
              ${facts.map(([label, value]) => html`<div><dt class="label">${label}</dt><dd>${value}</dd></div>`)}
            </dl>`
          : nothing}
        <div class="row actions">
          ${appliance.power
            ? html`<button
                class="btn ${powerOn ? "on" : ""}"
                ?disabled=${!isAvailable(appliance.power)}
                aria-pressed=${powerOn ? "true" : "false"}
                @click=${() => appliance.power && this._toggle(appliance.power)}
              >
                ${icon(mdiPower, 18)} ${powerOn ? "On" : "Off"}
              </button>`
            : nothing}
          ${appliance.stop && phase === "running"
            ? html`<button class="btn danger" @click=${() => appliance.stop && this._stop(appliance.stop)}>
                ${icon(mdiStop, 18)} ${this._confirm === appliance.stop.entity_id ? "Tap again to stop" : "Stop programme"}
              </button>`
            : nothing}
          <span class="spacer"></span>
          ${appliance.state
            ? html`<button
                class="btn round"
                aria-label="More details"
                @click=${() => appliance.state && moreInfo(this, appliance.state.entity_id)}
              >
                ${icon(mdiDotsHorizontal, 18)}
              </button>`
            : nothing}
        </div>
      </div>
      ${washer
        ? html`<div class="controls">
            <p class="label">Programme</p>
            <hp-washer-controls .hass=${this.hass} .deviceId=${appliance.deviceId}></hp-washer-controls>
          </div>`
        : homeConnect
          ? html`<div class="controls">
              <p class="label">${phase === "running" ? "Adjust" : "Controls"}</p>
              <hp-homeconnect-controls
                .hass=${this.hass}
                .appliance=${homeConnect}
                .running=${phase === "running"}
              ></hp-homeconnect-controls>
            </div>`
          : nothing}
    </section>`;
  }

  private _energyCard() {
    const days = this._energy;
    const zone = this.hass.config.time_zone;
    return html`<section class="panel card energy">
      <div class="row">
        <span class="amber">${icon(mdiLightningBolt, 22)}</span>
        <h2 class="heading">Energy</h2>
        <span class="spacer"></span>
        <span class="label">Last ${ENERGY_DAYS} days</span>
      </div>
      ${this._energyError
        ? html`<p class="empty">Couldn't load energy history.</p>`
        : !days
          ? html`<p class="empty">Loading…</p>`
          : days.length === 0
            ? html`<p class="empty">No devices report energy use yet.</p>`
            : this._energyBody(days, zone)}
    </section>`;
  }

  private _energyBody(days: EnergyDay[], zone: string | undefined) {
    const total = days.reduce((sum, day) => sum + day.total, 0);
    const today = days.find((day) => day.start.toDateString() === this.now.toDateString());
    const busiest = days.reduce((top, day) => (day.total > top.total ? day : top), days[0]!);
    const max = Math.max(0.1, busiest.total);
    const sensors = totalsBySensor(days);
    const weekday = (date: Date) => date.toLocaleDateString("en-GB", { weekday: "short", timeZone: zone });
    const tiles: [string, string, string][] = [
      ["Total", total.toFixed(1), "kWh"],
      ["Today", (today?.total ?? 0).toFixed(1), "kWh"],
      ["Daily average", (total / days.length).toFixed(1), "kWh"],
      ["Busiest", weekday(busiest.start), `${busiest.total.toFixed(1)} kWh`],
    ];
    return html`
      <div class="tiles">
        ${tiles.map(
          ([label, value, unit]) => html`<div class="tile">
            <p class="label">${label}</p>
            <p><span class="figure">${value}</span> <span class="muted small">${unit}</span></p>
          </div>`,
        )}
      </div>
      <div class="bars" role="img" aria-label="Energy use per day">
        ${days.map((day) => {
          const isToday = day === today;
          return html`<div class="bar ${isToday ? "today" : ""}">
            <span class="value">${day.total >= 0.05 ? day.total.toFixed(1) : ""}</span>
            <div class="column"><div style="height:${Math.max((day.total / max) * 100, 2)}%"></div></div>
            <span class="day">${isToday ? "Today" : weekday(day.start)}</span>
          </div>`;
        })}
      </div>
      <div class="list">
        ${sensors.map(([id, value]) => {
          const entity = this.hass.states[id];
          const deviceId = this.hass.entities[id]?.device_id;
          const name = deviceId ? deviceName(this.hass, deviceId) : entity ? friendlyName(entity) : id;
          const share = total > 0 ? (value / total) * 100 : 0;
          return html`<div class="share">
            <div class="row">
              <span class="grow ellipsis">${name}</span>
              <span class="muted small">${Math.round(share)}%</span>
              <b>${value.toFixed(2)} kWh</b>
            </div>
            <div class="meter warm"><div style="width:${share}%"></div></div>
          </div>`;
        })}
      </div>
      <p class="muted tiny">Only devices that measure their own use are counted.</p>
    `;
  }

  private _othersCard() {
    const ink = Object.values(this.hass.states).filter(
      (entity): entity is HassEntity => entity !== undefined && entity.entity_id.includes("_cartridge"),
    );
    const printer = Object.values(this.hass.states).find(
      (entity) =>
        entity !== undefined &&
        domainOf(entity.entity_id) === "sensor" &&
        /officejet|printer|laserjet|envy|deskjet/.test(entity.entity_id) &&
        attr<string>(entity, "device_class") === "enum",
    );
    const heaters = new Set(this.config.heater_entities);
    const plugs = Object.values(this.hass.states).filter(
      (entity): entity is HassEntity =>
        entity !== undefined &&
        domainOf(entity.entity_id) === "switch" &&
        !heaters.has(entity.entity_id) &&
        !this.hass.entities[entity.entity_id]?.entity_category &&
        (attr<string>(entity, "device_class") === "outlet" || entity.entity_id.includes("plug")),
    );
    if (ink.length === 0 && plugs.length === 0) return nothing;
    const inkInfo = (id: string): [string, string] => {
      const match = INK_COLOURS.find(([pattern]) => pattern.test(id));
      return match ? [match[1], match[2]] : ["#c9dcef", "Ink"];
    };
    return html`<section class="panel card others">
      <h2 class="heading">Other devices</h2>
      ${ink.length
        ? html`<div class="device">
            <div class="row">
              <span class="cyan">${icon(mdiPrinter, 24)}</span>
              <span class="grow"><b>Printer</b></span>
              ${printer ? html`<span class="chip">${this._state(printer)}</span>` : nothing}
            </div>
            <div class="inks">
              ${ink.map((cartridge) => {
                const level = Number.parseFloat(cartridge.state);
                const known = Number.isFinite(level);
                const low = known && level <= 15;
                const [colour, name] = inkInfo(cartridge.entity_id);
                return html`<div class="ink" title=${friendlyName(cartridge)}>
                  <span class="small">${name}</span>
                  <div class="meter"><div style="width:${known ? level : 0}%;background:${colour};box-shadow:0 0 8px ${colour}"></div></div>
                  <span class="small ${low ? "red" : "muted"}">${known ? `${level}%` : "–"}</span>
                </div>`;
              })}
            </div>
          </div>`
        : nothing}
      ${plugs.map((plug) => {
        const on = plug.state === "on";
        return html`<div class="device row">
          <span class=${on ? "cyan" : "muted"}>${icon(mdiPowerSocketUk, 24)}</span>
          <span class="grow ellipsis">${friendlyName(plug)}</span>
          <button
            class="btn ${on ? "on" : ""}"
            ?disabled=${!isAvailable(plug)}
            aria-pressed=${on ? "true" : "false"}
            @click=${() => this._toggle(plug)}
          >
            ${icon(mdiPower, 16)} ${!isAvailable(plug) ? "Offline" : on ? "On" : "Off"}
          </button>
        </div>`;
      })}
    </section>`;
  }

  protected override render() {
    const order: Record<Phase, number> = { running: 0, finished: 1, idle: 2, offline: 3 };
    const appliances = findAppliances(this.hass).sort(
      (a, b) => order[this._phase(a)] - order[this._phase(b)] || a.name.localeCompare(b.name),
    );
    return html`
      ${appliances.length
        ? html`<div class="appliances">${appliances.map((appliance) => this._appliance(appliance))}</div>`
        : html`<section class="panel empty-card">
            No connected appliances found. Appliances appear here when their integration reports an operation state
            (Home Connect, SmartThings and similar).
          </section>`}
      <div class="lower">${this._energyCard()} ${this._othersCard()}</div>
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
      .appliances {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
        gap: 14px;
        align-items: stretch;
      }
      @media (min-width: 1300px) {
        .appliance.wide {
          grid-column: span 2;
        }
      }
      .appliance {
        padding: 18px;
        display: grid;
        gap: 18px;
        min-width: 0;
        transition: border-color 0.3s, box-shadow 0.3s;
      }
      .appliance.wide {
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      }
      .appliance.running {
        border-color: rgba(255, 181, 71, 0.55);
        box-shadow: 0 0 22px rgba(255, 181, 71, 0.16), inset 0 0 28px rgba(255, 181, 71, 0.06);
      }
      .appliance.finished {
        border-color: rgba(61, 245, 160, 0.45);
        box-shadow: 0 0 22px rgba(61, 245, 160, 0.12), inset 0 0 28px rgba(61, 245, 160, 0.05);
      }
      .appliance.offline {
        opacity: 0.6;
      }
      .status {
        display: flex;
        flex-direction: column;
        gap: 14px;
        min-width: 0;
      }
      .summary {
        display: flex;
        gap: 16px;
        align-items: center;
      }
      .top {
        gap: 8px;
        align-items: flex-start;
      }
      .name {
        font-size: 19px;
        font-weight: 600;
      }
      .state {
        margin-top: 4px;
        font-size: 14px;
        color: var(--hp-muted);
      }
      .ring {
        position: relative;
        width: 92px;
        height: 92px;
        flex: none;
        --ring: rgba(56, 225, 255, 0.55);
        color: var(--hp-muted);
      }
      .ring.running {
        --ring: var(--hp-amber);
        color: var(--hp-amber);
      }
      .ring.finished {
        --ring: var(--hp-green);
        color: var(--hp-green);
      }
      .ring .dial {
        width: 100%;
        height: 100%;
        transform: rotate(-90deg);
      }
      .ring circle {
        fill: none;
        stroke-width: 7;
      }
      .ring .track {
        stroke: rgba(56, 225, 255, 0.1);
      }
      .ring .fill {
        stroke: var(--ring);
        stroke-linecap: round;
        filter: drop-shadow(0 0 4px var(--ring));
        transition: stroke-dashoffset 0.6s;
      }
      .centre {
        position: absolute;
        inset: 0;
        display: grid;
        place-items: center;
      }
      .percent {
        font-family: var(--hp-display);
        font-size: 26px;
        font-weight: 600;
      }
      .percent small {
        font-size: 13px;
      }
      .alerts {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .facts {
        margin: 0;
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
        gap: 8px;
      }
      .facts div {
        border: 1px solid var(--hp-line-soft);
        border-radius: 10px;
        padding: 8px 12px;
        background: rgba(7, 16, 28, 0.6);
      }
      .facts dd {
        margin: 2px 0 0;
        font-size: 15px;
        font-weight: 600;
      }
      .actions {
        flex-wrap: wrap;
        margin-top: auto;
      }
      .controls {
        display: flex;
        flex-direction: column;
        gap: 10px;
        min-width: 0;
        padding-left: 18px;
        border-left: 1px solid var(--hp-line-soft);
      }
      @media (max-width: 1299px) {
        .controls {
          padding-left: 0;
          border-left: none;
          padding-top: 14px;
          border-top: 1px solid var(--hp-line-soft);
        }
      }
      .lower {
        display: grid;
        grid-template-columns: minmax(0, 2fr) minmax(300px, 1fr);
        gap: 14px;
        align-items: start;
      }
      @media (max-width: 1100px) {
        .lower {
          grid-template-columns: minmax(0, 1fr);
        }
      }
      .tiles {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
        gap: 8px;
      }
      .figure {
        font-family: var(--hp-display);
        font-size: 26px;
        font-weight: 600;
      }
      .bars {
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: minmax(0, 1fr);
        gap: 10px;
        height: 170px;
        padding-top: 4px;
      }
      .bar {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
        min-width: 0;
      }
      .column {
        flex: 1;
        width: 100%;
        max-width: 56px;
        display: flex;
        align-items: flex-end;
        border-radius: 8px;
        background: rgba(56, 225, 255, 0.05);
      }
      .column div {
        width: 100%;
        border-radius: 8px;
        background: linear-gradient(180deg, var(--hp-amber), #c77d1a);
        box-shadow: 0 0 12px rgba(255, 181, 71, 0.35);
        transition: height 0.4s;
      }
      .bar.today .column div {
        background: linear-gradient(180deg, var(--hp-cyan), #1aa6c9);
        box-shadow: 0 0 12px rgba(56, 225, 255, 0.4);
      }
      .value {
        font-size: 12px;
        font-weight: 600;
        min-height: 16px;
      }
      .day {
        font-size: 11px;
        color: var(--hp-muted);
      }
      .bar.today .day {
        color: var(--hp-cyan);
      }
      .share {
        display: flex;
        flex-direction: column;
        gap: 6px;
        padding: 10px 12px;
        border-radius: 10px;
        border: 1px solid var(--hp-line-soft);
        background: rgba(7, 16, 28, 0.6);
      }
      .device {
        padding: 12px;
        border-radius: 10px;
        border: 1px solid var(--hp-line-soft);
        background: rgba(7, 16, 28, 0.6);
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .device.row {
        flex-direction: row;
      }
      .inks {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .ink {
        display: grid;
        grid-template-columns: 64px 1fr 40px;
        align-items: center;
        gap: 10px;
      }
      .ink .meter {
        height: 8px;
      }
      .ink span:last-child {
        text-align: right;
      }
    `,
  ];
}

define("hp-appliances-view", HpAppliancesView);

declare global {
  interface HTMLElementTagNameMap {
    "hp-appliances-view": HpAppliancesView;
  }
}
