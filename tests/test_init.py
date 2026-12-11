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
    CONF_CHECKS,
    CONF_GRAFANA,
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
            "name": "Seedbox",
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
        {
            "id": "q1",
            "name": "Seedbox",
            "kind": "qbittorrent",
            "role": "active",
            "web_url": "https://qbit.example.com/",
        }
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
    assert server["name"] == "Seedbox"
    assert server["ok"] is False
    assert "rejected" in server["error"]


async def test_ws_media_hides_app_links_from_non_admins(
    hass: HomeAssistant,
    entry: MockConfigEntry,
    hass_ws_client: WebSocketGenerator,
    aioclient_mock: AiohttpClientMocker,
    hass_read_only_access_token: str,
) -> None:
    aioclient_mock.post(f"{QBIT_URL}/api/v2/auth/login", status=403)
    client = await hass_ws_client(hass, hass_read_only_access_token)
    await client.send_json_auto_id({"type": "home_panel/config"})
    config = await client.receive_json()
    await client.send_json_auto_id({"type": "home_panel/media"})
    media = await client.receive_json()

    assert [s["web_url"] for s in config["result"]["media_servers"]] == [None]
    assert [s["web_url"] for s in media["result"]["servers"]] == [None]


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


SITE_URL = "https://www.example.com"
GRAFANA_URL = "https://stack.grafana.net"
GRAFANA_QUERY = (
    f"{GRAFANA_URL}/api/datasources/proxy/uid/grafanacloud-prom/api/v1/query"
)
SERVER_OPTIONS = {
    CONF_WEATHER_ENTITY: "weather.home",
    CONF_CHECKS: [
        {
            "id": "c1",
            "name": "Site",
            "kind": "http",
            "target": SITE_URL,
            "group": "ws03",
        }
    ],
    CONF_GRAFANA: {"url": GRAFANA_URL, "token": "glsa_secret"},
}


@pytest.fixture
async def server_entry(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> MockConfigEntry:
    """An entry with one HTTP check and Grafana connected."""
    aioclient_mock.get(SITE_URL, status=200)
    aioclient_mock.get(
        GRAFANA_QUERY,
        json={"status": "success", "data": {"resultType": "vector", "result": []}},
    )
    config_entry = MockConfigEntry(domain=DOMAIN, options=SERVER_OPTIONS)
    config_entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(config_entry.entry_id)
    await hass.async_block_till_done()
    return config_entry


async def test_ws_servers_for_admins(
    hass: HomeAssistant,
    server_entry: MockConfigEntry,
    hass_ws_client: WebSocketGenerator,
) -> None:
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "home_panel/servers"})
    msg = await client.receive_json()

    assert msg["success"]
    [check] = msg["result"]["checks"]
    # The first run starts with the entry.
    assert check["status"] == "up"
    assert check["detail"] == "HTTP 200"
    assert msg["result"]["grafana_configured"] is True
    assert msg["result"]["grafana"]["hosts"] == []
    assert msg["result"]["grafana_error"] is None
    assert "glsa_secret" not in str(msg)


async def test_check_history_survives_a_reload(
    hass: HomeAssistant,
    server_entry: MockConfigEntry,
    hass_ws_client: WebSocketGenerator,
) -> None:
    assert await hass.config_entries.async_reload(server_entry.entry_id)
    await hass.async_block_till_done()

    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "home_panel/servers"})
    msg = await client.receive_json()

    [check] = msg["result"]["checks"]
    # One run before the reload, restored, plus the first run after it.
    assert check["samples"] == 2


async def test_ws_servers_refuses_non_admins(
    hass: HomeAssistant,
    server_entry: MockConfigEntry,
    hass_ws_client: WebSocketGenerator,
    hass_read_only_access_token: str,
) -> None:
    client = await hass_ws_client(hass, hass_read_only_access_token)
    await client.send_json_auto_id({"type": "home_panel/servers"})
    msg = await client.receive_json()

    assert not msg["success"]
    assert msg["error"]["code"] == "unauthorized"


async def test_ws_config_hides_checks_and_token(
    hass: HomeAssistant,
    server_entry: MockConfigEntry,
    hass_ws_client: WebSocketGenerator,
    hass_read_only_access_token: str,
) -> None:
    client = await hass_ws_client(hass, hass_read_only_access_token)
    await client.send_json_auto_id({"type": "home_panel/config"})
    msg = await client.receive_json()

    assert msg["success"]
    assert "glsa_secret" not in str(msg)
    assert SITE_URL not in str(msg)


async def test_ws_servers_without_grafana(
    hass: HomeAssistant,
    entry: MockConfigEntry,
    hass_ws_client: WebSocketGenerator,
) -> None:
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "home_panel/servers"})
    msg = await client.receive_json()

    assert msg["result"] == {
        "checks": [],
        "grafana_configured": False,
        "grafana": None,
        "grafana_error": None,
        "grafana_waking": False,
    }


async def test_ws_media_add_uses_the_title_id_not_the_message_id(
    hass: HomeAssistant,
    aioclient_mock: AiohttpClientMocker,
    hass_ws_client: WebSocketGenerator,
) -> None:
    url = "https://radarr.example.com"
    options = {
        **OPTIONS,
        CONF_MEDIA_SERVERS: [
            {
                "id": "r1",
                "name": "Seedbox",
                "kind": "radarr",
                "url": url,
                "role": "active",
                "api_key": "key",
            }
        ],
    }
    config_entry = MockConfigEntry(domain=DOMAIN, options=options)
    config_entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(config_entry.entry_id)
    await hass.async_block_till_done()
    film = {"id": 9, "title": "Film", "tmdbId": 1137888}
    aioclient_mock.get(f"{url}/api/v3/movie/lookup/tmdb", json=film)
    aioclient_mock.get(f"{url}/api/v3/movie/9", json=film)
    aioclient_mock.get(f"{url}/api/v3/movie", json=[])
    aioclient_mock.get(f"{url}/api/v3/qualityprofile", json=[{"id": 1}])
    aioclient_mock.get(f"{url}/api/v3/rootfolder", json=[{"path": "/films"}])
    aioclient_mock.post(f"{url}/api/v3/movie", json=film)
    client = await hass_ws_client(hass)

    await client.send_json_auto_id(
        {"type": "home_panel/media/add", "media": "movie", "title_id": 1137888}
    )
    msg = await client.receive_json()

    assert msg["success"], msg
    assert msg["result"] == {"id": 1137888, "title": "Film"}
    lookup = next(c for c in aioclient_mock.mock_calls if "lookup" in str(c[1]))
    assert lookup[1].query["tmdbId"] == "1137888"
