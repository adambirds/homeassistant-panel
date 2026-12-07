"""Tests for setting up the panel and its websocket commands."""

from __future__ import annotations

from typing import Any

from homeassistant.components.frontend import DATA_PANELS
from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant
import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.test_util.aiohttp import (
    AiohttpClientMocker,
)
from pytest_homeassistant_custom_component.typing import WebSocketGenerator

from custom_components.home_panel.const import (
    CONF_HEATER_ENTITIES,
    CONF_MEDIA_SERVERS,
    CONF_WEATHER_ENTITY,
    DOMAIN,
    PANEL_URL_PATH,
)
from custom_components.home_panel.weather_api import RAINVIEWER_URL

QBIT_URL = "https://qbit.example.com"
OPTIONS = {
    CONF_WEATHER_ENTITY: "weather.home",
    CONF_HEATER_ENTITIES: ["climate.living_room"],
    CONF_MEDIA_SERVERS: [
        {
            "id": "q1",
            "name": "Amsterdam",
            "kind": "qbittorrent",
            "url": QBIT_URL,
            "role": "active",
            "username": "admin",
            "password": "secret-password",
        }
    ],
}


@pytest.fixture
async def entry(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> MockConfigEntry:
    """Set up a Home Panel config entry."""
    hass.config.latitude = 51.5
    hass.config.longitude = -0.1
    config_entry = MockConfigEntry(domain=DOMAIN, options=OPTIONS)
    config_entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(config_entry.entry_id)
    await hass.async_block_till_done()
    return config_entry


def panel(hass: HomeAssistant) -> Any:
    return hass.data[DATA_PANELS].get(PANEL_URL_PATH)


async def test_setup_registers_panel(
    hass: HomeAssistant, entry: MockConfigEntry
) -> None:
    assert entry.state is ConfigEntryState.LOADED
    registered = panel(hass)
    assert registered is not None
    custom = registered.config["_panel_custom"]
    assert custom["name"] == "home-panel"
    assert custom["module_url"].startswith("/home_panel_static/home-panel.js?v=")
    assert registered.require_admin is False


async def test_unload_removes_panel(
    hass: HomeAssistant, entry: MockConfigEntry
) -> None:
    assert await hass.config_entries.async_unload(entry.entry_id)
    assert panel(hass) is None


async def test_ws_config_fills_missing_keys(
    hass: HomeAssistant, entry: MockConfigEntry, hass_ws_client: WebSocketGenerator
) -> None:
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "home_panel/config"})
    msg = await client.receive_json()

    assert msg["success"]
    assert msg["result"]["weather_entity"] == "weather.home"
    assert msg["result"]["heater_entities"] == ["climate.living_room"]
    assert msg["result"]["camera_entity"] is None
    assert msg["result"]["control_entities"] == []
    assert msg["result"]["media_servers"] == [
        {"id": "q1", "name": "Amsterdam", "kind": "qbittorrent", "role": "active"}
    ]
    assert "secret-password" not in str(msg)


async def test_ws_media(
    hass: HomeAssistant,
    entry: MockConfigEntry,
    hass_ws_client: WebSocketGenerator,
    aioclient_mock: AiohttpClientMocker,
) -> None:
    aioclient_mock.post(f"{QBIT_URL}/api/v2/auth/login", status=403)
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "home_panel/media"})
    msg = await client.receive_json()

    assert msg["success"]
    [server] = msg["result"]["servers"]
    assert server["name"] == "Amsterdam"
    assert server["ok"] is False
    assert "rejected" in server["error"]


async def test_ws_radar(
    hass: HomeAssistant,
    entry: MockConfigEntry,
    hass_ws_client: WebSocketGenerator,
    aioclient_mock: AiohttpClientMocker,
) -> None:
    aioclient_mock.get(
        RAINVIEWER_URL,
        json={"host": "https://h", "radar": {"past": [{"time": 1, "path": "/p"}]}},
    )
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "home_panel/radar"})
    msg = await client.receive_json()

    assert msg["success"]
    assert msg["result"]["frames"] == [
        {"time": 1, "tile_url": "https://h/p/256/{z}/{x}/{y}/2/1_1.png"}
    ]
    assert msg["result"]["max_zoom"] == 7


async def test_ws_radar_reports_source_errors(
    hass: HomeAssistant,
    entry: MockConfigEntry,
    hass_ws_client: WebSocketGenerator,
    aioclient_mock: AiohttpClientMocker,
) -> None:
    aioclient_mock.get(RAINVIEWER_URL, status=500)
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "home_panel/radar"})
    msg = await client.receive_json()

    assert not msg["success"]
    assert msg["error"]["code"] == "source_unavailable"


async def test_ws_commands_need_a_loaded_entry(
    hass: HomeAssistant, entry: MockConfigEntry, hass_ws_client: WebSocketGenerator
) -> None:
    await hass.config_entries.async_unload(entry.entry_id)
    client = await hass_ws_client(hass)
    for command in (
        "home_panel/config",
        "home_panel/radar",
        "home_panel/nowcast",
        "home_panel/media",
    ):
        await client.send_json_auto_id({"type": command})
        msg = await client.receive_json()
        assert msg["error"]["code"] == "not_set_up"
