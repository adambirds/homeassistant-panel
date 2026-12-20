import { mdiLock, mdiLockOpenVariant } from "@mdi/js";
import { LitElement, css, html, nothing, svg } from "lit";

import type { Callout, Spot } from "../lib/car";
import { theme } from "../styles";
import { define } from "../lib/define";

// The car is drawn top-down, front at the top, in a 400 × 440 box that sits
// in the middle of a wider canvas so callout labels fit on either side.
const WIDTH = 760;
const HEIGHT = 440;
const SHIFT = (WIDTH - 400) / 2;
const MID = 200;

type Point = [number, number];

/** The same shape on the car's other side. */
function mirror(points: Point[]): Point[] {
  return points.map(([x, y]) => [2 * MID - x, y]);
}

function poly(points: Point[]): string {
  return `M${points.map(([x, y]) => `${x},${y}`).join(" L")} Z`;
}

const BODY =
  "M200,22 C250,22 278,30 284,52 L288,110 L290,330 C290,380 284,405 262,414 Q200,421 138,414 " +
  "C116,405 110,380 110,330 L112,110 L116,52 C122,30 150,22 200,22 Z";
const BONNET = "M120,58 C132,36 268,36 280,58 L286,142 Q200,132 114,142 Z";
const WINDSCREEN = "M122,150 Q200,136 278,150 L268,192 Q200,184 132,192 Z";
const ROOF = "M134,196 Q200,190 266,196 L266,330 Q200,336 134,330 Z";
const SUNROOF = "M150,208 Q200,204 250,208 L250,296 Q200,300 150,296 Z";
const REAR_WINDOW = "M134,336 Q200,342 266,336 L274,362 Q200,370 126,362 Z";
const BOOT = "M122,366 Q200,376 278,366 L283,388 C278,404 262,412 200,414 C138,412 122,404 117,388 Z";

const DOOR_FL: Point[] = [[112, 148], [124, 151], [124, 262], [111, 262]];
const DOOR_RL: Point[] = [[111, 265], [124, 265], [124, 326], [112, 330]];
const WINDOW_FL: Point[] = [[125, 152], [133, 192], [133, 262], [125, 262]];
const WINDOW_RL: Point[] = [[125, 265], [133, 265], [133, 328], [125, 324]];
const MIRROR_L: Point[] = [[113, 150], [94, 156], [94, 166], [113, 164]];

const SHAPES: Partial<Record<Spot, string>> = {
  bonnet: BONNET,
  boot: BOOT,
  door_fl: poly(DOOR_FL),
  door_rl: poly(DOOR_RL),
  door_fr: poly(mirror(DOOR_FL)),
  door_rr: poly(mirror(DOOR_RL)),
  window_fl: poly(WINDOW_FL),
  window_rl: poly(WINDOW_RL),
  window_fr: poly(mirror(WINDOW_FL)),
  window_rr: poly(mirror(WINDOW_RL)),
};

const WHEELS: Record<"tyre_fl" | "tyre_fr" | "tyre_rl" | "tyre_rr", Point> = {
  tyre_fl: [99, 80],
  tyre_fr: [283, 80],
  tyre_rl: [99, 300],
  tyre_rr: [283, 300],
};

const LAMPS: Record<"lamp_fl" | "lamp_fr" | "lamp_rl" | "lamp_rr", string> = {
  lamp_fl: "M121,54 Q127,37 152,31",
  lamp_fr: "M279,54 Q273,37 248,31",
  lamp_rl: "M120,392 Q128,408 160,412",
  lamp_rr: "M280,392 Q272,408 240,412",
};

/** Where each callout's leader line starts, in car coordinates. */
const ANCHORS: Record<Spot, Point> = {
  bonnet: [200, 88],
  boot: [200, 394],
  door_fl: [117, 205],
  door_rl: [117, 296],
  door_fr: [283, 205],
  door_rr: [283, 296],
  window_fl: [129, 225],
  window_rl: [129, 300],
  window_fr: [271, 225],
  window_rr: [271, 300],
  tyre_fl: [108, 108],
  tyre_fr: [292, 108],
  tyre_rl: [108, 328],
  tyre_rr: [292, 328],
  lamp_fl: [132, 40],
  lamp_fr: [268, 40],
  lamp_rl: [136, 404],
  lamp_rr: [264, 404],
};

