import { describe, expect, it } from "vitest";

import { activityOf, findVacuums, roomName, signalLabel } from "../src/lib/cleaning";
import { entity, fakeHass } from "./fixtures";

function hassWithVacuum(state = "docked", extra: Record<string, unknown> = {}) {
  const ids = [
    "vacuum.sweeper",
    "button.sweeper_clean_kitchen",
    "button.sweeper_clean_living_room",
    "button.sweeper_deep",
    "select.sweeper_clean_mode",
    "image.sweeper_floor_plan",
    "sensor.sweeper_wifi_signal",
    "binary_sensor.sweeper_warning",
  ];
  return fakeHass({
    stateList: [
      entity("vacuum.sweeper", state, {
        friendly_name: "Sweeper",
        battery_level: 80,
        fan_speed: "eco",
        fan_speed_list: ["eco", "normal", "max"],
        is_charging: true,
        is_evacuating: false,
        error_code: 0,
        error_text: "No error",
        ...extra,
      }),
      entity("button.sweeper_clean_kitchen", "unknown", { friendly_name: "Sweeper Clean Kitchen" }),
      entity("button.sweeper_clean_living_room", "unknown", { friendly_name: "Sweeper Clean Living Room" }),
      entity("button.sweeper_deep", "unknown", { friendly_name: "Sweeper Deep" }),
      entity("select.sweeper_clean_mode", "Normal", { options: ["Normal", "Matrix"] }),
      entity("image.sweeper_floor_plan", "2026-12-07T03:49:12Z", { entity_picture: "/api/image_proxy/x" }),
      entity("sensor.sweeper_wifi_signal", "-53"),
      entity("binary_sensor.sweeper_warning", "off"),
    ],
    entities: Object.fromEntries(ids.map((id) => [id, { entity_id: id, device_id: "dev1" }])),
    devices: { dev1: { id: "dev1", name: "Sweeper" } },
  } as never);
}

describe("cleaning", () => {
  it("reads a vacuum and its related entities", () => {
    const [vacuum] = findVacuums(hassWithVacuum());
    expect(vacuum?.name).toBe("Sweeper");
    expect(vacuum?.activity).toBe("docked");
    expect(vacuum?.battery).toBe(80);
    expect(vacuum?.charging).toBe(true);
    expect(vacuum?.error).toBeUndefined();
    expect(vacuum?.rooms).toEqual([
      { name: "Kitchen", button: "button.sweeper_clean_kitchen" },
      { name: "Living Room", button: "button.sweeper_clean_living_room" },
    ]);
    expect(vacuum?.cleanMode?.entity_id).toBe("select.sweeper_clean_mode");
    expect(vacuum?.floorPlan?.entity_id).toBe("image.sweeper_floor_plan");
    expect(vacuum?.wifi).toBe(-53);
  });

  it("reports an error only when there is one", () => {
    const [vacuum] = findVacuums(hassWithVacuum("error", { error_code: 2, error_text: "Side brush stuck" }));
    expect(vacuum?.error).toBe("Side brush stuck");
    expect(vacuum?.activity).toBe("error");
  });

  it("maps unavailable and unknown states", () => {
    expect(activityOf(entity("vacuum.x", "unavailable"))).toBe("offline");
    expect(activityOf(entity("vacuum.x", "mopping"))).toBe("idle");
  });

  it("names rooms without the device name or verb", () => {
    expect(roomName(entity("button.x", "unknown", { friendly_name: "Sweeper Clean Room" }), "Sweeper")).toBe("Room");
  });

  it("describes wifi strength", () => {
    expect(signalLabel(-50)).toBe("Strong");
    expect(signalLabel(-70)).toBe("Fair");
    expect(signalLabel(-85)).toBe("Weak");
  });
});
