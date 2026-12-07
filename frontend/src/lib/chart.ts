/** Small pure helpers for drawing time series as SVG paths. */

export interface Point {
  /** Milliseconds since the epoch. */
  time: number;
  value: number;
}

export type Series = (number | null)[];

/** Turn compact history rows ({s, lu}) into numeric points. */
export function historyPoints(rows: { s: string; lu: number }[]): Point[] {
  const points: Point[] = [];
  for (const row of rows) {
    const value = Number.parseFloat(row.s);
    if (Number.isFinite(value)) points.push({ time: row.lu * 1000, value });
  }
  return points;
}

/**
 * Average each hour from `start`. A reading carries forward until the next
 * one, so an hour with no new reading takes the last known value.
 */
export function hourly(points: Point[], start: number, hours: number): Series {
  const sorted = [...points].sort((a, b) => a.time - b.time);
  const result: Series = [];
  let index = 0;
  let last: number | null = null;
  for (let hour = 0; hour < hours; hour += 1) {
    const from = start + hour * 3_600_000;
    const to = from + 3_600_000;
    while (index < sorted.length && (sorted[index]?.time ?? Infinity) < from) {
      last = sorted[index]?.value ?? last;
      index += 1;
    }
    const inHour: number[] = [];
    while (index < sorted.length && (sorted[index]?.time ?? Infinity) < to) {
      const value = sorted[index]?.value;
      if (value !== undefined) inHour.push(value);
      index += 1;
    }
    if (inHour.length > 0) {
      result.push(inHour.reduce((sum, value) => sum + value, 0) / inHour.length);
      last = inHour[inHour.length - 1] ?? last;
    } else {
      result.push(last);
    }
  }
  return result;
}

/** The smallest and largest values across series, padded and rounded out. */
export function extent(series: Series[], padding = 0.5): [number, number] | null {
  const values = series.flat().filter((value): value is number => value !== null);
  if (values.length === 0) return null;
  const min = Math.floor(Math.min(...values) - padding);
  const max = Math.ceil(Math.max(...values) + padding);
  return [min, max === min ? min + 1 : max];
}

/** An SVG path through the series; gaps (null) start a new segment. */
export function linePath(
  series: Series,
  width: number,
  height: number,
  [min, max]: [number, number],
): string {
  const step = series.length > 1 ? width / (series.length - 1) : 0;
  let path = "";
  let drawing = false;
  series.forEach((value, index) => {
    if (value === null) {
      drawing = false;
      return;
    }
    const x = index * step;
    const y = height - ((value - min) / (max - min)) * height;
    path += `${drawing ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)} `;
    drawing = true;
  });
  return path.trim();
}

/** Close a line path down to the baseline so it can be filled. */
export function areaPath(line: string, width: number, height: number): string {
  if (!line) return "";
  const start = line.slice(1, line.indexOf(","));
  return `${line} L${width},${height} L${start},${height} Z`;
}

export function lastValue(series: Series): number | null {
  for (let index = series.length - 1; index >= 0; index -= 1) {
    const value = series[index];
    if (value !== null && value !== undefined) return value;
  }
  return null;
}
