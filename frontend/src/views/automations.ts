import { mdiAlertCircleOutline, mdiCalendarClock, mdiCheckCircleOutline, mdiPauseCircleOutline, mdiPlayCircleOutline, mdiRobotOutline } from "@mdi/js";
import { LitElement, css, html, nothing, type PropertyValues } from "lit";

import {
  type AutomationConfig,
  type NextRun,
  type Problem,
  type TraceSummary,
  automationId,
  automations,
  isRunning,
  lastResult,
  nextRun,
  problems,
  tracesById,
} from "../lib/automations";
import { define } from "../lib/define";
import { attr, friendlyName, moreInfo } from "../lib/entities";
import { clock, dayHeading, relativeTime, untilTime } from "../lib/format";
import { icon } from "../lib/icons";
import type { HassEntity, HomeAssistant } from "../lib/types";
import { theme, views } from "../styles";

const TRACES_MS = 30_000;
const CONFIGS_MS = 5 * 60_000;
const COMING_UP = 8;

interface Row {
  entity: HassEntity;
  name: string;
  next: NextRun | null;
  problems: Problem[];
  traces: TraceSummary[];
}

const PROBLEM_TITLE: Record<Problem["kind"], string> = {
  unavailable: "Failed to load",
  error: "Last run failed",
  missed: "Missed a run",
  skipped: "Skipped a run",
};

/** Admins only: Home Assistant refuses automation configs and traces to anyone else. */
export class HpAutomationsView extends LitElement {
  static override properties = {
    hass: { attribute: false },
    now: { attribute: false },
    _configs: { state: true },
    _traces: { state: true },
    _error: { state: true },
  };

  declare hass: HomeAssistant;
  declare now: Date;
  declare _configs: Map<string, AutomationConfig>;
  declare _traces: Map<string, TraceSummary[]>;
  declare _error: boolean;

  private _tracesTimer?: number;
  private _configsTimer?: number;
  /** Automation ids and last runs at the last load, to reload when they change. */
  private _seen = "";
  private _seenIds = "";

  constructor() {
    super();
    this.now = new Date();
    this._configs = new Map();
    this._traces = new Map();
    this._error = false;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    const visible = () => document.visibilityState === "visible";
    this._tracesTimer = window.setInterval(() => visible() && void this._loadTraces(), TRACES_MS);
    this._configsTimer = window.setInterval(() => visible() && void this._loadConfigs(), CONFIGS_MS);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    window.clearInterval(this._tracesTimer);
    window.clearInterval(this._configsTimer);
    this._seen = "";
    this._seenIds = "";
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (!changed.has("hass") || !this.hass) return;
    const list = automations(this.hass);
    const ids = list.map((entity) => entity.entity_id).join(",");
    const seen = list.map((entity) => `${entity.entity_id}=${attr<string>(entity, "last_triggered") ?? ""}`).join(",");
    if (ids !== this._seenIds) {
      this._seenIds = ids;
      void this._loadConfigs();
    }
    if (seen !== this._seen) {
      this._seen = seen;
      void this._loadTraces();
    }
  }

  private async _loadConfigs(): Promise<void> {
    if (!this.hass) return;
    const configs = new Map<string, AutomationConfig>();
    await Promise.all(
      automations(this.hass).map(async (entity) => {
        try {
          const result = await this.hass.callWS<{ config: AutomationConfig }>({
            type: "automation/config",
            entity_id: entity.entity_id,
          });
          configs.set(entity.entity_id, result.config);
        } catch {
          // An automation that failed to load has no config to read.
        }
      }),
    );
    this._configs = configs;
  }

  private async _loadTraces(): Promise<void> {
    if (!this.hass) return;
    try {
      const traces = await this.hass.callWS<TraceSummary[]>({ type: "trace/list", domain: "automation" });
      this._traces = tracesById(traces);
      this._error = false;
    } catch (err) {
      console.warn("home-panel: automation traces", err);
      this._error = true;
    }
  }

  private _rows(): Row[] {
    return automations(this.hass).map((entity) => {
      const config = this._configs.get(entity.entity_id);
      const id = automationId(entity);
      const traces = (id && this._traces.get(id)) || [];
      return {
        entity,
        name: friendlyName(entity),
        next: config && entity.state === "on" ? nextRun(config, this.hass, this.now) : null,
        problems: problems(entity, config, traces, this.hass, this.now),
        traces,
      };
    });
  }

  private _when(date: Date): string {
    const zone = this.hass.config.time_zone;
    return `${dayHeading(date, this.now, zone)} ${clock(date, zone)}`;
  }

