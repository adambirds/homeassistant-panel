import { describe, expect, it } from "vitest";

import {
  credentialLevel,
  daysLeftLabel,
  dependencyTotals,
  groupChecks,
  latencyLabel,
  level,
  shortHost,
  splitHostPings,
  sparkBars,
  uptimeLabel,
} from "../src/lib/servers";
import type { RepoDependencies, ServerCheck } from "../src/lib/types";

function check(name: string, group: string): ServerCheck {
  return {
    id: name,
    name,
    kind: "http",
    target: "https://example.com",
    group,
    status: "up",
    latency_ms: 10,
    detail: "HTTP 200",
    since: null,
    checked: null,
    uptime: 100,
    samples: 1,
    history: [10],
  };
}

function repo(critical: number, major: number, minor: number): RepoDependencies {
  return {
    repository: "site",
    branch: "deploy",
    security: { critical, high: 1, medium: 0, low: 0, unknown: 0 },
    upgrades: { major, minor },
  };
}

describe("groupChecks", () => {
  it("sorts groups by name with ungrouped checks last", () => {
    const groups = groupChecks([check("a", ""), check("b", "ws04"), check("c", "ws03"), check("d", "ws04")]);
    expect(groups.map(([group, list]) => [group, list.map((c) => c.name)])).toEqual([
      ["ws03", ["c"]],
      ["ws04", ["b", "d"]],
      ["", ["a"]],
    ]);
  });
});

describe("splitHostPings", () => {
  it("moves each host's ping check to the host and keeps the rest", () => {
    const ping = (name: string): ServerCheck => ({ ...check(name, "Servers"), kind: "ping" });
    const checks = [ping("adb-lon-ws03"), ping("ws04"), ping("router"), check("adb-lon-ms03", "Sites")];
    const { pings, rest } = splitHostPings(["adb-lon-ws03", "adb-lon-ws04", "adb-lon-ms03"], checks);
    expect([...pings].map(([host, c]) => [host, c.name])).toEqual([
      ["adb-lon-ws03", "adb-lon-ws03"],
      ["adb-lon-ws04", "ws04"],
    ]);
    expect(rest.map((c) => c.name)).toEqual(["router", "adb-lon-ms03"]);
  });
});

describe("formatting", () => {
  it("shortens DigitalOcean-style host names only", () => {
    expect(shortHost("adb-lon-ws03")).toBe("ws03");
    expect(shortHost("homeassistant")).toBe("homeassistant");
  });

  it("scales sparkline bars to the slowest probe", () => {
    expect(sparkBars([50, null, 100, 1])).toEqual([0.5, null, 1, 0.08]);
    expect(sparkBars([])).toEqual([]);
  });

  it("labels latency and uptime", () => {
    expect(latencyLabel(null)).toBe("–");
    expect(latencyLabel(12.4)).toBe("12 ms");
    expect(latencyLabel(1530)).toBe("1.5 s");
    expect(uptimeLabel(100)).toBe("100%");
    expect(uptimeLabel(99.5)).toBe("99.50%");
    expect(uptimeLabel(75)).toBe("75.0%");
  });

  it("colours meters by threshold", () => {
    expect(level(null)).toBe("");
    expect(level(50)).toBe("");
    expect(level(80)).toBe("warm");
    expect(level(95)).toBe("bad");
  });

  it("labels days left", () => {
    expect(daysLeftLabel(1)).toBe("1 day");
    expect(daysLeftLabel(12)).toBe("12 days");
    expect(daysLeftLabel(-3)).toBe("expired 3 days ago");
    expect(credentialLevel({ app: "", name: "", kind: "", days_left: 20 })).toBe("bad");
    expect(credentialLevel({ app: "", name: "", kind: "", days_left: 45 })).toBe("warm");
    expect(credentialLevel({ app: "", name: "", kind: "", days_left: 300 })).toBe("good");
  });
});

describe("dependencyTotals", () => {
  it("adds up security fixes and upgrades across repositories", () => {
    const totals = dependencyTotals([repo(1, 2, 3), repo(2, 0, 5)]);
    expect(totals.critical).toBe(3);
    expect(totals.high).toBe(2);
    expect(totals.upgrades).toBe(10);
  });
});
