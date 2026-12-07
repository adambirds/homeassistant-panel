import type { HassEntity, HomeAssistant } from "../src/lib/types";

export function entity(entity_id: string, state: string, attributes: Record<string, unknown> = {}): HassEntity {
  return { entity_id, state, attributes, last_changed: "", last_updated: "" };
}

/** A minimal `hass` object; tests fill in what they need. */
export function fakeHass(parts: Partial<HomeAssistant> & { stateList?: HassEntity[] } = {}): HomeAssistant {
  const { stateList = [], ...rest } = parts;
  return {
    states: Object.fromEntries(stateList.map((s) => [s.entity_id, s])),
    areas: {},
    floors: {},
    entities: {},
    devices: {},
    config: { latitude: 0, longitude: 0, time_zone: "Europe/London" },
    connection: { subscribeMessage: async () => () => undefined },
    callWS: async <T,>() => ({}) as T,
    callApi: async <T,>() => ({}) as T,
    callService: async () => undefined,
    hassUrl: (path = "") => path,
    ...rest,
  };
}
