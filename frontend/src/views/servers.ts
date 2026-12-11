import {
  mdiAlertOctagonOutline,
  mdiChevronDown,
  mdiChevronUp,
  mdiDocker,
  mdiKeyChain,
  mdiLanConnect,
  mdiPackageVariantClosed,
  mdiServerNetwork,
} from "@mdi/js";
import { LitElement, css, html, nothing } from "lit";

import { bytes, duration, relativeTime } from "../lib/format";
import { icon } from "../lib/icons";
import {
  SEVERITIES,
  credentialLevel,
  daysLeftLabel,
  dependencyTotals,
  groupChecks,
  isoFromEpoch,
  latencyLabel,
  level,
  securityTotal,
  shortHost,
  sparkBars,
  splitHostPings,
  uptimeLabel,
} from "../lib/servers";
import type { GrafanaSummary, HomeAssistant, HostSummary, ServerCheck, ServersResult } from "../lib/types";
import { theme, views } from "../styles";
import { define } from "../lib/define";

const REFRESH_MS = 30_000;
const KIND_LABEL = { ping: "Ping", tcp: "TCP", http: "HTTP" } as const;
const CREDENTIALS_SHOWN = 6;

export class HpServersView extends LitElement {
  static override properties = {
    hass: { attribute: false },
    now: { attribute: false },
    _data: { state: true },
    _error: { state: true },
    _open: { state: true },
    _allCredentials: { state: true },
  };

  declare hass: HomeAssistant;
  declare now: Date;
  declare _data?: ServersResult;
  declare _error: boolean;
  declare _open: Set<string>;
  declare _allCredentials: boolean;

  private _timer?: number;

  constructor() {
    super();
    this.now = new Date();
    this._error = false;
    this._open = new Set();
    this._allCredentials = false;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    void this._load();
    this._timer = window.setInterval(() => {
      if (document.visibilityState === "visible") void this._load();
    }, REFRESH_MS);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    window.clearInterval(this._timer);
  }

  private async _load(): Promise<void> {
    if (!this.hass) return;
    try {
      this._data = await this.hass.callWS<ServersResult>({ type: "home_panel/servers" });
      this._error = false;
    } catch (err) {
      console.warn("home-panel: servers", err);
      this._error = true;
    }
  }

  private _toggle(host: string): void {
    const open = new Set(this._open);
    if (open.has(host)) open.delete(host);
    else open.add(host);
    this._open = open;
  }

  private _summary(data: ServersResult) {
    const checks = data.checks;
    const down = checks.filter((c) => c.status === "down").length;
    const grafana = data.grafana;
    const alerts = grafana?.alerts.length ?? 0;
    const hosts = grafana?.hosts ?? [];
    const silent = hosts.filter((h) => !h.reporting).length;
    const appsDown = hosts.flatMap((h) => h.apps).filter((a) => !a.up).length;
    const ok = down === 0 && alerts === 0 && silent === 0 && appsDown === 0;
    return html`<section class="panel card hero ${ok ? "ok" : "bad"}">
      <div class="row">
        <span class=${ok ? "green" : "red"}>${icon(mdiServerNetwork, 30)}</span>
        <div class="grow">
          <h2 class="heading">${ok ? "Everything is up" : "Something needs a look"}</h2>
          <p class="muted small">Checks run from Home Assistant every minute. Grafana metrics refresh every 2 minutes.</p>
        </div>
      </div>
      <div class="chips">
        ${checks.length
          ? html`<span class="chip ${down ? "bad" : "good"}">${checks.length - down}/${checks.length} checks up</span>`
          : nothing}
        ${grafana
          ? html`<span class="chip ${silent ? "bad" : "good"}">${hosts.length - silent}/${hosts.length} servers reporting</span>
              <span class="chip ${appsDown ? "bad" : "good"}">${appsDown ? `${appsDown} app${appsDown === 1 ? "" : "s"} down` : "All apps up"}</span>
              <span class="chip ${alerts ? "warm" : "good"}">${alerts ? `${alerts} alert${alerts === 1 ? "" : "s"} firing` : "No alerts"}</span>`
          : nothing}
      </div>
    </section>`;
  }

  private _alerts(grafana: GrafanaSummary) {
    if (grafana.alerts.length === 0) return nothing;
    return html`<section class="panel card warn">
      <div class="row">
        <span class="red">${icon(mdiAlertOctagonOutline, 24)}</span>
        <h2 class="heading">Firing alerts</h2>
      </div>
      <div class="list">
        ${grafana.alerts.map(
          (alert) => html`<div class="item">
            <span class="chip ${alert.severity === "critical" ? "bad" : "warm"}">${alert.severity}</span>
            <span class="grow ellipsis"><b>${alert.name}</b></span>
            <span class="muted small">${[alert.application, alert.host ? shortHost(alert.host) : ""].filter(Boolean).join(" · ")}</span>
          </div>`,
        )}
      </div>
    </section>`;
  }

