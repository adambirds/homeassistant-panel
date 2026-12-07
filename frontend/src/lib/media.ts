/** Helpers for the Media page. */
import type { MediaRecent, MediaRelease } from "./types";

/** The same release can come from several servers; keep one, preferring a downloaded copy. */
export function mergeReleases(lists: MediaRelease[][]): MediaRelease[] {
  const byKey = new Map<string, MediaRelease>();
  for (const release of lists.flat()) {
    const key = `${release.title}|${release.subtitle}`;
    const existing = byKey.get(key);
    if (!existing || (!existing.has_file && release.has_file)) byKey.set(key, release);
  }
  return [...byKey.values()].sort((a, b) => a.date.localeCompare(b.date));
}

export type MediaKind = "movie" | "series";

/** A film or series found by the media search. */
export interface SearchResult {
  id: number;
  title: string;
  year: number | null;
  overview: string;
  poster: string | null;
  on_remote: boolean;
  on_local: boolean;
}

/** "On remote", "At home", both, or null when it isn't anywhere yet. */
export function whereOwned(result: Pick<SearchResult, "on_remote" | "on_local">): string | null {
  if (result.on_remote && result.on_local) return "On remote and at home";
  if (result.on_remote) return "On remote";
  if (result.on_local) return "At home";
  return null;
}

/** Searches that have a remote (active) server to add to. */
export function searchKinds(servers: { kind: string; role: string }[]): MediaKind[] {
  const kinds: MediaKind[] = [];
  if (servers.some((s) => s.kind === "radarr" && s.role === "active")) kinds.push("movie");
  if (servers.some((s) => s.kind === "sonarr" && s.role === "active")) kinds.push("series");
  return kinds;
}

export const RECENT_SHOWN = 20;

/** Recent grabs and imports from every server, newest first; an import beats a grab. */
export function mergeRecent(lists: MediaRecent[][]): MediaRecent[] {
  const byKey = new Map<string, MediaRecent>();
  for (const item of lists.flat()) {
    const key = `${item.title}|${item.subtitle}`;
    const existing = byKey.get(key);
    if (
      !existing ||
      (item.event === "imported" && existing.event !== "imported") ||
      (item.event === existing.event && item.date > existing.date)
    ) {
      byKey.set(key, item);
    }
  }
  return [...byKey.values()].sort((a, b) => b.date.localeCompare(a.date)).slice(0, RECENT_SHOWN);
}

export const REFRESH_MS = 60_000;
export const DOWNLOADING_REFRESH_MS = 10_000;

/** Refresh quickly while something is downloading, slowly otherwise. */
export function refreshDelay(servers: { queue?: unknown[] }[]): number {
  return servers.some((server) => (server.queue?.length ?? 0) > 0) ? DOWNLOADING_REFRESH_MS : REFRESH_MS;
}
