import { mdiDotsHorizontal, mdiFire, mdiMinus, mdiPlus, mdiPower, mdiThermometer, mdiWaterPercent } from "@mdi/js";
import { LitElement, css, html, nothing } from "lit";

import "../components/temperature-chart";
import type { ChartLine } from "../components/temperature-chart";
import { attr, deviceEntities, domainOf, friendlyName, isAvailable, moreInfo } from "../lib/entities";
import { clock, temperature } from "../lib/format";
import { icon } from "../lib/icons";
import { average, buildRooms, entityArea, isHeating, numericState, type Room } from "../lib/rooms";
import type { HassEntity, HomeAssistant, PanelConfig } from "../lib/types";
import { theme, views } from "../styles";
import { define } from "../lib/define";
import { isCarEntity } from "../lib/car";
import { nextTarget, settle, type PendingChange } from "../lib/pending";

/** Quick taps are gathered into one change, sent this long after the last. */
const SEND_DELAY_MS = 900;

function comfort(value: number | null): { label: string; tone: string } {
  if (value === null) return { label: "No sensor", tone: "" };
  if (value < 16) return { label: "Cold", tone: "cold" };
  if (value < 18) return { label: "Chilly", tone: "cold" };
  if (value < 23) return { label: "Comfortable", tone: "good" };
  if (value < 25) return { label: "Warm", tone: "warm" };
  return { label: "Hot", tone: "hot" };
}

function humidityNote(value: number | null): string {
  if (value === null) return "";
  if (value < 35) return "Dry";
  if (value > 60) return "Humid";
  return "Good";
}

export class HpClimateView extends LitElement {
  static override properties = {
    hass: { attribute: false },
    config: { attribute: false },
    now: { attribute: false },
    _pending: { state: true },
    _failed: { state: true },
  };

  declare hass: HomeAssistant;
  declare config: PanelConfig;
  declare now: Date;
  /** Changes sent (or about to be) that HA hasn't confirmed yet, by entity. */
  declare _pending: Record<string, PendingChange>;
  /** Heaters whose last change never showed up in HA. */
  declare _failed: Set<string>;

  private _sendTimers = new Map<string, number>();
  private _failedTimers = new Map<string, number>();

  constructor() {
    super();
    this.now = new Date();
    this._pending = {};
    this._failed = new Set();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    for (const timer of this._sendTimers.values()) window.clearTimeout(timer);
    for (const timer of this._failedTimers.values()) window.clearTimeout(timer);
  }

  /** Drop pending changes once HA shows them, or give up after a while. */
  protected override willUpdate(changed: Map<string, unknown>): void {
    if (!changed.has("hass") && !changed.has("now")) return;
    const now = Date.now();
    let next: Record<string, PendingChange> | undefined;
    for (const [id, change] of Object.entries(this._pending)) {
      if (this._sendTimers.has(id)) continue; // not sent yet
      const result = settle(change, this.hass.states[id], now);
      if (result === "waiting") continue;
      next ??= { ...this._pending };
      delete next[id];
      if (result === "failed") this._markFailed(id);
    }
    if (next) this._pending = next;
  }

  private _markFailed(id: string): void {
    this._failed = new Set(this._failed).add(id);
    window.clearTimeout(this._failedTimers.get(id));
    this._failedTimers.set(
      id,
      window.setTimeout(() => {
        const failed = new Set(this._failed);
        failed.delete(id);
        this._failed = failed;
      }, 15_000),
    );
  }

  private _remember(id: string, patch: Partial<PendingChange>): void {
    const failed = new Set(this._failed);
    failed.delete(id);
    this._failed = failed;
    this._pending = { ...this._pending, [id]: { ...this._pending[id], ...patch, since: Date.now() } };
  }

  /** The target to show: what was asked for, else what HA reports. */
  private _shownTarget(entity: HassEntity): number | undefined {
    return this._pending[entity.entity_id]?.target ?? attr<number>(entity, "temperature");
  }

  private _heaters(): HassEntity[] {
    const ids = new Set(this.config.heater_entities);
    // Found climate entities are home heaters; a car's climate control is not.
    for (const id of Object.keys(this.hass.states)) {
      if (domainOf(id) === "climate" && !isCarEntity(this.hass, id)) ids.add(id);
    }
    return [...ids]
      .map((id) => this.hass.states[id])
      .filter((entity): entity is HassEntity => entity !== undefined);
  }

  /** Taps add to whatever is showing; the change is sent once they stop. */
  private _setTarget(entity: HassEntity, delta: number): void {
    const shown = this._shownTarget(entity);
    if (shown === undefined) return;
    const id = entity.entity_id;
    const min = attr<number>(entity, "min_temp") ?? 5;
    const max = attr<number>(entity, "max_temp") ?? 35;
    const target = nextTarget(shown, delta, min, max);
    this._remember(id, { target });
    window.clearTimeout(this._sendTimers.get(id));
    this._sendTimers.set(
      id,
      window.setTimeout(() => {
        this._sendTimers.delete(id);
        this._pending = { ...this._pending, [id]: { ...this._pending[id], target, since: Date.now() } };
        this.hass
          .callService("climate", "set_temperature", { temperature: target }, { entity_id: id })
          .catch(() => this._giveUp(id));
      }, SEND_DELAY_MS),
    );
  }

