import { describe, expect, it } from "vitest";

import {
  areaPath,
  averageSeries,
  extent,
  historyPoints,
  hourly,
  lastValue,
  linePath,
  minMax,
  nearestIndex,
  ticks,
} from "../src/lib/chart";

const HOUR = 3_600_000;

describe("historyPoints", () => {
  it("keeps numeric states and converts seconds to milliseconds", () => {
    expect(
      historyPoints([
        { s: "21.5", lu: 100 },
        { s: "unavailable", lu: 200 },
        { s: "22", lu: 300 },
      ]),
    ).toEqual([
      { time: 100_000, value: 21.5 },
      { time: 300_000, value: 22 },
    ]);
  });
});

describe("hourly", () => {
  it("averages readings within each hour", () => {
    const points = [
      { time: 0, value: 20 },
      { time: HOUR / 2, value: 22 },
      { time: HOUR + 1, value: 23 },
    ];
    expect(hourly(points, 0, 2)).toEqual([21, 23]);
  });

  it("carries the last reading through quiet hours", () => {
    const points = [{ time: 10, value: 19 }];
    expect(hourly(points, 0, 3)).toEqual([19, 19, 19]);
  });

  it("uses a reading from before the window for its first hours", () => {
    const points = [
      { time: -HOUR, value: 18 },
      { time: HOUR + 5, value: 20 },
    ];
    expect(hourly(points, 0, 2)).toEqual([18, 20]);
  });

  it("leaves hours empty before any reading", () => {
    expect(hourly([{ time: HOUR + 5, value: 20 }], 0, 2)).toEqual([null, 20]);
  });
});

describe("extent", () => {
  it("pads and rounds outwards", () => {
    expect(extent([[21.2, 22.8], [null, 21.9]], 0.3)).toEqual([20, 24]);
  });

  it("is null without values", () => {
    expect(extent([[null]])).toBeNull();
  });

  it("never returns an empty range", () => {
    expect(extent([[5]], 0)).toEqual([5, 6]);
  });
});

describe("linePath", () => {
  it("maps values onto the box, top is high", () => {
    expect(linePath([0, 10], 100, 50, [0, 10])).toBe("M0.0,50.0 L100.0,0.0");
  });

  it("breaks the line at gaps", () => {
    expect(linePath([0, null, 10], 100, 50, [0, 10])).toBe("M0.0,50.0 M100.0,0.0");
  });

  it("closes an area down to the baseline", () => {
    expect(areaPath("M0.0,50.0 L100.0,0.0", 100, 50)).toBe(
      "M0.0,50.0 L100.0,0.0 L100,50 L0.0,50 Z",
    );
    expect(areaPath("", 100, 50)).toBe("");
  });
});

describe("lastValue", () => {
  it("skips trailing gaps", () => {
    expect(lastValue([1, 2, null])).toBe(2);
    expect(lastValue([null])).toBeNull();
  });
});

describe("averageSeries", () => {
  it("averages point by point, skipping gaps", () => {
    expect(averageSeries([[20, null, 22], [22, 18, null]])).toEqual([21, 18, 22]);
    expect(averageSeries([[null], [null]])).toEqual([null]);
  });
});

describe("ticks", () => {
  it("picks a round step", () => {
    expect(ticks([5, 27])).toEqual([5, 10, 15, 20, 25]);
    expect(ticks([19, 23])).toEqual([19, 20, 21, 22, 23]);
  });
});

describe("nearestIndex and minMax", () => {
  it("maps a position to the nearest point", () => {
    expect(nearestIndex(0, 24)).toBe(0);
    expect(nearestIndex(1, 24)).toBe(23);
    expect(nearestIndex(0.5, 3)).toBe(1);
  });
  it("finds the range", () => {
    expect(minMax([null, 3, 1, 2])).toEqual([1, 3]);
    expect(minMax([null])).toBeNull();
  });
});