  private _spark(check: ServerCheck) {
    const bars = sparkBars(check.history);
    return html`<div class="spark" aria-hidden="true">
      ${bars.map((bar) =>
        bar === null ? html`<i class="fail"></i>` : html`<i style="height:${Math.round(bar * 100)}%"></i>`,
      )}
    </div>`;
  }

  private _checkDetail(check: ServerCheck): string {
    if (check.status === "pending") return "Waiting for the first run";
    const since = check.since
      ? ` · ${check.status === "up" ? "up" : "down"} since ${relativeTime(isoFromEpoch(check.since), this.now).replace(/ ago$/, "")}`
      : "";
    return `${check.detail}${since}`;
  }

  private _checks(checks: ServerCheck[], hasHosts: boolean) {
    if (checks.length === 0) {
      return hasHosts
        ? nothing
        : html`<section class="panel empty-card">
            Add ping, TCP or HTTP checks in Settings → Devices & services → Home Panel → Configure → <b>Add a server check</b>.
          </section>`;
    }
    return html`<section class="panel card">
      <div class="row">
        <span class="cyan">${icon(mdiLanConnect, 24)}</span>
        <h2 class="heading">Checks</h2>
        <span class="spacer"></span>
        <span class="label">Latency · last hour</span>
      </div>
      <div class="grid checks" style="--min: 290px">
        ${groupChecks(checks).map(
          ([group, list]) => html`<div class="tile group-card ${list.some((c) => c.status === "down") ? "has-down" : ""}">
            <p class="label">${group || "Other"}</p>
            ${list.map(
              (check) => html`<div class="crow check" title="${check.target}\n${this._checkDetail(check)}">
                <span class="dot ${check.status}"></span>
                <span class="grow ellipsis">${check.name} <span class="muted tiny">${KIND_LABEL[check.kind]}</span></span>
                ${check.uptime !== null && check.uptime < 100
                  ? html`<span class="amber tiny">${uptimeLabel(check.uptime)}</span>`
                  : nothing}
                ${this._spark(check)}
                <b class="lat ${check.status === "down" ? "red" : ""}">${check.status === "down" ? "down" : latencyLabel(check.latency_ms)}</b>
              </div>`,
            )}
          </div>`,
        )}
      </div>
    </section>`;
  }

  private _meter(label: string, percent: number | null, extra = "") {
    return html`<div class="metric">
      <div class="row"><span class="muted small grow">${label}</span><b class="small">${percent === null ? "–" : `${percent.toFixed(0)}%`}</b></div>
      <div class="meter ${level(percent)}"><div style="width:${percent ?? 0}%"></div></div>
      ${extra ? html`<p class="muted tiny">${extra}</p>` : nothing}
    </div>`;
  }

  private _host(host: HostSummary, ping: ServerCheck | undefined) {
    const open = this._open.has(host.host);
    const appsDown = host.apps.filter((a) => !a.up);
    const pingDown = ping?.status === "down";
    const ok = host.reporting && !pingDown;
    return html`<div class="tile host ${ok ? "" : "silent"}">
      <div class="row">
        <span class="dot ${ok ? "up" : "down"}"></span>
        <b class="grow">${shortHost(host.host)}</b>
        <span class="muted tiny">${host.reporting ? (host.uptime !== null ? `up ${duration(host.uptime)}` : "") : "not reporting"}</span>
      </div>
      ${ping
        ? html`<div class="crow ping" title="${ping.target}\n${this._checkDetail(ping)}">
            <span class="muted tiny grow">Ping ${ping.uptime !== null ? `· ${uptimeLabel(ping.uptime)}` : ""}</span>
            ${this._spark(ping)}
            <b class="lat ${pingDown ? "red" : ""}">${pingDown ? "down" : latencyLabel(ping.latency_ms)}</b>
          </div>`
        : nothing}
      ${this._meter("CPU", host.cpu, host.load !== null ? `load ${host.load} · ${host.cores} cores` : "")}
      ${this._meter("Memory", host.memory, host.memory_total ? `of ${bytes(host.memory_total)}` : "")}
      ${this._meter("Disk", host.disk, host.disk_total ? `of ${bytes(host.disk_total)}` : "")}
      ${host.apps.length
        ? html`<div class="apps">
            ${host.apps.map((app) => html`<span class="chip ${app.up ? "good" : "bad"}">${app.name}</span>`)}
          </div>`
        : nothing}
      ${appsDown.length ? html`<p class="red tiny">${appsDown.map((a) => a.name).join(", ")} down</p>` : nothing}
      ${host.containers.length
        ? html`<button class="btn toggle" @click=${() => this._toggle(host.host)} aria-expanded=${open ? "true" : "false"}>
              ${icon(mdiDocker, 18)} ${host.containers.length} containers ${icon(open ? mdiChevronUp : mdiChevronDown, 18)}
            </button>
            ${open
              ? html`<div class="containers">
                  ${host.containers.map(
                    (c) => html`<div class="crow">
                      <span class="grow ellipsis" title=${c.name}>${c.name}</span>
                      <span class="muted tiny">${c.cpu === null ? "–" : `${c.cpu}%`}</span>
                      <span class="small">${c.memory === null ? "–" : bytes(c.memory, 0)}</span>
                    </div>`,
                  )}
                </div>`
              : nothing}`
        : nothing}
    </div>`;
  }

