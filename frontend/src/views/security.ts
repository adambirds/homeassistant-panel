import {
  mdiAccount,
  mdiAccountOff,
  mdiBattery,
  mdiBellRing,
  mdiCctv,
  mdiDotsHorizontal,
  mdiMotionSensor,
  mdiPlay,
  mdiShieldHome,
  mdiStop,
  mdiVolumeHigh,
} from "@mdi/js";
import { LitElement, css, html, nothing, type PropertyValues } from "lit";

import { attr, deviceEntities, deviceName, domainOf, friendlyName, idsInDomain, isAvailable, moreInfo } from "../lib/entities";
import { type Activity, activitySensor, lastActivity, mergeActivity, polledActivity } from "../lib/doorbell";
import { clock, dayHeading, relativeTime } from "../lib/format";
import { icon } from "../lib/icons";
import type { HassEntity, HomeAssistant, PanelConfig } from "../lib/types";
import { theme, views } from "../styles";
import { define } from "../lib/define";

const CAMERA_REFRESH_MS = 3_000;
const HISTORY_HOURS = 48;
const CONFIRM_MS = 4_000;

interface LogbookRow {
  entity_id?: string;
  state?: string;
  when: number;
}

export class HpSecurityView extends LitElement {
  static override properties = {
    hass: { attribute: false },
    config: { attribute: false },
    now: { attribute: false },
    _tick: { state: true },
    _activity: { state: true },
    _confirm: { state: true },
  };

  declare hass: HomeAssistant;
  declare config: PanelConfig;
  declare now: Date;
  declare _tick: number;
  declare _activity?: Activity[];
  declare _confirm?: string;

  private _timer?: number;
  private _confirmTimer?: number;
  private _eventKey = "";

  constructor() {
    super();
    this.now = new Date();
    this._tick = 0;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this._timer = window.setInterval(() => {
      if (document.visibilityState === "visible") this._tick += 1;
    }, CAMERA_REFRESH_MS);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    window.clearInterval(this._timer);
    window.clearTimeout(this._confirmTimer);
  }

  private _eventIds(): string[] {
    return [this.config.doorbell_entity, this.config.motion_entity].filter((id): id is string => !!id);
  }

  private _sensor() {
    return activitySensor(this.hass, [this.config.doorbell_entity, this.config.motion_entity, this.config.camera_entity]);
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (!changed.has("hass") || !this.hass) return;
    // Reload the activity list whenever a ring or motion happens.
    const key = [...this._eventIds(), this._sensor()?.entity_id ?? ""]
      .map((id) => `${id}=${this.hass.states[id]?.state ?? ""}`)
      .join(",");
    if (key !== this._eventKey) {
      this._eventKey = key;
      void this._loadActivity();
    }
  }

  private async _loadActivity(): Promise<void> {
    const ids = this._eventIds();
    const sensor = this._sensor()?.entity_id;
    if (ids.length === 0 && !sensor) {
      this._activity = [];
      return;
    }
    const start = new Date(Date.now() - HISTORY_HOURS * 3_600_000);
    try {
      const [rows, history] = await Promise.all([
        ids.length
          ? this.hass.callWS<LogbookRow[]>({
              type: "logbook/get_events",
              start_time: start.toISOString(),
              entity_ids: ids,
            })
          : Promise.resolve([]),
        sensor
          ? this.hass.callWS<Record<string, { s: string; a?: Record<string, unknown> }[]>>({
              type: "history/history_during_period",
              start_time: start.toISOString(),
              entity_ids: [sensor],
              minimal_response: false,
              no_attributes: false,
              significant_changes_only: false,
            })
          : Promise.resolve<Record<string, { s: string; a?: Record<string, unknown> }[]>>({}),
      ]);
      const events = rows
        .filter((row) => row.state !== undefined && row.state !== "unavailable" && row.state !== "unknown")
        .map((row) => ({
          kind: row.entity_id === this.config.doorbell_entity ? ("ring" as const) : ("motion" as const),
          when: new Date(row.when * 1000),
        }));
      const polled = polledActivity(sensor ? (history[sensor] ?? []) : []).filter((a) => a.when >= start);
      this._activity = mergeActivity(events, polled);
    } catch (err) {
      console.warn("home-panel: activity", err);
      this._activity = [];
    }
  }

