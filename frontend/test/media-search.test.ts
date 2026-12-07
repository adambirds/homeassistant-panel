import { describe, expect, it } from "vitest";

import { DOWNLOADING_REFRESH_MS, REFRESH_MS, mergeRecent, refreshDelay, searchKinds, whereOwned } from "../src/lib/media";

describe("whereOwned", () => {
  it("says where a title already is", () => {
    expect(whereOwned({ on_remote: false, on_local: false })).toBeNull();
    expect(whereOwned({ on_remote: true, on_local: false })).toBe("On remote");
    expect(whereOwned({ on_remote: false, on_local: true })).toBe("At home");
    expect(whereOwned({ on_remote: true, on_local: true })).toBe("On remote and at home");
  });
});

describe("searchKinds", () => {
  it("offers only searches with a remote server to add to", () => {
    expect(
      searchKinds([
        { kind: "radarr", role: "active" },
        { kind: "sonarr", role: "archive" },
        { kind: "qbittorrent", role: "active" },
      ]),
    ).toEqual(["movie"]);
    expect(searchKinds([{ kind: "sonarr", role: "active" }, { kind: "radarr", role: "active" }])).toEqual(["movie", "series"]);
    expect(searchKinds([])).toEqual([]);
  });
});

describe("mergeRecent", () => {
  const item = (title: string, event: "grabbed" | "imported", date: string) => ({ title, subtitle: "", event, date, poster: null });

  it("keeps one row per title, preferring imports, newest first", () => {
    const merged = mergeRecent([
      [item("Film", "grabbed", "2026-12-07T18:00:00Z"), item("Old", "imported", "2026-12-07T10:00:00Z")],
      [item("Film", "imported", "2026-12-07T18:01:00Z"), item("New", "grabbed", "2026-12-07T19:00:00Z")],
    ]);
    expect(merged.map((m) => `${m.title}:${m.event}`)).toEqual(["New:grabbed", "Film:imported", "Old:imported"]);
  });
});

describe("refreshDelay", () => {
  it("refreshes faster while something is downloading", () => {
    expect(refreshDelay([{ queue: [] }, {}])).toBe(REFRESH_MS);
    expect(refreshDelay([{ queue: [{}] }])).toBe(DOWNLOADING_REFRESH_MS);
  });
});