  private _hosts(grafana: GrafanaSummary, pings: Map<string, ServerCheck>) {
    if (grafana.hosts.length === 0) return nothing;
    return html`<section class="panel card">
      <div class="row">
        <span class="violet">${icon(mdiServerNetwork, 24)}</span>
        <h2 class="heading">Servers</h2>
      </div>
      <div class="grid" style="--min: 230px">${grafana.hosts.map((host) => this._host(host, pings.get(host.host)))}</div>
    </section>`;
  }

  private _dependencies(grafana: GrafanaSummary) {
    const repos = grafana.dependencies;
    if (repos.length === 0) return nothing;
    const totals = dependencyTotals(repos);
    return html`<section class="panel card">
      <div class="row">
        <span class="amber">${icon(mdiPackageVariantClosed, 24)}</span>
        <h2 class="heading">Dependencies</h2>
        <span class="spacer"></span>
        ${grafana.dependencies_checked
          ? html`<span class="label">Checked ${relativeTime(isoFromEpoch(grafana.dependencies_checked), this.now)}</span>`
          : nothing}
      </div>
      <div class="chips">
        ${SEVERITIES.filter((s) => totals[s] > 0).map(
          (s) => html`<span class="chip sev-${s}">${totals[s]} ${s}</span>`,
        )}
        <span class="chip">${totals.upgrades} upgrades</span>
      </div>
      <div class="list">
        ${repos.map(
          (repo) => html`<div class="item repo">
            <span class="grow ellipsis"><b>${repo.repository}</b> <span class="muted tiny">${repo.branch}</span></span>
            <span class="sev">
              ${securityTotal(repo) === 0
                ? html`<span class="muted tiny">no security fixes</span>`
                : SEVERITIES.filter((s) => repo.security[s] > 0).map(
                    (s) => html`<span class="pill sev-${s}" title=${s}>${repo.security[s]}</span>`,
                  )}
            </span>
            <span class="muted tiny ups">
              ${repo.upgrades.major ? html`<b class="amber">${repo.upgrades.major} major</b> · ` : nothing}${repo.upgrades.minor} minor
            </span>
          </div>`,
        )}
      </div>
    </section>`;
  }

  private _credentials(grafana: GrafanaSummary) {
    const all = grafana.credentials;
    if (all.length === 0) return nothing;
    const shown = this._allCredentials ? all : all.slice(0, CREDENTIALS_SHOWN);
    return html`<section class="panel card">
      <div class="row">
        <span class="cyan">${icon(mdiKeyChain, 24)}</span>
        <h2 class="heading">Entra credentials</h2>
        <span class="spacer"></span>
        ${grafana.credentials_checked
          ? html`<span class="label">Checked ${relativeTime(isoFromEpoch(grafana.credentials_checked), this.now)}</span>`
          : nothing}
      </div>
      <div class="list">
        ${shown.map(
          (credential) => html`<div class="item">
            <div class="grow">
              <p class="ellipsis"><b>${credential.app}</b></p>
              <p class="muted tiny ellipsis">${credential.kind} · ${credential.name}</p>
            </div>
            <span class="chip ${credentialLevel(credential)}">${daysLeftLabel(credential.days_left)}</span>
          </div>`,
        )}
      </div>
      ${all.length > CREDENTIALS_SHOWN
        ? html`<button class="btn toggle" @click=${() => (this._allCredentials = !this._allCredentials)}>
            ${this._allCredentials ? "Show fewer" : `Show all ${all.length}`}
          </button>`
        : nothing}
    </section>`;
  }