  private _confirmThen(key: string, action: () => void): void {
    if (this._confirm !== key) {
      this._confirm = key;
      window.clearTimeout(this._confirmTimer);
      this._confirmTimer = window.setTimeout(() => {
        this._confirm = undefined;
      }, CONFIRM_MS);
      return;
    }
    this._confirm = undefined;
    action();
  }

  private _call(domain: string, service: string, entityId: string, data: Record<string, unknown> = {}): void {
    void this.hass.callService(domain, service, data, { entity_id: entityId });
  }

  private _volume(entity: HassEntity) {
    const min = attr<number>(entity, "min") ?? 0;
    const max = attr<number>(entity, "max") ?? 100;
    const step = attr<number>(entity, "step") ?? 1;
    return html`<label class="volume">
      <span class="row small">${icon(mdiVolumeHigh, 16)} ${friendlyName(entity)}<span class="spacer"></span><b>${entity.state}</b></span>
      <input
        type="range"
        min=${min}
        max=${max}
        step=${step}
        .value=${entity.state}
        ?disabled=${!isAvailable(entity)}
        @change=${(event: Event) =>
          this._call("number", "set_value", entity.entity_id, { value: Number((event.target as HTMLInputElement).value) })}
      />
    </label>`;
  }

  private _camera() {
    const camera = this.config.camera_entity ? this.hass.states[this.config.camera_entity] : undefined;
    if (!camera) return nothing;
    const picture = attr<string>(camera, "entity_picture");
    const deviceId = this.hass.entities[camera.entity_id]?.device_id;
    const related = deviceId ? deviceEntities(this.hass, deviceId) : [];
    const battery = related.find((e) => attr<string>(e, "device_class") === "battery");
    const switches = related.filter((e) => domainOf(e.entity_id) === "switch");
    const volumes = related.filter((e) => domainOf(e.entity_id) === "number" && e.entity_id.includes("volume"));
    const ring = this.config.doorbell_entity ? this.hass.states[this.config.doorbell_entity] : undefined;
    const motion = this.config.motion_entity ? this.hass.states[this.config.motion_entity] : undefined;
    const sensor = this._sensor();
    const when = (kind: "ring" | "motion", entity: HassEntity | undefined) => {
      const last = lastActivity(kind, entity, sensor);
      return last ? relativeTime(last.toISOString(), this.now) : "–";
    };
    return html`<section class="panel card camera-card">
      <div class="row">
        <h2 class="heading">${deviceId ? deviceName(this.hass, deviceId) : friendlyName(camera)}</h2>
        <span class="spacer"></span>
        ${battery ? html`<span class="chip ${Number(battery.state) <= 20 ? "bad" : ""}">${icon(mdiBattery, 14)} ${battery.state}%</span>` : nothing}
      </div>
      <button class="camera" aria-label="Watch the live view" @click=${() => moreInfo(this, camera.entity_id)}>
        ${picture && isAvailable(camera)
          ? html`<img src=${`${this.hass.hassUrl(picture)}&t=${this._tick}`} alt="Front door camera snapshot" />
              <span class="live">${icon(mdiPlay, 18)} Watch live</span>`
          : html`<span class="cam-empty">${icon(mdiCctv, 40)}<span>Camera unavailable</span><span class="tiny">Re-authenticate the camera's integration if this persists.</span></span>`}
      </button>
      <div class="facts">
        <div class="tile"><p class="label">${icon(mdiBellRing, 14)} Last ring</p><p class="stat">${when("ring", ring)}</p></div>
        <div class="tile"><p class="label">${icon(mdiMotionSensor, 14)} Last motion</p><p class="stat">${when("motion", motion)}</p></div>
      </div>
      ${switches.map((sw) => {
        const on = sw.state === "on";
        return html`<div class="item">
          <span class="grow">${friendlyName(sw)}</span>
          <button class="btn ${on ? "on" : ""}" ?disabled=${!isAvailable(sw)} aria-pressed=${on ? "true" : "false"} @click=${() => this._call("homeassistant", "toggle", sw.entity_id)}>
            ${on ? "On" : "Off"}
          </button>
        </div>`;
      })}
      ${volumes.map((volume) => this._volume(volume))}
    </section>`;
  }

  private _activityCard() {
    const zone = this.hass.config.time_zone;
    const items = this._activity;
    let lastDay = "";
    return html`<section class="panel card">
      <div class="row"><h2 class="heading">Activity</h2><span class="spacer"></span><span class="label">Last ${HISTORY_HOURS} hours</span></div>
      ${!items
        ? html`<p class="empty">Loading…</p>`
        : items.length === 0
          ? html`<p class="empty">No rings or motion.</p>`
          : html`<div class="list timeline">
              ${items.slice(0, 40).map((item) => {
                const day = dayHeading(item.when, this.now, zone);
                const header = day !== lastDay ? html`<p class="label day">${day}</p>` : nothing;
                lastDay = day;
                return html`${header}<div class="item ${item.kind}">
                  <span class="dot">${icon(item.kind === "ring" ? mdiBellRing : mdiMotionSensor, 18)}</span>
                  <span class="grow">${item.kind === "ring" ? "Doorbell rang" : "Motion at the door"}</span>
                  <span class="muted small">${clock(item.when, zone)}</span>
                </div>`;
              })}
            </div>`}
    </section>`;
  }

  private _sirensCard() {
    const sirens = idsInDomain(this.hass, "siren")
      .map((id) => this.hass.states[id])
      .filter((entity): entity is HassEntity => entity !== undefined);
    if (sirens.length === 0) return nothing;
    const sounding = sirens.filter((siren) => siren.state === "on");
    return html`<section class="panel card">
      <div class="row">
        <h2 class="heading">Sirens</h2>
        <span class="spacer"></span>
        ${sounding.length
          ? html`<button class="btn danger" @click=${() => sounding.forEach((s) => this._call("siren", "turn_off", s.entity_id))}>
              ${icon(mdiStop, 18)} Silence all
            </button>`
          : nothing}
      </div>
      <div class="list">
        ${sirens.map((siren) => {
          const on = siren.state === "on";
          const key = `siren:${siren.entity_id}`;
          const deviceId = this.hass.entities[siren.entity_id]?.device_id;
          const sound = deviceId
            ? deviceEntities(this.hass, deviceId).find((e) => domainOf(e.entity_id) === "select" && e.entity_id.includes("sound"))
            : undefined;
          return html`<div class="item ${on ? "sounding" : ""}">
            <span class=${on ? "red" : "muted"}>${icon(mdiBellRing, 22)}</span>
            <div class="grow">
              <p>${friendlyName(siren)}</p>
              <p class="muted tiny">${!isAvailable(siren) ? "Offline" : on ? "Sounding" : sound ? `Sound: ${sound.state}` : "Quiet"}</p>
            </div>
            ${on
              ? html`<button class="btn danger" @click=${() => this._call("siren", "turn_off", siren.entity_id)}>${icon(mdiStop, 18)} Stop</button>`
              : html`<button class="btn" ?disabled=${!isAvailable(siren)} @click=${() => this._confirmThen(key, () => this._call("siren", "turn_on", siren.entity_id))}>
                  ${this._confirm === key ? "Tap again to sound" : "Test"}
                </button>`}
            <button class="btn round" aria-label="More options" @click=${() => moreInfo(this, siren.entity_id)}>${icon(mdiDotsHorizontal, 18)}</button>
          </div>`;
        })}
      </div>
    </section>`;
  }

  private _peopleCard() {
    const people = idsInDomain(this.hass, "person")
      .map((id) => this.hass.states[id])
      .filter((entity): entity is HassEntity => entity !== undefined);
    if (people.length === 0) return nothing;
    const home = people.filter((person) => person.state === "home").length;
    return html`<section class="panel card">
      <div class="row">
        <span class=${home ? "green" : "muted"}>${icon(mdiShieldHome, 26)}</span>
        <h2 class="heading">People</h2>
        <span class="spacer"></span>
        <span class="muted small">${home ? `${home} home` : "Nobody home"}</span>
      </div>
      <div class="people">
        ${people.map((person) => {
          const picture = attr<string>(person, "entity_picture");
          const isHome = person.state === "home";
          return html`<div class="person ${isHome ? "home" : ""}">
            ${picture
              ? html`<img src=${this.hass.hassUrl(picture)} alt="" />`
              : html`<span class="avatar">${icon(isHome ? mdiAccount : mdiAccountOff, 28)}</span>`}
            <b>${friendlyName(person)}</b>
            <span class="muted tiny">${this.hass.formatEntityState?.(person) ?? person.state}</span>
          </div>`;
        })}
      </div>
    </section>`;
  }

  protected override render() {
    return html`
      <div class="columns">
        ${this._camera()}
        <div class="stack">${this._peopleCard()} ${this._activityCard()}</div>
      </div>
      ${this._sirensCard()}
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
      .columns > .camera-card {
        flex: 2 1 520px;
      }
      .stack {
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      .camera {
        position: relative;
        padding: 0;
        aspect-ratio: 16 / 9;
        border-radius: 12px;
        overflow: hidden;
        border: 1px solid var(--hp-line);
        background: linear-gradient(160deg, #0e1c2b, #060c14);
        display: grid;
        place-items: center;
        box-shadow: 0 0 22px rgba(56, 225, 255, 0.14);
      }
      .camera img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .live {
        position: absolute;
        right: 12px;
        bottom: 12px;
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 6px 12px;
        border-radius: 999px;
        background: rgba(4, 8, 15, 0.75);
        border: 1px solid rgba(56, 225, 255, 0.5);
        font-size: 12px;
      }
      .cam-empty {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
        color: var(--hp-muted);
        font-size: 13px;
        padding: 0 20px;
        text-align: center;
      }
      .facts {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 8px;
      }
      .facts .label {
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
      .volume {
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .timeline {
        max-height: 420px;
        overflow-y: auto;
      }
      .day {
        margin-top: 4px;
      }
      .dot {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        flex: none;
      }
      .ring .dot {
        color: var(--hp-amber);
        background: rgba(255, 181, 71, 0.12);
      }
      .motion .dot {
        color: var(--hp-cyan);
        background: rgba(56, 225, 255, 0.1);
      }
      .sounding {
        border-color: rgba(255, 107, 74, 0.7);
        box-shadow: 0 0 18px rgba(255, 107, 74, 0.3);
      }
      .people {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
      }
      .person {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
        min-width: 90px;
      }
      .person img,
      .avatar {
        width: 56px;
        height: 56px;
        border-radius: 50%;
        object-fit: cover;
        border: 2px solid #5b7a99;
        display: grid;
        place-items: center;
        color: var(--hp-muted);
      }
      .person.home img,
      .person.home .avatar {
        border-color: var(--hp-green);
        box-shadow: 0 0 14px rgba(61, 245, 160, 0.4);
      }
    `,
  ];
}

define("hp-security-view", HpSecurityView);

declare global {
  interface HTMLElementTagNameMap {
    "hp-security-view": HpSecurityView;
  }
}
