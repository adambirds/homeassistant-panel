/** Helpers for the Servers page. */
import type { EntraCredential, RepoDependencies, ServerCheck, Severity } from "./types";

export const SEVERITIES: Severity[] = ["critical", "high", "medium", "low", "unknown"];

/** Checks grouped by their group name, ungrouped last, keeping the backend's order. */
export function groupChecks(checks: ServerCheck[]): [string, ServerCheck[]][] {
  const groups = new Map<string, ServerCheck[]>();
  for (const check of checks) {
    const list = groups.get(check.group) ?? [];
    list.push(check);
    groups.set(check.group, list);
  }
  return [...groups.entries()].sort(([a], [b]) => (a === "" ? 1 : b === "" ? -1 : a.localeCompare(b)));
}

/** "adb-lon-ws03" → "ws03". Other names are left alone. */
export function shortHost(host: string): string {
  const match = /^[a-z]+-[a-z]+-([a-z]+\d+)$/i.exec(host);
  return match?.[1] ?? host;
}

/**
 * Splits off the ping check for each Grafana host (a ping check named after the
 * host, e.g. "adb-lon-ws03" or "ws03") so it can show on the host's tile.
 */
export function splitHostPings(
  hosts: string[],
  checks: ServerCheck[],
): { pings: Map<string, ServerCheck>; rest: ServerCheck[] } {
  const pings = new Map<string, ServerCheck>();
  const rest: ServerCheck[] = [];
  for (const check of checks) {
    const host =
      check.kind === "ping"
        ? hosts.find((h) => !pings.has(h) && (check.name === h || shortHost(check.name) === shortHost(h)))
        : undefined;
    if (host) pings.set(host, check);
    else rest.push(check);
  }
  return { pings, rest };
}

/** Height of each sparkline bar as a 0–1 fraction of the slowest probe, or null for a failure. */
export function sparkBars(history: (number | null)[]): (number | null)[] {
  const max = Math.max(1, ...history.filter((v): v is number => v !== null));
  return history.map((v) => (v === null ? null : Math.max(0.08, v / max)));
}

export function latencyLabel(ms: number | null): string {
  if (ms === null) return "–";
  return ms >= 1000 ? `${(ms / 1000).toFixed(1)} s` : `${Math.round(ms)} ms`;
}

export function uptimeLabel(uptime: number | null): string {
  if (uptime === null) return "–";
  return uptime === 100 ? "100%" : `${uptime.toFixed(uptime >= 99 ? 2 : 1)}%`;
}

/** Meter colour class for a percentage. */
export function level(percent: number | null, warn = 75, bad = 90): "" | "warm" | "bad" {
  if (percent === null) return "";
  if (percent >= bad) return "bad";
  return percent >= warn ? "warm" : "";
}

export function securityTotal(repo: RepoDependencies): number {
  return SEVERITIES.reduce((sum, severity) => sum + repo.security[severity], 0);
}

/** Totals across every repository. */
export function dependencyTotals(repos: RepoDependencies[]): Record<Severity, number> & { upgrades: number } {
  const totals = { critical: 0, high: 0, medium: 0, low: 0, unknown: 0, upgrades: 0 };
  for (const repo of repos) {
    for (const severity of SEVERITIES) totals[severity] += repo.security[severity];
    totals.upgrades += repo.upgrades.major + repo.upgrades.minor;
  }
  return totals;
}

export function credentialLevel(credential: EntraCredential): "bad" | "warm" | "good" {
  if (credential.days_left <= 30) return "bad";
  return credential.days_left <= 60 ? "warm" : "good";
}

/** "12 days", "1 day", "expired 3 days ago". */
export function daysLeftLabel(days: number): string {
  if (days < 0) return `expired ${-days} day${days === -1 ? "" : "s"} ago`;
  return `${days} day${days === 1 ? "" : "s"}`;
}

/** Epoch seconds as an ISO string, for relativeTime(). */
export function isoFromEpoch(seconds: number | null): string {
  return seconds === null ? "" : new Date(seconds * 1000).toISOString();
}
