"""Tests for the config and options flows."""

from __future__ import annotations

from collections.abc import Generator
from unittest.mock import AsyncMock, patch

from homeassistant.config_entries import SOURCE_USER, ConfigFlowResult
from homeassistant.core import HomeAssistant
from homeassistant.data_entry_flow import FlowResultType
import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.home_panel.const import (
    CONF_CAMERA_ENTITY,
    CONF_CHECKS,
    CONF_GRAFANA,
    CONF_HEATER_ENTITIES,
    CONF_MEDIA_REQUESTS,
    CONF_MEDIA_SERVERS,
    CONF_WEATHER_ENTITY,
    DOMAIN,
)
from custom_components.home_panel.grafana_api import (
    GrafanaAuthError,
    GrafanaSourceError,
)
from custom_components.home_panel.media_api import MediaAuthError, MediaSourceError

SERVER = {
    "id": "abc",
    "name": "Seedbox",
    "kind": "sonarr",
    "url": "https://media.example.com/sonarr",
    "role": "active",
    "api_key": "key",
    "verify_ssl": True,
}

CHECK = {
    "id": "c1",
    "name": "TechWiki",
    "kind": "http",
    "target": "https://www.example.com",
    "group": "ws03",
    "verify_ssl": True,
}
GRAFANA = {
    "url": "https://stack.grafana.net",
    "token": "glsa_secret",
    "datasource": "grafanacloud-prom",
}


@pytest.fixture(autouse=True)
def skip_setup() -> Generator[AsyncMock]:
    """Don't set the entry up; these tests only cover the forms."""
    with (
        patch(
            "custom_components.home_panel.async_setup_entry", return_value=True
        ) as mock,
        patch("custom_components.home_panel.async_setup", return_value=True),
    ):
        yield mock


def suggested(result: ConfigFlowResult, key: str) -> object:
    assert result["data_schema"] is not None
    schema = result["data_schema"].schema
    for marker in schema:
        if marker == key:
            return (marker.description or {}).get("suggested_value")
    raise KeyError(key)


async def test_user_flow_suggests_existing_entities(hass: HomeAssistant) -> None:
    hass.states.async_set("weather.forecast_home", "cloudy")
    hass.states.async_set("camera.front_door", "idle")
    hass.states.async_set("climate.bedroom", "off")
    hass.states.async_set("climate.lounge", "heat")

    result = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": SOURCE_USER}
    )

    assert result["type"] is FlowResultType.FORM
    assert suggested(result, CONF_WEATHER_ENTITY) == "weather.forecast_home"
    assert suggested(result, CONF_CAMERA_ENTITY) == "camera.front_door"
    assert suggested(result, CONF_HEATER_ENTITIES) == [
        "climate.bedroom",
        "climate.lounge",
    ]

    result = await hass.config_entries.flow.async_configure(
        result["flow_id"], {CONF_WEATHER_ENTITY: "weather.forecast_home"}
    )

    assert result["type"] is FlowResultType.CREATE_ENTRY
    assert result["options"] == {CONF_WEATHER_ENTITY: "weather.forecast_home"}


async def test_only_one_entry(hass: HomeAssistant) -> None:
    MockConfigEntry(domain=DOMAIN).add_to_hass(hass)

    result = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": SOURCE_USER}
    )

    assert result["type"] is FlowResultType.ABORT
    assert result["reason"] == "single_instance_allowed"


async def open_menu_step(
    hass: HomeAssistant, entry: MockConfigEntry, step: str
) -> ConfigFlowResult:
    result = await hass.config_entries.options.async_init(entry.entry_id)
    assert result["type"] is FlowResultType.MENU
    return await hass.config_entries.options.async_configure(
        result["flow_id"], {"next_step_id": step}
    )


async def test_options_menu_offers_remove_only_with_servers(
    hass: HomeAssistant,
) -> None:
    entry = MockConfigEntry(domain=DOMAIN, options={})
    entry.add_to_hass(hass)
    result = await hass.config_entries.options.async_init(entry.entry_id)
    assert result["menu_options"] == [
        "entities",
        "add_server",
        "add_check",
        "media_requests",
        "grafana",
    ]

    other = MockConfigEntry(domain=DOMAIN, options={CONF_MEDIA_SERVERS: [SERVER]})
    other.add_to_hass(hass)
    result = await hass.config_entries.options.async_init(other.entry_id)
    assert "remove_server" in result["menu_options"]