const LABEL_GAP = 28;

interface Placed extends Callout {
  ax: number;
  ay: number;
  ly: number;
  left: boolean;
}

/** Callouts with label positions that don't overlap, left side and right side. */
function place(callouts: Callout[]): Placed[] {
  const placed: Placed[] = callouts.map((callout) => {
    const [x, y] = ANCHORS[callout.spot];
    // Parts on the centre line go to whichever side has fewer labels.
    return { ...callout, ax: x + SHIFT, ay: y, ly: y, left: x < MID };
  });
  const centre = placed.filter((item) => item.ax === MID + SHIFT);
  for (const item of centre) {
    const lefts = placed.filter((other) => other.left && other !== item).length;
    const rights = placed.filter((other) => !other.left && other !== item).length;
    item.left = lefts <= rights;
  }
  for (const left of [true, false]) {
    const side = placed.filter((item) => item.left === left).sort((a, b) => a.ay - b.ay);
    let last = -Infinity;
    for (const item of side) {
      item.ly = Math.max(item.ay, last + LABEL_GAP, 16);
      last = item.ly;
    }
    // Pull the stack back up if it ran off the bottom.
    const overflow = last - (HEIGHT - 12);
    if (overflow > 0) for (const item of side) item.ly -= overflow;
  }
  return placed;
}

/** A top-down drawing of the car with its doors, tyres and lamps lit up when something needs a look. */
export class HpCarDiagram extends LitElement {
  static override properties = {
    callouts: { attribute: false },
    locked: { attribute: false },
    running: { type: Boolean },
    compact: { type: Boolean },
    name: {},
  };

  declare callouts: Callout[];
  /** true locked, false unlocked, null unknown. */
  declare locked: boolean | null;
  declare running: boolean;
  /** Just the car, lit up but without callout labels. */
  declare compact: boolean;
  declare name: string;

  constructor() {
    super();
    this.callouts = [];
    this.locked = null;
    this.running = false;
    this.compact = false;
    this.name = "Car";
  }

  private _kind(spot: Spot): "open" | "fault" | null {
    const found = this.callouts.filter((callout) => callout.spot === spot);
    if (found.some((callout) => callout.kind === "fault")) return "fault";
    return found.length ? "open" : null;
  }

