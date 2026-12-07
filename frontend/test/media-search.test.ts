import { describe, expect, it } from "vitest";

import { searchKinds, whereOwned } from "../src/lib/media";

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
