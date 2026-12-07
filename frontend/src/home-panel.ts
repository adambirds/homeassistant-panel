import { mdiHomeOutline, mdiMenu, mdiViewDashboardOutline, mdiWeatherPartlyRainy } from "@mdi/js";
import { LitElement, css, html, nothing, type PropertyValues } from "lit";

import { loadFonts } from "./fonts";
import { clock, conditionLabel, greeting, longDate } from "./lib/format";
import { icon } from "./lib/icons";
import type { Forecast, HassEntity, HomeAssistant, Nowcast, PanelConfig, Unsubscribe } from "./lib/types";
import { theme } from "./styles";
import "./views/overview";
import "./views/weather";

type Page = "overview" | "weather";

const PAGES: { id: Page; label: string; icon: string }[] = [
  { id: "overview", label: "Overview", icon: mdiViewDashboardOutline },
  { id: "weather", label: "Weather", icon: mdiWeatherPartlyRainy },
];
const CLOCK_MS = 15_000;
const NOWCAST_MS = 10 * 60_000;

interface ForecastEvent {
  type: "hourly" | "daily" | "twice_daily";
  forecast: Forecast[] | null;
}

/** The panel Home Assistant loads in the sidebar. */
export class HomePanel extends LitElement {
  static override properties = {
    hass: { attribute: false },
    narrow: { type: Boolean },
    _page: { state: true },
    _config: { state: true },
    _configError: { state: true },
    _hourly: { state: true },
    _daily: { state: true },
    _nowcast: { state: true },
    _now: { state: true },
  };

  declare hass?: HomeAssistant;
  declare narrow: boolean;
  declare _page: Page;
  declare _config?: PanelConfig;
  declare _configError?: string;
  declare _hourly: Forecast[];
  declare _daily: Forecast[];
  declare _nowcast?: Nowcast;
  declare _now: Date;

  private _clock?: number;
  private _nowcastTimer?: number;
  private _unsubs: Promise<Unsubscribe>[] = [];
  private _started = false;

  constructor() {
    super();
    this.narrow = false;
    this._page = "overview";
    this._hourly = [];
    this._daily = [];
    this._now = new Date();
    loadFonts();
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this._clock = window.setInterval(() => {
      this._now = new Date();
    }, CLOCK_MS);
    if (this._started) this._start();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    window.clearInterval(this._clock);
    this._stop();
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (changed.has("hass") && this.hass && !this._started) {
      this._started = true;
      this._start();
    }
  }

  private _start(): void {
    void this._loadConfig();
    void this._loadNowcast();
    window.clearInterval(this._nowcastTimer);
    this._nowcastTimer = window.setInterval(() => void this._loadNowcast(), NOWCAST_MS);
  }

  private _stop(): void {
    window.clearInterval(this._nowcastTimer);
    for (const unsub of this._unsubs) {
      void unsub.then((stop) => stop()).catch(() => undefined);
    }
    this._unsubs = [];
  }

  private async _loadConfig(): Promise<void> {
    if (!this.hass) return;
    try {
      this._config = await this.hass.callWS<PanelConfig>({ type: "home_panel/config" });
      this._configError = undefined;
      this._subscribeForecasts();
    } catch (err) {
      this._configError = "Home Panel isn't set up. Add the Home Panel integration in Settings.";
      console.warn("home-panel: config", err);
    }
  }

  private _subscribeForecasts(): void {
    const hass = this.hass;
    const entity = this._config?.weather_entity;
    if (!hass || !entity) return;
    for (const kind of ["hourly", "daily"] as const) {
      this._unsubs.push(
        hass.connection
          .subscribeMessage<ForecastEvent>(
            (event) => {
              const forecast = event.forecast ?? [];
              if (kind === "hourly") this._hourly = forecast;
              else this._daily = forecast;
            },
            { type: "weather/subscribe_forecast", entity_id: entity, forecast_type: kind },
          )
          .catch((err: unknown) => {
            console.warn(`home-panel: ${kind} forecast`, err);
            return () => undefined;
          }),
      );
    }
  }

