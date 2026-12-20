import {
  mdiCctv,
  mdiChevronRight,
  mdiLightbulbGroup,
  mdiLightbulbOutline,
  mdiThermometer,
  mdiWaterPercent,
} from "@mdi/js";
import { LitElement, css, html, nothing } from "lit";

import "../components/car-diagram";
import "../components/radar-map";
import "../components/temperature-chart";
import type { ChartLine } from "../components/temperature-chart";
import { activeWarnings, carCallouts, lockState, miles, openNow, readCars, value, whereLabel, whereabouts } from "../lib/car";
import { activitySensor, lastActivity } from "../lib/doorbell";
import { feederOffline, readFeeders, reading } from "../lib/pets";
import { conditionLabel, hourLabel, relativeTime, temperature } from "../lib/format";
import { icon, weatherIcon } from "../lib/icons";
import {
  average,
  buildRooms,
  countLightsOn,
  isHeating,
  roomLit,
  type Room,
} from "../lib/rooms";
import type { Forecast, HassEntity, HomeAssistant, Nowcast, PanelConfig } from "../lib/types";
import { theme } from "../styles";
import { define } from "../lib/define";

const CAMERA_REFRESH_MS = 10_000;

function attr<T>(entity: HassEntity | undefined, key: string): T | undefined {
  return entity?.attributes[key] as T | undefined;
}

export class HpOverview extends LitElement {
  static override properties = {
    hass: { attribute: false },
    config: { attribute: false },
    hourly: { attribute: false },
    nowcast: { attribute: false },
    now: { attribute: false },
    _cameraTick: { state: true },
  };

  declare hass: HomeAssistant;
  declare config: PanelConfig;
  declare hourly: Forecast[];
  declare nowcast?: Nowcast;
  declare now: Date;
  declare _cameraTick: number;

  private _cameraTimer?: number;

  constructor() {
    super();
    this.hourly = [];
    this.now = new Date();
    this._cameraTick = 0;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this._cameraTimer = window.setInterval(() => {
      if (document.visibilityState === "visible") this._cameraTick += 1;
    }, CAMERA_REFRESH_MS);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    window.clearInterval(this._cameraTimer);
  }

  private _openWeather(): void {
    this.dispatchEvent(new CustomEvent("hp-navigate", { detail: "weather", bubbles: true, composed: true }));
  }

  private async _toggleRoom(room: Room): Promise<void> {
    const service = roomLit(this.hass, room) ? "turn_off" : "turn_on";
    await this.hass.callService("light", service, {}, { area_id: room.id });
  }

  private async _toggleControl(entity: HassEntity): Promise<void> {
    const [domain] = entity.entity_id.split(".");
    if (domain === "climate") {
      const modes = attr<string[]>(entity, "hvac_modes") ?? [];
      const mode = entity.state === "off" ? (modes.find((m) => m === "heat") ?? modes.find((m) => m !== "off")) : "off";
      if (!mode) return;
      await this.hass.callService("climate", "set_hvac_mode", { hvac_mode: mode }, { entity_id: entity.entity_id });
      return;
    }
    await this.hass.callService("homeassistant", "toggle", {}, { entity_id: entity.entity_id });
  }

  private _state(entity: HassEntity): string {
    return this.hass.formatEntityState?.(entity) ?? entity.state;
  }

  private _name(entity: HassEntity): string {
    return attr<string>(entity, "friendly_name") ?? entity.entity_id;
  }