  private _car() {
    const lit = (spot: Spot) => this._kind(spot) ?? "";
    const panels = (Object.keys(SHAPES) as Spot[]).map(
      (spot) => svg`<path class="panel-part ${spot.startsWith("window") ? "glass" : "metal"} ${lit(spot)}" d=${SHAPES[spot]!}></path>`,
    );
    const wheels = (Object.keys(WHEELS) as (keyof typeof WHEELS)[]).map((spot) => {
      const [x, y] = WHEELS[spot];
      return svg`<rect class="tyre ${lit(spot)}" x=${x} y=${y} width="18" height="56" rx="7"></rect>
        <rect class="hub" x=${x + 5} y=${y + 14} width="8" height="28" rx="3"></rect>`;
    });
    const lamps = (Object.keys(LAMPS) as (keyof typeof LAMPS)[]).map(
      (spot) => svg`<path class="lamp ${spot.startsWith("lamp_r") ? "tail" : "head"} ${lit(spot)}" d=${LAMPS[spot]}></path>`,
    );
    const lockPath = this.locked === false ? mdiLockOpenVariant : mdiLock;
    const lockClass = this.locked === true ? "locked" : this.locked === false ? "unlocked" : "unknown";
    return svg`<g transform=${`translate(${SHIFT},0)`}>
      ${this.running ? svg`<ellipse class="running" cx="200" cy="220" rx="118" ry="214"></ellipse>` : nothing}
      <ellipse class="shadow" cx="200" cy="224" rx="104" ry="206"></ellipse>
      ${wheels}
      <path class="mirror" d=${poly(MIRROR_L)}></path>
      <path class="mirror" d=${poly(mirror(MIRROR_L))}></path>
      <path class="body" d=${BODY}></path>
      <path class="shine" d="M150,30 Q200,24 250,30 L246,44 Q200,38 154,44 Z"></path>
      <path class="crease" d="M160,44 L166,136 M240,44 L234,136"></path>
      <path class="glass" d=${WINDSCREEN}></path>
      <path class="roof" d=${ROOF}></path>
      <path class="glass sunroof" d=${SUNROOF}></path>
      <path class="rail" d="M138,200 L138,326 M262,200 L262,326"></path>
      <path class="glass" d=${REAR_WINDOW}></path>
      ${panels}
      <path class="light-bar" d="M152,30 Q200,24 248,30"></path>
      <path class="tail-bar" d="M160,411 Q200,415 240,411"></path>
      ${lamps}
      <g class="lock ${lockClass}" transform="translate(200,252)">
        <circle r="17"></circle>
        <path d=${lockPath} transform="translate(-11,-11) scale(0.92)"></path>
      </g>
    </g>`;
  }

  private _callouts() {
    return place(this.callouts).map((item) => {
      const x = item.left ? SHIFT - 8 : WIDTH - SHIFT + 8;
      const elbow = item.left ? SHIFT + 70 : WIDTH - SHIFT - 70;
      return svg`<g class="callout ${item.kind}">
        <polyline points=${`${item.ax},${item.ay} ${elbow},${item.ly} ${x},${item.ly}`}></polyline>
        <circle cx=${item.ax} cy=${item.ay} r="4"></circle>
        <text x=${item.left ? x - 4 : x + 4} y=${item.ly + 4} text-anchor=${item.left ? "end" : "start"}>${item.label}</text>
      </g>`;
    });
  }

  protected override render() {
    const issues = this.callouts.length;
    const label = `${this.name} seen from above. ${
      issues ? this.callouts.map((callout) => callout.label).join(", ") : "Nothing open and no warnings"
    }.`;
    const box = this.compact ? `${SHIFT - 16} 0 432 ${HEIGHT}` : `0 0 ${WIDTH} ${HEIGHT}`;
    return html`<svg viewBox=${box} role="img" aria-label=${label}>
      <defs>
        <linearGradient id="paint" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stop-color="#05070a"></stop>
          <stop offset="0.35" stop-color="#1b232d"></stop>
          <stop offset="0.5" stop-color="#262f3a"></stop>
          <stop offset="0.65" stop-color="#1b232d"></stop>
          <stop offset="1" stop-color="#05070a"></stop>
        </linearGradient>
        <linearGradient id="glass" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stop-color="#1d4565"></stop>
          <stop offset="1" stop-color="#07131e"></stop>
        </linearGradient>
        <radialGradient id="shadow">
          <stop offset="0.7" stop-color="#000" stop-opacity="0.7"></stop>
          <stop offset="1" stop-color="#000" stop-opacity="0"></stop>
        </radialGradient>
      </defs>
      ${this._car()} ${this.compact ? nothing : this._callouts()}
    </svg>`;
  }

