import { mdiDotsHorizontal, mdiLightbulbGroup, mdiLightbulbOffOutline, mdiLightbulbOn, mdiLightbulbOutline } from "@mdi/js";
import { LitElement, css, html, nothing } from "lit";

import { attr, friendlyName, moreInfo, shortName } from "../lib/entities";
import { icon } from "../lib/icons";
import {
  brightnessPercent,
  lightColour,
  lightFloors,
  roomOn,
  supportsBrightness,
  type LightFloor,
  type LightRoom,
} from "../lib/lighting";
import type { HassEntity, HomeAssistant } from "../lib/types";
import { theme, views } from "../styles";
import { define } from "../lib/define";

export class HpLightingView extends LitElement {
  static override properties = {
    hass: { attribute: false },
  };

  declare hass: HomeAssistant;

  private _setAreas(areas: string[], on: boolean): void {
    if (areas.length === 0) return;
    void this.hass.callService("light", on ? "turn_on" : "turn_off", {}, { area_id: areas });
  }

  private _toggle(light: HassEntity): void {
    void this.hass.callService("light", "toggle", {}, { entity_id: light.entity_id });
  }

  private _brightness(light: HassEntity, event: Event): void {
    const value = Number((event.target as HTMLInputElement).value);
    if (value <= 0) {
      void this.hass.callService("light", "turn_off", {}, { entity_id: light.entity_id });
      return;
    }
    void this.hass.callService("light", "turn_on", { brightness_pct: value }, { entity_id: light.entity_id });
  }

  private _scene(scene: HassEntity, option: string): void {
    void this.hass.callService("select", "select_option", { option }, { entity_id: scene.entity_id });
  }

  private _bulb(room: LightRoom, light: HassEntity) {
    const on = light.state === "on";
    const offline = light.state === "unavailable";
    const level = brightnessPercent(light);
    return html`<div class="bulb ${on ? "on" : ""}" style="--glow:${lightColour(light)}">
      <button
        class="bulb-btn"
        ?disabled=${offline}
        aria-pressed=${on ? "true" : "false"}
        aria-label=${`${friendlyName(light)} ${on ? "on" : "off"}`}
        @click=${() => this._toggle(light)}
      >
        ${icon(on ? mdiLightbulbOn : offline ? mdiLightbulbOffOutline : mdiLightbulbOutline, 22)}
      </button>
      <div class="grow">
        <div class="row between">
          <span class="ellipsis">${shortName(friendlyName(light), room.name)}</span>
          <span class="muted tiny">${offline ? "Offline" : on ? `${level} %` : "Off"}</span>
        </div>
        ${supportsBrightness(light) && !offline
          ? html`<input
              type="range"
              min="0"
              max="100"
              step="5"
              .value=${String(level)}
              aria-label=${`${friendlyName(light)} brightness`}
              @change=${(event: Event) => this._brightness(light, event)}
            />`
          : nothing}
      </div>
    </div>`;
  }

  private _room(room: LightRoom) {
    const on = roomOn(room);
    const lit = room.bulbs.filter((bulb) => bulb.state === "on").length;
    const options = attr<string[]>(room.scene, "options") ?? [];
    return html`<section class="panel card room ${on ? "lit" : ""}">
      <div class="row">
        <div class="grow">
          <h3 class="name">${room.name}</h3>
          <p class="muted small">
            ${room.bulbs.length ? `${lit} of ${room.bulbs.length} on` : on ? "On" : "Off"}
          </p>
        </div>
        ${room.group
          ? html`<button class="btn round" aria-label="More options" @click=${() => room.group && moreInfo(this, room.group.entity_id)}>
              ${icon(mdiDotsHorizontal, 18)}
            </button>`
          : nothing}
        <button
          class="btn ${on ? "warm" : ""}"
          aria-pressed=${on ? "true" : "false"}
          @click=${() => this._setAreas([room.id], !on)}
        >
          ${icon(mdiLightbulbGroup, 18)} ${on ? "Turn off" : "Turn on"}
        </button>
      </div>
      ${room.scene && options.length
        ? html`<div class="scenes" role="group" aria-label=${`${room.name} scenes`}>
            ${options.map(
              (option) => html`<button
                class="scene ${room.scene?.state === option ? "active" : ""}"
                @click=${() => room.scene && this._scene(room.scene, option)}
              >
                ${option}
              </button>`,
            )}
          </div>`
        : nothing}
      <div class="bulbs">${room.bulbs.map((bulb) => this._bulb(room, bulb))}</div>
    </section>`;
  }

