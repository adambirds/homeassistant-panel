import { mdiWaterOutline, mdiWeatherWindy } from "@mdi/js";
import { LitElement, css, html, nothing } from "lit";

import "../components/radar-map";
import { compassPoint, conditionLabel, dayLabel, hourLabel } from "../lib/format";
import { icon, weatherIcon } from "../lib/icons";
import type { Forecast, HassEntity, HomeAssistant, Nowcast, PanelConfig } from "../lib/types";
import { theme } from "../styles";
import { define } from "../lib/define";

function attr<T>(entity: HassEntity | undefined, key: string): T | undefined {
  return entity?.attributes[key] as T | undefined;
}

/** Full-screen radar, rain nowcast, and hourly and daily forecasts. */
export class HpWeatherView extends LitElement {
  static override properties = {
    hass: { attribute: false },
    config: { attribute: false },
    hourly: { attribute: false },
    daily: { attribute: false },
    nowcast: { attribute: false },
  };

  declare hass: HomeAssistant;
  declare config: PanelConfig;
  declare hourly: Forecast[];
  declare daily: Forecast[];
  declare nowcast?: Nowcast;

  constructor() {
    super();
    this.hourly = [];
    this.daily = [];
  }

  private _nowcastChart(nowcast: Nowcast) {
    const zone = this.hass.config.time_zone;
    const peak = Math.max(1, ...nowcast.steps.map((step) => step.precipitation));
    return html`
      <div class="nowcast">
        ${nowcast.steps.map(
          (step, index) => html`<div class="bar-col" title="${step.precipitation} mm">
            <div class="bar" style="height:${Math.max(2, (step.precipitation / peak) * 100)}%"></div>
            <span>${index % 2 === 0 ? hourLabel(step.time, zone) : ""}</span>
          </div>`,
        )}
      </div>
    `;
  }

  private _daily() {
    if (this.daily.length === 0) return nothing;
    const lows = this.daily.map((day) => day.templow ?? day.temperature ?? 0);
    const highs = this.daily.map((day) => day.temperature ?? 0);
    const min = Math.min(...lows);
    const max = Math.max(...highs);
    const span = Math.max(1, max - min);
    const zone = this.hass.config.time_zone;
    return html`
      <section class="panel card">
        <h2 class="heading">Next 7 days</h2>
        <ul class="days">
          ${this.daily.slice(0, 7).map((day, index) => {
            const low = day.templow ?? day.temperature ?? 0;
            const high = day.temperature ?? low;
            return html`<li>
              <span class="day">${index === 0 ? "Today" : dayLabel(day.datetime, zone)}</span>
              <span class="dicon">${icon(weatherIcon(day.condition), 22, conditionLabel(day.condition))}</span>
              <span class="low">${Math.round(low)}°</span>
              <span class="range">
                <span style="left:${((low - min) / span) * 100}%;right:${100 - ((high - min) / span) * 100}%"></span>
              </span>
              <span class="high">${Math.round(high)}°</span>
              <span class="pp">${day.precipitation ? `${day.precipitation} mm` : ""}</span>
            </li>`;
          })}
        </ul>
      </section>
    `;
  }