async def test_entities_step_keeps_other_settings(hass: HomeAssistant) -> None:
    entry = MockConfigEntry(
        domain=DOMAIN,
        options={
            CONF_WEATHER_ENTITY: "weather.a",
            CONF_CAMERA_ENTITY: "camera.old",
            CONF_MEDIA_SERVERS: [SERVER],
            CONF_CHECKS: [CHECK],
            CONF_GRAFANA: GRAFANA,
        },
    )
    entry.add_to_hass(hass)

    result = await open_menu_step(hass, entry, "entities")
    assert suggested(result, CONF_WEATHER_ENTITY) == "weather.a"

    result = await hass.config_entries.options.async_configure(
        result["flow_id"],
        {CONF_WEATHER_ENTITY: "weather.b", CONF_HEATER_ENTITIES: ["switch.fan_heater"]},
    )

    assert result["type"] is FlowResultType.CREATE_ENTRY
    # The camera was cleared, so it's gone; servers, checks and Grafana stay.
    assert entry.options == {
        CONF_WEATHER_ENTITY: "weather.b",
        CONF_HEATER_ENTITIES: ["switch.fan_heater"],
        CONF_MEDIA_SERVERS: [SERVER],
        CONF_CHECKS: [CHECK],
        CONF_GRAFANA: GRAFANA,
    }


NEW_SERVER = {
    "name": "Local",
    "kind": "radarr",
    "url": "http://nas:7878",
    "role": "archive",
    "api_key": "key",
    "verify_ssl": True,
}


async def test_add_server_checks_connection(hass: HomeAssistant) -> None:
    entry = MockConfigEntry(domain=DOMAIN, options={CONF_WEATHER_ENTITY: "weather.a"})
    entry.add_to_hass(hass)
    result = await open_menu_step(hass, entry, "add_server")

    check = "custom_components.home_panel.config_flow.MediaClient.check"
    with patch(check, side_effect=MediaAuthError("no")):
        result = await hass.config_entries.options.async_configure(
            result["flow_id"], NEW_SERVER
        )
    assert result["errors"] == {"base": "invalid_auth"}

    with patch(check, side_effect=MediaSourceError("down")):
        result = await hass.config_entries.options.async_configure(
            result["flow_id"], NEW_SERVER
        )
    assert result["errors"] == {"base": "cannot_connect"}

    with patch(check, return_value=None):
        result = await hass.config_entries.options.async_configure(
            result["flow_id"], NEW_SERVER
        )
    assert result["type"] is FlowResultType.CREATE_ENTRY
    [stored] = entry.options[CONF_MEDIA_SERVERS]
    assert stored["name"] == "Local"
    assert stored["role"] == "archive"
    assert stored["id"]
    assert entry.options[CONF_WEATHER_ENTITY] == "weather.a"


async def test_add_arr_server_needs_api_key(hass: HomeAssistant) -> None:
    entry = MockConfigEntry(domain=DOMAIN, options={})
    entry.add_to_hass(hass)
    result = await open_menu_step(hass, entry, "add_server")

    without_key = {k: v for k, v in NEW_SERVER.items() if k != "api_key"}
    result = await hass.config_entries.options.async_configure(
        result["flow_id"], without_key
    )

    assert result["errors"] == {"api_key": "api_key_required"}


async def test_remove_server(hass: HomeAssistant) -> None:
    keep = {**SERVER, "id": "keep", "name": "Keep"}
    entry = MockConfigEntry(domain=DOMAIN, options={CONF_MEDIA_SERVERS: [SERVER, keep]})
    entry.add_to_hass(hass)
    result = await open_menu_step(hass, entry, "remove_server")

    result = await hass.config_entries.options.async_configure(
        result["flow_id"], {"servers": ["abc"]}
    )

    assert result["type"] is FlowResultType.CREATE_ENTRY
    assert entry.options[CONF_MEDIA_SERVERS] == [keep]


async def test_add_check_validates_target(hass: HomeAssistant) -> None:
    entry = MockConfigEntry(domain=DOMAIN, options={CONF_WEATHER_ENTITY: "weather.a"})
    entry.add_to_hass(hass)
    result = await open_menu_step(hass, entry, "add_check")

    result = await hass.config_entries.options.async_configure(
        result["flow_id"],
        {"name": "SSH", "kind": "tcp", "target": "server.example.com"},
    )
    assert result["errors"] == {"target": "invalid_tcp_target"}

    result = await hass.config_entries.options.async_configure(
        result["flow_id"],
        {"name": "SSH", "kind": "tcp", "target": "server.example.com:22"},
    )
    assert result["type"] is FlowResultType.CREATE_ENTRY
    [stored] = entry.options[CONF_CHECKS]
    assert stored["target"] == "server.example.com:22"
    assert stored["id"]
    assert entry.options[CONF_WEATHER_ENTITY] == "weather.a"


