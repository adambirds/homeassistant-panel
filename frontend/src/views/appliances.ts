import { mdiAlertOutline, mdiDotsHorizontal, mdiLightningBolt, mdiPower, mdiPrinter, mdiPowerSocketUk, mdiStop } from "@mdi/js";
import { LitElement, css, html, nothing, svg } from "lit";

import { findAppliances, finishTime, isRunning, progressPercent, type Appliance } from "../lib/appliances";
import { dailyEnergy, energySensors, totalsBySensor, type EnergyDay, type StatisticsResponse } from "../lib/energy";
import { attr, deviceName, domainOf, friendlyName, isAvailable, moreInfo } from "../lib/entities";
import { clock, dayLabel, untilTime } from "../lib/format";
import { icon } from "../lib/icons";
import type { HassEntity, HomeAssistant, PanelConfig } from "../lib/types";
import { theme, views } from "../styles";
import { define } from "../lib/define";
import { isSamsungWasher } from "../lib/washer";
import "../components/washer-controls";

const ENERGY_DAYS = 7;
const ENERGY_REFRESH_MS = 30 * 60_000;
const CONFIRM_MS = 4_000;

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

  private _appliance(appliance: Appliance) {
    const running = isRunning(appliance);
    const progress = progressPercent(appliance);
    const finish = finishTime(appliance, this.now);
    const zone = this.hass.config.time_zone;
    const offline = !isAvailable(appliance.state);
    const facts: [string, string][] = [];
    if (appliance.door) facts.push(["Door", this._state(appliance.door)]);
    if (isAvailable(appliance.temperature)) facts.push(["Temperature", this._state(appliance.temperature)]);
    if (isAvailable(appliance.powerUse)) facts.push(["Using", this._state(appliance.powerUse)]);
    if (isAvailable(appliance.energy)) facts.push(["Energy to date", this._state(appliance.energy)]);
    const powerOn = appliance.power?.state === "on";
    return html`<section class="panel card appliance ${running ? "running" : ""}">
      <div class="row">
        <div class="grow">
          <h3 class="name">${appliance.name}</h3>
          <p class="muted small">${offline ? "Offline" : this._state(appliance.state)}</p>
        </div>
        <span class="chip ${running ? "warm" : offline ? "bad" : ""}">${running ? "Running" : offline ? "Offline" : "Idle"}</span>
      </div>
      ${running
        ? html`<div class="run">
            ${isAvailable(appliance.programme) ? html`<p class="stat">${this._state(appliance.programme)}</p>` : nothing}
            ${progress !== null
              ? html`<div class="meter warm"><div style="width:${progress}%"></div></div>
                  <p class="small muted">${Math.round(progress)} % done</p>`
              : nothing}
            ${finish
              ? html`<p class="small amber">Finishes ${untilTime(finish, this.now, zone)} (${clock(finish, zone)})</p>`
              : nothing}
          </div>`
        : nothing}
      ${appliance.alerts.length
        ? html`<div class="alerts">
            ${appliance.alerts.map(
              (alert) => html`<span class="chip bad">${icon(mdiAlertOutline, 14)} ${friendlyName(alert).replace(appliance.name, "").trim()}</span>`,
            )}
          </div>`
        : nothing}
      ${facts.length
        ? html`<div class="facts">
            ${facts.map(([label, value]) => html`<div class="tile"><p class="label">${label}</p><p class="stat">${value}</p></div>`)}
          </div>`
        : nothing}
      ${isSamsungWasher(this.hass, appliance.deviceId)
        ? html`<hp-washer-controls .hass=${this.hass} .deviceId=${appliance.deviceId}></hp-washer-controls>`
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
        ${appliance.stop && running
          ? html`<button class="btn danger" @click=${() => appliance.stop && this._stop(appliance.stop)}>
              ${icon(mdiStop, 18)} ${this._confirm === appliance.stop.entity_id ? "Tap again to stop" : "Stop programme"}
            </button>`
          : nothing}
        <span class="spacer"></span>
        ${appliance.state
          ? html`<button class="btn round" aria-label="More details" @click=${() => appliance.state && moreInfo(this, appliance.state.entity_id)}>
              ${icon(mdiDotsHorizontal, 18)}
            </button>`
          : nothing}
      </div>
    </section>`;
  }

  private _energyChart(days: EnergyDay[]) {
    const max = Math.max(0.1, ...days.map((day) => day.total));
    const width = 100 / Math.max(1, days.length);
    const zone = this.hass.config.time_zone;
    return html`<div class="chart" role="img" aria-label="Energy use per day">
      <svg viewBox="0 0 100 60" preserveAspectRatio="none">
        ${days.map((day, index) => {
          const height = (day.total / max) * 52;
          return svg`<rect x=${index * width + width * 0.2} y=${58 - height} width=${width * 0.6} height=${Math.max(height, 0.5)} rx="1"></rect>`;
        })}
      </svg>
      <div class="days" style="grid-template-columns: repeat(${days.length}, 1fr)">
        ${days.map(
          (day) => html`<div><b>${day.total.toFixed(1)}</b><span class="muted">${dayLabel(day.start.toISOString(), zone)}</span></div>`,
        )}
      </div>
    </div>`;
  }

  private _energyCard() {
    const days = this._energy;
    const total = days?.reduce((sum, day) => sum + day.total, 0) ?? 0;
    const sensors = days ? totalsBySensor(days) : [];
    return html`<section class="panel card">
      <div class="row">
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
            : html`<p class="row"><span class="amber">${icon(mdiLightningBolt, 26)}</span><span class="big">${total.toFixed(1)}</span><span class="muted">kWh measured</span></p>
                ${this._energyChart(days)}
                <div class="list">
                  ${sensors.map(([id, value]) => {
                    const entity = this.hass.states[id];
                    const deviceId = this.hass.entities[id]?.device_id;
                    const name = deviceId ? deviceName(this.hass, deviceId) : entity ? friendlyName(entity) : id;
                    return html`<div class="item"><span class="grow ellipsis">${name}</span><b>${value.toFixed(2)} kWh</b></div>`;
                  })}
                </div>
                <p class="muted tiny">Only devices that measure their own use are counted.</p>`}
    </section>`;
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
    const colour = (id: string) =>
      id.includes("cyan") ? "#38e1ff" : id.includes("magenta") ? "#ff7eb6" : id.includes("yellow") ? "#f4e06d" : "#c9dcef";
    return html`<section class="panel card">
      <h2 class="heading">Other devices</h2>
      ${ink.length
        ? html`<div class="item printer">
            <span class="cyan">${icon(mdiPrinter, 26)}</span>
            <div class="grow">
              <p class="stat">Printer</p>
              <p class="muted small">${printer ? this._state(printer) : ""}</p>
              <div class="inks">
                ${ink.map((cartridge) => {
                  const level = Number.parseFloat(cartridge.state);
                  const low = Number.isFinite(level) && level <= 15;
                  return html`<div class="ink" title=${friendlyName(cartridge)}>
                    <div class="tank"><div style="height:${Number.isFinite(level) ? level : 0}%;background:${colour(cartridge.entity_id)}"></div></div>
                    <span class="tiny ${low ? "red" : "muted"}">${Number.isFinite(level) ? `${level}%` : "–"}</span>
                  </div>`;
                })}
              </div>
            </div>
          </div>`
        : nothing}
      ${plugs.map((plug) => {
        const on = plug.state === "on";
        return html`<div class="item">
          <span class=${on ? "cyan" : "muted"}>${icon(mdiPowerSocketUk, 24)}</span>
          <span class="grow">${friendlyName(plug)}</span>
          <button class="btn ${on ? "on" : ""}" ?disabled=${!isAvailable(plug)} aria-pressed=${on ? "true" : "false"} @click=${() => this._toggle(plug)}>
            ${!isAvailable(plug) ? "Offline" : on ? "On" : "Off"}
          </button>
        </div>`;
      })}
    </section>`;
  }

  protected override render() {
    const appliances = findAppliances(this.hass);
    return html`
      ${appliances.length
        ? html`<div class="appliances">${appliances.map((appliance) => this._appliance(appliance))}</div>`
        : html`<section class="panel empty-card">No connected appliances found. Appliances appear here when their integration reports an operation state (Home Connect, SmartThings and similar).</section>`}
      <div class="columns">${this._energyCard()} ${this._othersCard()}</div>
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
        grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
        gap: 14px;
        align-items: start;
      }
      .appliance.running {
        border-color: rgba(255, 181, 71, 0.55);
        box-shadow: 0 0 22px rgba(255, 181, 71, 0.16), inset 0 0 28px rgba(255, 181, 71, 0.06);
      }
      .name {
        font-size: 17px;
        font-weight: 600;
      }
      .run {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .alerts {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .facts {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 8px;
      }
      .actions {
        flex-wrap: wrap;
      }
      .chart svg {
        width: 100%;
        height: 120px;
        display: block;
      }
      .chart rect {
        fill: var(--hp-amber);
        filter: drop-shadow(0 0 2px #ffb547);
      }
      .days {
        display: grid;
        text-align: center;
        font-size: 11px;
        margin-top: 6px;
      }
      .days div {
        display: flex;
        flex-direction: column;
      }
      .printer {
        align-items: flex-start;
      }
      .inks {
        display: flex;
        gap: 14px;
        margin-top: 8px;
      }
      .ink {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
      }
      .tank {
        width: 18px;
        height: 46px;
        border-radius: 4px;
        border: 1px solid var(--hp-line-soft);
        display: flex;
        align-items: flex-end;
        overflow: hidden;
      }
      .tank div {
        width: 100%;
        box-shadow: 0 0 6px currentColor;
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