  private async _loadNowcast(): Promise<void> {
    if (!this.hass) return;
    try {
      this._nowcast = await this.hass.callWS<Nowcast>({ type: "home_panel/nowcast" });
    } catch (err) {
      console.warn("home-panel: nowcast", err);
    }
  }

  private _go(page: Page): void {
    this._page = page;
    this.renderRoot.querySelector("main")?.scrollTo({ top: 0 });
  }

  private _onNavigate(event: CustomEvent<Page>): void {
    this._go(event.detail);
  }

  private _toggleMenu(): void {
    this.dispatchEvent(new Event("hass-toggle-menu", { bubbles: true, composed: true }));
  }

  private _unavailableCount(): number {
    if (!this.hass) return 0;
    const watched = [
      ...(this._config?.heater_entities ?? []),
      ...(this._config?.control_entities ?? []),
      ...(this._config?.status_entities ?? []),
    ];
    return new Set(watched).size === 0
      ? 0
      : [...new Set(watched)].filter((id) => {
          const state = this.hass?.states[id]?.state;
          return state === undefined || state === "unavailable";
        }).length;
  }

  private _header() {
    const hass = this.hass;
    if (!hass) return nothing;
    const zone = hass.config.time_zone;
    const weather: HassEntity | undefined = this._config?.weather_entity
      ? hass.states[this._config.weather_entity]
      : undefined;
    const name = hass.user?.name?.split(" ")[0];
    return html`
      <header class="panel header">
        ${this.narrow
          ? html`<button class="icon-btn" @click=${this._toggleMenu} aria-label="Open Home Assistant menu">${icon(mdiMenu)}</button>`
          : nothing}
        <span class="brand display">${this.narrow ? clock(this._now, zone) : "HOME"}</span>
        <span class="muted greet">${greeting(this._now, zone)}${name ? `, ${name}` : ""}</span>
        <span class="spacer"></span>
        ${weather
          ? html`<span class="fact"><span class="label">Outside</span> ${weather.attributes["temperature"]} °C · ${conditionLabel(weather.state)}</span>
              <span class="fact wide"><span class="label">Humidity</span> ${weather.attributes["humidity"]} %</span>
              <span class="fact wide"><span class="label">Wind</span> ${weather.attributes["wind_speed"]} ${weather.attributes["wind_speed_unit"]}</span>`
          : nothing}
      </header>
    `;
  }

  private _nav() {
    const zone = this.hass?.config.time_zone;
    const offline = this._unavailableCount();
    return html`
      <nav class="panel nav" aria-label="Home Panel pages">
        <div class="logo">${icon(mdiHomeOutline, 40)}</div>
        ${PAGES.map(
          (page) => html`<button
            class="nav-btn ${this._page === page.id ? "active" : ""}"
            aria-current=${this._page === page.id ? "page" : "false"}
            @click=${() => this._go(page.id)}
          >
            ${icon(page.icon, 20)}<span>${page.label}</span>
          </button>`,
        )}
        <span class="spacer"></span>
        <div class="clock">
          <p class="display time">${clock(this._now, zone)}</p>
          <p class="muted date">${longDate(this._now, zone)}</p>
        </div>
        <div class="status">
          <span><b class="ok">●</b> Home Assistant connected</span>
          ${offline
            ? html`<span><b class="warn">●</b> ${offline} panel device${offline === 1 ? "" : "s"} offline</span>`
            : html`<span><b class="ok">●</b> All panel devices online</span>`}
        </div>
      </nav>
    `;
  }

