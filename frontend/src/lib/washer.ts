/**
 * Samsung washer controls over SmartThings.
 *
 * HA's SmartThings entities miss the wash cycle and Delay End, so the panel
 * reads the washer's full SmartThings status through the home_panel backend
 * (`home_panel/appliance/status`) and sends commands through it
 * (`home_panel/appliance/command`). Everything here is pure so it can be tested.
 */
import type { HomeAssistant } from "./types";

/** {capability: {attribute: value}} for the washer's main component. */
export type WasherStatus = Record<string, Record<string, unknown> | undefined>;

export interface Choice {
  value: string;
  label: string;
}

export interface WasherSetting {
  key: string;
  label: string;
  capability: string;
  command: string;
  value: string | null;
  choices: Choice[];
}

export interface WasherCommand {
  capability: string;
  command: string;
  arguments: (string | number)[];
}

export interface Washer {
  remote: boolean;
  machine: string;
  /** washerJobState: wash, rinse, spin, finish, none… */
  job: string;
  cycle: string | null;
  cycles: Choice[];
  settings: WasherSetting[];
  bubbleSoak: boolean | null;
  delaySupported: boolean;
  /** Minutes until a set Delay End finishes, when one is counting down. */
  delayRemaining: number | null;
  /** Shortest Delay End the current cycle allows, in minutes. */
  delayMinimum: number;
  samsungStart: boolean;
}

export const MAX_DELAY_MINUTES = 24 * 60;

/**
 * Samsung cycle names by reference table. The API only returns codes; these
 * come from UK/EU front loaders. Unknown codes are shown as their code.
 */
const CYCLE_NAMES: Record<string, Record<string, string>> = {
  table_00: {
    "5B": "Cotton",
    "5C": "Synthetics",
    "5D": "Daily Wash",
    "5E": "Spin",
    "5F": "Rinse+Spin",
    "60": "Eco Drum Clean",
    "61": "Air Refresh",
    "63": "Drying",
    "66": "15' Quick Wash",
    BA: "Drain/Spin",
    D0: "Cotton",
    D1: "eCotton",
    D2: "Synthetics",
    D3: "Delicates",
    D4: "Rinse+Spin",
    D5: "Eco Drum Clean",
    D6: "Bedding",
    D7: "Outdoor",
    D8: "Wool",
    D9: "Dark Garment",
    DA: "Super Eco Wash",
    DB: "Super Speed",
    DC: "15' Quick Wash",
  },
  table_02: {
    "02": "Powerbubble+",
    "0F": "Clean Wash",
    "10": "Spin for Dry",
    "11": "Thin Bedding",
    "14": "Undergarment",
    "16": "Blouses",
    "18": "Soft Bubble",
    "19": "AI Optimal Wash",
    "1A": "Shirts",
    "1B": "Cotton",
    "1C": "Eco 40-60",
    "1D": "Super Speed",
    "1E": "15' Quick Wash",
    "1F": "Intense Cold",
    "20": "Hygiene Steam",
    "21": "Colours",
    "22": "Wool",
    "23": "Outdoor",
    "24": "Bedding",
    "25": "Synthetics",
    "26": "Delicates",
    "27": "Rinse+Spin",
    "28": "Drain/Spin",
    "29": "Drum Clean+",
    "2A": "Denim",
    "2B": "AI Wash",
    "2C": "Stain Away",
    "2D": "Silent Wash",
    "2E": "Baby Care",
    "2F": "Activewear",
    "30": "Cloudy Day",
    "31": "Sportswear",
    "32": "Shirts",
    "33": "Towels",
    "34": "Daily Wash",
    "35": "eCotton",
    "36": "Wash+Dry",
    "37": "Air Wash",
    "38": "Cotton Dry",
    "39": "Synthetics Dry",
    "3A": "Drum Clean",
    "3E": "Bubble Wash+",
    "3F": "Deep Softener",
    "66": "Denim",
    "8F": "Intense Cold",
    "96": "Less Microfibre",
  },
};

/** A Samsung washer seen through HA's SmartThings integration. */
export function isSamsungWasher(hass: HomeAssistant, deviceId: string): boolean {
  const device = hass.devices[deviceId];
  return (device?.manufacturer ?? "").startsWith("Samsung") && (device?.model ?? "").startsWith("DA_WM");
}

function attribute(status: WasherStatus, capability: string, name: string): unknown {
  return status[capability]?.[name];
}

function text(value: unknown): string | null {
  if (typeof value === "string") return value;
  if (typeof value === "number") return String(value);
  return null;
}

