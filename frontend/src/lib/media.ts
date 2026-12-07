/** Helpers for the Media page. */
import type { MediaRelease } from "./types";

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
