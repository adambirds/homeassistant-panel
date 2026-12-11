import { mdiBellRing, mdiClose, mdiShieldHomeOutline } from "@mdi/js";
import { LitElement, css, html, nothing, type PropertyValues } from "lit";

import { define } from "../lib/define";
import { isNewRing } from "../lib/doorbell";
import { isAvailable } from "../lib/entities";
import { clock } from "../lib/format";
import { icon } from "../lib/icons";
import type { HomeAssistant, PanelConfig } from "../lib/types";
import { theme } from "../styles";

/** The pop-up closes itself after this long. */
const OPEN_MS = 2 * 60_000;

/** Shows the front door camera over any page when the doorbell rings. */
export class HpDoorbellPopup extends LitElement {
  static override properties = {
    hass: { attribute: false },
    config: { attribute: false },
    _ringAt: { state: true },
  };

  declare hass: HomeAssistant;
  declare config: PanelConfig;
  declare _ringAt?: Date;

  private _seen?: string;
  private _timer?: number;

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this._close();
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (!changed.has("hass") || !this.config?.doorbell_entity) return;
    const current = this.hass.states[this.config.doorbell_entity]?.state;
    if (isNewRing(this._seen, current, new Date())) this._open();
    this._seen = current;
  }

  private _open(): void {
    this._ringAt = new Date();
    window.clearTimeout(this._timer);
    this._timer = window.setTimeout(() => this._close(), OPEN_MS);
  }

  private _close(): void {
    window.clearTimeout(this._timer);
    this._ringAt = undefined;
  }

  private _security(): void {
    this._close();
    this.dispatchEvent(new CustomEvent("hp-navigate", { detail: "security", bubbles: true, composed: true }));
  }

  protected override render() {
    if (!this._ringAt) return nothing;
    const camera = this.config.camera_entity ? this.hass.states[this.config.camera_entity] : undefined;
    const stream = customElements.get("ha-camera-stream") !== undefined;
    return html`<div class="backdrop" @click=${this._close}>
      <section class="popup" role="alertdialog" aria-label="Doorbell" @click=${(e: Event) => e.stopPropagation()}>
        <header>
          <span class="bell">${icon(mdiBellRing, 26)}</span>
          <div class="grow">
            <h2>Someone's at the door</h2>
            <p class="muted">Rang at ${clock(this._ringAt)}</p>
          </div>
          <button class="icon-btn" aria-label="Close" @click=${this._close}>${icon(mdiClose, 22)}</button>
        </header>
        ${camera && isAvailable(camera) && stream
          ? html`<ha-camera-stream .hass=${this.hass} .stateObj=${camera} muted controls allow-exoplayer></ha-camera-stream>`
          : nothing}
        <footer>
          <button class="btn" @click=${this._security}>${icon(mdiShieldHomeOutline, 18)} Open Security</button>
          <button class="btn primary" @click=${this._close}>Dismiss</button>
        </footer>
      </section>
    </div>`;
  }

  static override styles = [
    theme,
    css`
      .backdrop {
        position: fixed;
        inset: 0;
        z-index: 10;
        display: grid;
        place-items: center;
        padding: 16px;
        background: rgba(0, 0, 0, 0.55);
      }
      .popup {
        width: min(720px, 100%);
        max-height: 100%;
        overflow: auto;
        border-radius: 20px;
        background: var(--hp-bg);
        background-image: var(--hp-panel);
        border: 1px solid var(--hp-line);
        color: var(--hp-text);
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
        padding: 18px;
        display: grid;
        gap: 14px;
      }
      header {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .grow {
        flex: 1;
      }
      h2 {
        margin: 0;
        font-size: 1.3rem;
      }
      p {
        margin: 2px 0 0;
      }
      .bell {
        color: var(--hp-amber, #ffb84d);
      }
      ha-camera-stream {
        display: block;
        width: 100%;
        aspect-ratio: 16 / 9;
        border-radius: 14px;
        overflow: hidden;
        background: #000;
      }
      footer {
        display: flex;
        justify-content: flex-end;
        gap: 10px;
      }
      button {
        font: inherit;
        cursor: pointer;
      }
      .icon-btn {
        border: 0;
        background: none;
        color: inherit;
        padding: 6px;
      }
      .btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        border-radius: 999px;
        border: 1px solid var(--hp-line);
        background: none;
        color: inherit;
        padding: 10px 16px;
      }
      .btn.primary {
        border-color: transparent;
        background: var(--hp-cyan);
        color: var(--hp-bg);
      }
    `,
  ];
}

define("hp-doorbell-popup", HpDoorbellPopup);
