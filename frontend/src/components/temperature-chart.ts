import { LitElement, css, html, nothing, svg, type PropertyValues } from "lit";

import {
  areaPath,
  averageSeries,
  extent,
  historyPoints,
  hourly,
  lastValue,
  linePath,
  minMax,
  nearestIndex,
  ticks,
  type Series,
} from "../lib/chart";
import { define } from "../lib/define";
import type { HomeAssistant } from "../lib/types";
import { theme } from "../styles";

export interface ChartLine {
  entityId: string;
  name: string;
}

interface DrawnLine {
  id: string;
  name: string;
  colour: string;
  series: Series;
  kind: "room" | "inside" | "outside";
}

const REFRESH_MS = 10 * 60_000;
const COLOURS = ["#ffb547", "#38e1ff", "#b78cff", "#3df5a0", "#ff7eb6", "#f4f1a6"];
const INSIDE_COLOUR = "#f2f7ff";
const OUTSIDE_COLOUR = "#7dd3fc";
const WIDTH = 600;
const HEIGHT = 200;
export const RANGES = [
  { hours: 24, label: "24h" },
  { hours: 72, label: "3 days" },
  { hours: 168, label: "7 days" },
];

type HistoryResponse = Record<string, { s: string; lu: number }[] | undefined>;

const degrees = (value: number | null | undefined) =>
  value === null || value === undefined ? "–" : `${value.toFixed(1)}°`;

/**
 * Inside against outside on one temperature scale, with each room.
 * Tap or hover for the figures at that hour; tap the legend to hide lines.
 */
export class HpTemperatureChart extends LitElement {
  static override properties = {
    hass: { attribute: false },
    lines: { attribute: false },
    outdoor: { attribute: false },
    ranges: { type: Boolean },
    _lines: { state: true },
    _start: { state: true },
    _hours: { state: true },
    _error: { state: true },
    _hidden: { state: true },
    _cursor: { state: true },
  };

  declare hass?: HomeAssistant;
  declare lines: ChartLine[];
  declare outdoor: string | null;
  /** Show the 24h / 3 days / 7 days buttons. */
  declare ranges: boolean;
  declare _lines: DrawnLine[];
  declare _start: number;
  declare _hours: number;
  declare _error: boolean;
  declare _hidden: Set<string>;
  declare _cursor: number | null;

  private _timer?: number;
  private _key = "";

