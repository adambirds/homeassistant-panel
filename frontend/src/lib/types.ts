/** The parts of Home Assistant's frontend `hass` object the panel uses. */

export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, unknown>;
  last_changed: string;
  last_updated: string;
}

export interface HassArea {
  area_id: string;
  name: string;
  floor_id?: string | null;
  temperature_entity_id?: string | null;
  humidity_entity_id?: string | null;
}

export interface HassFloor {
  floor_id: string;
  name: string;
  level?: number | null;
}

export interface HassEntityEntry {
  entity_id: string;
  area_id?: string | null;
  device_id?: string | null;
  /** The integration that provides the entity, e.g. "home_connect". */
  platform?: string;
  hidden?: boolean;
  entity_category?: string | null;
}

export interface HassDevice {
  id: string;
  area_id?: string | null;
  name?: string | null;
  name_by_user?: string | null;
  manufacturer?: string | null;
  model?: string | null;
}

export type Unsubscribe = () => Promise<void> | void;

export interface HassConnection {
  subscribeMessage<T>(
    callback: (message: T) => void,
    message: Record<string, unknown>,
  ): Promise<Unsubscribe>;
}

export interface ServiceTarget {
  entity_id?: string | string[];
  area_id?: string | string[];
}

export interface HomeAssistant {
  states: Record<string, HassEntity | undefined>;
  areas: Record<string, HassArea | undefined>;
  floors: Record<string, HassFloor | undefined>;
  entities: Record<string, HassEntityEntry | undefined>;
  devices: Record<string, HassDevice | undefined>;
  user?: { name: string; is_admin?: boolean };
  config: { latitude: number; longitude: number; time_zone: string };
  connection: HassConnection;
  callWS<T>(message: Record<string, unknown>): Promise<T>;
  callApi<T>(method: "GET" | "POST", path: string, data?: Record<string, unknown>): Promise<T>;
  callService(
    domain: string,
    service: string,
    data?: Record<string, unknown>,
    target?: ServiceTarget,
  ): Promise<unknown>;
  hassUrl(path?: string): string;
  formatEntityState?(entity: HassEntity, state?: string): string;
}

/** Settings from the integration's options (home_panel/config). */
export interface PanelConfig {
  weather_entity: string | null;
  outdoor_temperature_entity: string | null;
  camera_entity: string | null;
  doorbell_entity: string | null;
  motion_entity: string | null;
  pet_camera_entity: string | null;
  heater_entities: string[];
  control_entities: string[];
  status_entities: string[];
  calendar_entities: string[];
  media_servers: MediaServerInfo[];
}

export type MediaKind = "sonarr" | "radarr" | "qbittorrent";

export interface MediaServerInfo {
  id: string;
  name: string;
  kind: MediaKind;
  role: "active" | "archive";
  /** The server's own web page, if it has one the browser can open. */
  web_url?: string | null;
}

export interface MediaRelease {
  title: string;
  subtitle: string;
  date: string;
  release: string;
  has_file: boolean;
  poster: string | null;
}

/** A recent grab or import from Sonarr or Radarr's history. */
export interface MediaRecent {
  title: string;
  subtitle: string;
  event: "grabbed" | "imported";
  date: string;
  poster: string | null;
}

export interface MediaDownload {
  title: string;
  detail: string;
  progress: number;
  size: number;
  status: string;
  eta?: string | null;
  speed?: number;
  eta_seconds?: number | null;
}

export interface MediaLibrary {
  titles: number;
  files: number;
  size: number;
  storage: { path: string; free: number; total: number }[];
}

export interface MediaServerSummary extends MediaServerInfo {
  ok: boolean;
  error: string | null;
  upcoming?: MediaRelease[];
  queue?: MediaDownload[];
  recent?: MediaRecent[];
  library?: MediaLibrary;
  transfer?: { download_speed: number; upload_speed: number };
}

export interface CalendarEvent {
  summary: string;
  start: { dateTime?: string; date?: string };
  end: { dateTime?: string; date?: string };
  location?: string | null;
  description?: string | null;
}

export interface RadarFrame {
  time: number;
  tile_url: string;
}

export interface Radar {
  frames: RadarFrame[];
  max_zoom: number;
  attribution: string;
}

export interface NowcastStep {
  time: string;
  precipitation: number;
}

export interface Nowcast {
  steps: NowcastStep[];
  summary: string;
  raining_now: boolean;
}

export interface Forecast {
  datetime: string;
  condition?: string;
  temperature?: number;
  templow?: number;
  precipitation?: number;
  precipitation_probability?: number;
  wind_speed?: number;
}

export type CheckStatus = "up" | "down" | "pending";

export interface ServerCheck {
  id: string;
  name: string;
  kind: "ping" | "tcp" | "http";
  target: string;
  group: string;
  status: CheckStatus;
  latency_ms: number | null;
  detail: string;
  /** Epoch seconds the check last changed between up and down. */
  since: number | null;
  checked: number | null;
  uptime: number | null;
  samples: number;
  /** Recent latencies, oldest first; null where the check failed. */
  history: (number | null)[];
}

export interface HostContainer {
  name: string;
  memory: number | null;
  cpu: number | null;
}

export interface HostSummary {
  host: string;
  reporting: boolean;
  cpu: number | null;
  cores: number;
  memory: number | null;
  memory_total: number | null;
  disk: number | null;
  disk_total: number | null;
  load: number | null;
  uptime: number | null;
  containers: HostContainer[];
  apps: { name: string; up: boolean }[];
}

export interface FiringAlert {
  name: string;
  severity: string;
  area: string;
  application: string;
  host: string;
}

export type Severity = "critical" | "high" | "medium" | "low" | "unknown";

export interface RepoDependencies {
  repository: string;
  branch: string;
  security: Record<Severity, number>;
  upgrades: { major: number; minor: number };
}

export interface EntraCredential {
  app: string;
  name: string;
  kind: string;
  days_left: number;
}

export interface GrafanaSummary {
  hosts: HostSummary[];
  alerts: FiringAlert[];
  dependencies: RepoDependencies[];
  dependencies_checked: number | null;
  credentials: EntraCredential[];
  credentials_checked: number | null;
}

export interface ServersResult {
  checks: ServerCheck[];
  grafana_configured: boolean;
  grafana: GrafanaSummary | null;
  grafana_error: string | null;
  /** The Grafana stack was asleep and is starting up: not a fault. */
  grafana_waking?: boolean;
}