async def test_remove_check(hass: HomeAssistant) -> None:
    keep = {**CHECK, "id": "keep"}
    entry = MockConfigEntry(domain=DOMAIN, options={CONF_CHECKS: [CHECK, keep]})
    entry.add_to_hass(hass)
    result = await hass.config_entries.options.async_init(entry.entry_id)
    assert "remove_check" in result["menu_options"]
    result = await open_menu_step(hass, entry, "remove_check")

    result = await hass.config_entries.options.async_configure(
        result["flow_id"], {"checks": ["c1"]}
    )

    assert entry.options[CONF_CHECKS] == [keep]


GRAFANA_CHECK = "custom_components.home_panel.config_flow.GrafanaSource.check"


async def test_grafana_step_checks_token(hass: HomeAssistant) -> None:
    entry = MockConfigEntry(domain=DOMAIN, options={})
    entry.add_to_hass(hass)
    result = await open_menu_step(hass, entry, "grafana")
    form = {"url": "https://stack.grafana.net/", "token": "glsa_secret"}

    result = await hass.config_entries.options.async_configure(
        result["flow_id"], {"url": "https://stack.grafana.net"}
    )
    assert result["errors"] == {"token": "token_required"}

    with patch(GRAFANA_CHECK, side_effect=GrafanaAuthError("no")):
        result = await hass.config_entries.options.async_configure(
            result["flow_id"], form
        )
    assert result["errors"] == {"base": "invalid_auth"}

    with patch(GRAFANA_CHECK, side_effect=GrafanaSourceError("down")):
        result = await hass.config_entries.options.async_configure(
            result["flow_id"], form
        )
    assert result["errors"] == {"base": "cannot_connect"}

    with patch(GRAFANA_CHECK, return_value=None):
        result = await hass.config_entries.options.async_configure(
            result["flow_id"], form
        )
    assert result["type"] is FlowResultType.CREATE_ENTRY
    assert entry.options[CONF_GRAFANA] == GRAFANA


async def test_grafana_step_keeps_token_and_can_disconnect(
    hass: HomeAssistant,
) -> None:
    entry = MockConfigEntry(domain=DOMAIN, options={CONF_GRAFANA: GRAFANA})
    entry.add_to_hass(hass)
    result = await open_menu_step(hass, entry, "grafana")
    # The saved token is never sent back to the form.
    assert result["data_schema"] is not None
    assert "glsa_secret" not in str(result["data_schema"].schema)

    with patch(GRAFANA_CHECK, return_value=None):
        result = await hass.config_entries.options.async_configure(
            result["flow_id"],
            {"url": "https://other.grafana.net", "datasource": "prom"},
        )
    assert entry.options[CONF_GRAFANA] == {
        "url": "https://other.grafana.net",
        "token": "glsa_secret",
        "datasource": "prom",
    }

    result = await open_menu_step(hass, entry, "grafana")
    result = await hass.config_entries.options.async_configure(
        result["flow_id"], {"url": "", "datasource": "prom"}
    )
    assert CONF_GRAFANA not in entry.options


async def test_media_requests_step_saves_profiles(hass: HomeAssistant) -> None:
    entry = MockConfigEntry(domain=DOMAIN, options={CONF_CHECKS: [CHECK]})
    entry.add_to_hass(hass)
    result = await open_menu_step(hass, entry, "media_requests")
    assert result["step_id"] == "media_requests"

    result = await hass.config_entries.options.async_configure(
        result["flow_id"],
        {
            "sonarr_profile": " TV profile ",
            "radarr_profile": "Film profile",
            "radarr_availability": "released",
        },
    )

    assert result["type"] is FlowResultType.CREATE_ENTRY
    assert entry.options[CONF_MEDIA_REQUESTS] == {
        "sonarr_profile": "TV profile",
        "radarr_profile": "Film profile",
        "radarr_availability": "released",
    }
    assert entry.options[CONF_CHECKS] == [CHECK]