  private _floor(floor: LightFloor) {
    const areas = floor.rooms.map((room) => room.id);
    const on = floor.rooms.filter(roomOn).length;
    return html`<div class="floor">
      <div class="row floor-head">
        <h2 class="heading">${floor.name}</h2>
        <span class="muted small">${on ? `${on} room${on === 1 ? "" : "s"} lit` : "All off"}</span>
        <span class="spacer"></span>
        <button class="btn" @click=${() => this._setAreas(areas, true)}>All on</button>
        <button class="btn" @click=${() => this._setAreas(areas, false)}>All off</button>
      </div>
      <div class="rooms">${floor.rooms.map((room) => this._room(room))}</div>
    </div>`;
  }

  protected override render() {
    const floors = lightFloors(this.hass);
    const bulbs = floors.flatMap((floor) => floor.rooms.flatMap((room) => room.bulbs));
    const on = bulbs.filter((bulb) => bulb.state === "on").length;
    const everywhere = floors.flatMap((floor) => floor.rooms.map((room) => room.id));
    if (floors.length === 0) {
      return html`<section class="panel empty-card">
        No lights are assigned to areas yet. Give each light an area in Settings → Devices & services and it will appear here.
      </section>`;
    }
    return html`
      <section class="panel card summary">
        <div class="row">
          <span class="glow-icon ${on ? "lit" : ""}">${icon(on ? mdiLightbulbOn : mdiLightbulbOutline, 34)}</span>
          <div>
            <h2 class="heading">Lighting</h2>
            <p class="muted small">${on} of ${bulbs.length} lights on</p>
          </div>
          <span class="spacer"></span>
          <button class="btn danger" ?disabled=${on === 0} @click=${() => this._setAreas(everywhere, false)}>
            ${icon(mdiLightbulbOffOutline, 18)} Everything off
          </button>
        </div>
      </section>
      ${floors.map((floor) => this._floor(floor))}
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
      .between {
        justify-content: space-between;
      }
      .glow-icon {
        color: var(--hp-muted);
      }
      .glow-icon.lit {
        color: var(--hp-amber);
        filter: drop-shadow(0 0 10px #ffb547);
      }
      .floor {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .floor-head {
        flex-wrap: wrap;
        padding: 4px 4px 0;
      }
      .rooms {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
        gap: 14px;
        align-items: start;
      }
      .room.lit {
        border-color: rgba(255, 181, 71, 0.45);
        box-shadow: 0 0 22px rgba(255, 181, 71, 0.14), inset 0 0 28px rgba(255, 181, 71, 0.06);
      }
      .name {
        font-size: 17px;
        font-weight: 600;
      }
      .scenes {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .scene {
        min-height: 32px;
        padding: 0 12px;
        border-radius: 999px;
        border: 1px solid var(--hp-line-soft);
        background: rgba(7, 16, 28, 0.6);
        font-size: 12px;
      }
      .scene.active {
        border-color: rgba(183, 140, 255, 0.7);
        color: #dcc8ff;
        box-shadow: 0 0 12px rgba(183, 140, 255, 0.3);
      }
      .bulbs {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .bulb {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 8px 10px;
        border-radius: 10px;
        border: 1px solid var(--hp-line-soft);
        background: rgba(7, 16, 28, 0.6);
        font-size: 13px;
      }
      .bulb.on {
        border-color: rgba(255, 181, 71, 0.35);
      }
      .bulb-btn {
        width: 42px;
        height: 42px;
        flex: none;
        border-radius: 50%;
        border: 1px solid var(--hp-line-soft);
        background: rgba(7, 16, 28, 0.8);
        display: grid;
        place-items: center;
        color: var(--hp-muted);
      }
      .bulb.on .bulb-btn {
        color: #fff3da;
        border-color: var(--glow);
        background: radial-gradient(circle, color-mix(in srgb, var(--glow) 45%, transparent), transparent 70%);
        box-shadow: 0 0 14px color-mix(in srgb, var(--glow) 60%, transparent);
      }
      .bulb-btn:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
    `,
  ];
}

define("hp-lighting-view", HpLightingView);

declare global {
  interface HTMLElementTagNameMap {
    "hp-lighting-view": HpLightingView;
  }
}
