import L from "leaflet";
import leafletCss from "leaflet/dist/leaflet.css";
import { LitElement, css, html, unsafeCSS, type PropertyValues } from "lit";

import { BASE_ATTRIBUTION, BASE_TILES, LABEL_TILES } from "../lib/map";
import { theme } from "../styles";
import { define } from "../lib/define";

/** Where the car is, with home marked, on the panel's dark map. */
export class HpCarMap extends LitElement {
  static override properties = {
    latitude: { type: Number },
    longitude: { type: Number },
    homeLatitude: { type: Number },
    homeLongitude: { type: Number },
  };

  declare latitude: number;
  declare longitude: number;
  declare homeLatitude: number;
  declare homeLongitude: number;

  private _map?: L.Map;
  private _car?: L.CircleMarker;
  private _resize?: ResizeObserver;

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this._resize?.disconnect();
    this._map?.remove();
    this._map = undefined;
  }

  protected override firstUpdated(): void {
    const container = this.renderRoot.querySelector<HTMLElement>(".map");
    if (!container) return;
    this._map = L.map(container, { zoomControl: true, attributionControl: true, scrollWheelZoom: false });
    this._map.createPane("labels");
    const labels = this._map.getPane("labels");
    if (labels) {
      labels.style.zIndex = "450";
      labels.style.pointerEvents = "none";
    }
    L.tileLayer(BASE_TILES, { attribution: BASE_ATTRIBUTION, maxZoom: 18, className: "base-tiles" }).addTo(this._map);
    L.tileLayer(LABEL_TILES, { pane: "labels", maxZoom: 18 }).addTo(this._map);
    L.circleMarker([this.homeLatitude, this.homeLongitude], {
      radius: 5,
      color: "#9df1ff",
      weight: 2,
      fillColor: "#04080f",
      fillOpacity: 1,
    })
      .bindTooltip("Home")
      .addTo(this._map);
    this._car = L.circleMarker([this.latitude, this.longitude], {
      radius: 8,
      color: "#ffb547",
      weight: 2,
      fillColor: "#ffb547",
      fillOpacity: 0.9,
      className: "car-marker",
    }).addTo(this._map);
    this._fit();
    this._resize = new ResizeObserver(() => this._map?.invalidateSize());
    this._resize.observe(container);
  }

  protected override updated(changed: PropertyValues<this>): void {
    if (!this._map || !this._car) return;
    if (changed.has("latitude") || changed.has("longitude")) {
      this._car.setLatLng([this.latitude, this.longitude]);
      this._fit();
    }
  }

  /** Show the car close up, with home in view too when it's near. */
  private _fit(): void {
    const map = this._map;
    if (!map) return;
    const car = L.latLng(this.latitude, this.longitude);
    const home = L.latLng(this.homeLatitude, this.homeLongitude);
    if (car.distanceTo(home) < 50 || car.distanceTo(home) > 30_000) map.setView(car, 15);
    else map.fitBounds(L.latLngBounds([car, home]), { padding: [30, 30], maxZoom: 15 });
  }

  protected override render() {
    return html`<div class="map" role="img" aria-label="Map showing where the car is"></div>`;
  }

  static override styles = [
    unsafeCSS(leafletCss),
    theme,
    css`
      :host {
        display: block;
        border-radius: 10px;
        overflow: hidden;
        border: 1px solid var(--hp-line-soft);
      }
      .map {
        height: var(--hp-map-height, 260px);
        background: #07131f;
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
      .car-marker {
        filter: drop-shadow(0 0 6px #ffb547);
      }
    `,
  ];
}

define("hp-car-map", HpCarMap);

declare global {
  interface HTMLElementTagNameMap {
    "hp-car-map": HpCarMap;
  }
}