function texts(value: unknown): string[] {
  return Array.isArray(value) ? value.map(text).filter((v): v is string => v !== null) : [];
}

function minutes(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (value && typeof value === "object" && "value" in value) return minutes((value as { value: unknown }).value);
  if (typeof value === "string" && value.trim() !== "" && Number.isFinite(Number(value))) return Number(value);
  return null;
}

/** "Table_02_Course_1b", "Course_1B", "1b" -> "Course_1B". */
export function normaliseCycle(raw: unknown): string | null {
  const value = text(raw)?.trim();
  if (!value) return null;
  const match = /(?:course_)?([0-9a-z]+)$/i.exec(value);
  return match?.[1] ? `Course_${match[1].toUpperCase()}` : null;
}

/** "Table_02" or {id: "Table_02"} -> "table_02". */
function tableId(status: WasherStatus, cycle: unknown): string {
  const ref =
    attribute(status, "custom.supportedOptions", "referenceTable") ??
    attribute(status, "samsungce.washerCycle", "referenceTable");
  const id = text(ref && typeof ref === "object" && "id" in ref ? (ref as { id: unknown }).id : ref);
  const fromCycle = /^(table_\d+)_/i.exec(text(cycle) ?? "")?.[1];
  return (id ?? fromCycle ?? "").toLowerCase();
}

/** Pick the table that names every code when the washer doesn't say. */
function inferTable(codes: string[]): string {
  const short = codes.map((code) => code.replace("Course_", ""));
  const fits = Object.keys(CYCLE_NAMES).filter((table) => short.every((code) => code in (CYCLE_NAMES[table] ?? {})));
  return fits.length === 1 ? (fits[0] ?? "") : "";
}

export function cycleName(code: string, table: string): string {
  const short = code.replace("Course_", "");
  return CYCLE_NAMES[table]?.[short] ?? `Cycle ${short}`;
}

function cycleCodes(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  const codes: string[] = [];
  for (const item of value) {
    const raw = item && typeof item === "object" && "cycle" in item ? (item as { cycle: unknown }).cycle : item;
    const code = normaliseCycle(raw);
    if (code && !codes.includes(code)) codes.push(code);
  }
  return codes;
}

/** "extraLight" -> "Extra light". */
export function humanise(value: string): string {
  const words = value.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/_/g, " ").toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

function spinLabel(value: string): string {
  return /^\d+$/.test(value) ? `${value} rpm` : humanise(value);
}

function temperatureLabel(value: string): string {
  return /^\d+$/.test(value) ? `${value}°C` : humanise(value);
}

function rinseLabel(value: string): string {
  return /^\d+$/.test(value) ? `${value} ${value === "1" ? "rinse" : "rinses"}` : humanise(value);
}

const SETTINGS: {
  key: string;
  label: string;
  capability: string;
  attribute: string;
  supported: string;
  command: string;
  format: (value: string) => string;
}[] = [
  {
    key: "temperature",
    label: "Temperature",
    capability: "custom.washerWaterTemperature",
    attribute: "washerWaterTemperature",
    supported: "supportedWasherWaterTemperature",
    command: "setWasherWaterTemperature",
    format: temperatureLabel,
  },
  {
    key: "spin",
    label: "Spin",
    capability: "custom.washerSpinLevel",
    attribute: "washerSpinLevel",
    supported: "supportedWasherSpinLevel",
    command: "setWasherSpinLevel",
    format: spinLabel,
  },
  {
    key: "rinse",
    label: "Rinses",
    capability: "custom.washerRinseCycles",
    attribute: "washerRinseCycles",
    supported: "supportedWasherRinseCycles",
    command: "setWasherRinseCycles",
    format: rinseLabel,
  },
  {
    key: "soil",
    label: "Soil level",
    capability: "custom.washerSoilLevel",
    attribute: "washerSoilLevel",
    supported: "supportedWasherSoilLevel",
    command: "setWasherSoilLevel",
    format: humanise,
  },
  {
    key: "detergent",
    label: "Detergent",
    capability: "samsungce.autoDispenseDetergent",
    attribute: "amount",
    supported: "supportedAmount",
    command: "setAmount",
    format: humanise,
  },
];

