/**
 * Cars from the Kia Uvo / Hyundai Bluelink integration (kia_uvo).
 *
 * Each car is a device whose entities come from the kia_uvo platform. Its
 * entity ids all start with the car's name ("tucson_odometer"), so the parts
 * are found by suffix. Petrol, hybrid and EV cars all get the EV entities,
 * so the page leaves those out rather than showing zeros.
 */
import { attr, deviceEntities, deviceName, findBySuffix, isAvailable } from "./entities";
import type { HassEntity, HomeAssistant } from "./types";

export const KM_PER_MILE = 1.609344;

/** A part of the car the diagram can point at. */
export type Spot =
  | "bonnet"
  | "boot"
  | "door_fl"
  | "door_fr"
  | "door_rl"
  | "door_rr"
  | "window_fl"
  | "window_fr"
  | "window_rl"
  | "window_rr"
  | "tyre_fl"
  | "tyre_fr"
  | "tyre_rl"
  | "tyre_rr"
  | "lamp_fl"
  | "lamp_fr"
  | "lamp_rl"
  | "lamp_rr";

/** An opening on the car: a door, window, the boot or the bonnet. */
export interface Opening {
  label: string;
  entity: HassEntity;
  spot: Spot;
}

/** A warning the car reports, and the part it's about when there is one. */
export interface CarWarning {
  label: string;
  entity: HassEntity;
  spot?: Spot;
}

/** Something for the car diagram to point out. */
export interface Callout {
  spot: Spot;
  label: string;
  /** "open" is amber (a door left open), "fault" is red (a warning). */
  kind: "open" | "fault";
}

/** One line of the diagnostics table. */
export interface DiagnosticRow {
  label: string;
  /** What the car reports, e.g. "34 psi" or "96 %"; null when it reports nothing. */
  reading: string | null;
  status: "ok" | "warn" | "unknown";
  /** Wording for the status, e.g. "OK", "Low", "Fault". */
  statusText: string;
  /** The entity to open for more detail. */
  entityId?: string;
}

export interface DiagnosticGroup {
  title: string;
  rows: DiagnosticRow[];
}

export interface Car {
  deviceId: string;
  name: string;
  lock?: HassEntity;
  engine?: HassEntity;
  location?: HassEntity;
  locationUpdated?: HassEntity;
  fuel?: HassEntity;
  fuelLow?: HassEntity;
  range?: HassEntity;
  odometer?: HassEntity;
  battery12v?: HassEntity;
  driveMode?: HassEntity;
  economyTotal?: HassEntity;
  economyRefuel?: HassEntity;
  economyDrive?: HassEntity;
  refresh?: HassEntity;
  closeWindows?: HassEntity;
  updatedAt?: HassEntity;
  openings: Opening[];
  warnings: CarWarning[];
  diagnostics: DiagnosticGroup[];
}

// Left and right are the car's own sides, so in a right-hand-drive car the
// driver sits on the right.
const OPENINGS: [string, string, Spot][] = [
  ["_front_left_door", "Front left door", "door_fl"],
  ["_front_right_door", "Front right door", "door_fr"],
  ["_back_left_door", "Rear left door", "door_rl"],
  ["_back_right_door", "Rear right door", "door_rr"],
  ["_trunk", "Boot", "boot"],
  ["_hood", "Bonnet", "bonnet"],
  ["_front_left_window", "Front left window", "window_fl"],
  ["_front_right_window", "Front right window", "window_fr"],
  ["_back_left_window", "Rear left window", "window_rl"],
  ["_back_right_window", "Rear right window", "window_rr"],
];

