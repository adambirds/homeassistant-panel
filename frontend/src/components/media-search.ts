import { mdiCheckCircle, mdiFilmstrip, mdiMagnify, mdiPlus, mdiTelevisionClassic } from "@mdi/js";
import { LitElement, css, html, nothing } from "lit";

import { define } from "../lib/define";
import { icon } from "../lib/icons";
import { whereOwned, type MediaKind, type SearchResult } from "../lib/media";
import type { HomeAssistant } from "../lib/types";
import { theme, views } from "../styles";

type AddState = "adding" | "added" | string;

/** Search TMDB/TheTVDB through the remote Sonarr/Radarr and add what's missing. */
export class HpMediaSearch extends LitElement {
  static override properties = {
    hass: { attribute: false },
    kinds: { attribute: false },
    _kind: { state: true },
    _query: { state: true },
    _results: { state: true },
    _searching: { state: true },
    _error: { state: true },
    _adds: { state: true },
  };

  declare hass: HomeAssistant;
  /** Which searches have a remote server to add to. */
  declare kinds: MediaKind[];
  declare _kind: MediaKind;
  declare _query: string;
  declare _results?: SearchResult[];
  declare _searching: boolean;
  declare _error?: string;
  declare _adds: Record<number, AddState>;

  constructor() {
    super();
    this.kinds = [];
    this._kind = "movie";
    this._query = "";
    this._searching = false;
    this._adds = {};
  }

  override willUpdate(): void {
    if (this.kinds.length && !this.kinds.includes(this._kind)) this._kind = this.kinds[0] ?? "movie";
  }

  private _setKind(kind: MediaKind): void {
    if (kind === this._kind) return;
    this._kind = kind;
    this._results = undefined;
    this._adds = {};
    if (this._query.trim()) void this._search();
  }

  private async _search(): Promise<void> {
    const query = this._query.trim();
    if (!query || this._searching) return;
    this._searching = true;
    this._error = undefined;
    try {
      const response = await this.hass.callWS<{ results: SearchResult[] }>({
        type: "home_panel/media/search",
        media: this._kind,
        query,
      });
      this._results = response.results;
      this._adds = {};
    } catch (err) {
      this._error = message(err) || "Search failed";
    } finally {
      this._searching = false;
    }
  }

  private async _add(result: SearchResult): Promise<void> {
    this._adds = { ...this._adds, [result.id]: "adding" };
    try {
      await this.hass.callWS({ type: "home_panel/media/add", media: this._kind, title_id: result.id });
      this._adds = { ...this._adds, [result.id]: "added" };
    } catch (err) {
      this._adds = { ...this._adds, [result.id]: message(err) || "Couldn't add it" };
    }
  }

  private _result(result: SearchResult) {
    const owned = whereOwned(result);
    const state = this._adds[result.id];
    const fallback = this._kind === "movie" ? mdiFilmstrip : mdiTelevisionClassic;
    let action;
    if (owned) {
      action = html`<span class="chip good">${icon(mdiCheckCircle, 14)} ${owned}</span>`;
    } else if (state === "added") {
      action = html`<span class="chip warm">Added · searching</span>`;
    } else if (state === "adding") {
      action = html`<button class="btn" disabled>Adding…</button>`;
    } else {
      action = html`<button class="btn warm" @click=${() => void this._add(result)}>${icon(mdiPlus, 16)} Add</button>
        ${state ? html`<p class="tiny red">${state}</p>` : nothing}`;
    }
    return html`<div class="result">
      <div class="poster">
        ${result.poster
          ? html`<img src=${result.poster} alt="" loading="lazy" referrerpolicy="no-referrer" />`
          : html`<span>${icon(fallback, 30)}</span>`}
      </div>
      <div class="info">
        <p class="rtitle">${result.title}${result.year ? html` <span class="muted">(${result.year})</span>` : nothing}</p>
        ${result.overview ? html`<p class="muted tiny overview">${result.overview}</p>` : nothing}
        <div class="action">${action}</div>
      </div>
    </div>`;
  }

  override render() {
    if (!this.kinds.length) return nothing;
    return html`<section class="panel card">
      <div class="row">
        <span class="cyan">${icon(mdiMagnify, 24)}</span>
        <h2 class="heading">Find something to watch</h2>
      </div>
      <form
        class="row search"
        @submit=${(ev: Event) => {
          ev.preventDefault();
          void this._search();
        }}
      >
        ${this.kinds.length > 1
          ? html`<div class="toggle" role="group" aria-label="Search for">
              ${this.kinds.map(
                (kind) => html`<button
                  type="button"
                  class="btn ${kind === this._kind ? "on" : ""}"
                  aria-pressed=${kind === this._kind ? "true" : "false"}
                  @click=${() => this._setKind(kind)}
                >
                  ${kind === "movie" ? "Films" : "TV"}
                </button>`,
              )}
            </div>`
          : nothing}
        <input
          type="search"
          placeholder=${this._kind === "movie" ? "Film title" : "Series title"}
          .value=${this._query}
          maxlength="100"
          @input=${(ev: Event) => {
            this._query = (ev.target as HTMLInputElement).value;
          }}
        />
        <button class="btn" type="submit" ?disabled=${this._searching || !this._query.trim()}>
          ${this._searching ? "Searching…" : "Search"}
        </button>
      </form>
      ${this._error ? html`<p class="small red">${this._error}</p>` : nothing}
      ${this._results
        ? this._results.length
          ? html`<div class="results">${this._results.map((result) => this._result(result))}</div>`
          : html`<p class="empty">Nothing found.</p>`
        : nothing}
    </section>`;
  }

  static override styles = [
    theme,
    views,
    css`
      :host {
        display: contents;
      }
      .search {
        gap: 8px;
        flex-wrap: wrap;
        margin-top: 10px;
      }
      .toggle {
        display: flex;
        gap: 6px;
      }
      input[type="search"] {
        flex: 1;
        min-width: 160px;
        min-height: 40px;
        padding: 0 12px;
        border-radius: 10px;
        border: 1px solid rgba(56, 225, 255, 0.35);
        background: rgba(56, 225, 255, 0.06);
        color: inherit;
        font: inherit;
        font-size: 14px;
      }
      .results {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        gap: 10px;
        margin-top: 12px;
      }
      .result {
        display: flex;
        gap: 10px;
        padding: 8px;
        border-radius: 12px;
        border: 1px solid var(--hp-line-soft);
      }
      .poster {
        flex: none;
        width: 64px;
        height: 96px;
        border-radius: 8px;
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
        background: rgba(56, 225, 255, 0.06);
        color: var(--hp-muted);
      }
      .poster img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .info {
        display: flex;
        flex-direction: column;
        gap: 4px;
        min-width: 0;
      }
      .rtitle {
        font-weight: 600;
      }
      .overview {
        display: -webkit-box;
        -webkit-line-clamp: 3;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      .action {
        margin-top: auto;
      }
    `,
  ];
}

function message(err: unknown): string {
  return err && typeof err === "object" && "message" in err ? String(err.message) : "";
}

define("hp-media-search", HpMediaSearch);

declare global {
  interface HTMLElementTagNameMap {
    "hp-media-search": HpMediaSearch;
  }
}