  protected override render() {
    if (!this.hass) return nothing;
    let body;
    if (this._configError) body = html`<section class="panel notice">${this._configError}</section>`;
    else if (!this._config) body = html`<section class="panel notice">Loading…</section>`;
    else if (this._page === "weather")
      body = html`<hp-weather-view
        .hass=${this.hass}
        .config=${this._config}
        .hourly=${this._hourly}
        .daily=${this._daily}
        .nowcast=${this._nowcast}
      ></hp-weather-view>`;
    else
      body = html`<hp-overview
        .hass=${this.hass}
        .config=${this._config}
        .hourly=${this._hourly}
        .nowcast=${this._nowcast}
        .now=${this._now}
        @hp-navigate=${this._onNavigate}
      ></hp-overview>`;

    return html`
      <div class="layout ${this.narrow ? "narrow" : ""}">
        ${this.narrow ? nothing : this._nav()}
        <main>
          ${this._header()}
          ${this.narrow
            ? html`<div class="tabs" role="tablist">
                ${PAGES.map(
                  (page) => html`<button
                    role="tab"
                    aria-selected=${this._page === page.id ? "true" : "false"}
                    class=${this._page === page.id ? "active" : ""}
                    @click=${() => this._go(page.id)}
                  >
                    ${icon(page.icon, 18)} ${page.label}
                  </button>`,
                )}
              </div>`
            : nothing}
          ${body}
        </main>
      </div>
    `;
  }

  static override styles = [
    theme,
    css`
      :host {
        display: block;
        min-height: 100vh;
        background: radial-gradient(1200px 600px at 55% 20%, #0b1e33 0%, #04080f 60%) fixed, #04080f;
      }
      p {
        margin: 0;
      }
      .layout {
        display: flex;
        gap: 14px;
        padding: 14px;
        min-height: 100vh;
        align-items: flex-start;
      }
      .layout.narrow {
        padding: 8px;
      }
      main {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      .nav {
        position: sticky;
        top: 14px;
        width: 190px;
        flex: none;
        min-height: calc(100vh - 28px);
        padding: 14px 10px;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .logo {
        display: grid;
        place-items: center;
        height: 64px;
        margin-bottom: 8px;
        color: var(--hp-cyan);
        filter: drop-shadow(0 0 8px #38e1ff);
      }
      .nav-btn {
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        min-height: 46px;
        padding: 0 14px;
        border-radius: 10px;
        border: 1px solid rgba(56, 225, 255, 0.12);
        background: rgba(56, 225, 255, 0.02);
        color: #c9dcef;
        font-size: 14px;
        text-align: left;
      }
      .nav-btn.active {
        border-color: rgba(56, 225, 255, 0.7);
        background: rgba(56, 225, 255, 0.12);
        color: var(--hp-cyan-soft);
        box-shadow: 0 0 16px rgba(56, 225, 255, 0.35);
      }
      .clock {
        text-align: center;
        margin-top: 18px;
      }
      .time {
        font-size: 40px;
        text-shadow: 0 0 14px rgba(56, 225, 255, 0.5);
      }
      .date {
        font-size: 12px;
        margin-bottom: 12px;
      }
      .status {
        border-top: 1px solid var(--hp-line-soft);
        padding-top: 12px;
        display: flex;
        flex-direction: column;
        gap: 8px;
        font-size: 12px;
        color: var(--hp-muted);
      }
      .ok {
        color: var(--hp-green);
      }
      .warn {
        color: var(--hp-amber);
      }
      .header {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px 22px;
        padding: 10px 18px;
        min-height: 60px;
      }
      .brand {
        font-size: 20px;
        letter-spacing: 2px;
      }
      .greet {
        font-size: 13px;
      }
      .fact {
        font-size: 14px;
      }
      .icon-btn {
        width: 44px;
        height: 44px;
        border-radius: 10px;
        border: 1px solid rgba(56, 225, 255, 0.3);
        background: rgba(56, 225, 255, 0.06);
        display: grid;
        place-items: center;
      }
      .tabs {
        display: flex;
        gap: 8px;
      }
      .tabs button {
        flex: 1;
        min-height: 44px;
        border-radius: 10px;
        border: 1px solid var(--hp-line-soft);
        background: rgba(7, 16, 28, 0.8);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
      }
      .tabs button.active {
        border-color: rgba(56, 225, 255, 0.7);
        color: var(--hp-cyan-soft);
        box-shadow: 0 0 12px rgba(56, 225, 255, 0.3);
      }
      .notice {
        padding: 24px;
        color: var(--hp-muted);
      }
      @media (max-width: 700px) {
        .fact.wide,
        .greet {
          display: none;
        }
      }
    `,
  ];
}

customElements.define("home-panel", HomePanel);

declare global {
  interface HTMLElementTagNameMap {
    "home-panel": HomePanel;
  }
}
