import { describe, expect, it } from "vitest";

import { mergeReleases } from "../src/lib/media";
import type { MediaRelease } from "../src/lib/types";

function release(title: string, date: string, has_file = false): MediaRelease {
  return { title, subtitle: "S01E01", date, release: "TV", has_file, poster: null };
}

describe("mergeReleases", () => {
  it("drops duplicates across servers, keeping a downloaded copy", () => {
    const merged = mergeReleases([
      [release("B", "2026-12-09"), release("A", "2026-12-08")],
      [release("B", "2026-12-09", true)],
    ]);
    expect(merged.map((r) => [r.title, r.has_file])).toEqual([
      ["A", false],
      ["B", true],
    ]);
  });
});
