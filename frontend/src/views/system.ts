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

import { attr, friendlyName, isAvailable, moreInfo } from "../lib/entities";
import { bitrate, clock, dayHeading, relativeTime } from "../lib/format";
import { icon } from "../lib/icons";
import { LOW_BATTERY, batteries, bitsPerSecond, internet, offlineDevices, pingMs, pendingUpdates } from "../lib/system";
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
    const { wan, download, upload, test } = internet(this.hass);
    if (!wan && !download && !upload && !test) return nothing;
    const online = wan?.state === "on";
    const tile = (label: string, entity: HassEntity | undefined) => {
      if (!entity) return nothing;
      const bits = isAvailable(entity) ? bitsPerSecond(entity) : null;
      return html`<button class="tile link" @click=${() => moreInfo(this, entity.entity_id)}>
        <p class="label">${label}</p>
        <p class="stat">${bits === null ? "–" : bitrate(bits)}</p>
      </button>`;
    };
    const ping = test?.ping;
    const tested = test?.download && isAvailable(test.download) ? test.download.last_updated : null;
    return html`<section class="panel card">
      <div class="row">
        <span class=${online ? "green" : "red"}>${icon(mdiRouterWireless, 24)}</span>
        <h2 class="heading">Internet</h2>
        <span class="spacer"></span>
        ${wan ? html`<span class="chip ${online ? "good" : "bad"}">${online ? "Connected" : "Down"}</span>` : nothing}
      </div>
      ${test
        ? html`<p class="muted small">Line speed${tested ? html` · tested ${relativeTime(tested, this.now)}` : nothing}</p>
            <div class="facts">
              ${tile("Download", test.download)} ${tile("Upload", test.upload)}
              ${ping
                ? html`<button class="tile link" @click=${() => moreInfo(this, ping.entity_id)}>
                    <p class="label">Ping</p>
                    <p class="stat">${pingMs(ping) === null ? "–" : `${pingMs(ping)} ms`}</p>
                  </button>`
                : nothing}
            </div>`
        : nothing}
      ${download || upload
        ? html`<p class="muted small">In use now</p>
            <div class="facts">${tile("Download", download)} ${tile("Upload", upload)}</div>`
        : nothing}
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