const WARNINGS: [string, string, Spot?][] = [
  ["_fuel_low_level", "Fuel is low"],
  ["_washer_fluid_warning", "Washer fluid is low", "bonnet"],
  ["_oil_level_warning", "Oil level is low", "bonnet"],
  ["_brake_fluid_warning", "Brake fluid is low", "bonnet"],
  ["_12v_battery_fault", "12V battery fault"],
  ["_auto_cut_battery_pre_warning", "12V battery is running down"],
  ["_smart_key_battery_warning", "Key fob battery is low"],
  ["_tire_pressure_front_left", "Front left tyre pressure", "tyre_fl"],
  ["_tire_pressure_front_right", "Front right tyre pressure", "tyre_fr"],
  ["_tire_pressure_rear_left", "Rear left tyre pressure", "tyre_rl"],
  ["_tire_pressure_rear_right", "Rear right tyre pressure", "tyre_rr"],
  ["_tire_pressure_all", "Tyre pressure warning"],
  ["_front_left_lamp_fault", "Front left lamp fault", "lamp_fl"],
  ["_front_right_lamp_fault", "Front right lamp fault", "lamp_fr"],
  ["_headlamp_left_high_fault", "Left main beam fault", "lamp_fl"],
  ["_headlamp_right_high_fault", "Right main beam fault", "lamp_fr"],
  ["_rear_left_lamp_fault", "Rear left lamp fault", "lamp_rl"],
  ["_rear_right_lamp_fault", "Rear right lamp fault", "lamp_rr"],
];

/** Whether an entity belongs to a car (kia_uvo), not to the home. */
export function isCarEntity(hass: HomeAssistant, entityId: string): boolean {
  return hass.entities[entityId]?.platform === "kia_uvo";
}

/** Every car the kia_uvo integration has set up. */
export function readCars(hass: HomeAssistant): Car[] {
  const deviceIds = new Set<string>();
  for (const entry of Object.values(hass.entities)) {
    if (entry?.platform === "kia_uvo" && entry.device_id) deviceIds.add(entry.device_id);
  }
  const cars: Car[] = [];
  for (const deviceId of deviceIds) {
    const entities = deviceEntities(hass, deviceId).filter(
      (entity) => hass.entities[entity.entity_id]?.platform === "kia_uvo",
    );
    const find = (domain: string, ...suffixes: string[]) => findBySuffix(entities, domain, suffixes);
    const sensor = (...suffixes: string[]) => find("sensor", ...suffixes);
    const flag = (...suffixes: string[]) => find("binary_sensor", ...suffixes);
    const openings: Opening[] = [];
    for (const [suffix, label, spot] of OPENINGS) {
      const entity = flag(suffix);
      if (entity) openings.push({ label, entity, spot });
    }
    const warnings: CarWarning[] = [];
    for (const [suffix, label, spot] of WARNINGS) {
      const entity = flag(suffix);
      if (entity) warnings.push(spot ? { label, entity, spot } : { label, entity });
    }
    const diagnostics = buildDiagnostics(find);
    cars.push({
      deviceId,
      name: deviceName(hass, deviceId),
      lock: find("lock", "_door_lock"),
      engine: flag("_engine"),
      location: find("device_tracker", "_location"),
      locationUpdated: sensor("_location_last_updated"),
      fuel: sensor("_fuel_level"),
      fuelLow: flag("_fuel_low_level"),
      range: sensor("_total_driving_range", "_fuel_driving_range"),
      odometer: sensor("_odometer"),
      battery12v: sensor("_car_battery_level"),
      driveMode: sensor("_drive_mode"),
      economyTotal: sensor("_average_fuel_economy_accumulated"),
      economyRefuel: sensor("_average_fuel_economy_after_refuel"),
      economyDrive: sensor("_average_fuel_economy_drive"),
      refresh: find("button", "_force_refresh"),
      closeWindows: find("button", "_close_all_windows"),
      updatedAt: sensor("_last_updated_at"),
      openings,
      warnings,
      diagnostics,
    });
  }
  return cars.sort((a, b) => a.name.localeCompare(b.name));
}

const PSI_PER_UNIT: Record<string, number> = { kPa: 0.1450377, bar: 14.50377, psi: 1 };

