import L from "leaflet";
import leafletCss from "leaflet/dist/leaflet.css";
import { mdiPause, mdiPlay } from "@mdi/js";
import { LitElement, css, html, nothing, unsafeCSS, type PropertyValues } from "lit";

import { icon } from "../lib/icons";
import type { HomeAssistant, Radar } from "../lib/types";
import { theme } from "../styles";
import { define } from "../lib/define";

// Esri's dark grey canvas needs no key. Place names sit on a separate layer
// so they can be drawn above the radar.
const ESRI = "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas";
const BASE_TILES = `${ESRI}/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}`;
const LABEL_TILES = `${ESRI}/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}`;
const BASE_ATTRIBUTION = "Map &copy; Esri, HERE, Garmin, &copy; OpenStreetMap contributors";
const FRAME_MS = 600;
const HOLD_LAST_MS = 1800;
const REFRESH_MS = 5 * 60_000;

/** Animated RainViewer radar over a dark map, centred on home. */
export class HpRadarMap extends LitElement {
  static override properties = {
    hass: { attribute: false },
    compact: { type: Boolean },
    _radar: { state: true },
    _index: { state: true },
    _playing: { state: true },
    _error: { state: true },
  };

  declare hass?: HomeAssistant;
  declare compact: boolean;
  declare _radar?: Radar;
  declare _index: number;
  declare _playing: boolean;
  declare _error?: string;

  private _map?: L.Map;
  private _layers: L.TileLayer[] = [];
  private _timer?: number;
  private _refresh?: number;
  private _resize?: ResizeObserver;

  constructor() {
    super();
    this.compact = false;
    this._index = 0;
    this._playing = true;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this._refresh = window.setInterval(() => void this._load(), REFRESH_MS);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    window.clearInterval(this._refresh);
    window.clearTimeout(this._timer);
    this._resize?.disconnect();
    this._map?.remove();
    this._map = undefined;
    this._layers = [];
  }

  protected override firstUpdated(): void {
    const container = this.renderRoot.querySelector<HTMLElement>(".map");
    if (!container || !this.hass) return;
    const home: L.LatLngTuple = [this.hass.config.latitude, this.hass.config.longitude];
    this._map = L.map(container, {
      center: home,
      zoom: this.compact ? 7 : 8,
      minZoom: 5,
      maxZoom: 10,
      zoomControl: !this.compact,
      attributionControl: true,
      scrollWheelZoom: !this.compact,
    });
    this._map.createPane("labels");
    const labels = this._map.getPane("labels");
    if (labels) {
      labels.style.zIndex = "450";
      labels.style.pointerEvents = "none";
    }
    L.tileLayer(BASE_TILES, { attribution: BASE_ATTRIBUTION, maxZoom: 16, className: "base-tiles" }).addTo(this._map);
    L.tileLayer(LABEL_TILES, { pane: "labels", maxZoom: 16 }).addTo(this._map);
    L.circleMarker(home, {
      radius: 6,
      color: "#38e1ff",
      weight: 2,
      fillColor: "#38e1ff",
      fillOpacity: 0.9,
      className: "home-marker",
    }).addTo(this._map);
    L.circle(home, {
      radius: 4000,
      color: "#38e1ff",
      weight: 1,
      opacity: 0.45,
      fill: false,
      interactive: false,
    }).addTo(this._map);
    this._resize = new ResizeObserver(() => this._map?.invalidateSize());
    this._resize.observe(container);
    void this._load();
  }

  protected override updated(changed: PropertyValues<this>): void {
    if (changed.has("_index") || changed.has("_radar")) this._showFrame();
    if (changed.has("_playing") || changed.has("_radar")) this._schedule();
  }

  private async _load(): Promise<void> {
    if (!this.hass || !this._map) return;
    try {
      const radar = await this.hass.callWS<Radar>({ type: "home_panel/radar" });
      this._error = undefined;
      this._setFrames(radar);
    } catch (err) {
      this._error = "Radar unavailable right now";
      console.warn("home-panel: radar", err);
    }
  }

  private _setFrames(radar: Radar): void {
    const map = this._map;
    if (!map) return;
    for (const layer of this._layers) layer.remove();
    this._layers = radar.frames.map((frame) =>
      L.tileLayer(frame.tile_url, {
        opacity: 0,
        maxNativeZoom: radar.max_zoom,
        maxZoom: 10,
        attribution: radar.attribution,
        className: "radar-frame",
      }).addTo(map),
    );
    this._radar = radar;
    this._index = Math.max(radar.frames.length - 1, 0);
  }