  protected override render() {
    const data = this._data;
    if (!data) {
      return this._error
        ? html`<section class="panel empty-card">Couldn't load the Servers page.</section>`
        : html`<section class="panel empty-card">Loading servers…</section>`;
    }
    const grafana = data.grafana;
    const hosts = grafana?.hosts ?? [];
    const { pings, rest } = splitHostPings(
      hosts.map((h) => h.host),
      data.checks,
    );
    return html`
      ${this._summary(data)}
      ${grafana ? this._alerts(grafana) : nothing}
      ${grafana ? this._hosts(grafana, pings) : nothing}
      ${this._checks(rest, pings.size > 0)}
      ${data.grafana_error
        ? data.grafana_waking
          ? html`<section class="panel card"><p class="small muted">${data.grafana_error}</p></section>`
          : html`<section class="panel card warn"><p class="small">Grafana: ${data.grafana_error}</p></section>`
        : nothing}
      ${!data.grafana_configured
        ? html`<section class="panel empty-card">
            Connect Grafana in Home Panel → Configure → <b>Grafana metrics</b> to see server load, containers, alerts,
            dependencies and Entra credentials.
          </section>`
        : nothing}
      ${grafana
        ? html`<div class="columns">${this._dependencies(grafana)} ${this._credentials(grafana)}</div>`
        : nothing}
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
      .chips,
      .apps {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-top: 10px;
      }
      .hero.ok {
        border-color: rgba(61, 245, 160, 0.35);
      }
      .hero.bad {
        border-color: rgba(255, 92, 122, 0.5);
      }
      .warn {
        border-color: rgba(255, 181, 71, 0.5);
      }
      .group {
        margin: 12px 0 6px;
      }
      .dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        flex: none;
        background: var(--hp-muted);
      }
      .dot.up {
        background: var(--hp-green);
        box-shadow: 0 0 8px var(--hp-green);
      }
      .dot.down {
        background: var(--hp-red);
        box-shadow: 0 0 8px var(--hp-red);
      }
      .group-card {
        display: flex;
        flex-direction: column;
        gap: 6px;
        padding: 10px 12px;
      }
      .group-card.has-down {
        border-color: rgba(255, 92, 122, 0.5);
      }
      .group-card .label {
        margin: 0 0 2px;
      }
      .check .dot {
        width: 8px;
        height: 8px;
      }
      .lat {
        width: 52px;
        text-align: right;
        flex: none;
        font-size: 13px;
      }
      .spark {
        display: flex;
        align-items: flex-end;
        width: 72px;
        height: 16px;
        flex: none;
      }
      .spark i {
        flex: 1;
        min-height: 2px;
        background: rgba(78, 205, 255, 0.55);
      }
      .spark i.fail {
        height: 100%;
        background: rgba(255, 92, 122, 0.7);
      }
      .host {
        display: flex;
        flex-direction: column;
        gap: 10px;
        padding: 12px;
      }
      .host.silent {
        border-color: rgba(255, 92, 122, 0.5);
      }
      .metric .meter {
        margin: 4px 0 2px;
      }
      .toggle {
        align-self: flex-start;
        gap: 6px;
        font-size: 13px;
        margin-top: 8px;
      }
      .containers {
        display: flex;
        flex-direction: column;
        gap: 4px;
        max-height: 260px;
        overflow-y: auto;
      }
      .crow {
        display: flex;
        gap: 10px;
        align-items: center;
        font-size: 13px;
      }
      .crow .small {
        width: 64px;
        text-align: right;
      }
      .repo .sev {
        display: flex;
        gap: 4px;
      }
      .ups {
        width: 120px;
        text-align: right;
        flex: none;
      }
      .pill {
        min-width: 22px;
        padding: 1px 6px;
        border-radius: 999px;
        font-size: 12px;
        font-weight: 600;
        text-align: center;
      }
      .sev-critical {
        background: rgba(255, 92, 122, 0.25);
        color: #ff9fb0;
      }
      .sev-high {
        background: rgba(255, 140, 80, 0.22);
        color: #ffbf99;
      }
      .sev-medium {
        background: rgba(255, 181, 71, 0.2);
        color: #ffe2b0;
      }
      .sev-low,
      .sev-unknown {
        background: rgba(140, 160, 200, 0.18);
        color: var(--hp-muted);
      }
      @media (max-width: 640px) {
        .spark {
          display: none;
        }
      }
    `,
  ];
}

define("hp-servers-view", HpServersView);

declare global {
  interface HTMLElementTagNameMap {
    "hp-servers-view": HpServersView;
  }
}