/** A tyre pressure sensor in psi, as the UK quotes it. */
export function psi(entity: HassEntity | undefined): number | null {
  const reading = value(entity);
  const scale = PSI_PER_UNIT[attr<string>(entity, "unit_of_measurement") ?? ""];
  return reading === null || scale === undefined ? null : reading * scale;
}

type Finder = (domain: string, ...suffixes: string[]) => HassEntity | undefined;

/**
 * A row for a warning light: "OK" while it's off, the problem wording while
 * it's on, and "Not reported" when the car doesn't send it.
 */
function warningRow(label: string, entity: HassEntity | undefined, problem: string, reading: string | null = null): DiagnosticRow | null {
  if (!entity) return null;
  const known = isAvailable(entity);
  const on = entity.state === "on";
  return {
    label,
    reading,
    status: !known ? "unknown" : on ? "warn" : "ok",
    statusText: !known ? "Not reported" : on ? problem : "OK",
    entityId: entity.entity_id,
  };
}

function buildDiagnostics(find: Finder): DiagnosticGroup[] {
  const flag = (suffix: string) => find("binary_sensor", suffix);
  const sensor = (suffix: string) => find("sensor", suffix);
  const keep = (rows: (DiagnosticRow | null)[]) => rows.filter((row): row is DiagnosticRow => row !== null);

  const tyres = keep(
    (
      [
        ["Front left", "_front_left"],
        ["Front right", "_front_right"],
        ["Rear left", "_rear_left"],
        ["Rear right", "_rear_right"],
      ] as const
    ).map(([label, side]) => {
      const pressure = psi(sensor(`_tire_pressure${side}`));
      const reading = pressure === null ? null : `${Math.round(pressure)} psi`;
      return warningRow(label, flag(`_tire_pressure${side}`), "Pressure low", reading);
    }),
  );

  const fluids = keep([
    warningRow("Engine oil", flag("_oil_level_warning"), "Low"),
    warningRow("Brake fluid", flag("_brake_fluid_warning"), "Low"),
    warningRow("Washer fluid", flag("_washer_fluid_warning"), "Low"),
  ]);

  const fuel = value(sensor("_fuel_level"));
  const fuelRows = keep([warningRow("Fuel", flag("_fuel_low_level"), "Low", fuel === null ? null : `${Math.round(fuel)} %`)]);

  const battery = sensor("_car_battery_level");
  const level = value(battery);
  const electrical = keep([
    battery
      ? {
          label: "12V battery charge",
          reading: level === null ? null : `${Math.round(level)} %`,
          status: level === null ? "unknown" : level < 50 ? "warn" : "ok",
          statusText: level === null ? "Not reported" : level < 50 ? "Low" : "OK",
          entityId: battery.entity_id,
        }
      : null,
    warningRow("12V battery health", flag("_12v_battery_fault"), "Fault"),
    warningRow("Battery saver", flag("_auto_cut_battery_pre_warning"), "About to cut power"),
    warningRow("Key fob battery", flag("_smart_key_battery_warning"), "Low"),
  ]);

  const lights = keep([
    warningRow("Front left lamp", flag("_front_left_lamp_fault"), "Fault"),
    warningRow("Front right lamp", flag("_front_right_lamp_fault"), "Fault"),
    warningRow("Left main beam", flag("_headlamp_left_high_fault"), "Fault"),
    warningRow("Right main beam", flag("_headlamp_right_high_fault"), "Fault"),
    warningRow("Rear left lamp", flag("_rear_left_lamp_fault"), "Fault"),
    warningRow("Rear right lamp", flag("_rear_right_lamp_fault"), "Fault"),
  ]);

  return [
    { title: "Tyres", rows: tyres },
    { title: "Fluids", rows: [...fuelRows, ...fluids] },
    { title: "Electrical", rows: electrical },
    { title: "Lights", rows: lights },
  ].filter((group) => group.rows.length > 0);
}

