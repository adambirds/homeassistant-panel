import {
  mdiArchiveOutline,
  mdiBattery,
  mdiBattery20,
  mdiCheckCircleOutline,
  mdiLanDisconnect,
  mdiPackageUp,
  mdiRouterWireless,
} from "@mdi/js";
import { LitElement, css, html, nothing } from "lit";

import { attr, domainOf, friendlyName, isAvailable, moreInfo } from "../lib/entities";
import { clock, dayHeading, relativeTime, speed } from "../lib/format";
import { icon } from "../lib/icons";
import { LOW_BATTERY, batteries, offlineDevices, pendingUpdates } from "../lib/system";
import type { HassEntity, HomeAssistant } from "../lib/types";
import { theme, views } from "../styles";
import { define } from "../lib/define";

export class HpSystemView extends LitElement {
  static override properties = {
    hass: { attribute: false },
    now: { attribute: false },
  };

  declare hass: HomeAssistant;
  declare now: Date;

  constructor() {
    super();
    this.now = new Date();
  }

  private _sensor(id: string): HassEntity | undefined {
    return this.hass.states[id];
  }

  private _updates() {
    const updates = pendingUpdates(this.hass);
    return html`<section class="panel card">
      <div class="row">
        <span class=${updates.length ? "amber" : "green"}>${icon(mdiPackageUp, 24)}</span>
        <h2 class="heading">Updates</h2>
        <span class="spacer"></span>
        <span class="chip ${updates.length ? "warm" : "good"}">${updates.length || "Up to date"}</span>
      </div>
      ${updates.length === 0
        ? html`<p class="empty">Everything is up to date.</p>`
        : html`<div class="list">
            ${updates.map(
              (update) => html`<button class="item link" @click=${() => moreInfo(this, update.entity_id)}>
                <span class="grow ellipsis">${attr<string>(update, "title") || friendlyName(update)}</span>
                <span class="muted small">${attr<string>(update, "installed_version") ?? ""} → <b class="amber">${attr<string>(update, "latest_version") ?? ""}</b></span>
              </button>`,
            )}
          </div>
          <p class="muted tiny">Tap an update to read its release notes and install it.</p>`}
    </section>`;
  }

  /** "Today 04:45" for a timestamp sensor. */
  private _when(entity: HassEntity | undefined): string {
    if (!isAvailable(entity)) return "–";
    const when = new Date(entity.state);
    if (!Number.isFinite(when.getTime())) return entity.state;
    const zone = this.hass.config.time_zone;
    return `${dayHeading(when, this.now, zone)} ${clock(when, zone)}`;
  }

  private _backups() {
    const last = this._sensor("sensor.backup_last_successful_automatic_backup");
    const next = this._sensor("sensor.backup_next_scheduled_automatic_backup");
    const size = this._sensor("sensor.backup_last_successful_automatic_backup_size");
    const state = this._sensor("sensor.backup_backup_manager_state");
    if (!last && !next) return nothing;
    const lastDate = isAvailable(last) ? new Date(last.state) : null;
    const stale = !lastDate || this.now.getTime() - lastDate.getTime() > 2 * 86_400_000;
    const fmt = (entity: HassEntity | undefined) => (entity ? (this.hass.formatEntityState?.(entity) ?? entity.state) : "–");
    return html`<section class="panel card">
      <div class="row">
        <span class=${stale ? "red" : "green"}>${icon(mdiArchiveOutline, 24)}</span>
        <h2 class="heading">Backups</h2>
        <span class="spacer"></span>
        <span class="chip ${stale ? "bad" : "good"}">${stale ? "Overdue" : "OK"}</span>
      </div>
      <div class="facts">
        <div class="tile"><p class="label">Last backup</p><p class="stat">${lastDate ? relativeTime(lastDate.toISOString(), this.now) : "Never"}</p></div>
        <div class="tile"><p class="label">Next</p><p class="stat">${this._when(next)}</p></div>
        <div class="tile"><p class="label">Size</p><p class="stat">${isAvailable(size) ? `${Number(size.state).toFixed(0)} MiB` : "–"}</p></div>
        <div class="tile"><p class="label">Status</p><p class="stat">${fmt(state)}</p></div>
      </div>
    </section>`;
  }

