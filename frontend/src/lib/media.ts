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
