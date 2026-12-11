import {
  mdiAlertOutline,
  mdiArrowDown,
  mdiArrowUp,
  mdiCheckCircle,
  mdiDownload,
  mdiFilmstrip,
  mdiHarddisk,
  mdiOpenInNew,
  mdiHistory,
  mdiPause,
  mdiPlay,
  mdiPlex,
  mdiTelevisionClassic,
} from "@mdi/js";
import { LitElement, css, html, nothing } from "lit";

import { attr, friendlyName, isAvailable } from "../lib/entities";
import { bytes, clock, dayHeading, duration, relativeTime, speed } from "../lib/format";
import { icon } from "../lib/icons";
import { mergeRecent, mergeReleases, refreshDelay, searchKinds } from "../lib/media";
import "../components/media-search";
import type {
  HassEntity,
  HomeAssistant,
  MediaDownload,
  MediaRecent,
  MediaRelease,
  MediaServerSummary,
  PanelConfig,
  Unsubscribe,
} from "../lib/types";
import { theme, views } from "../styles";
import { define } from "../lib/define";

const KIND_LABEL = { sonarr: "Sonarr", radarr: "Radarr", qbittorrent: "qBittorrent" } as const;

interface QueueItem extends MediaDownload {
  source: string;
}

export class HpMediaView extends LitElement {
  static override properties = {
    hass: { attribute: false },
    config: { attribute: false },
    now: { attribute: false },
    _servers: { state: true },
    _error: { state: true },
  };

  declare hass: HomeAssistant;
  declare config: PanelConfig;
  declare now: Date;
  declare _servers?: MediaServerSummary[];
  declare _error: boolean;

  private _timer?: number;
  private _unsubscribe?: Promise<Unsubscribe>;
  private _loading = false;
  private _again = false;

  constructor() {
    super();
    this.now = new Date();
    this._error = false;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    void this._load();
    this._subscribe();
  }

  override willUpdate(): void {
    this._subscribe();
  }

  /** Sonarr and Radarr call Home Assistant when they grab or import something. */
  private _subscribe(): void {
    if (this._unsubscribe || !this.hass || !this.isConnected) return;
    this._unsubscribe = this.hass.connection
      .subscribeMessage(() => void this._load(), { type: "home_panel/media/subscribe" })
      .catch((err: unknown) => {
        console.warn("home-panel: media updates", err);
        return () => undefined;
      });
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    window.clearTimeout(this._timer);
    void this._unsubscribe?.then((unsubscribe) => unsubscribe());
    this._unsubscribe = undefined;
  }

  private _schedule(): void {
    window.clearTimeout(this._timer);
    if (!this.isConnected) return;
    this._timer = window.setTimeout(() => {
      if (document.visibilityState === "visible") void this._load();
      else this._schedule();
    }, refreshDelay(this._servers ?? []));
  }

  private async _load(): Promise<void> {
    if (!this.hass) return;
    if (this._loading) {
      // A webhook arrived mid-load: load once more afterwards.
      this._again = true;
      return;
    }
    this._loading = true;
    try {
      const result = await this.hass.callWS<{ servers: MediaServerSummary[] }>({ type: "home_panel/media" });
      this._servers = result.servers;
      this._error = false;
    } catch (err) {
      console.warn("home-panel: media", err);
      this._error = true;
    } finally {
      this._loading = false;
    }
    if (this._again) {
      this._again = false;
      void this._load();
      return;
    }
    this._schedule();
  }

  private _recent(items: MediaRecent[]) {
    if (items.length === 0) return nothing;
    return html`<section class="panel card">
      <div class="row">
        <span class="cyan">${icon(mdiHistory, 24)}</span>
        <h2 class="heading">Recently added</h2>
        <span class="spacer"></span>
        <span class="label">Last 24 hours</span>
      </div>
      <div class="posters">
        ${items.map(
          (item) => html`<div class="release ${item.event === "imported" ? "got" : ""}">
            <div class="poster">
              ${item.poster
                ? html`<img src=${item.poster} alt="" loading="lazy" referrerpolicy="no-referrer" />`
                : html`<span>${icon(mdiFilmstrip, 30)}</span>`}
              ${item.event === "imported"
                ? html`<span class="got-badge" title="Ready to watch">${icon(mdiCheckCircle, 18)}</span>`
                : nothing}
            </div>
            <p class="rtitle ellipsis" title=${item.title}>${item.title}</p>
            <p class="muted tiny ellipsis" title=${item.subtitle}>${item.subtitle}</p>
            <p class="tiny ${item.event === "imported" ? "green" : "cyan"}">
              ${item.event === "imported" ? "Ready" : "Downloading"} · ${relativeTime(item.date, this.now)}
            </p>
          </div>`,
        )}
      </div>
    </section>`;
  }