  private _weatherCard() {
    const weather = this.config.weather_entity ? this.hass.states[this.config.weather_entity] : undefined;
    const zone = this.hass.config.time_zone;
    const temp = attr<number>(weather, "temperature");
    const apparent = attr<number>(weather, "apparent_temperature");
    const humidity = attr<number>(weather, "humidity");
    const wind = attr<number>(weather, "wind_speed");
    const windUnit = attr<string>(weather, "wind_speed_unit") ?? "km/h";
    return html`
      <section class="panel card weather">
        <div class="row">
          <h2 class="heading">Weather</h2>
          <span class="spacer"></span>
          <button class="link" @click=${this._openWeather}>Open ${icon(mdiChevronRight, 16)}</button>
        </div>
        ${weather
          ? html`<div class="row now">
              <span class="cond">${icon(weatherIcon(weather.state), 54)}</span>
              <div>
                <p class="display big">${temp ?? "–"}<small> °C</small></p>
                <p class="muted small">
                  ${conditionLabel(weather.state)}${apparent !== undefined ? html` · feels like ${apparent}°` : nothing}
                </p>
              </div>
              <span class="spacer"></span>
              <p class="facts muted">
                Humidity <b>${humidity ?? "–"} %</b><br />Wind <b>${wind ?? "–"} ${windUnit}</b>
              </p>
            </div>`
          : html`<p class="empty">Choose a weather entity in the integration's settings.</p>`}
        ${this.nowcast
          ? html`<p class="nowcast ${this.nowcast.raining_now ? "wet" : ""}">${this.nowcast.summary}</p>`
          : nothing}
        <hp-radar-map compact .hass=${this.hass}></hp-radar-map>
        ${this.hourly.length
          ? html`<div>
              <p class="label">Hourly forecast</p>
              <div class="hourly">
                ${this.hourly.slice(0, 8).map(
                  (hour) => html`<div>
                    <span class="muted">${hourLabel(hour.datetime, zone)}</span>
                    ${icon(weatherIcon(hour.condition), 20)}
                    <b>${hour.temperature !== undefined ? Math.round(hour.temperature) : "–"}°</b>
                    <span class="rain">${hour.precipitation ?? 0} mm</span>
                  </div>`,
                )}
              </div>
            </div>`
          : nothing}
      </section>
    `;
  }

  private _liveCard(rooms: Room[]) {
    const indoor = average(rooms.map((room) => room.temperature));
    const humidity = average(rooms.map((room) => room.humidity));
    const heaters = this.config.heater_entities
      .map((id) => this.hass.states[id])
      .filter((entity): entity is HassEntity => entity !== undefined);
    const heating = heaters.filter(isHeating);
    const withTemp = rooms.filter((room) => room.temperature !== null);
    const warmest = [...withTemp].sort((a, b) => (b.temperature ?? 0) - (a.temperature ?? 0))[0];
    const coolest = [...withTemp].sort((a, b) => (a.temperature ?? 0) - (b.temperature ?? 0))[0];
    const lines: ChartLine[] = withTemp.map((room) => ({
      entityId: this.hass.areas[room.id]?.temperature_entity_id ?? "",
      name: room.name,
    }));
    const status = this.config.status_entities
      .map((id) => this.hass.states[id])
      .filter((entity): entity is HassEntity => entity !== undefined);
    return html`
      <section class="panel card live">
        <div class="row">
          <div>
            <h2 class="heading">Home <span class="amber">live</span></h2>
            <p class="label sub">Real-time house status</p>
          </div>
        </div>
        <div class="stage">
          <svg class="house" viewBox="0 0 600 300" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
            <path class="arc cyan" d="M150 190 Q300 40 450 190"></path>
            <path class="arc amber" d="M150 190 Q300 300 450 190"></path>
            <g class="outline"><path d="M230 210 L300 150 L370 210"></path><path d="M245 198 V262 H355 V198"></path><path d="M288 262 V228 H312 V262"></path></g>
            <g class="windows ${countLightsOn(this.hass) > 0 ? "lit" : ""}"><rect x="258" y="212" width="18" height="14" rx="2"></rect><rect x="324" y="212" width="18" height="14" rx="2"></rect></g>
            <path class="ground" d="M120 270 H480"></path>
          </svg>
          <div class="ring top amber-ring">
            <div><p class="label">Lights</p><p class="display value amber">${countLightsOn(this.hass)} on</p></div>
          </div>
          <div class="ring left cyan-ring">
            <div>
              <p class="label">Indoor avg</p>
              <p class="display value cyan">${temperature(indoor)}</p>
              ${humidity !== null ? html`<p class="muted tiny">${Math.round(humidity)} % RH</p>` : nothing}
            </div>
          </div>
          <div class="ring right ${heating.length ? "hot-ring" : "idle-ring"}">
            <div>
              <p class="label">Heating</p>
              <p class="display value ${heating.length ? "hot" : ""}">${heating.length ? "ON" : "OFF"}</p>
              <p class="muted tiny">${heating.length ? heating.map((e) => this._name(e)).join(" · ") : "All heaters idle"}</p>
            </div>
          </div>
        </div>
        <div class="stats">
          ${warmest ? html`<div class="tile"><p class="label">Warmest</p><p class="stat">${warmest.name} ${temperature(warmest.temperature)}</p></div>` : nothing}
          ${coolest && coolest !== warmest ? html`<div class="tile"><p class="label">Coolest</p><p class="stat">${coolest.name} ${temperature(coolest.temperature)}</p></div>` : nothing}
          ${status.map(
            (entity) => html`<div class="tile"><p class="label">${this._name(entity)}</p><p class="stat">${this._state(entity)}</p></div>`,
          )}
        </div>
        <div class="tile chart">
          <p class="label bright">Temperature · 24 hours</p>
          <hp-temperature-chart .hass=${this.hass} .lines=${lines} .outdoor=${this.config.outdoor_temperature_entity}></hp-temperature-chart>
        </div>
      </section>
    `;
  }

  private _doorCard() {
    const camera = this.config.camera_entity ? this.hass.states[this.config.camera_entity] : undefined;
    const picture = attr<string>(camera, "entity_picture");
    const ding = this.config.doorbell_entity ? this.hass.states[this.config.doorbell_entity] : undefined;
    const motion = this.config.motion_entity ? this.hass.states[this.config.motion_entity] : undefined;
    const sensor = activitySensor(this.hass, [this.config.doorbell_entity, this.config.motion_entity, this.config.camera_entity]);
    const when = (kind: "ring" | "motion", entity: HassEntity | undefined): string => {
      const last = lastActivity(kind, entity, sensor);
      return last ? relativeTime(last.toISOString(), this.now) : "–";
    };
    if (!camera && !ding) return nothing;
    return html`
      <section class="panel card">
        <div class="row"><h2 class="heading">Front door</h2><span class="spacer"></span><span class="label">${camera ? "Camera" : ""}</span></div>
        <div class="camera">
          ${picture && camera?.state !== "unavailable"
            ? html`<img src=${`${this.hass.hassUrl(picture)}&t=${this._cameraTick}`} alt="Front door camera" />`
            : html`<span class="cam-empty">${icon(mdiCctv, 36)}<span>Camera unavailable</span></span>`}
        </div>
        <div class="events">
          ${ding ? html`<div class="tile"><p class="label">Last ring</p><p class="stat">${when("ring", ding)}</p></div>` : nothing}
          ${motion ? html`<div class="tile"><p class="label">Motion</p><p class="stat">${when("motion", motion)}</p></div>` : nothing}
        </div>
      </section>
    `;
  }

  /** Today's feeding at a glance; the card opens the Pets page. */
  private _petCard() {
    const feeders = readFeeders(this.hass);
    if (!feeders.length) return nothing;
    return html`<section class="panel card pets">
      <button class="pets-open" @click=${() => this._go("pets")}>
        <div class="row"><h2 class="heading">Pets</h2><span class="spacer"></span><span class="label">Open ›</span></div>
        ${feeders.map((feeder) => {
          const portions = reading(feeder.portionsToday) ?? 0;
          const grams = reading(feeder.weightToday);
          const fed = portions > 0 && feeder.portionsToday ? relativeTime(feeder.portionsToday.last_changed, this.now) : null;
          const problem = feeder.problem?.state === "on" || feederOffline(feeder);
          return html`<div class="events">
            <div class="tile"><p class="label">${feeder.name}</p><p class="stat">${portions} <span class="muted small">today${grams !== null ? ` · ${grams} g` : ""}</span></p></div>
            <div class="tile">
              <p class="label">${problem ? html`<span class="red">Needs a look</span>` : "Last fed"}</p>
              <p class="stat">${fed ?? "Not yet"}</p>
            </div>
          </div>`;
        })}
      </button>
    </section>`;
  }

  /** The car at a glance; the card opens the Car page. */
  private _carCard() {
    const car = readCars(this.hass)[0];
    if (!car) return nothing;
    const lock = lockState(car);
    const fuel = value(car.fuel);
    const range = miles(car.range);
    const where = whereabouts(this.hass, car);
    const open = openNow(car).length;
    const warnings = activeWarnings(car).length;
    const status = warnings
      ? html`<span class="red">${warnings} warning${warnings === 1 ? "" : "s"}</span>`
      : open
        ? html`<span class="amber">${open} open</span>`
        : lock === "unlocked"
          ? html`<span class="amber">Unlocked</span>`
          : html`<span class="ok">All good</span>`;
    return html`<section class="panel card">
      <button class="pets-open" @click=${() => this._go("car")}>
        <div class="row"><h2 class="heading">${car.name}</h2><span class="spacer"></span><span class="label">Open ›</span></div>
        <div class="car-row">
          <hp-car-diagram
            class="car-mini"
            compact
            .name=${car.name}
            .callouts=${carCallouts(car)}
            .locked=${lock === "locked" ? true : lock === "unlocked" ? false : null}
            ?running=${car.engine?.state === "on"}
          ></hp-car-diagram>
          <div class="car-facts">
            <div class="tile"><p class="label">Fuel</p><p class="stat">${fuel === null ? "–" : `${Math.round(fuel)} %`} <span class="muted small">${range === null ? "" : `· ${Math.round(range)} mi`}</span></p></div>
            <div class="tile"><p class="label">Status</p><p class="stat">${status}</p></div>
            ${where ? html`<div class="tile"><p class="label">Where</p><p class="stat">${whereLabel(where)}</p></div>` : nothing}
          </div>
        </div>
      </button>
    </section>`;
  }

  private _go(page: string): void {
    this.dispatchEvent(new CustomEvent("hp-navigate", { detail: page, bubbles: true, composed: true }));
  }

  private _controlsCard() {
    const controls = this.config.control_entities
      .map((id) => this.hass.states[id])
      .filter((entity): entity is HassEntity => entity !== undefined);
    if (controls.length === 0) return nothing;
    return html`
      <section class="panel card">
        <h2 class="heading">Controls</h2>
        <div class="controls">
          ${controls.map((entity) => {
            const on = entity.entity_id.startsWith("climate.") ? entity.state !== "off" : entity.state === "on";
            const unavailable = entity.state === "unavailable";
            const current = attr<number>(entity, "current_temperature");
            return html`<button
              class="control ${on ? "on" : ""}"
              ?disabled=${unavailable}
              aria-pressed=${on ? "true" : "false"}
              @click=${() => this._toggleControl(entity)}
            >
              <span class="cname">${this._name(entity)}</span>
              <span class="badge">${unavailable ? "OFFLINE" : on ? "ON" : "OFF"}</span>
              <span class="muted tiny">${current !== undefined ? `Room ${current}°` : this._state(entity)}</span>
            </button>`;
          })}
        </div>
      </section>
    `;
  }

  private _roomsCard(rooms: Room[]) {
    return html`
      <section class="panel card">
        <div class="row">
          <h2 class="heading">Rooms</h2>
          <span class="spacer"></span>
          <span class="label">Tap a room to switch its lights</span>
        </div>
        <div class="rooms">
          ${rooms.map((room) => {
            const lit = roomLit(this.hass, room);
            const warm = room.temperature !== null && room.temperature >= 23;
            const cold = room.temperature !== null && room.temperature < 18;
            return html`<button
              class="room ${lit ? "lit" : ""}"
              ?disabled=${room.lights.length === 0}
              aria-pressed=${lit ? "true" : "false"}
              @click=${() => this._toggleRoom(room)}
            >
              <span class="rtop"><b>${room.name}</b><span class="rl">${icon(lit ? mdiLightbulbGroup : mdiLightbulbOutline, 18)}</span></span>
              <span class="display rtemp">${room.temperature !== null ? html`${icon(mdiThermometer, 16)} ${room.temperature.toFixed(1)} °C` : "—"}</span>
              <span class="muted small">${room.humidity !== null ? html`${icon(mdiWaterPercent, 14)} ${Math.round(room.humidity)} %` : room.lights.length ? `${room.lights.length} light${room.lights.length === 1 ? "" : "s"}` : ""}</span>
              <span class="comfort ${warm ? "warm" : cold ? "cold" : ""}">${room.temperature === null ? (lit ? "Lights on" : "Lights off") : warm ? "Warm" : cold ? "Chilly" : "Comfortable"}</span>
            </button>`;
          })}
        </div>
      </section>
    `;
  }

  private _mediaCard() {
    const playing = Object.values(this.hass.states).filter(
      (entity): entity is HassEntity =>
        entity !== undefined && entity.entity_id.startsWith("media_player.") && (entity.state === "playing" || entity.state === "paused"),
    );
    if (playing.length === 0) return nothing;
    return html`
      <section class="panel card">
        <div class="row"><h2 class="heading">Now playing</h2></div>
        <div class="media">
          ${playing.map((entity) => {
            const picture = attr<string>(entity, "entity_picture");
            const title = attr<string>(entity, "media_title") ?? "";
            const series = attr<string>(entity, "media_series_title");
            const duration = attr<number>(entity, "media_duration");
            const position = attr<number>(entity, "media_position");
            const progress = duration && position !== undefined ? Math.min(100, (position / duration) * 100) : 0;
            return html`<div class="now-playing">
              ${picture ? html`<img src=${this.hass.hassUrl(picture)} alt="" />` : html`<div class="poster"></div>`}
              <div class="np-text">
                <p class="label amber">${entity.state === "paused" ? "Paused" : "Playing"} · ${this._name(entity)}</p>
                <p class="np-title">${series ?? title}</p>
                ${series ? html`<p class="muted small">${title}</p>` : nothing}
                <div class="bar"><div style="width:${progress}%"></div></div>
              </div>
            </div>`;
          })}
        </div>
      </section>
    `;
  }

  protected override render() {
    const rooms = buildRooms(this.hass);
    return html`
      <div class="top">
        ${this._weatherCard()} ${this._liveCard(rooms)}
        <div class="side">${this._doorCard()} ${this._petCard()} ${this._carCard()} ${this._controlsCard()}</div>
      </div>
      ${this._roomsCard(rooms)} ${this._mediaCard()}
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
      .top {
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
      .weather {
        flex: 1 1 300px;
      }
      .pets-open {
        all: unset;
        display: flex;
        flex-direction: column;
        gap: 12px;
        cursor: pointer;
      }
      .car-row {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .car-mini {
        flex: 0 0 96px;
        --hp-car-height: 150px;
      }
      .car-facts {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 8px;
        min-width: 0;
      }
      .ok {
        color: var(--hp-green);
      }
      .red {
        color: var(--hp-red);
      }
      .pets-open:focus-visible {
        outline: 2px solid rgba(56, 225, 255, 0.6);
        outline-offset: 4px;
        border-radius: 8px;
      }
      .live {
        flex: 2 1 520px;
      }
      .side {
        flex: 1 1 280px;
        display: flex;
        flex-direction: column;
        gap: 14px;
        min-width: 0;
      }
      .link {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        background: none;
        border: 0;
        color: var(--hp-cyan);
        font-size: 12px;
        min-height: 32px;
      }
      .now {
        gap: 14px;
      }
      .cond {
        color: #9db8d6;
      }
      .big {
        font-size: 44px;
        line-height: 1;
      }
      .big small {
        font-size: 22px;
      }
      .small {
        font-size: 12px;
      }
      .tiny {
        font-size: 11px;
      }
      .facts {
        font-size: 12px;
        line-height: 1.7;
        text-align: right;
        margin: 0;
      }
      .facts b {
        color: var(--hp-text);
      }
      .nowcast {
        font-size: 13px;
        color: var(--hp-cyan-soft);
        padding: 8px 10px;
        border: 1px solid var(--hp-line-soft);
        border-radius: 10px;
      }
      .nowcast.wet {
        color: var(--hp-amber);
        border-color: rgba(255, 181, 71, 0.4);
      }
      .hourly {
        display: grid;
        grid-template-columns: repeat(8, minmax(0, 1fr));
        gap: 4px;
        text-align: center;
        font-size: 12px;
        margin-top: 8px;
      }
      .hourly div {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
        color: #9db8d6;
      }
      .hourly b {
        color: var(--hp-text);
      }
      .rain {
        color: var(--hp-cyan);
        font-size: 10px;
      }
      .amber {
        color: var(--hp-amber);
      }
      .cyan {
        color: var(--hp-cyan);
      }
      .sub {
        margin-top: 2px;
      }
      .bright {
        color: #c9dcef;
        margin-bottom: 6px;
      }
      .stage {
        position: relative;
        height: 300px;
        border-radius: 12px;
        overflow: hidden;
        background: radial-gradient(ellipse at 50% 85%, rgba(255, 181, 71, 0.16), transparent 55%),
          radial-gradient(ellipse at 50% 40%, #0d2540, #050d18 75%);
      }
      .house {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
      }
      .arc {
        fill: none;
        stroke-dasharray: 4 6;
        animation: flow 6s linear infinite;
      }
      .arc.cyan {
        stroke: rgba(56, 225, 255, 0.35);
      }
      .arc.amber {
        stroke: rgba(255, 181, 71, 0.3);
      }
      @keyframes flow {
        to {
          stroke-dashoffset: -100;
        }
      }
      .outline path {
        stroke: var(--hp-amber);
        stroke-width: 1.6;
        fill: none;
        filter: drop-shadow(0 0 6px #ffb547);
      }
      .windows rect {
        fill: #1b2a3a;
      }
      .windows.lit rect {
        fill: #ffd48a;
        filter: drop-shadow(0 0 6px #ffb547);
      }
      .ground {
        stroke: rgba(56, 225, 255, 0.25);
      }
      .ring {
        position: absolute;
        width: 124px;
        height: 124px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        text-align: center;
        background: radial-gradient(circle, rgba(4, 12, 22, 0.95) 58%, rgba(4, 12, 22, 0.6));
        border: 2px solid;
      }
      .ring .value {
        font-size: 30px;
        font-weight: 700;
        margin-top: 2px;
      }
      .ring .tiny {
        padding: 0 10px;
      }
      .ring.top {
        left: 50%;
        top: 16px;
        transform: translateX(-50%);
      }
      .ring.left {
        left: 6%;
        bottom: 24px;
      }
      .ring.right {
        right: 6%;
        bottom: 24px;
      }
      .amber-ring {
        border-color: var(--hp-amber);
        box-shadow: 0 0 26px rgba(255, 181, 71, 0.55), inset 0 0 18px rgba(255, 181, 71, 0.25);
      }
      .cyan-ring {
        border-color: var(--hp-cyan);
        box-shadow: 0 0 26px rgba(56, 225, 255, 0.5), inset 0 0 18px rgba(56, 225, 255, 0.2);
      }
      .idle-ring {
        border-color: #5b7a99;
        box-shadow: 0 0 20px rgba(91, 122, 153, 0.25);
      }
      .hot-ring {
        border-color: var(--hp-red);
        box-shadow: 0 0 26px rgba(255, 107, 74, 0.55), inset 0 0 18px rgba(255, 107, 74, 0.25);
      }
      .hot {
        color: var(--hp-red);
      }
      .stats {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
      }
      .stats .tile {
        flex: 1 1 120px;
      }
      .stat {
        margin-top: 2px;
        font-size: 15px;
        font-weight: 600;
      }
      .camera {
        position: relative;
        aspect-ratio: 16 / 10;
        border-radius: 10px;
        overflow: hidden;
        border: 1px solid var(--hp-line-soft);
        background: linear-gradient(160deg, #0e1c2b, #060c14);
        display: grid;
        place-items: center;
      }
      .camera img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .cam-empty {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
        color: var(--hp-muted);
        font-size: 12px;
      }
      .events {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 8px;
      }
      .controls {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 10px;
      }
      .control {
        min-height: 92px;
        border-radius: 12px;
        border: 1px solid var(--hp-line-soft);
        background: rgba(7, 16, 28, 0.6);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 6px;
        padding: 8px;
        transition: box-shadow 0.2s, border-color 0.2s;
      }
      .control.on {
        border-color: rgba(56, 225, 255, 0.6);
        background: rgba(56, 225, 255, 0.1);
        box-shadow: 0 0 16px rgba(56, 225, 255, 0.3);
      }
      .control:disabled {
        opacity: 0.55;
        cursor: not-allowed;
      }
      .cname {
        font-size: 13px;
        font-weight: 500;
        text-align: center;
      }
      .badge {
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 1px;
        padding: 2px 10px;
        border-radius: 999px;
        border: 1px solid var(--hp-line-soft);
        color: var(--hp-muted);
      }
      .control.on .badge {
        color: var(--hp-cyan);
        border-color: rgba(56, 225, 255, 0.6);
      }
      .rooms {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
        gap: 10px;
      }
      .room {
        text-align: left;
        min-height: 118px;
        padding: 12px;
        border-radius: 12px;
        border: 1px solid var(--hp-line-soft);
        background: rgba(7, 16, 28, 0.6);
        display: flex;
        flex-direction: column;
        gap: 4px;
        transition: box-shadow 0.2s, border-color 0.2s, background 0.2s;
      }
      .room:disabled {
        cursor: default;
      }
      .room.lit {
        border-color: rgba(255, 181, 71, 0.45);
        background: linear-gradient(160deg, rgba(255, 181, 71, 0.12), rgba(7, 16, 28, 0.9));
        box-shadow: 0 0 18px rgba(255, 181, 71, 0.18);
      }
      .rtop {
        display: flex;
        justify-content: space-between;
        width: 100%;
        font-size: 14px;
      }
      .rl {
        color: var(--hp-muted);
      }
      .room.lit .rl {
        color: var(--hp-amber);
      }
      .rtemp {
        font-size: 22px;
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
      .room.lit .rtemp {
        color: #ffe2b0;
      }
      .comfort {
        font-size: 11px;
        color: var(--hp-green);
      }
      .comfort.warm {
        color: var(--hp-amber);
      }
      .comfort.cold {
        color: var(--hp-sky);
      }
      .media {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
      }
      .now-playing {
        flex: 1 1 280px;
        display: flex;
        gap: 12px;
        align-items: center;
        border: 1px solid rgba(255, 181, 71, 0.3);
        border-radius: 12px;
        padding: 12px;
        box-shadow: 0 0 18px rgba(255, 181, 71, 0.12);
      }
      .now-playing img,
      .poster {
        width: 64px;
        height: 92px;
        border-radius: 8px;
        object-fit: cover;
        flex: none;
        background: #120c05;
      }
      .np-text {
        min-width: 0;
        flex: 1;
      }
      .np-title {
        margin-top: 4px;
        font-size: 16px;
        font-weight: 600;
      }
      .bar {
        margin-top: 8px;
        height: 3px;
        border-radius: 3px;
        background: rgba(255, 181, 71, 0.2);
      }
      .bar div {
        height: 3px;
        background: var(--hp-amber);
        box-shadow: 0 0 6px var(--hp-amber);
      }
      @media (max-width: 600px) {
        .stage {
          height: 240px;
        }
        .ring {
          width: 100px;
          height: 100px;
        }
        .ring .value {
          font-size: 24px;
        }
        .hourly {
          grid-template-columns: repeat(4, minmax(0, 1fr));
        }
      }
    `,
  ];
}

define("hp-overview", HpOverview);

declare global {
  interface HTMLElementTagNameMap {
    "hp-overview": HpOverview;
  }
}