  private _giveUp(id: string): void {
    const next = { ...this._pending };
    delete next[id];
    this._pending = next;
    this._markFailed(id);
  }

  private _togglePower(entity: HassEntity): void {
    if (domainOf(entity.entity_id) !== "climate") {
      void this.hass.callService("homeassistant", "toggle", {}, { entity_id: entity.entity_id });
      return;
    }
    const modes = attr<string[]>(entity, "hvac_modes") ?? [];
    const state = this._pending[entity.entity_id]?.mode ?? entity.state;
    const mode =
      state === "off" ? (modes.find((m) => m === "heat") ?? modes.find((m) => m !== "off")) : "off";
    if (mode) {
      this._remember(entity.entity_id, { mode });
      this.hass
        .callService("climate", "set_hvac_mode", { hvac_mode: mode }, { entity_id: entity.entity_id })
        .catch(() => this._giveUp(entity.entity_id));
    }
  }

  /** "Turns off at 21:30" for plugs with an auto-off timer. */
  private _autoOff(entity: HassEntity): string | null {
    const deviceId = this.hass.entities[entity.entity_id]?.device_id;
    if (!deviceId) return null;
    const related = deviceEntities(this.hass, deviceId);
    const at = related.find((e) => e.entity_id.endsWith("_auto_off_at"));
    if (isAvailable(at)) {
      const when = new Date(at.state);
      if (Number.isFinite(when.getTime()) && when > this.now) {
        return `Turns off at ${clock(when, this.hass.config.time_zone)}`;
      }
    }
    const enabled = related.find((e) => e.entity_id.endsWith("_auto_off_enabled"));
    const minutes = related.find((e) => e.entity_id.endsWith("_turn_off_in"));
    if (enabled?.state === "on" && isAvailable(minutes)) return `Auto-off after ${minutes.state} min`;
    return null;
  }

  private _summary(rooms: Room[], heaters: HassEntity[]) {
    const indoor = average(rooms.map((room) => room.temperature));
    const humidity = average(rooms.map((room) => room.humidity));
    const outside = this.config.outdoor_temperature_entity
      ? numericState(this.hass.states[this.config.outdoor_temperature_entity])
      : null;
    const heating = heaters.filter(isHeating);
    return html`<section class="panel card">
      <h2 class="heading">Climate</h2>
      <div class="facts">
        <div class="tile"><p class="label">Indoors</p><p class="big cyan">${temperature(indoor)}</p></div>
        <div class="tile"><p class="label">Outside</p><p class="big">${temperature(outside)}</p></div>
        <div class="tile">
          <p class="label">Humidity</p>
          <p class="big">${humidity === null ? "–" : `${Math.round(humidity)}%`}</p>
          <p class="muted tiny">${humidityNote(humidity)}</p>
        </div>
        <div class="tile ${heating.length ? "hot-tile" : ""}">
          <p class="label">Heating</p>
          <p class="big ${heating.length ? "red" : ""}">${heating.length ? "On" : "Off"}</p>
          <p class="muted tiny">${heating.length ? heating.map(friendlyName).join(" · ") : "All heaters idle"}</p>
        </div>
      </div>
    </section>`;
  }