  private _summary(rows: Row[]) {
    const broken = rows.filter((row) => row.problems.length > 0).length;
    const on = rows.filter((row) => row.entity.state === "on").length;
    const off = rows.filter((row) => row.entity.state === "off").length;
    const zone = this.hass.config.time_zone;
    const today = (iso: string | undefined) => !!iso && dayHeading(new Date(iso), this.now, zone) === "Today";
    const ranToday = rows.filter((row) => today(attr<string>(row.entity, "last_triggered"))).length;
    const running = rows.filter((row) => isRunning(row.entity)).length;
    return html`<section class="panel card hero ${broken ? "bad" : "ok"}">
      <div class="row">
        <span class=${broken ? "red" : "green"}>${icon(mdiRobotOutline, 30)}</span>
        <div class="grow">
          <h2 class="heading">${broken ? `${broken} automation${broken === 1 ? " needs" : "s need"} a look` : "All automations are healthy"}</h2>
          <p class="muted small">From each automation's state and its last runs. Tap one to see its traces or turn it off.</p>
        </div>
      </div>
      <div class="chips">
        <span class="chip good">${on} on</span>
        ${off ? html`<span class="chip">${off} off</span>` : nothing}
        ${running ? html`<span class="chip warm">${running} running</span>` : nothing}
        <span class="chip">${ranToday} ran today</span>
      </div>
      ${this._error ? html`<p class="amber small">Couldn't read the automation traces, so failed runs may be missing.</p>` : nothing}
    </section>`;
  }

  private _problems(rows: Row[]) {
    const broken = rows.filter((row) => row.problems.length > 0);
    return html`<section class="panel card ${broken.length ? "warn" : ""}">
      <div class="row">
        <span class=${broken.length ? "red" : "green"}>${icon(broken.length ? mdiAlertCircleOutline : mdiCheckCircleOutline, 24)}</span>
        <h2 class="heading">Problems</h2>
        <span class="spacer"></span>
        <span class="chip ${broken.length ? "bad" : "good"}">${broken.length || "None"}</span>
      </div>
      ${broken.length === 0
        ? html`<p class="empty">No failed runs, missed schedules or broken automations.</p>`
        : html`<div class="list">
            ${broken.flatMap((row) =>
              row.problems.map(
                (problem) => html`<button class="item link" @click=${() => moreInfo(this, row.entity.entity_id)}>
                  <span class=${problem.kind === "skipped" ? "amber" : "red"}>${icon(mdiAlertCircleOutline, 18)}</span>
                  <div class="grow">
                    <p class="ellipsis">${row.name}</p>
                    <p class="muted tiny">
                      <b class=${problem.kind === "skipped" ? "amber" : "red"}>${PROBLEM_TITLE[problem.kind]}</b>
                      ${problem.at ? html` · ${this._when(new Date(problem.at))}` : nothing} · ${problem.message}
                    </p>
                  </div>
                </button>`,
              ),
            )}
          </div>`}
    </section>`;
  }

  private _comingUp(rows: Row[]) {
    const scheduled = rows
      .filter((row): row is Row & { next: NextRun } => row.next !== null)
      .sort((a, b) => a.next.at.getTime() - b.next.at.getTime())
      .slice(0, COMING_UP);
    return html`<section class="panel card">
      <div class="row">
        <span class="cyan">${icon(mdiCalendarClock, 24)}</span>
        <h2 class="heading">Coming up</h2>
      </div>
      ${scheduled.length === 0
        ? html`<p class="empty">No automations run at set times.</p>`
        : html`<div class="list">
            ${scheduled.map(
              (row) => html`<button class="item link" @click=${() => moreInfo(this, row.entity.entity_id)}>
                <div class="grow">
                  <p class="ellipsis">${row.name}</p>
                  <p class="muted tiny">${row.next.label}</p>
                </div>
                <div class="when">
                  <p>${this._when(row.next.at)}</p>
                  <p class="muted tiny">${untilTime(row.next.at, this.now, this.hass.config.time_zone)}</p>
                </div>
              </button>`,
            )}
          </div>
          <p class="muted tiny">Only time, sun and time pattern triggers have a schedule. The rest run when something happens.</p>`}
    </section>`;
  }

  private _status(row: Row) {
    if (row.problems.some((problem) => problem.kind === "unavailable")) return html`<span class="chip bad">Error</span>`;
    if (isRunning(row.entity)) return html`<span class="chip warm">Running</span>`;
    if (row.entity.state === "off") return html`<span class="chip">Off</span>`;
    return html`<span class="chip good">On</span>`;
  }

  private _all(rows: Row[]) {
    const lastRun = (row: Row) => attr<string>(row.entity, "last_triggered") ?? "";
    const sorted = [...rows].sort((a, b) => lastRun(b).localeCompare(lastRun(a)) || a.name.localeCompare(b.name));
    return html`<section class="panel card">
      <div class="row">
        <span class="cyan">${icon(mdiPlayCircleOutline, 24)}</span>
        <h2 class="heading">All automations</h2>
        <span class="spacer"></span>
        <span class="chip">${rows.length}</span>
      </div>
      <div class="list">
        ${sorted.map((row) => {
          const last = lastRun(row);
          const result = lastResult(row.traces[0]);
          return html`<button class="item link" @click=${() => moreInfo(this, row.entity.entity_id)}>
            <span class=${row.entity.state === "off" ? "muted" : row.problems.length ? "red" : "green"}>
              ${icon(row.entity.state === "off" ? mdiPauseCircleOutline : row.problems.length ? mdiAlertCircleOutline : mdiCheckCircleOutline, 20)}
            </span>
            <div class="grow">
              <p class="ellipsis">${row.name}</p>
              <p class="muted tiny">
                ${last ? `Ran ${relativeTime(last, this.now)}` : "Never run"}
                ${result && result.label !== "Ran" ? html` · <b class=${result.tone === "bad" ? "red" : result.tone === "warm" ? "amber" : ""}>Last trigger: ${result.label.toLowerCase()}</b>` : nothing}
                ${row.next ? ` · Next ${this._when(row.next.at)}` : nothing}
              </p>
            </div>
            ${this._status(row)}
          </button>`;
        })}
      </div>
    </section>`;
  }

  protected override render() {
    const rows = this._rows();
    return html`
      ${this._summary(rows)}
      <div class="columns">${this._problems(rows)} ${this._comingUp(rows)}</div>
      ${this._all(rows)}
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
      .chips {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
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
      .link {
        width: 100%;
        text-align: left;
        color: inherit;
      }
      .link:hover {
        border-color: rgba(56, 225, 255, 0.5);
      }
      .when {
        text-align: right;
        flex: none;
      }
    `,
  ];
}

define("hp-automations-view", HpAutomationsView);

declare global {
  interface HTMLElementTagNameMap {
    "hp-automations-view": HpAutomationsView;
  }
}