export function readWasher(status: WasherStatus): Washer {
  const rawCycle = attribute(status, "samsungce.washerCycle", "washerCycle");
  const codes = cycleCodes(attribute(status, "samsungce.washerCycle", "supportedCycles"));
  const cycle = normaliseCycle(rawCycle);
  if (cycle && !codes.includes(cycle)) codes.unshift(cycle);
  const table = tableId(status, rawCycle) || inferTable(codes);
  const settings: WasherSetting[] = [];
  for (const spec of SETTINGS) {
    const supported = texts(attribute(status, spec.capability, spec.supported));
    if (!status[spec.capability] || supported.length === 0) continue;
    settings.push({
      key: spec.key,
      label: spec.label,
      capability: spec.capability,
      command: spec.command,
      value: text(attribute(status, spec.capability, spec.attribute)),
      choices: supported.map((value) => ({ value, label: spec.format(value) })),
    });
  }
  const soak = text(attribute(status, "samsungce.washerBubbleSoak", "status"));
  const remaining = minutes(attribute(status, "samsungce.washerDelayEnd", "remainingTime"));
  return {
    remote: text(attribute(status, "remoteControlStatus", "remoteControlEnabled")) === "true",
    machine: text(attribute(status, "washerOperatingState", "machineState")) ?? "",
    job: text(attribute(status, "washerOperatingState", "washerJobState")) ?? "",
    cycle,
    cycles: codes.map((code) => ({ value: code, label: cycleName(code, table) })),
    settings,
    bubbleSoak: soak === null ? null : soak === "on",
    delaySupported: Boolean(status["samsungce.washerDelayEnd"]),
    delayRemaining: remaining !== null && remaining > 0 ? remaining : null,
    delayMinimum: minutes(attribute(status, "samsungce.washerDelayEnd", "minimumReservableTime")) ?? 0,
    samsungStart: Boolean(status["samsungce.washerOperatingState"]),
  };
}

/**
 * Whether the washer is stopped, running or paused. SmartThings can leave the
 * machine state on "run" once the job has reached "finish", so a finished job
 * counts as stopped.
 */
export function washerPhase(washer: Washer): "stopped" | "running" | "paused" {
  if (washer.job === "finish") return "stopped";
  if (washer.machine === "run") return "running";
  if (washer.machine === "pause") return "paused";
  return "stopped";
}

/**
 * Minutes from now until the next "HH:MM", rounded down to Samsung's
 * 5-minute steps so the wash never finishes later than asked.
 */
export function delayMinutes(finish: string, now: Date): number | null {
  const match = /^(\d{1,2}):(\d{2})$/.exec(finish);
  if (!match) return null;
  const target = new Date(now);
  target.setHours(Number(match[1]), Number(match[2]), 0, 0);
  if (target <= now) target.setDate(target.getDate() + 1);
  return Math.floor((target.getTime() - now.getTime()) / 300_000) * 5;
}

/** Why a Delay End can't be used, or null when it can. */
export function delayProblem(minutesAhead: number, washer: Washer): string | null {
  const minimum = Math.max(washer.delayMinimum, 5);
  if (minutesAhead < minimum) return `Too soon: this cycle needs at least ${duration(minimum)}`;
  if (minutesAhead > MAX_DELAY_MINUTES) return "Delay End only reaches 24 hours ahead";
  return null;
}

export function duration(total: number): string {
  const hours = Math.floor(total / 60);
  const mins = total % 60;
  if (hours === 0) return `${mins} min`;
  return mins === 0 ? `${hours} h` : `${hours} h ${mins} min`;
}

/** The commands that start a wash, optionally finishing `delay` minutes from now. */
export function startCommands(washer: Washer, delay: number | null): WasherCommand[] {
  const commands: WasherCommand[] = [];
  if (delay !== null) {
    commands.push({ capability: "samsungce.washerDelayEnd", command: "setDelayTime", arguments: [delay] });
  }
  commands.push(
    washer.samsungStart || delay !== null
      ? { capability: "samsungce.washerOperatingState", command: "start", arguments: [] }
      : { capability: "washerOperatingState", command: "setMachineState", arguments: ["run"] },
  );
  return commands;
}

export function machineCommand(state: "run" | "pause" | "stop"): WasherCommand {
  return { capability: "washerOperatingState", command: "setMachineState", arguments: [state] };
}

export function cycleCommand(code: string): WasherCommand {
  return { capability: "samsungce.washerCycle", command: "setWasherCycle", arguments: [code] };
}

export function settingCommand(setting: WasherSetting, value: string): WasherCommand {
  return { capability: setting.capability, command: setting.command, arguments: [value] };
}

export function bubbleSoakCommand(on: boolean): WasherCommand {
  return { capability: "samsungce.washerBubbleSoak", command: on ? "on" : "off", arguments: [] };
}