  constructor() {
    super();
    this.lines = [];
    this.outdoor = null;
    this.ranges = false;
    this._lines = [];
    this._start = 0;
    this._hours = 24;
    this._error = false;
    this._hidden = new Set();
    this._cursor = null;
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
    const ids = this.lines.map((line) => line.entityId).filter(Boolean);
    if (this.outdoor) ids.push(this.outdoor);
    if (ids.length === 0) return;
    const hours = this._hours;
    const end = new Date();
    end.setMinutes(0, 0, 0);
    end.setHours(end.getHours() + 1);
    const start = new Date(end.getTime() - hours * 3_600_000);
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
      if (hours !== this._hours) return; // the range changed while loading
      const series = (id: string) => hourly(historyPoints(history[id] ?? []), start.getTime(), hours);
      const rooms: DrawnLine[] = this.lines.map((line, index) => ({
        id: line.entityId,
        name: line.name,
        colour: COLOURS[index % COLOURS.length] ?? "#38e1ff",
        series: series(line.entityId),
        kind: "room",
      }));
      const drawn: DrawnLine[] = [];
      if (rooms.length > 1) {
        drawn.push({
          id: "inside",
          name: "Inside",
          colour: INSIDE_COLOUR,
          series: averageSeries(rooms.map((room) => room.series)),
          kind: "inside",
        });
      }
      if (this.outdoor) {
        drawn.push({ id: "outside", name: "Outside", colour: OUTSIDE_COLOUR, series: series(this.outdoor), kind: "outside" });
      }
      this._lines = [...drawn, ...rooms];
      this._start = start.getTime();
      this._error = false;
    } catch (err) {
      this._error = true;
      console.warn("home-panel: history", err);
    }
  }

  private _setRange(hours: number): void {
    if (hours === this._hours) return;
    this._hours = hours;
    this._cursor = null;
    void this._load();
  }

  private _toggle(id: string): void {
    const hidden = new Set(this._hidden);
    if (hidden.has(id)) hidden.delete(id);
    else hidden.add(id);
    this._hidden = hidden;
  }

  private _track(ev: PointerEvent): void {
    const box = (ev.currentTarget as HTMLElement).getBoundingClientRect();
    if (box.width <= 0) return;
    this._cursor = nearestIndex((ev.clientX - box.left) / box.width, this._hours);
  }

  private _time(index: number, withDay: boolean): string {
    const zone = this.hass?.config.time_zone;
    const at = new Date(this._start + index * 3_600_000);
    const time = at.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: zone });
    if (!withDay) return time;
    return `${at.toLocaleDateString("en-GB", { weekday: "short", timeZone: zone })} ${time}`;
  }

  /** Time labels along the bottom: every 6 hours, or twice a day / daily for longer ranges. */
  private _axis(): { at: number; label: string }[] {
    if (!this._start) return [];
    const hours = this._hours;
    const step = hours <= 24 ? 6 : hours <= 72 ? 12 : 24;
    const labels: { at: number; label: string }[] = [];
    for (let index = 0; index < hours - step / 2; index += step) {
      labels.push({ at: index / (hours - 1), label: this._time(index, hours > 24) });
    }
    return labels;
  }

  private _summary() {
    const inside = this._lines.find((line) => line.kind === "inside") ?? this._lines.find((line) => line.kind === "room");
    const outside = this._lines.find((line) => line.kind === "outside");
    const inNow = inside ? lastValue(inside.series) : null;
    const outNow = outside ? lastValue(outside.series) : null;
    const inRange = inside ? minMax(inside.series) : null;
    const outRange = outside ? minMax(outside.series) : null;
    const span = this._hours <= 24 ? "past 24h" : `past ${this._hours / 24} days`;
    const tiles: [string, string, string][] = [];
    if (inNow !== null) {
      tiles.push(["Inside now", degrees(inNow), inRange ? `${degrees(inRange[0])} – ${degrees(inRange[1])} ${span}` : ""]);
    }
    if (outNow !== null) {
      tiles.push(["Outside now", degrees(outNow), outRange ? `${degrees(outRange[0])} – ${degrees(outRange[1])} ${span}` : ""]);
    }
    if (inNow !== null && outNow !== null) {
      const gap = inNow - outNow;
      tiles.push(["Difference", `${Math.abs(gap).toFixed(1)}°`, gap >= 0 ? "warmer inside" : "cooler inside"]);
    }
    if (!tiles.length) return nothing;
    return html`<div class="tiles">
      ${tiles.map(
        ([label, value, note]) => html`<div class="tile">
          <span class="label">${label}</span>
          <b>${value}</b>
          <span class="note">${note}</span>
        </div>`,
      )}
    </div>`;
  }

  protected override render() {
    if (this._error) return html`<p class="empty">Temperature history is unavailable.</p>`;
    const visible = this._lines.filter((line) => !this._hidden.has(line.id));
    const range = extent(visible.map((line) => line.series), 0.5);
    const cursor = this._cursor;
    const count = this._hours;
    const x = (index: number) => (count > 1 ? (index / (count - 1)) * 100 : 0);
    const y = (value: number) => (range ? (1 - (value - range[0]) / (range[1] - range[0])) * 100 : 0);
    return html`
      ${this.ranges
        ? html`<div class="ranges" role="group" aria-label="Time range">
            ${RANGES.map(
              (option) => html`<button
                class=${option.hours === this._hours ? "on" : ""}
                aria-pressed=${option.hours === this._hours ? "true" : "false"}
                @click=${() => this._setRange(option.hours)}
              >
                ${option.label}
              </button>`,
            )}
          </div>`
        : nothing}
      ${this._summary()}
      <div class="legend">
        ${this._lines.map((line) => {
          const off = this._hidden.has(line.id);
          return html`<button
            class="key ${line.kind} ${off ? "off" : ""}"
            aria-pressed=${off ? "false" : "true"}
            title=${off ? `Show ${line.name}` : `Hide ${line.name}`}
            @click=${() => this._toggle(line.id)}
          >
            <i style="--c:${line.colour}"></i>${line.name}
            <b>${degrees(lastValue(line.series))}</b>
          </button>`;
        })}
      </div>
      ${range
        ? html`<div class="plot">
            <div class="yaxis">
              ${ticks(range).map((tick) => html`<span style="top:${y(tick)}%">${tick}°</span>`)}
            </div>
            <div
              class="area"
              @pointermove=${(ev: PointerEvent) => this._track(ev)}
              @pointerdown=${(ev: PointerEvent) => this._track(ev)}
              @pointerleave=${(ev: PointerEvent) => {
                if (ev.pointerType === "mouse") this._cursor = null;
              }}
            >
              <svg viewBox="0 0 ${WIDTH} ${HEIGHT}" preserveAspectRatio="none" role="img" aria-label="Temperatures">
                <g class="grid">
                  ${ticks(range).map((tick) => svg`<path d="M0 ${(y(tick) / 100) * HEIGHT}H${WIDTH}"></path>`)}
                </g>
                ${visible
                  .filter((line) => line.kind === "outside")
                  .map(
                    (line) =>
                      svg`<path d=${areaPath(linePath(line.series, WIDTH, HEIGHT, range), WIDTH, HEIGHT)} class="outside-fill"></path>`,
                  )}
                ${[...visible].reverse().map(
                  (line) => svg`<path
                    d=${linePath(line.series, WIDTH, HEIGHT, range)}
                    fill="none"
                    stroke=${line.colour}
                    class=${line.kind}
                    vector-effect="non-scaling-stroke"
                  ></path>`,
                )}
              </svg>
              ${cursor !== null
                ? html`<div class="cursor" style="left:${x(cursor)}%"></div>
                    ${visible.map((line) => {
                      const value = line.series[cursor];
                      return value === null || value === undefined
                        ? nothing
                        : html`<span class="dot" style="left:${x(cursor)}%;top:${y(value)}%;--c:${line.colour}"></span>`;
                    })}
                    <div class="tip ${x(cursor) > 60 ? "left" : ""}" style="left:${x(cursor)}%">
                      <p class="when">${this._time(cursor, count > 24)}</p>
                      ${visible.map(
                        (line) => html`<p>
                          <i class=${line.kind} style="--c:${line.colour}"></i><span>${line.name}</span
                          ><b>${degrees(line.series[cursor])}</b>
                        </p>`,
                      )}
                    </div>`
                : nothing}
            </div>
          </div>
          <div class="hours">
            ${this._axis().map((tick) => html`<span style="left:${tick.at * 100}%">${tick.label}</span>`)}
            <span class="now">Now</span>
          </div>`
        : html`<p class="empty">Waiting for temperature readings…</p>`}
    `;
  }

  static override styles = [
    theme,
    css`
      :host {
        display: block;
      }
      .ranges {
        display: inline-flex;
        gap: 4px;
        padding: 3px;
        margin-bottom: 10px;
        border-radius: 999px;
        border: 1px solid rgba(56, 225, 255, 0.2);
      }
      .ranges button {
        border: 0;
        border-radius: 999px;
        padding: 5px 12px;
        background: none;
        color: var(--hp-muted);
        font: inherit;
        font-size: 12px;
        cursor: pointer;
      }
      .ranges button.on {
        background: rgba(56, 225, 255, 0.15);
        color: #e6f7ff;
      }
      .tiles {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
        gap: 8px;
        margin-bottom: 10px;
      }
      .tile {
        display: flex;
        flex-direction: column;
        gap: 2px;
        padding: 8px 10px;
        border-radius: 10px;
        background: rgba(56, 225, 255, 0.05);
        border: 1px solid rgba(56, 225, 255, 0.12);
      }
      .tile .label {
        font-size: 10px;
        letter-spacing: 1px;
        text-transform: uppercase;
        color: var(--hp-muted);
      }
      .tile b {
        font-size: 20px;
      }
      .tile .note {
        font-size: 11px;
        color: var(--hp-muted);
      }
      .legend {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-bottom: 8px;
      }
      .key {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 4px 10px;
        border-radius: 999px;
        border: 1px solid rgba(56, 225, 255, 0.18);
        background: rgba(56, 225, 255, 0.04);
        color: inherit;
        font: inherit;
        font-size: 12px;
        cursor: pointer;
      }
      .key b {
        font-weight: 600;
      }
      .key.off {
        opacity: 0.4;
      }
      .key.off b {
        display: none;
      }
      i {
        display: inline-block;
        flex: none;
        width: 14px;
        height: 3px;
        border-radius: 2px;
        background: var(--c);
      }
      .key.outside i,
      i.outside {
        background: repeating-linear-gradient(90deg, var(--c) 0 4px, transparent 4px 7px);
      }
      .plot {
        display: grid;
        grid-template-columns: 34px 1fr;
      }
      .yaxis {
        position: relative;
        font-size: 10px;
        color: var(--hp-muted);
      }
      .yaxis span {
        position: absolute;
        right: 6px;
        transform: translateY(-50%);
      }
      .area {
        position: relative;
        height: 200px;
        touch-action: pan-y;
        cursor: crosshair;
      }
      svg {
        display: block;
        width: 100%;
        height: 100%;
      }
      .grid path {
        stroke: rgba(56, 225, 255, 0.08);
      }
      path.room {
        stroke-width: 1.6;
        opacity: 0.85;
      }
      path.inside {
        stroke-width: 3;
        filter: drop-shadow(0 0 4px rgba(242, 247, 255, 0.6));
      }
      path.outside {
        stroke-width: 2.4;
        stroke-dasharray: 6 4;
      }
      .outside-fill {
        fill: rgba(125, 211, 252, 0.08);
      }
      .cursor {
        position: absolute;
        top: 0;
        bottom: 0;
        width: 1px;
        background: rgba(230, 247, 255, 0.4);
        pointer-events: none;
      }
      .dot {
        position: absolute;
        width: 8px;
        height: 8px;
        margin: -4px 0 0 -4px;
        border-radius: 50%;
        background: var(--c);
        box-shadow: 0 0 6px var(--c);
        pointer-events: none;
      }
      .tip {
        position: absolute;
        top: 4px;
        margin-left: 10px;
        min-width: 150px;
        padding: 8px 10px;
        border-radius: 10px;
        background: rgba(6, 16, 26, 0.94);
        border: 1px solid rgba(56, 225, 255, 0.3);
        font-size: 12px;
        pointer-events: none;
        z-index: 1;
      }
      .tip.left {
        transform: translateX(calc(-100% - 20px));
      }
      .tip p {
        display: flex;
        align-items: center;
        gap: 6px;
        margin: 2px 0;
      }
      .tip p span {
        flex: 1;
        color: var(--hp-muted);
      }
      .tip .when {
        font-weight: 600;
        margin-bottom: 4px;
      }
      .hours {
        position: relative;
        height: 16px;
        margin: 4px 0 0 34px;
        font-size: 10px;
        color: var(--hp-muted);
      }
      .hours span {
        position: absolute;
        white-space: nowrap;
      }
      .hours span:not(:first-child):not(.now) {
        transform: translateX(-50%);
      }
      .hours .now {
        right: 0;
      }
      .empty {
        color: var(--hp-muted);
        font-size: 13px;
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