  private _players(): HassEntity[] {
    return Object.values(this.hass.states).filter(
      (entity): entity is HassEntity =>
        entity !== undefined &&
        entity.entity_id.startsWith("media_player.") &&
        (entity.state === "playing" || entity.state === "paused"),
    );
  }

  private _plexServers(): HassEntity[] {
    return Object.values(this.hass.states).filter(
      (entity): entity is HassEntity =>
        entity !== undefined &&
        entity.entity_id.startsWith("sensor.") &&
        attr<string>(entity, "unit_of_measurement") === "watching",
    );
  }

  private _nowPlaying() {
    const players = this._players();
    const servers = this._plexServers();
    return html`<section class="panel card">
      <div class="row">
        <span class="amber">${icon(mdiPlex, 24)}</span>
        <h2 class="heading">Now playing</h2>
        <span class="spacer"></span>
        ${servers.map(
          (server) => html`<span class="chip ${Number(server.state) > 0 ? "warm" : ""}">
            ${friendlyName(server).replace(/(\.[a-z0-9-]+)+$/i, "")} · ${isAvailable(server) ? `${server.state} watching` : "offline"}
          </span>`,
        )}
      </div>
      ${players.length === 0
        ? html`<p class="empty">Nothing is playing.</p>`
        : html`<div class="playing">
            ${players.map((player) => {
              const picture = attr<string>(player, "entity_picture");
              const title = attr<string>(player, "media_title") ?? "";
              const series = attr<string>(player, "media_series_title");
              const season = attr<number>(player, "media_season");
              const episode = attr<number>(player, "media_episode");
              const total = attr<number>(player, "media_duration");
              const position = attr<number>(player, "media_position");
              const user = attr<string>(player, "username");
              const progress = total && position !== undefined ? Math.min(100, (position / total) * 100) : 0;
              const paused = player.state === "paused";
              return html`<div class="np">
                ${picture ? html`<img src=${this.hass.hassUrl(picture)} alt="" />` : html`<div class="poster-ph">${icon(mdiFilmstrip, 28)}</div>`}
                <div class="grow">
                  <p class="label amber">${paused ? "Paused" : "Playing"} · ${friendlyName(player).replace(/^Plex \(|\)$/g, "")}${user ? ` · ${user}` : ""}</p>
                  <p class="np-title">${series ?? title}</p>
                  ${series ? html`<p class="muted small">${season !== undefined ? `S${season} E${episode ?? "?"} · ` : ""}${title}</p>` : nothing}
                  <div class="meter warm"><div style="width:${progress}%"></div></div>
                  ${total ? html`<p class="muted tiny">${duration(Math.max(0, total - (position ?? 0)))} left</p>` : nothing}
                </div>
                <button
                  class="btn round"
                  aria-label=${paused ? "Play" : "Pause"}
                  @click=${() => this.hass.callService("media_player", "media_play_pause", {}, { entity_id: player.entity_id })}
                >
                  ${icon(paused ? mdiPlay : mdiPause, 20)}
                </button>
              </div>`;
            })}
          </div>`}
    </section>`;
  }

  private _downloads(servers: MediaServerSummary[]) {
    const torrents = servers.filter((server) => server.kind === "qbittorrent");
    const items: QueueItem[] = servers
      .filter((server) => server.role === "active" || server.kind === "qbittorrent")
      .flatMap((server) => (server.queue ?? []).map((item) => ({ ...item, source: KIND_LABEL[server.kind] })));
    if (torrents.length === 0 && items.length === 0) return nothing;
    const down = torrents.reduce((sum, server) => sum + (server.transfer?.download_speed ?? 0), 0);
    const up = torrents.reduce((sum, server) => sum + (server.transfer?.upload_speed ?? 0), 0);
    return html`<section class="panel card">
      <div class="row">
        <span class="cyan">${icon(mdiDownload, 24)}</span>
        <h2 class="heading">Downloads</h2>
        <span class="spacer"></span>
        ${torrents.length
          ? html`<span class="chip on">${icon(mdiArrowDown, 14)} ${speed(down)}</span><span class="chip">${icon(mdiArrowUp, 14)} ${speed(up)}</span>`
          : nothing}
      </div>
      ${items.length === 0
        ? html`<p class="empty">Nothing downloading.</p>`
        : html`<div class="list">
            ${items.map(
              (item) => html`<div class="item dl">
                <div class="grow">
                  <div class="row">
                    <span class="grow ellipsis"><b>${item.title}</b>${item.detail ? html` <span class="muted">${item.detail}</span>` : nothing}</span>
                    <span class="small">${item.progress.toFixed(0)}%</span>
                  </div>
                  <div class="meter"><div style="width:${item.progress}%"></div></div>
                  <p class="muted tiny">
                    ${item.source} · ${item.status || "queued"}${item.speed ? ` · ${speed(item.speed)}` : ""}${item.eta_seconds ? ` · ${duration(item.eta_seconds)} left` : ""}${item.size ? ` · ${bytes(item.size)}` : ""}
                  </p>
                </div>
              </div>`,
            )}
          </div>`}
    </section>`;
  }

