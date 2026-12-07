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
  hidden?: boolean;
  entity_category?: string | null;
}

export interface HassDevice {
  id: string;
  area_id?: string | null;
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
  user?: { name: string };
  config: { latitude: number; longitude: number; time_zone: string };
  connection: HassConnection;
  callWS<T>(message: Record<string, unknown>): Promise<T>;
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
  heater_entities: string[];
  control_entities: string[];
  status_entities: string[];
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
