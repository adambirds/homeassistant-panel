/** Daily energy use from Home Assistant's long-term statistics. */
import { attr, domainOf } from "./entities";
import type { HomeAssistant } from "./types";

export interface StatisticRow {
  start: number;
  change?: number | null;
}

export type StatisticsResponse = Record<string, StatisticRow[] | undefined>;

export interface EnergyDay {
  start: Date;
  total: number;
  bySensor: Record<string, number>;
}

/** Energy sensors that keep long-term statistics (running totals). */
export function energySensors(hass: HomeAssistant): string[] {
  return Object.values(hass.states)
    .filter(
      (entity) =>
        entity !== undefined &&
        domainOf(entity.entity_id) === "sensor" &&
        attr<string>(entity, "device_class") === "energy" &&
        attr<string>(entity, "state_class")?.startsWith("total") === true &&
        // Calculated "saved" and "difference" sensors would count use twice.
        !/_saved$|_difference$|_power_energy$/.test(entity.entity_id),
    )
    .map((entity) => entity?.entity_id ?? "")
    .sort();
}

/** Combine per-sensor daily changes into one row per day, oldest first. */
export function dailyEnergy(response: StatisticsResponse): EnergyDay[] {
  const days = new Map<number, EnergyDay>();
  for (const [sensor, rows] of Object.entries(response)) {
    for (const row of rows ?? []) {
      const change = Math.max(0, row.change ?? 0);
      const day = days.get(row.start) ?? { start: new Date(row.start), total: 0, bySensor: {} };
      day.total += change;
      day.bySensor[sensor] = (day.bySensor[sensor] ?? 0) + change;
      days.set(row.start, day);
    }
  }
  return [...days.values()].sort((a, b) => a.start.getTime() - b.start.getTime());
}

/** Total per sensor across all days, highest first. */
export function totalsBySensor(days: EnergyDay[]): [string, number][] {
  const totals = new Map<string, number>();
  for (const day of days) {
    for (const [sensor, value] of Object.entries(day.bySensor)) {
      totals.set(sensor, (totals.get(sensor) ?? 0) + value);
    }
  }
  return [...totals.entries()].sort((a, b) => b[1] - a[1]);
}