  private _releases(title: string, iconPath: string, releases: MediaRelease[]) {
    const zone = this.hass.config.time_zone;
    return html`<section class="panel card">
      <div class="row">
        <span class="violet">${icon(iconPath, 24)}</span>
        <h2 class="heading">${title}</h2>
        <span class="spacer"></span>
        <span class="label">Next 14 days</span>
      </div>
      ${releases.length === 0
        ? html`<p class="empty">Nothing due.</p>`
        : html`<div class="posters">
            ${releases.map((release) => {
              const when = new Date(release.date);
              const timed = release.release === "TV";
              return html`<div class="release ${release.has_file ? "got" : ""}">
                <div class="poster">
                  ${release.poster
                    ? html`<img src=${release.poster} alt="" loading="lazy" referrerpolicy="no-referrer" />`
                    : html`<span>${icon(iconPath, 30)}</span>`}
                  ${release.has_file ? html`<span class="got-badge" title="Downloaded">${icon(mdiCheckCircle, 18)}</span>` : nothing}
                </div>
                <p class="rtitle ellipsis" title=${release.title}>${release.title}</p>
                <p class="muted tiny ellipsis" title=${release.subtitle}>${release.subtitle}</p>
                <p class="tiny cyan">${dayHeading(when, this.now, zone)}${timed ? ` · ${clock(when, zone)}` : ""}</p>
              </div>`;
            })}
          </div>`}
    </section>`;
  }

  /** Logo links straight to each Sonarr and Radarr. */
  private _links(servers: MediaServerSummary[]) {
    const links = servers
      .filter((server) => server.web_url && server.kind !== "qbittorrent")
      .sort((a, b) => a.kind.localeCompare(b.kind) || a.name.localeCompare(b.name));
    // Only admins get these: Home Assistant leaves the addresses out for anyone else.
    if (links.length === 0 || this.hass.user?.is_admin !== true) return nothing;
    return html`<nav class="links" aria-label="Open media apps">
      ${links.map(
        (server) => html`<a class="link" href=${server.web_url ?? ""} target="_blank" rel="noopener noreferrer">
          <img src="https://brands.home-assistant.io/${server.kind}/icon.png" alt="" width="28" height="28" loading="lazy" />
          <span>
            <b>${KIND_LABEL[server.kind]}</b>
            <span class="muted tiny">${server.name}</span>
          </span>
          ${icon(mdiOpenInNew, 16)}
        </a>`,
      )}
    </nav>`;
  }

  private _libraries(servers: MediaServerSummary[]) {
    const libraries = servers.filter((server) => server.library);
    if (libraries.length === 0) return nothing;
    return html`<section class="panel card">
      <div class="row"><span class="cyan">${icon(mdiHarddisk, 24)}</span><h2 class="heading">Libraries</h2></div>
      <div class="grid" style="--min: 240px">
        ${libraries.map((server) => {
          const library = server.library;
          if (!library) return nothing;
          const isTv = server.kind === "sonarr";
          return html`<div class="tile lib">
            <div class="row">
              <b class="grow">${isTv ? "TV" : "Films"} · ${server.name}</b>
              <span class="chip ${server.role === "archive" ? "" : "on"}">${server.role === "archive" ? "Archive" : "Active"}</span>
            </div>
            <p><span class="big">${library.titles}</span> <span class="muted">${isTv ? "series" : "films"}</span></p>
            <p class="muted small">${library.files} ${isTv ? "episodes" : "downloaded"} · ${bytes(library.size)}</p>
            ${library.storage.map((disk) => {
              const used = disk.total > 0 ? ((disk.total - disk.free) / disk.total) * 100 : 0;
              return html`<div>
                <div class="meter ${used > 90 ? "bad" : used > 75 ? "warm" : ""}"><div style="width:${used}%"></div></div>
                <p class="muted tiny">${bytes(disk.free)} free${disk.total ? ` of ${bytes(disk.total)}` : ""}</p>
              </div>`;
            })}
          </div>`;
        })}
      </div>
    </section>`;
  }

