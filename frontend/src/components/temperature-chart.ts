import { LitElement, css, html, nothing, svg, type PropertyValues } from "lit";

import { areaPath, extent, historyPoints, hourly, lastValue, linePath, type Series } from "../lib/chart";
import { average } from "../lib/rooms";
import type { HomeAssistant } from "../lib/types";
import { theme } from "../styles";
import { define } from "../lib/define";

export interface ChartLine {
  entityId: string;
  name: string;
}

interface DrawnLine extends ChartLine {
  colour: string;
  series: Series;
}

const HOURS = 24;
const REFRESH_MS = 10 * 60_000;
const COLOURS = ["#ffb547", "#38e1ff", "#b78cff", "#3df5a0", "#ff7eb6", "#f4f1a6"];
const WIDTH = 600;
const INDOOR_HEIGHT = 150;
const OUTDOOR_HEIGHT = 60;

type HistoryResponse = Record<string, { s: string; lu: number }[] | undefined>;

/** Indoor temperatures for the last day, with outside underneath on its own scale. */
export class HpTemperatureChart extends LitElement {
  static override properties = {
    hass: { attribute: false },
    lines: { attribute: false },
    outdoor: { attribute: false },
    _indoor: { state: true },
    _outside: { state: true },
    _start: { state: true },
    _error: { state: true },
  };

  declare hass?: HomeAssistant;
  declare lines: ChartLine[];
  declare outdoor: string | null;
  declare _indoor: DrawnLine[];
  declare _outside: Series;
  declare _start: number;
  declare _error: boolean;

  private _timer?: number;
  private _key = "";

  constructor() {
    super();
    this.lines = [];
    this.outdoor = null;
    this._indoor = [];
    this._outside = [];
    this._start = 0;
    this._error = false;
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
    if (!changed.has("lines") && !changed.has("outdoor") && !changed.has("hass")) return;
    const key = [...this.lines.map((line) => line.entityId), this.outdoor].join(",");
    if (this.hass && key !== this._key) {
      this._key = key;
      void this._load();
    }
  }

  private async _load(): Promise<void> {
    const hass = this.hass;
    if (!hass) return;
    const ids = this.lines.map((line) => line.entityId);
    if (this.outdoor) ids.push(this.outdoor);
    if (ids.length === 0) return;
    const end = new Date();
    end.setMinutes(0, 0, 0);
    end.setHours(end.getHours() + 1);
    const start = new Date(end.getTime() - HOURS * 3_600_000);
    try {
      const history = await hass.callWS<HistoryResponse>({
        type: "history/history_during_period",
        start_time: start.toISOString(),
        end_time: new Date().toISOString(),
        entity_ids: ids,
        minimal_response: true,
        no_attributes: true,
        significant_changes_only: false,
      });
      const series = (id: string) => hourly(historyPoints(history[id] ?? []), start.getTime(), HOURS);
      this._indoor = this.lines.map((line, index) => ({
        ...line,
        colour: COLOURS[index % COLOURS.length] ?? "#38e1ff",
        series: series(line.entityId),
      }));
      this._outside = this.outdoor ? series(this.outdoor) : [];
      this._start = start.getTime();
      this._error = false;
    } catch (err) {
      this._error = true;
      console.warn("home-panel: history", err);
    }
  }

