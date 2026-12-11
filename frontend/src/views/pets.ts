import { mdiAlertOutline, mdiCat, mdiCctv, mdiFoodDrumstick, mdiLock, mdiLockOpenVariant, mdiMinus, mdiMotionSensor, mdiPlay, mdiPlus, mdiStop } from "@mdi/js";
import { LitElement, css, html, nothing, type PropertyValues } from "lit";

import { define } from "../lib/define";
import { attr, isAvailable, moreInfo } from "../lib/entities";
import { clock, relativeTime } from "../lib/format";
import { icon } from "../lib/icons";
import { type Feed, type Feeder, cameraMotion, clampServings, feederOffline, feedsFromHistory, readFeeders, reading, sourceLabel } from "../lib/pets";
import type { HomeAssistant, PanelConfig } from "../lib/types";
import { theme, views } from "../styles";

const SNAPSHOT_MS = 2_000;
const CONFIRM_MS = 4_000;
const HISTORY_REFRESH_MS = 5 * 60_000;

type HistoryResponse = Record<string, { s: string; lu: number }[] | undefined>;

/** Every <video> under a node, looking inside shadow roots (HA's player nests them). */
function findVideos(root: ParentNode): HTMLVideoElement[] {
  const found: HTMLVideoElement[] = [];
  const walk = (node: ParentNode) => {
    for (const element of Array.from(node.querySelectorAll("*"))) {
      if (element instanceof HTMLVideoElement) found.push(element);
      if (element.shadowRoot) walk(element.shadowRoot);
    }
  };
  walk(root);
  return found;
}

/** Whether the Pets page has anything to show. */
export function hasPets(hass: HomeAssistant, config: PanelConfig | undefined): boolean {
  return !!config?.pet_camera_entity || readFeeders(hass).length > 0;
}

export class HpPetsView extends LitElement {
  static override properties = {
    hass: { attribute: false },
    config: { attribute: false },
    now: { attribute: false },
    _tick: { state: true },
    _servings: { state: true },
    _confirm: { state: true },
    _busy: { state: true },
    _error: { state: true },
    _feeds: { state: true },
    _live: { state: true },
  };

  declare hass: HomeAssistant;
  declare config: PanelConfig;
  declare now: Date;
  declare _tick: number;
  declare _servings: Record<string, number>;
  declare _confirm: string | null;
  declare _busy: boolean;
  declare _error: string | null;
  declare _feeds: Record<string, Feed[]>;
  /** Playing the live stream rather than refreshing a still. */
  declare _live: boolean;

  private _timer?: number;
  private _historyTimer?: number;
  private _confirmTimer?: number;
  private _historyKey = "";

  constructor() {
    super();
    this.now = new Date();
    this._tick = 0;
    this._servings = {};
    this._confirm = null;
    this._busy = false;
    this._error = null;
    this._feeds = {};
    this._live = false;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this._timer = window.setInterval(() => {
      if (document.visibilityState === "visible" && !this._live) this._tick += 1;
    }, SNAPSHOT_MS);
    this._historyTimer = window.setInterval(() => void this._loadFeeds(), HISTORY_REFRESH_MS);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    window.clearInterval(this._timer);
    window.clearInterval(this._historyTimer);
    window.clearTimeout(this._confirmTimer);
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (!changed.has("hass")) return;
    // Reload today's feeds whenever a feeder's count changes.
    const key = readFeeders(this.hass)
      .map((feeder) => `${feeder.portionsToday?.entity_id}:${feeder.portionsToday?.state}`)
      .join(",");
    if (key !== this._historyKey) {
      this._historyKey = key;
      void this._loadFeeds();
    }
  }

  private async _loadFeeds(): Promise<void> {
    const ids = readFeeders(this.hass)
      .map((feeder) => feeder.portionsToday?.entity_id)
      .filter((id): id is string => !!id);
    if (!ids.length) return;
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    try {
      const history = await this.hass.callWS<HistoryResponse>({
        type: "history/history_during_period",
        start_time: start.toISOString(),
        entity_ids: ids,
        minimal_response: true,
        no_attributes: true,
        significant_changes_only: false,
      });
      this._feeds = Object.fromEntries(ids.map((id) => [id, feedsFromHistory(history[id] ?? [])]));
    } catch (err) {
      console.warn("home-panel: feeder history", err);
    }
  }

  private _servingsFor(feeder: Feeder): number {
    return this._servings[feeder.deviceId] ?? clampServings(reading(feeder.servings) ?? 1, feeder.servings);
  }

  private _setServings(feeder: Feeder, value: number): void {
    this._servings = { ...this._servings, [feeder.deviceId]: clampServings(value, feeder.servings) };
    this._confirm = null;
  }

  private async _run(action: () => Promise<unknown>, failure: string): Promise<void> {
    this._busy = true;
    this._error = null;
    try {
      await action();
    } catch (err) {
      const message = err instanceof Error ? err.message : (err as { message?: string })?.message;
      this._error = message ? `${failure}: ${message}` : failure;
    } finally {
      this._busy = false;
    }
  }