  static override styles = [
    theme,
    css`
      :host {
        display: block;
      }
      svg {
        display: block;
        width: 100%;
        max-height: var(--hp-car-height, 440px);
        overflow: visible;
      }
      .shadow {
        fill: url(#shadow);
      }
      .running {
        fill: none;
        stroke: var(--hp-cyan);
        stroke-width: 2;
        opacity: 0.5;
        filter: drop-shadow(0 0 10px #38e1ff);
        animation: pulse 2.4s ease-in-out infinite;
      }
      .body {
        fill: url(#paint);
        stroke: rgba(157, 241, 255, 0.35);
        stroke-width: 1.2;
      }
      .shine {
        fill: rgba(255, 255, 255, 0.05);
      }
      .crease,
      .rail {
        fill: none;
        stroke: rgba(157, 241, 255, 0.12);
        stroke-width: 1.2;
      }
      .rail {
        stroke: rgba(200, 210, 220, 0.25);
        stroke-width: 2.5;
        stroke-linecap: round;
      }
      .roof {
        fill: #10161d;
        stroke: rgba(157, 241, 255, 0.12);
      }
      .glass {
        fill: url(#glass);
        stroke: rgba(157, 241, 255, 0.2);
        stroke-width: 0.8;
      }
      .sunroof {
        opacity: 0.85;
      }
      .mirror {
        fill: #0b1016;
        stroke: rgba(157, 241, 255, 0.3);
      }
      .tyre {
        fill: #0a0c0f;
        stroke: rgba(157, 241, 255, 0.25);
      }
      .hub {
        fill: #2a323c;
      }
      .panel-part.metal {
        fill: transparent;
        stroke: rgba(157, 241, 255, 0.14);
        stroke-width: 0.8;
      }
      .panel-part.open,
      .tyre.open {
        fill: rgba(255, 181, 71, 0.35);
        stroke: var(--hp-amber);
        stroke-width: 1.6;
        filter: drop-shadow(0 0 6px #ffb547);
      }
      .panel-part.fault,
      .tyre.fault {
        fill: rgba(255, 107, 74, 0.4);
        stroke: var(--hp-red);
        stroke-width: 1.6;
        filter: drop-shadow(0 0 6px #ff6b4a);
        animation: pulse 1.6s ease-in-out infinite;
      }
      .light-bar,
      .lamp.head {
        fill: none;
        stroke: #dff9ff;
        stroke-width: 3;
        stroke-linecap: round;
        filter: drop-shadow(0 0 4px #9df1ff);
      }
      .light-bar {
        stroke-width: 1.5;
        opacity: 0.8;
      }
      .tail-bar,
      .lamp.tail {
        fill: none;
        stroke: #ff3b3b;
        stroke-width: 3;
        stroke-linecap: round;
        opacity: 0.75;
      }
      .tail-bar {
        stroke-width: 1.5;
      }
      .lamp.fault {
        stroke: var(--hp-red);
        stroke-width: 5;
        opacity: 1;
        filter: drop-shadow(0 0 8px #ff6b4a);
        animation: pulse 1.2s ease-in-out infinite;
      }
      .lock circle {
        fill: rgba(4, 8, 15, 0.85);
        stroke-width: 1.5;
      }
      .lock.locked circle {
        stroke: var(--hp-green);
      }
      .lock.locked path {
        fill: var(--hp-green);
      }
      .lock.unlocked circle {
        stroke: var(--hp-amber);
      }
      .lock.unlocked path {
        fill: var(--hp-amber);
      }
      .lock.unknown circle {
        stroke: var(--hp-muted);
      }
      .lock.unknown path {
        fill: var(--hp-muted);
      }
      .callout polyline {
        fill: none;
        stroke-width: 1.2;
      }
      .callout text {
        font-size: 16px;
        font-weight: 600;
      }
      .callout.open polyline,
      .callout.open circle {
        stroke: var(--hp-amber);
        fill: none;
      }
      .callout.open circle {
        fill: var(--hp-amber);
      }
      .callout.open text {
        fill: #ffe2b0;
      }
      .callout.fault polyline {
        stroke: var(--hp-red);
      }
      .callout.fault circle {
        fill: var(--hp-red);
      }
      .callout.fault text {
        fill: #ffc2b4;
      }
      @keyframes pulse {
        50% {
          opacity: 0.45;
        }
      }
    `,
  ];
}

define("hp-car-diagram", HpCarDiagram);

declare global {
  interface HTMLElementTagNameMap {
    "hp-car-diagram": HpCarDiagram;
  }
}