  private _hourLabels(): string[] {
    if (!this._start) return [];
    const zone = this.hass?.config.time_zone;
    return [0, 6, 12, 18].map((offset) =>
      new Date(this._start + offset * 3_600_000).toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: zone,
      }),
    );
  }

  private _gap(): string | null {
    const indoor = average(this._indoor.map((line) => lastValue(line.series)));
    const outside = lastValue(this._outside);
    if (indoor === null || outside === null) return null;
    const gap = indoor - outside;
    return `Indoors is ${Math.abs(gap).toFixed(1)}° ${gap >= 0 ? "warmer" : "cooler"} than outside`;
  }

  protected override render() {
    if (this._error) return html`<p class="empty">Temperature history is unavailable.</p>`;
    const indoorRange = extent(this._indoor.map((line) => line.series), 0.3);
    const outsideRange = extent([this._outside], 0.3);
    const gap = this._gap();
    return html`
      <div class="legend">
        ${this._indoor.map(
          (line) => html`<span><i style="background:${line.colour}"></i>${line.name}</span>`,
        )}
        ${this.outdoor ? html`<span><i class="dashed"></i>Outside</span>` : nothing}
      </div>
      ${indoorRange
        ? html`<p class="scale">Indoor · ${indoorRange[0]}–${indoorRange[1]} °C</p>
            <svg
              viewBox="0 0 ${WIDTH} ${INDOOR_HEIGHT}"
              preserveAspectRatio="none"
              class="indoor"
              role="img"
              aria-label="Indoor temperatures over the last 24 hours"
            >
              <g class="grid">
                <path d="M0 ${INDOOR_HEIGHT / 4}H${WIDTH}M0 ${INDOOR_HEIGHT / 2}H${WIDTH}M0 ${(INDOOR_HEIGHT * 3) / 4}H${WIDTH}"></path>
              </g>
              ${this._indoor.map(
                (line, index) => svg`<path
                  d=${linePath(line.series, WIDTH, INDOOR_HEIGHT, indoorRange)}
                  fill="none"
                  stroke=${line.colour}
                  stroke-width=${index === 0 ? 2.4 : 2}
                  vector-effect="non-scaling-stroke"
                  class=${index === 0 ? "lead" : ""}
                ></path>`,
              )}
            </svg>`
        : html`<p class="empty">Waiting for temperature readings…</p>`}
      ${this.outdoor
        ? html`<div class="scale row">
              <span>Outside${outsideRange ? ` · ${outsideRange[0]}–${outsideRange[1]} °C` : ""}</span>
              <span class="spacer"></span>
              ${gap ? html`<span>${gap}</span>` : nothing}
            </div>
            ${outsideRange
              ? html`<svg
                  viewBox="0 0 ${WIDTH} ${OUTDOOR_HEIGHT}"
                  preserveAspectRatio="none"
                  class="outdoor"
                  role="img"
                  aria-label="Outside temperature over the last 24 hours"
                >
                  <defs>
                    <linearGradient id="outside-fill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stop-color="#7dd3fc" stop-opacity="0.28"></stop>
                      <stop offset="1" stop-color="#7dd3fc" stop-opacity="0"></stop>
                    </linearGradient>
                  </defs>
                  <path
                    d=${areaPath(linePath(this._outside, WIDTH, OUTDOOR_HEIGHT, outsideRange), WIDTH, OUTDOOR_HEIGHT)}
                    fill="url(#outside-fill)"
                  ></path>
                  <path
                    d=${linePath(this._outside, WIDTH, OUTDOOR_HEIGHT, outsideRange)}
                    fill="none"
                    stroke="#7dd3fc"
                    stroke-width="2"
                    stroke-dasharray="5 4"
                    vector-effect="non-scaling-stroke"
                  ></path>
                </svg>`
              : html`<p class="empty">Outside history starts building once the sensor has readings.</p>`}`
        : nothing}
      <div class="hours">
        ${this._hourLabels().map((label) => html`<span>${label}</span>`)}<span>Now</span>
      </div>
    `;
  }

  static override styles = [
    theme,
    css`
      :host {
        display: block;
      }
      .legend {
        display: flex;
        flex-wrap: wrap;
        gap: 4px 12px;
        font-size: 11px;
        color: var(--hp-muted);
        margin-bottom: 6px;
      }
      .legend i {
        display: inline-block;
        width: 14px;
        height: 3px;
        border-radius: 2px;
        margin-right: 5px;
        vertical-align: middle;
      }
      .legend i.dashed {
        background: repeating-linear-gradient(90deg, #7dd3fc 0 4px, transparent 4px 7px);
      }
      .scale {
        margin: 4px 0 2px;
        font-size: 10px;
        color: var(--hp-muted);
      }
      svg {
        display: block;
        width: 100%;
      }
      svg.indoor {
        height: 130px;
      }
      svg.outdoor {
        height: 52px;
      }
      .grid path {
        stroke: rgba(56, 225, 255, 0.08);
      }
      .lead {
        filter: drop-shadow(0 0 4px #ffb547);
      }
      .hours {
        display: flex;
        justify-content: space-between;
        font-size: 10px;
        color: var(--hp-muted);
        margin-top: 2px;
      }
    `,
  ];
}

define("hp-temperature-chart", HpTemperatureChart);

declare global {
  interface HTMLElementTagNameMap {
    "hp-temperature-chart": HpTemperatureChart;
  }
}