  private _feed(feeder: Feeder): void {
    if (this._confirm !== feeder.deviceId) {
      this._confirm = feeder.deviceId;
      window.clearTimeout(this._confirmTimer);
      this._confirmTimer = window.setTimeout(() => (this._confirm = null), CONFIRM_MS);
      return;
    }
    this._confirm = null;
    const servings = this._servingsFor(feeder);
    void this._run(async () => {
      if (feeder.servings && reading(feeder.servings) !== servings) {
        await this.hass.callService("number", "set_value", { value: servings }, { entity_id: feeder.servings.entity_id });
      }
      await this.hass.callService("button", "press", {}, { entity_id: feeder.feed.entity_id });
    }, "The feeder didn't take that");
  }

  private _toggle(entityId: string, on: boolean): void {
    void this._run(
      () => this.hass.callService("switch", on ? "turn_off" : "turn_on", {}, { entity_id: entityId }),
      "The feeder didn't take that",
    );
  }

  private _camera() {
    const id = this.config.pet_camera_entity;
    const camera = id ? this.hass.states[id] : undefined;
    if (!id) return nothing;
    const motion = cameraMotion(this.hass, id);
    const stream = customElements.get("ha-camera-stream");
    const picture = attr<string>(camera, "entity_picture");
    return html`<section class="panel card camera-card">
      <div class="row">
        <span class="cyan">${icon(mdiCat, 24)}</span>
        <h2 class="heading">${camera ? String(camera.attributes["friendly_name"] ?? "Pet camera") : "Pet camera"}</h2>
        <span class="spacer"></span>
        ${motion
          ? html`<span class="chip ${motion.state === "on" ? "on" : ""}">
              ${icon(mdiMotionSensor, 14)} ${motion.state === "on" ? "Moving now" : `Last motion ${relativeTime(motion.last_changed, this.now)}`}
            </span>`
          : nothing}
      </div>
      ${camera && isAvailable(camera)
        ? html`<div class="camera">
            ${stream
              ? html`<ha-camera-stream
                  class=${this._live ? "" : "behind"}
                  .hass=${this.hass}
                  .stateObj=${camera}
                  muted
                  controls
                  allow-exoplayer
                ></ha-camera-stream>`
              : nothing}
            ${this._live && stream
              ? nothing
              : html`${picture ? html`<img src=${`${this.hass.hassUrl(picture)}&t=${this._tick}`} alt="Pet camera" />` : nothing}
                  <button class="play" aria-label="Play live video" @click=${() => (stream ? this._play() : moreInfo(this, id))}>
                    <span class="play-icon">${icon(mdiPlay, 36)}</span>
                  </button>`}
            ${this._live && stream
              ? html`<button class="live" @click=${() => this._stop()}>${icon(mdiStop, 18)} Stop</button>`
              : nothing}
          </div>`
        : html`<div class="camera"><span class="cam-empty">${icon(mdiCctv, 40)}<span>Camera unavailable</span></span></div>`}
    </section>`;
  }

  /** Show HA's player, which has been connecting behind the still, and start it. */
  private async _play(): Promise<void> {
    this._live = true;
    await this.updateComplete;
    for (const video of findVideos(this.renderRoot)) {
      video.muted = true;
      void video.play().catch(() => undefined);
    }
  }

  private _stop(): void {
    for (const video of findVideos(this.renderRoot)) video.pause();
    this._live = false;
  }

