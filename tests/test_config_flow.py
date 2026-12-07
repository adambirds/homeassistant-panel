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
    CONF_HEATER_ENTITIES,
    CONF_WEATHER_ENTITY,
    DOMAIN,
)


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


async def test_options_flow_updates_settings(hass: HomeAssistant) -> None:
    entry = MockConfigEntry(domain=DOMAIN, options={CONF_WEATHER_ENTITY: "weather.a"})
    entry.add_to_hass(hass)

    result = await hass.config_entries.options.async_init(entry.entry_id)
    assert suggested(result, CONF_WEATHER_ENTITY) == "weather.a"

    result = await hass.config_entries.options.async_configure(
        result["flow_id"],
        {CONF_WEATHER_ENTITY: "weather.b", CONF_HEATER_ENTITIES: ["switch.fan_heater"]},
    )

    assert result["type"] is FlowResultType.CREATE_ENTRY
    assert entry.options == {
        CONF_WEATHER_ENTITY: "weather.b",
        CONF_HEATER_ENTITIES: ["switch.fan_heater"],
    }
