/** Robot vacuums: their state, controls and the entities around them. */
import { attr, deviceEntities, deviceName, domainOf, friendlyName, isAvailable, shortName } from "./entities";
import type { HassEntity, HomeAssistant } from "./types";

export type VacuumActivity = "cleaning" | "paused" | "returning" | "docked" | "idle" | "error" | "offline";

export interface Room {
  name: string;
  button: string;
}

export interface Vacuum {
  entity: HassEntity;
  name: string;
  activity: VacuumActivity;
  battery?: number;
  charging: boolean;
  emptyingBin: boolean;
  error?: string;
  warning: boolean;
  fanSpeed?: string;
  fanSpeeds: string[];
  cleanMode?: HassEntity;
  rooms: Room[];
  floorPlan?: HassEntity;
  wifi?: number;
}

const ACTIVITIES = new Set<VacuumActivity>(["cleaning", "paused", "returning", "docked", "idle", "error"]);

const LABELS: Record<VacuumActivity, string> = {
  cleaning: "Cleaning",
  paused: "Paused",
  returning: "Heading home",
  docked: "On the dock",
  idle: "Stopped",
  error: "Needs help",
  offline: "Offline",
};

export function activityLabel(activity: VacuumActivity): string {
  return LABELS[activity];
}

export function activityOf(entity: HassEntity): VacuumActivity {
  if (!isAvailable(entity)) return "offline";
  return ACTIVITIES.has(entity.state as VacuumActivity) ? (entity.state as VacuumActivity) : "idle";
}

/** "Stretty Sweeper Clean Kitchen" → "Kitchen". */
export function roomName(button: HassEntity, device: string): string {
  const name = shortName(friendlyName(button), device);
  return name.replace(/^clean\s+/i, "").trim() || name;
}

function isOn(entity: HassEntity | undefined): boolean {
  return entity?.state === "on";
}

function bySuffix(entities: HassEntity[], domain: string, suffix: string): HassEntity | undefined {
  return entities.find((e) => domainOf(e.entity_id) === domain && e.entity_id.endsWith(suffix));
}

export function readVacuum(hass: HomeAssistant, entity: HassEntity): Vacuum {
  const deviceId = hass.entities[entity.entity_id]?.device_id;
  const related = deviceId ? deviceEntities(hass, deviceId) : [];
  const name = deviceId ? deviceName(hass, deviceId) : friendlyName(entity);
  const errorText = attr<string>(entity, "error_text");
  const errorCode = attr<number>(entity, "error_code");
  const batteryEntity = related.find((e) => domainOf(e.entity_id) === "sensor" && attr(e, "device_class") === "battery");
  const battery = attr<number>(entity, "battery_level") ?? (isAvailable(batteryEntity) ? Number(batteryEntity.state) : undefined);
  const wifi = bySuffix(related, "sensor", "_wifi_signal") ?? bySuffix(related, "sensor", "_rssi");
  const rooms = related
    .filter((e) => domainOf(e.entity_id) === "button" && /_clean_/.test(e.entity_id))
    .map((button) => ({ name: roomName(button, name), button: button.entity_id }))
    .sort((a, b) => a.name.localeCompare(b.name));
  return {
    entity,
    name,
    activity: activityOf(entity),
    battery: Number.isFinite(battery) ? battery : undefined,
    charging: attr<boolean>(entity, "is_charging") ?? isOn(bySuffix(related, "binary_sensor", "_charging")),
    emptyingBin: attr<boolean>(entity, "is_evacuating") ?? isOn(bySuffix(related, "binary_sensor", "_emptying_bin")),
    error: errorCode && errorText && errorText !== "No error" ? errorText : undefined,
    warning: isOn(bySuffix(related, "binary_sensor", "_warning")),
    fanSpeed: attr<string>(entity, "fan_speed"),
    fanSpeeds: attr<string[]>(entity, "fan_speed_list") ?? [],
    cleanMode: bySuffix(related, "select", "_clean_mode"),
    rooms,
    floorPlan: related.find((e) => domainOf(e.entity_id) === "image"),
    wifi: isAvailable(wifi) ? Number(wifi.state) : undefined,
  };
}

/** Every robot vacuum Home Assistant knows about. */
export function findVacuums(hass: HomeAssistant): Vacuum[] {
  return Object.values(hass.states)
    .filter((entity): entity is HassEntity => entity !== undefined && domainOf(entity.entity_id) === "vacuum")
    .sort((a, b) => a.entity_id.localeCompare(b.entity_id))
    .map((entity) => readVacuum(hass, entity));
}

/** Wi-Fi strength in words from an RSSI in dBm. */
export function signalLabel(rssi: number): string {
  if (rssi >= -55) return "Strong";
  if (rssi >= -67) return "Good";
  if (rssi >= -75) return "Fair";
  return "Weak";
}