  private _feeder(feeder: Feeder) {
    const portions = reading(feeder.portionsToday) ?? 0;
    const grams = reading(feeder.weightToday);
    const portionWeight = reading(feeder.portionWeight);
    const servings = this._servingsFor(feeder);
    const feeds = (feeder.portionsToday && this._feeds[feeder.portionsToday.entity_id]) || [];
    const last = feeds.at(-1);
    const source = sourceLabel(feeder.lastSource?.state);
    const problem = feeder.problem?.state === "on";
    const zone = this.hass.config.time_zone;
    const confirming = this._confirm === feeder.deviceId;
    const offline = feederOffline(feeder);
    const locked = feeder.childLock?.state === "on";
    const mode = feeder.mode?.state;
    return html`<section class="panel card feeder">
      <div class="row">
        <span class="amber">${icon(mdiFoodDrumstick, 24)}</span>
        <h2 class="heading">${feeder.name}</h2>
        <span class="spacer"></span>
        ${mode && isAvailable(feeder.mode) ? html`<span class="chip">${mode === "Manual" ? "Manual feeding" : `${mode} mode`}</span>` : nothing}
      </div>
      ${problem ? html`<p class="alert">${icon(mdiAlertOutline, 18)} The feeder reports a problem. Check for a jam or an empty hopper.</p>` : nothing}
      ${offline ? html`<p class="alert">${icon(mdiAlertOutline, 18)} The feeder is offline.</p>` : nothing}
      <div class="facts">
        <div class="tile"><p class="label">Today</p><p class="stat">${portions} <span class="muted small">portion${portions === 1 ? "" : "s"}</span></p></div>
        <div class="tile"><p class="label">Weight</p><p class="stat">${grams ?? "–"} <span class="muted small">g</span></p></div>
        <div class="tile">
          <p class="label">Last fed</p>
          <p class="stat">${last ? clock(new Date(last.time), zone) : "–"}</p>
          ${last ? html`<p class="muted tiny">${last.portions} portion${last.portions === 1 ? "" : "s"}${source ? ` · ${source}` : ""}</p>` : nothing}
        </div>
      </div>
      <div class="feed-row">
        <div class="stepper" role="group" aria-label="Portions">
          <button class="btn round" aria-label="Fewer portions" ?disabled=${this._busy} @click=${() => this._setServings(feeder, servings - 1)}>
            ${icon(mdiMinus, 18)}
          </button>
          <span class="figure">
            <b>${servings} portion${servings === 1 ? "" : "s"}</b>
            ${portionWeight ? html`<span class="muted tiny">${servings * portionWeight} g</span>` : nothing}
          </span>
          <button class="btn round" aria-label="More portions" ?disabled=${this._busy} @click=${() => this._setServings(feeder, servings + 1)}>
            ${icon(mdiPlus, 18)}
          </button>
        </div>
        <button class="btn warm feed ${confirming ? "on" : ""}" ?disabled=${this._busy || offline} @click=${() => this._feed(feeder)}>
          ${icon(mdiFoodDrumstick, 18)} ${confirming ? "Tap again to feed" : "Feed now"}
        </button>
      </div>
      ${feeds.length
        ? html`<div class="feeds">
            <p class="label">Today's feeds</p>
            ${[...feeds].reverse().map(
              (feed) => html`<p class="feed-item">
                <b>${clock(new Date(feed.time), zone)}</b>
                <span class="muted">${feed.portions} portion${feed.portions === 1 ? "" : "s"}${portionWeight ? ` · ${feed.portions * portionWeight} g` : ""}</span>
              </p>`,
            )}
          </div>`
        : html`<p class="muted small">No feeds yet today.</p>`}
      <div class="settings">
        ${feeder.childLock
          ? html`<button class="btn ${locked ? "on" : ""}" ?disabled=${this._busy} @click=${() => this._toggle(feeder.childLock!.entity_id, locked)}>
              ${icon(locked ? mdiLock : mdiLockOpenVariant, 16)} Child lock ${locked ? "on" : "off"}
            </button>`
          : nothing}
        <button class="btn" @click=${() => moreInfo(this, feeder.feed.entity_id)}>More settings</button>
      </div>
      ${this._error ? html`<p class="small red">${this._error}</p>` : nothing}
    </section>`;
  }

  protected override render() {
    const feeders = readFeeders(this.hass);
    if (!feeders.length && !this.config.pet_camera_entity) {
      return html`<section class="panel empty-card">
        Pair a pet feeder with Home Assistant, or choose a pet camera in the Home Panel settings, and it will appear here.
      </section>`;
    }
    return html`<div class="columns">
      ${this._camera()}
      <div class="stack">${feeders.map((feeder) => this._feeder(feeder))}</div>
    </div>`;
  }

  static override styles = [
    theme,
    views,
    css`
      .amber {
        color: #ffb547;
        display: inline-flex;
      }
      .columns > .camera-card {
        flex: 2 1 520px;
      }
      .stack {
        flex: 1 1 340px;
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
        width: 100%;
      }
      .camera ha-camera-stream.behind {
        visibility: hidden;
      }
      .camera img,
      .camera ha-camera-stream {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .play {
        position: absolute;
        inset: 0;
        display: grid;
        place-items: center;
        border: 0;
        background: rgba(4, 8, 15, 0.25);
        color: #e6f7ff;
        cursor: pointer;
      }
      .play-icon {
        display: grid;
        place-items: center;
        width: 68px;
        height: 68px;
        border-radius: 50%;
        background: rgba(4, 8, 15, 0.7);
        border: 1px solid rgba(56, 225, 255, 0.6);
        box-shadow: 0 0 18px rgba(56, 225, 255, 0.35);
      }
      .play:hover .play-icon,
      .play:focus-visible .play-icon {
        border-color: rgba(56, 225, 255, 0.9);
      }
      .live {
        z-index: 1;
        color: inherit;
        cursor: pointer;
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
      }
      .facts {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 8px;
      }
      .alert {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px 12px;
        border-radius: 10px;
        border: 1px solid rgba(255, 92, 92, 0.5);
        background: rgba(255, 92, 92, 0.08);
        margin: 0;
      }
      .feed-row {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 12px;
      }
      .stepper {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .figure {
        display: flex;
        flex-direction: column;
        align-items: center;
        min-width: 90px;
        white-space: nowrap;
        font-size: 16px;
      }
      .feed {
        flex: 1 1 160px;
        justify-content: center;
        min-height: 44px;
      }
      .feeds {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .feed-item {
        display: flex;
        gap: 10px;
        margin: 0;
      }
      .settings {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
    `,
  ];
}

define("hp-pets-view", HpPetsView);

declare global {
  interface HTMLElementTagNameMap {
    "hp-pets-view": HpPetsView;
  }
}