  private _heater(entity: HassEntity) {
    const isClimate = domainOf(entity.entity_id) === "climate";
    const offline = entity.state === "unavailable";
    const pending = this._pending[entity.entity_id];
    const mode = pending?.mode ?? entity.state;
    const on = isClimate ? mode !== "off" && !offline : entity.state === "on";
    const heating = on && isHeating(entity);
    const current = attr<number>(entity, "current_temperature");
    const target = isClimate ? this._shownTarget(entity) : undefined;
    const failed = this._failed.has(entity.entity_id);
    const step = attr<number>(entity, "target_temp_step") ?? 0.5;
    const autoOff = isClimate ? null : this._autoOff(entity);
    return html`<div class="heater ${heating ? "heating" : on ? "on" : ""}">
      <div class="row">
        <span class="flame">${icon(mdiFire, 26)}</span>
        <div class="grow">
          <p class="hname">${friendlyName(entity)}</p>
          <p class="muted tiny">
            ${offline ? "Offline" : heating ? "Heating" : on ? "On · idle" : "Off"}${current !== undefined ? ` · room ${current}°` : ""}
          </p>
        </div>
        <button class="btn round" aria-label="More options" @click=${() => moreInfo(this, entity.entity_id)}>
          ${icon(mdiDotsHorizontal, 18)}
        </button>
        <button
          class="btn round ${on ? "on" : ""}"
          ?disabled=${offline}
          aria-pressed=${on ? "true" : "false"}
          aria-label=${`${friendlyName(entity)} ${on ? "off" : "on"}`}
          @click=${() => this._togglePower(entity)}
        >
          ${icon(mdiPower, 20)}
        </button>
      </div>
      ${isClimate && target !== undefined
        ? html`<div class="target">
            <button class="btn round" ?disabled=${!on} aria-label="Lower target" @click=${() => this._setTarget(entity, -step)}>
              ${icon(mdiMinus, 18)}
            </button>
            <div class="tvalue">
              <p class="label">Target</p>
              <p class="big ${on ? "amber" : "muted"}">${target}°</p>
            </div>
            <button class="btn round" ?disabled=${!on} aria-label="Raise target" @click=${() => this._setTarget(entity, step)}>
              ${icon(mdiPlus, 18)}
            </button>
          </div>`
        : nothing}
      ${pending
        ? html`<p class="small muted">Sending to the heater…</p>`
        : failed
          ? html`<p class="small red">Didn't reach the heater. Showing what it reports.</p>`
          : nothing}
      ${autoOff ? html`<p class="small amber">${autoOff}</p>` : nothing}
    </div>`;
  }

  private _rooms(rooms: Room[], heaters: HassEntity[]) {
    const heaterIn = (roomId: string) =>
      heaters.find((heater) => entityArea(this.hass, heater.entity_id) === roomId && isHeating(heater));
    return html`<section class="panel card">
      <h2 class="heading">Rooms</h2>
      <div class="grid" style="--min: 170px">
        ${rooms
          .filter((room) => room.temperature !== null || room.humidity !== null)
          .map((room) => {
            const feel = comfort(room.temperature);
            const warming = heaterIn(room.id);
            return html`<div class="tile rtile ${feel.tone}">
              <div class="row">
                <b class="grow">${room.name}</b>
                ${warming ? html`<span class="red" title="Heating">${icon(mdiFire, 16)}</span>` : nothing}
              </div>
              <p class="big">${icon(mdiThermometer, 20)}${temperature(room.temperature)}</p>
              <p class="muted small">
                ${room.humidity !== null ? html`${icon(mdiWaterPercent, 14)} ${Math.round(room.humidity)} % · ` : nothing}<span class="tone">${feel.label}</span>
              </p>
            </div>`;
          })}
      </div>
    </section>`;
  }

  protected override render() {
    const rooms = buildRooms(this.hass);
    const heaters = this._heaters();
    const lines: ChartLine[] = rooms
      .filter((room) => room.temperature !== null)
      .map((room) => ({ entityId: this.hass.areas[room.id]?.temperature_entity_id ?? "", name: room.name }));
    return html`
      ${this._summary(rooms, heaters)}
      <div class="columns">
        <section class="panel card chart">
          <h2 class="heading">Temperatures</h2>
          <hp-temperature-chart
            ranges
            .hass=${this.hass}
            .lines=${lines}
            .outdoor=${this.config.outdoor_temperature_entity}
          ></hp-temperature-chart>
        </section>
        <section class="panel card">
          <h2 class="heading">Heaters</h2>
          ${heaters.length
            ? html`<div class="list">${heaters.map((heater) => this._heater(heater))}</div>`
            : html`<p class="empty">Choose heaters in the integration's settings.</p>`}
        </section>
      </div>
      ${this._rooms(rooms, heaters)}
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
      .facts {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
        gap: 10px;
      }
      .facts .tile {
        display: flex;
        flex-direction: column;
        gap: 6px;
        padding: 12px 14px;
      }
      .hot-tile {
        border-color: rgba(255, 107, 74, 0.5);
        box-shadow: 0 0 16px rgba(255, 107, 74, 0.2);
      }
      .columns > .chart {
        flex: 2 1 520px;
      }
      .heater {
        border: 1px solid var(--hp-line-soft);
        border-radius: 12px;
        padding: 12px;
        display: flex;
        flex-direction: column;
        gap: 10px;
        background: rgba(7, 16, 28, 0.6);
      }
      .heater.on {
        border-color: rgba(56, 225, 255, 0.45);
      }
      .heater.heating {
        border-color: rgba(255, 107, 74, 0.6);
        box-shadow: 0 0 18px rgba(255, 107, 74, 0.2);
      }
      .flame {
        color: var(--hp-muted);
      }
      .heater.heating .flame {
        color: var(--hp-red);
        filter: drop-shadow(0 0 8px #ff6b4a);
      }
      .hname {
        font-weight: 600;
        font-size: 14px;
      }
      .target {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 18px;
      }
      .tvalue {
        text-align: center;
        min-width: 90px;
      }
      .rtile {
        display: flex;
        flex-direction: column;
        gap: 6px;
        padding: 12px;
      }
      .rtile .big {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        font-size: 28px;
      }
      .rtile.good .tone {
        color: var(--hp-green);
      }
      .rtile.cold .tone {
        color: var(--hp-sky);
      }
      .rtile.warm .tone {
        color: var(--hp-amber);
      }
      .rtile.hot .tone {
        color: var(--hp-red);
      }
    `,
  ];
}

define("hp-climate-view", HpClimateView);

declare global {
  interface HTMLElementTagNameMap {
    "hp-climate-view": HpClimateView;
  }
}