  protected override render() {
    const weather = this.config.weather_entity ? this.hass.states[this.config.weather_entity] : undefined;
    const zone = this.hass.config.time_zone;
    const bearing = attr<number>(weather, "wind_bearing");
    return html`
      <div class="grid">
        <section class="panel card radar">
          <div class="row">
            <h2 class="heading">Rainfall radar</h2>
            <span class="spacer"></span>
            <span class="label">Last 2 hours · every 10 min</span>
          </div>
          <hp-radar-map .hass=${this.hass}></hp-radar-map>
        </section>
        <div class="col">
          <section class="panel card">
            <h2 class="heading">Now</h2>
            ${weather
              ? html`<div class="row">
                    <span class="cond">${icon(weatherIcon(weather.state), 60)}</span>
                    <div>
                      <p class="display big">${attr<number>(weather, "temperature") ?? "–"}<small> °C</small></p>
                      <p class="muted">${conditionLabel(weather.state)}</p>
                    </div>
                  </div>
                  <div class="facts">
                    <div class="tile"><p class="label">Humidity</p><p class="stat">${attr<number>(weather, "humidity") ?? "–"} %</p></div>
                    <div class="tile">
                      <p class="label">Wind</p>
                      <p class="stat">${icon(mdiWeatherWindy, 16)} ${attr<number>(weather, "wind_speed") ?? "–"} ${attr<string>(weather, "wind_speed_unit") ?? ""}${bearing !== undefined ? ` ${compassPoint(bearing)}` : ""}</p>
                    </div>
                    <div class="tile"><p class="label">Pressure</p><p class="stat">${attr<number>(weather, "pressure") ?? "–"} ${attr<string>(weather, "pressure_unit") ?? ""}</p></div>
                    <div class="tile"><p class="label">Dew point</p><p class="stat">${attr<number>(weather, "dew_point") ?? "–"}°</p></div>
                  </div>`
              : html`<p class="empty">Choose a weather entity in the integration's settings.</p>`}
          </section>
          <section class="panel card">
            <div class="row"><h2 class="heading">Rain · next 3 hours</h2>${icon(mdiWaterOutline, 18)}</div>
            ${this.nowcast
              ? html`<p class="summary ${this.nowcast.raining_now ? "wet" : ""}">${this.nowcast.summary}</p>
                  ${this._nowcastChart(this.nowcast)}`
              : html`<p class="empty">Loading the rain forecast…</p>`}
          </section>
        </div>
      </div>
      ${this.hourly.length
        ? html`<section class="panel card">
            <h2 class="heading">Next 24 hours</h2>
            <div class="hours">
              ${this.hourly.slice(0, 24).map(
                (hour) => html`<div>
                  <span class="muted">${hourLabel(hour.datetime, zone)}</span>
                  ${icon(weatherIcon(hour.condition), 22)}
                  <b>${hour.temperature !== undefined ? Math.round(hour.temperature) : "–"}°</b>
                  <span class="rain">${hour.precipitation ?? 0} mm</span>
                </div>`,
              )}
            </div>
          </section>`
        : nothing}
      ${this._daily()}
    `;
  }

  static override styles = [
    theme,
    css`
      :host {
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      p {
        margin: 0;
      }
      .grid {
        display: flex;
        flex-wrap: wrap;
        gap: 14px;
      }
      .card {
        padding: 16px;
        display: flex;
        flex-direction: column;
        gap: 12px;
        min-width: 0;
      }
      .radar {
        flex: 3 1 520px;
        --hp-radar-height: min(62vh, 560px);
      }
      .col {
        flex: 1 1 300px;
        display: flex;
        flex-direction: column;
        gap: 14px;
        min-width: 0;
      }
      .cond {
        color: #9db8d6;
      }
      .big {
        font-size: 48px;
        line-height: 1;
      }
      .big small {
        font-size: 22px;
      }
      .facts {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 8px;
      }
      .stat {
        margin-top: 2px;
        font-size: 15px;
        font-weight: 600;
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
      .summary {
        font-size: 15px;
        color: var(--hp-cyan-soft);
      }
      .summary.wet {
        color: var(--hp-amber);
      }
      .nowcast {
        display: grid;
        grid-template-columns: repeat(12, minmax(0, 1fr));
        gap: 4px;
        height: 120px;
        align-items: end;
      }
      .bar-col {
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        align-items: center;
        gap: 4px;
        font-size: 9px;
        color: var(--hp-muted);
      }
      .bar {
        width: 100%;
        border-radius: 4px 4px 0 0;
        background: linear-gradient(180deg, #38e1ff, rgba(56, 225, 255, 0.25));
        box-shadow: 0 0 10px rgba(56, 225, 255, 0.35);
      }
      .bar-col span {
        height: 12px;
        white-space: nowrap;
      }
      .hours {
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: 64px;
        gap: 6px;
        overflow-x: auto;
        padding-bottom: 6px;
      }
      .hours div {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
        font-size: 12px;
        color: #9db8d6;
        padding: 8px 0;
        border: 1px solid var(--hp-line-soft);
        border-radius: 10px;
      }
      .hours b {
        color: var(--hp-text);
      }
      .rain {
        color: var(--hp-cyan);
        font-size: 10px;
      }
      .days {
        list-style: none;
        margin: 0;
        padding: 0;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .days li {
        display: grid;
        grid-template-columns: 56px 28px 36px 1fr 36px 56px;
        align-items: center;
        gap: 10px;
        font-size: 14px;
        min-height: 36px;
      }
      .day {
        font-weight: 600;
      }
      .dicon {
        color: #9db8d6;
        display: grid;
      }
      .low {
        color: var(--hp-muted);
        text-align: right;
      }
      .range {
        position: relative;
        height: 6px;
        border-radius: 6px;
        background: rgba(56, 225, 255, 0.1);
      }
      .range span {
        position: absolute;
        top: 0;
        bottom: 0;
        border-radius: 6px;
        background: linear-gradient(90deg, #38e1ff, #ffb547);
        box-shadow: 0 0 8px rgba(255, 181, 71, 0.4);
      }
      .pp {
        font-size: 11px;
        color: var(--hp-cyan);
      }
    `,
  ];
}

define("hp-weather-view", HpWeatherView);

declare global {
  interface HTMLElementTagNameMap {
    "hp-weather-view": HpWeatherView;
  }
}