  protected override render() {
    const servers = this._servers ?? [];
    const failing = servers.filter((server) => !server.ok);
    const tv = mergeReleases(servers.filter((s) => s.kind === "sonarr").map((s) => s.upcoming ?? []));
    const films = mergeReleases(servers.filter((s) => s.kind === "radarr").map((s) => s.upcoming ?? []));
    const recent = mergeRecent(servers.map((s) => s.recent ?? []));
    return html`
      ${this._links(servers)} ${this._nowPlaying()}
      <hp-media-search .hass=${this.hass} .kinds=${searchKinds(servers)}></hp-media-search>
      ${failing.length
        ? html`<section class="panel card warn">
            ${failing.map(
              (server) => html`<p class="row small">${icon(mdiAlertOutline, 18)} ${KIND_LABEL[server.kind]} (${server.name}): ${server.error}</p>`,
            )}
          </section>`
        : nothing}
      ${this._error ? html`<section class="panel empty-card">Couldn't load media servers.</section>` : nothing}
      ${this._servers && servers.length === 0
        ? html`<section class="panel empty-card">
            Add the <b>Sonarr</b>, <b>Radarr</b> and <b>qBittorrent</b> integrations in Settings → Devices & services and they will appear here
            automatically. Servers on your home network are shown as archives.
          </section>`
        : nothing}
      ${!this._servers && !this._error ? html`<section class="panel empty-card">Loading media servers…</section>` : nothing}
      ${this._downloads(servers)} ${this._recent(recent)}
      ${servers.some((s) => s.kind === "sonarr") ? this._releases("Coming up · TV", mdiTelevisionClassic, tv) : nothing}
      ${servers.some((s) => s.kind === "radarr") ? this._releases("Coming up · Films", mdiFilmstrip, films) : nothing}
      ${this._libraries(servers)}
    `;
  }

  static override styles = [
    theme,
    views,
    css`
      .links {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
        gap: 10px;
      }
      .link {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 12px;
        border-radius: 12px;
        border: 1px solid rgba(56, 225, 255, 0.2);
        background: rgba(56, 225, 255, 0.05);
        color: inherit;
        text-decoration: none;
      }
      .link:hover,
      .link:focus-visible {
        border-color: rgba(56, 225, 255, 0.55);
        background: rgba(56, 225, 255, 0.1);
      }
      .link img {
        flex: none;
        border-radius: 6px;
      }
      .link > span {
        display: flex;
        flex: 1;
        flex-direction: column;
        min-width: 0;
      }
      .link > svg {
        opacity: 0.6;
      }
      .grow {
        flex: 1;
        min-width: 0;
      }
      .row {
        flex-wrap: wrap;
      }
      .playing {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
        gap: 12px;
      }
      .np {
        display: flex;
        gap: 12px;
        align-items: center;
        border: 1px solid rgba(255, 181, 71, 0.35);
        border-radius: 12px;
        padding: 12px;
        box-shadow: 0 0 18px rgba(255, 181, 71, 0.12);
      }
      .np img,
      .poster-ph {
        width: 68px;
        height: 100px;
        border-radius: 8px;
        object-fit: cover;
        flex: none;
        background: #120c05;
        display: grid;
        place-items: center;
        color: var(--hp-muted);
      }
      .np-title {
        margin: 4px 0 2px;
        font-size: 16px;
        font-weight: 600;
      }
      .np .meter {
        margin-top: 8px;
      }
      .warn {
        border-color: rgba(255, 181, 71, 0.5);
        color: #ffe2b0;
      }
      .dl .row {
        flex-wrap: nowrap;
      }
      .dl .meter {
        margin: 6px 0 4px;
      }
      .posters {
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: 128px;
        gap: 12px;
        overflow-x: auto;
        padding-bottom: 6px;
        scroll-snap-type: x proximity;
      }
      .release {
        scroll-snap-align: start;
        display: flex;
        flex-direction: column;
        gap: 2px;
        min-width: 0;
      }
      .poster {
        position: relative;
        aspect-ratio: 2 / 3;
        border-radius: 10px;
        overflow: hidden;
        border: 1px solid var(--hp-line-soft);
        background: linear-gradient(160deg, #161033, #070b16);
        display: grid;
        place-items: center;
        color: var(--hp-muted);
        margin-bottom: 4px;
      }
      .poster img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .release.got .poster {
        border-color: rgba(61, 245, 160, 0.55);
      }
      .got-badge {
        position: absolute;
        top: 6px;
        right: 6px;
        color: var(--hp-green);
        filter: drop-shadow(0 0 4px #000);
      }
      .rtitle {
        font-size: 13px;
        font-weight: 600;
      }
      .lib {
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 12px;
      }
    `,
  ];
}

define("hp-media-view", HpMediaView);

declare global {
  interface HTMLElementTagNameMap {
    "hp-media-view": HpMediaView;
  }
}
