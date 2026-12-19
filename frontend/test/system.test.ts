import { describe, expect, it } from "vitest";

import { dailyEnergy, energySensors, totalsBySensor } from "../src/lib/energy";
import { batteries, bitsPerSecond, internet, offlineDevices, pendingUpdates, pingMs } from "../src/lib/system";
import { bitrate } from "../src/lib/format";
import { entity, fakeHass } from "./fixtures";

describe("system", () => {
  const states = [
    entity("sensor.door_battery", "58", { device_class: "battery" }),
    entity("sensor.phone_battery", "9", { device_class: "battery" }),
    entity("sensor.plug_power", "unavailable"),
    entity("switch.plug", "unavailable"),
    entity("sensor.plug_signal", "unavailable"),
    entity("switch.lamp", "on"),
    entity("sensor.lamp_signal", "unavailable"),
    entity("update.core", "on", { friendly_name: "Core" }),
    entity("update.os", "off"),
  ];
  const hass = fakeHass({
    stateList: states,
    entities: {
      "sensor.door_battery": { entity_id: "sensor.door_battery", device_id: "door" },
      "sensor.plug_power": { entity_id: "sensor.plug_power", device_id: "plug" },
      "switch.plug": { entity_id: "switch.plug", device_id: "plug" },
      "sensor.plug_signal": { entity_id: "sensor.plug_signal", device_id: "plug", entity_category: "diagnostic" },
      "switch.lamp": { entity_id: "switch.lamp", device_id: "lamp" },
      "sensor.lamp_signal": { entity_id: "sensor.lamp_signal", device_id: "lamp", entity_category: "diagnostic" },
    },
    devices: {
      door: { id: "door", name: "Front door" },
      plug: { id: "plug", name: "Plug", name_by_user: "Wheelchair plug" },
      lamp: { id: "lamp", name: "Lamp" },
    },
  });

  it("lists batteries lowest first, named by device", () => {
    expect(batteries(hass).map((b) => [b.name, b.level])).toEqual([
      ["sensor.phone_battery", 9],
      ["Front door", 58],
    ]);
  });

  it("finds devices whose main entities are all unavailable", () => {
    expect(offlineDevices(hass).map((d) => d.name)).toEqual(["Wheelchair plug"]);
  });

  it("lists pending updates", () => {
    expect(pendingUpdates(hass).map((u) => u.entity_id)).toEqual(["update.core"]);
  });
});

describe("internet", () => {
  const hass = fakeHass({
    stateList: [
      entity("binary_sensor.router_wan_status", "on"),
      entity("sensor.router_download_speed", "1536", { device_class: "data_rate", unit_of_measurement: "KiB/s" }),
      entity("sensor.router_upload_speed", "20", { device_class: "data_rate", unit_of_measurement: "KiB/s" }),
      entity("sensor.qbittorrent_download_speed", "0.0", { device_class: "data_rate", unit_of_measurement: "MB/s" }),
      entity("sensor.qbittorrent_upload_speed", "0.0", { device_class: "data_rate", unit_of_measurement: "MB/s" }),
      entity("sensor.speedtest_download", "72.4", { device_class: "data_rate", unit_of_measurement: "Mbit/s" }),
      entity("sensor.speedtest_upload", "18.1", { device_class: "data_rate", unit_of_measurement: "Mbit/s" }),
      entity("sensor.speedtest_ping", "14", { device_class: "duration", unit_of_measurement: "ms" }),
    ],
    entities: {
      "binary_sensor.router_wan_status": { entity_id: "binary_sensor.router_wan_status", device_id: "router" },
      "sensor.router_download_speed": { entity_id: "sensor.router_download_speed", device_id: "router" },
      "sensor.router_upload_speed": { entity_id: "sensor.router_upload_speed", device_id: "router" },
      "sensor.qbittorrent_download_speed": { entity_id: "sensor.qbittorrent_download_speed", device_id: "qbt" },
      "sensor.qbittorrent_upload_speed": { entity_id: "sensor.qbittorrent_upload_speed", device_id: "qbt" },
      "sensor.speedtest_download": { entity_id: "sensor.speedtest_download", device_id: "st", platform: "speedtestdotnet" },
      "sensor.speedtest_upload": { entity_id: "sensor.speedtest_upload", device_id: "st", platform: "speedtestdotnet" },
      "sensor.speedtest_ping": { entity_id: "sensor.speedtest_ping", device_id: "st", platform: "speedtestdotnet" },
    },
  });

  it("uses only the router's own speed sensors", () => {
    const found = internet(hass);
    expect(found.wan?.entity_id).toBe("binary_sensor.router_wan_status");
    expect(found.download?.entity_id).toBe("sensor.router_download_speed");
    expect(found.upload?.entity_id).toBe("sensor.router_upload_speed");
  });

  it("finds the Speedtest.net line speed separately", () => {
    const { test } = internet(hass);
    expect(test?.download?.entity_id).toBe("sensor.speedtest_download");
    expect(test?.upload?.entity_id).toBe("sensor.speedtest_upload");
    expect(test?.ping?.entity_id).toBe("sensor.speedtest_ping");
    expect(bitrate(bitsPerSecond(test?.download)!)).toBe("72.4 Mbps");
    expect(pingMs(test?.ping)).toBe(14);
    expect(pingMs(entity("sensor.speedtest_ping", "1800000"))).toBeNull();
    expect(pingMs(entity("sensor.speedtest_ping", "unknown"))).toBeNull();
  });

  it("converts speeds to bits per second and formats them as Mbps", () => {
    const down = bitsPerSecond(internet(hass).download);
    expect(down).toBe(1536 * 1024 * 8);
    expect(bitrate(down!)).toBe("12.6 Mbps");
    expect(bitrate(163_840)).toBe("164 kbps");
    expect(bitsPerSecond(entity("sensor.x", "5", { unit_of_measurement: "Mbit/s" }))).toBe(5e6);
    expect(bitsPerSecond(entity("sensor.x", "unavailable", { unit_of_measurement: "Mbit/s" }))).toBeNull();
  });
});

describe("energy", () => {
  it("picks running-total energy sensors only", () => {
    const hass = fakeHass({
      stateList: [
        entity("sensor.washer_energy", "5", { device_class: "energy", state_class: "total_increasing" }),
        entity("sensor.washer_energy_saved", "1", { device_class: "energy", state_class: "total_increasing" }),
        entity("sensor.heater_energy", "1", { device_class: "energy", state_class: "total" }),
        entity("sensor.instant", "1", { device_class: "energy" }),
      ],
    });
    expect(energySensors(hass)).toEqual(["sensor.heater_energy", "sensor.washer_energy"]);
  });

  it("adds daily changes across sensors", () => {
    const days = dailyEnergy({
      "sensor.a": [
        { start: 2000, change: 1.5 },
        { start: 1000, change: 0.5 },
      ],
      "sensor.b": [{ start: 2000, change: -3 }, { start: 2000, change: 3 }],
    });
    expect(days.map((d) => [d.start.getTime(), d.total])).toEqual([
      [1000, 0.5],
      [2000, 4.5],
    ]);
    expect(totalsBySensor(days)).toEqual([
      ["sensor.b", 3],
      ["sensor.a", 2],
    ]);
  });
});