/** A number from an entity's state, or null when it has none. */
export function value(entity: HassEntity | undefined): number | null {
  if (!isAvailable(entity)) return null;
  const parsed = Number.parseFloat(entity.state);
  return Number.isFinite(parsed) ? parsed : null;
}

/** A distance sensor in miles, whatever unit it reports. */
export function miles(entity: HassEntity | undefined): number | null {
  const reading = value(entity);
  if (reading === null) return null;
  const unit = attr<string>(entity, "unit_of_measurement");
  if (unit === "km") return reading / KM_PER_MILE;
  if (unit === "m") return reading / (KM_PER_MILE * 1000);
  return reading;
}

/** Openings that are open right now. */
export function openNow(car: Car): Opening[] {
  return car.openings.filter((opening) => opening.entity.state === "on");
}

/**
 * Warnings the car reports right now. The general tyre pressure warning is
 * left out when a particular tyre already has one.
 */
export function activeWarnings(car: Car): CarWarning[] {
  const active = car.warnings.filter((warning) => warning.entity.state === "on");
  const tyre = active.some((warning) => warning.spot?.startsWith("tyre_"));
  return active.filter((warning) => !(tyre && warning.entity.entity_id.endsWith("_tire_pressure_all")));
}

/** Lock state as the car reports it: "locked", "unlocked" or "unknown". */
export function lockState(car: Car): "locked" | "unlocked" | "unknown" {
  const state = car.lock?.state;
  return state === "locked" || state === "unlocked" ? state : "unknown";
}

/** Distance in miles between two points (haversine). */
export function distanceMiles(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const rad = Math.PI / 180;
  const dLat = (lat2 - lat1) * rad;
  const dLon = (lon2 - lon1) * rad;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(dLon / 2) ** 2;
  return (2 * 6371 * Math.asin(Math.sqrt(a))) / KM_PER_MILE;
}

export interface Whereabouts {
  latitude: number;
  longitude: number;
  /** "Home", a zone's name, or null when the car is in no zone. */
  zone: string | null;
  /** Miles from home. */
  fromHome: number;
}

/** Where the car is, from its tracker. */
export function whereabouts(hass: HomeAssistant, car: Car): Whereabouts | null {
  const tracker = car.location;
  const latitude = attr<number>(tracker, "latitude");
  const longitude = attr<number>(tracker, "longitude");
  if (!tracker || typeof latitude !== "number" || typeof longitude !== "number") return null;
  const fromHome = distanceMiles(hass.config.latitude, hass.config.longitude, latitude, longitude);
  // A tracker's state is "home", "not_home" or the name of the zone it's in.
  const zone = tracker.state === "home" ? "Home" : ["not_home", "unknown", "unavailable"].includes(tracker.state) ? null : tracker.state;
  return { latitude, longitude, zone, fromHome };
}

/** "At home", "At Work" or "2.4 miles from home". */
export function whereLabel(where: Whereabouts): string {
  if (where.zone === "Home") return "At home";
  if (where.zone) return `At ${where.zone}`;
  if (where.fromHome < 0.1) return "At home";
  return `${where.fromHome < 10 ? where.fromHome.toFixed(1) : Math.round(where.fromHome)} miles from home`;
}

/** Whether there's a car to show. */
export function hasCar(hass: HomeAssistant): boolean {
  return readCars(hass).length > 0;
}

/** What the diagram should point out: open doors and windows, then warnings. */
export function carCallouts(car: Car): Callout[] {
  const callouts: Callout[] = openNow(car).map((opening) => ({ spot: opening.spot, label: `${opening.label} open`, kind: "open" }));
  for (const warning of activeWarnings(car)) {
    if (warning.spot) callouts.push({ spot: warning.spot, label: warning.label, kind: "fault" });
  }
  return callouts;
}