  private _showFrame(): void {
    this._layers.forEach((layer, index) => layer.setOpacity(index === this._index ? 0.75 : 0));
  }

  private _schedule(): void {
    window.clearTimeout(this._timer);
    const count = this._layers.length;
    if (!this._playing || count < 2) return;
    const last = this._index === count - 1;
    this._timer = window.setTimeout(
      () => {
        this._index = (this._index + 1) % count;
      },
      last ? HOLD_LAST_MS : FRAME_MS,
    );
  }

  private _togglePlay(): void {
    this._playing = !this._playing;
  }

  private _seek(event: Event): void {
    this._playing = false;
    this._index = Number((event.target as HTMLInputElement).value);
  }

  private _frameLabel(): string {
    const frame = this._radar?.frames[this._index];
    if (!frame) return "";
    const time = new Date(frame.time * 1000).toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: this.hass?.config.time_zone,
    });
    return this._index === (this._radar?.frames.length ?? 0) - 1 ? `${time} · latest` : time;
  }

  protected override render() {
    const count = this._radar?.frames.length ?? 0;
    return html`
      <div class="wrap">
        <div class="map" role="img" aria-label="Rain radar map around home"></div>
        ${this._error ? html`<p class="error">${this._error}</p>` : nothing}
      </div>
      <div class="controls">
        <button
          class="play"
          @click=${this._togglePlay}
          aria-label=${this._playing ? "Pause radar loop" : "Play radar loop"}
        >
          ${icon(this._playing ? mdiPause : mdiPlay, 18)}
        </button>
        <input
          type="range"
          min="0"
          max=${Math.max(count - 1, 0)}
          .value=${String(this._index)}
          @input=${this._seek}
          aria-label="Radar time"
        />
        <span class="time">${this._frameLabel()}</span>
      </div>
      <div class="legend" aria-hidden="true">
        Light<span class="scale"></span>Heavy
      </div>
    `;
  }

  static override styles = [
    unsafeCSS(leafletCss),
    theme,
    css`
      :host {
        display: block;
      }
      .wrap {
        position: relative;
        border-radius: 10px;
        overflow: hidden;
        border: 1px solid var(--hp-line-soft);
      }
      .map {
        height: var(--hp-radar-height, 220px);
        background: #07131f;
      }
      :host([compact]) .leaflet-control-attribution {
        font-size: 8px;
      }
      .leaflet-container {
        font: inherit;
        background: #07131f;
      }
      .leaflet-control-attribution {
        background: rgba(4, 8, 15, 0.7) !important;
        color: var(--hp-muted);
        font-size: 10px;
      }
      .leaflet-control-attribution a {
        color: var(--hp-cyan-soft);
      }
      .leaflet-bar a {
        background: rgba(7, 16, 28, 0.9);
        color: var(--hp-text);
        border-color: var(--hp-line-soft);
      }
      .base-tiles {
        filter: brightness(0.55) contrast(1.15) saturate(1.3) hue-rotate(-12deg);
      }
      .home-marker {
        filter: drop-shadow(0 0 6px #38e1ff);
      }
      .error {
        position: absolute;
        inset: auto 8px 8px 8px;
        margin: 0;
        padding: 6px 10px;
        border-radius: 8px;
        background: rgba(4, 8, 15, 0.85);
        font-size: 12px;
        color: var(--hp-amber);
        z-index: 500;
      }
      .controls {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 8px 2px 4px;
      }
      .play {
        width: 36px;
        height: 36px;
        border-radius: 50%;
        border: 1px solid rgba(56, 225, 255, 0.45);
        background: transparent;
        color: var(--hp-cyan);
        display: grid;
        place-items: center;
        flex: none;
      }
      input[type="range"] {
        flex: 1;
        accent-color: var(--hp-cyan);
        min-width: 0;
      }
      .time {
        font-size: 12px;
        color: var(--hp-muted);
        min-width: 86px;
        text-align: right;
      }
      .legend {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 10px;
        color: var(--hp-muted);
      }
      .scale {
        flex: 1;
        height: 5px;
        border-radius: 5px;
        background: linear-gradient(90deg, #88ddee, #0099cc, #0077aa, #ffee00, #ff4400, #ff0000);
      }
    `,
  ];
}

define("hp-radar-map", HpRadarMap);

declare global {
  interface HTMLElementTagNameMap {
    "hp-radar-map": HpRadarMap;
  }
}
