"""Tests for recent history and the Sonarr/Radarr webhooks."""

from __future__ import annotations

from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.helpers.aiohttp_client import async_get_clientsession
import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.test_util.aiohttp import (
    AiohttpClientMocker,
)
from pytest_homeassistant_custom_component.typing import (
    ClientSessionGenerator,
    WebSocketGenerator,
)

from custom_components.home_panel.const import (
    CONF_MEDIA_SERVERS,
    CONF_WEATHER_ENTITY,
    CONF_WEBHOOK_ID,
    DOMAIN,
)
from custom_components.home_panel.media_api import (
    MediaClient,
    MediaServer,
    MediaSourceError,
    parse_history,
    webhook_settings,
)

RADARR = MediaServer(
    id="r1",
    name="Remote",
    kind="radarr",
    url="https://radarr.example.com",
    role="active",
    api_key="key",
)
HOOK = "https://ha.example.com/api/webhook/abc?server=r1"
SCHEMA = [
    {"implementation": "Email", "fields": []},
    {
        "implementation": "Webhook",
        "configContract": "WebhookSettings",
        "onGrab": False,
        "onDownload": False,
        "onUpgrade": False,
        "onRename": False,
        "fields": [
            {"name": "url", "value": None},
            {"name": "method", "value": 1},
            {"name": "username", "value": None},
        ],
    },
]


def test_parse_history_prefers_imports_and_sorts_newest_first() -> None:
    movie = {"title": "Film", "year": 2026, "images": []}
    rows = parse_history(
        "radarr",
        [
            {"eventType": "grabbed", "date": "2026-12-07T18:00:00Z", "movie": movie},
            {
                "eventType": "downloadFolderImported",
                "date": "2026-12-07T18:01:00Z",
                "movie": movie,
            },
            {
                "eventType": "grabbed",
                "date": "2026-12-07T19:00:00Z",
                "movie": {"title": "Other"},
            },
            {"eventType": "movieFileDeleted", "date": "2026-12-07T20:00:00Z"},
            {"eventType": "grabbed", "date": "bad", "movie": movie},
            "junk",
        ],
    )
    assert [(r["title"], r["event"]) for r in rows] == [
        ("Other", "grabbed"),
        ("Film", "imported"),
    ]
    assert rows[1]["subtitle"] == "2026"
    with pytest.raises(MediaSourceError):
        parse_history("radarr", {"records": []})


def test_webhook_settings_new_connection() -> None:
    settings = webhook_settings(SCHEMA, None, HOOK)
    assert settings is not None
    assert settings["name"] == "Home Panel"
    assert settings["onGrab"] and settings["onDownload"] and settings["onUpgrade"]
    assert settings["onRename"] is False
    assert "onImportComplete" not in settings
    fields = {f["name"]: f["value"] for f in settings["fields"]}
    assert fields == {"url": HOOK, "method": 1, "username": None}


def test_webhook_settings_leaves_a_matching_connection() -> None:
    current = webhook_settings(SCHEMA, None, HOOK)
    assert current is not None
    assert webhook_settings(None, {**current, "id": 4}, HOOK) is None
    moved = webhook_settings(None, {**current, "id": 4}, HOOK + "x")
    assert moved is not None
    assert moved["id"] == 4


def test_webhook_settings_needs_webhook_support() -> None:
    with pytest.raises(MediaSourceError):
        webhook_settings([{"implementation": "Email"}], None, HOOK)


async def test_ensure_webhook_adds_then_leaves_it(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    url = RADARR.url
    aioclient_mock.get(f"{url}/api/v3/notification", json=[{"name": "Other"}])
    aioclient_mock.get(f"{url}/api/v3/notification/schema", json=SCHEMA)
    aioclient_mock.post(f"{url}/api/v3/notification", json={"id": 7})
    client = MediaClient(async_get_clientsession(hass), RADARR, 30, 900)

    assert await client.ensure_webhook(HOOK) is True

    [post] = [c for c in aioclient_mock.mock_calls if c[0] == "POST"]
    assert post[2]["name"] == "Home Panel"

    saved = {**post[2], "id": 7}
    aioclient_mock.clear_requests()
    aioclient_mock.get(f"{url}/api/v3/notification", json=[saved])
    assert await client.ensure_webhook(HOOK) is False
    assert not [c for c in aioclient_mock.mock_calls if c[0] != "GET"]


async def test_webhook_refreshes_and_notifies_the_page(
    hass: HomeAssistant,
    aioclient_mock: AiohttpClientMocker,
    hass_client_no_auth: ClientSessionGenerator,
    hass_ws_client: WebSocketGenerator,
) -> None:
    await hass.config.async_update(external_url="https://ha.example.com")
    url = RADARR.url
    aioclient_mock.get(f"{url}/api/v3/notification", json=[])
    aioclient_mock.get(f"{url}/api/v3/notification/schema", json=SCHEMA)
    aioclient_mock.post(f"{url}/api/v3/notification", json={"id": 1})
    entry = MockConfigEntry(
        domain=DOMAIN,
        options={
            CONF_WEATHER_ENTITY: "weather.home",
            CONF_MEDIA_SERVERS: [
                {
                    "id": "r1",
                    "name": "Remote",
                    "kind": "radarr",
                    "url": url,
                    "role": "active",
                    "api_key": "key",
                }
            ],
        },
    )
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()

    ident = entry.data[CONF_WEBHOOK_ID]
    [post] = [c for c in aioclient_mock.mock_calls if c[0] == "POST"]
    hook_url = {f["name"]: f["value"] for f in post[2]["fields"]}["url"]
    assert hook_url == f"https://ha.example.com/api/webhook/{ident}?server=r1"

    ws = await hass_ws_client(hass)
    await ws.send_json_auto_id({"type": "home_panel/media/subscribe"})
    assert (await ws.receive_json())["success"]

    http = await hass_client_no_auth()
    response = await http.post(
        f"/api/webhook/{ident}?server=r1", json={"eventType": "Grab"}
    )
    assert response.status == 200
    update: dict[str, Any] = await ws.receive_json()
    assert update["event"] == {"server": "r1", "event": "Grab"}

    ignored = await http.post(f"/api/webhook/{ident}?server=nope", json={})
    assert ignored.status == 200