  private _network() {
    const wan = Object.values(this.hass.states).find(
      (entity) => entity !== undefined && domainOf(entity.entity_id) === "binary_sensor" && entity.entity_id.includes("wan_status"),
    );
    const rates = Object.values(this.hass.states).filter(
      (entity): entity is HassEntity =>
        entity !== undefined && attr<string>(entity, "device_class") === "data_rate" && domainOf(entity.entity_id) === "sensor",
    );
    if (!wan && rates.length === 0) return nothing;
    const online = wan?.state === "on";
    const toBytes = (entity: HassEntity): number => {
      const value = Number.parseFloat(entity.state);
      const unit = attr<string>(entity, "unit_of_measurement") ?? "";
      const scale: Record<string, number> = { "B/s": 1, "KiB/s": 1024, "kB/s": 1000, "MiB/s": 1024 ** 2, "MB/s": 1000 ** 2 };
      return Number.isFinite(value) ? value * (scale[unit] ?? 1) : 0;
    };
    return html`<section class="panel card">
      <div class="row">
        <span class=${online ? "green" : "red"}>${icon(mdiRouterWireless, 24)}</span>
        <h2 class="heading">Internet</h2>
        <span class="spacer"></span>
        ${wan ? html`<span class="chip ${online ? "good" : "bad"}">${online ? "Connected" : "Down"}</span>` : nothing}
      </div>
      <div class="facts">
        ${rates.map(
          (rate) => html`<div class="tile">
            <p class="label">${friendlyName(rate).replace(/^.*?(download|upload)/i, "$1")}</p>
            <p class="stat">${isAvailable(rate) ? speed(toBytes(rate)) : "–"}</p>
          </div>`,
        )}
      </div>
    </section>`;
  }

  private _offline() {
    const offline = offlineDevices(this.hass);
    return html`<section class="panel card">
      <div class="row">
        <span class=${offline.length ? "red" : "green"}>${icon(offline.length ? mdiLanDisconnect : mdiCheckCircleOutline, 24)}</span>
        <h2 class="heading">Devices</h2>
        <span class="spacer"></span>
        <span class="chip ${offline.length ? "bad" : "good"}">${offline.length ? `${offline.length} offline` : "All online"}</span>
      </div>
      ${offline.length === 0
        ? html`<p class="empty">Every device is responding.</p>`
        : html`<div class="list">
            ${offline.map(
              (device) => html`<button class="item link" @click=${() => device.entities[0] && moreInfo(this, device.entities[0])}>
                <span class="red">${icon(mdiLanDisconnect, 18)}</span>
                <span class="grow ellipsis">${device.name}</span>
                <span class="muted tiny">${device.entities.length} entit${device.entities.length === 1 ? "y" : "ies"}</span>
              </button>`,
            )}
          </div>`}
    </section>`;
  }

  private _batteries() {
    const list = batteries(this.hass);
    if (list.length === 0) return nothing;
    const low = list.filter((battery) => battery.level <= LOW_BATTERY).length;
    return html`<section class="panel card">
      <div class="row">
        <span class=${low ? "red" : "green"}>${icon(low ? mdiBattery20 : mdiBattery, 24)}</span>
        <h2 class="heading">Batteries</h2>
        <span class="spacer"></span>
        <span class="chip ${low ? "bad" : "good"}">${low ? `${low} low` : "All good"}</span>
      </div>
      <div class="list">
        ${list.map(
          (battery) => html`<div class="item">
            <div class="grow">
              <div class="row"><span class="grow ellipsis">${battery.name}</span><b class=${battery.level <= LOW_BATTERY ? "red" : ""}>${battery.level}%</b></div>
              <div class="meter ${battery.level <= LOW_BATTERY ? "bad" : battery.level <= 40 ? "warm" : ""}"><div style="width:${battery.level}%"></div></div>
            </div>
          </div>`,
        )}
      </div>
    </section>`;
  }

  protected override render() {
    return html`
      <div class="columns">${this._updates()} ${this._backups()}</div>
      <div class="columns">${this._offline()} ${this._batteries()} ${this._network()}</div>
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
        grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
        gap: 8px;
      }
      .link {
        width: 100%;
        text-align: left;
        color: inherit;
      }
      .link:hover {
        border-color: rgba(56, 225, 255, 0.5);
      }
      .meter {
        margin-top: 6px;
      }
    `,
  ];
}

define("hp-system-view", HpSystemView);

declare global {
  interface HTMLElementTagNameMap {
    "hp-system-view": HpSystemView;
  }
}
