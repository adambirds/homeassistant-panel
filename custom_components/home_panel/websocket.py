"""Websocket commands the panel calls."""

from __future__ import annotations

from typing import TYPE_CHECKING, Any

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback
import probatio as vol

from .const import DOMAIN, ENTITY_OPTIONS, LIST_OPTIONS
from .weather_api import WeatherSourceError

if TYPE_CHECKING:
    from . import HomePanelConfigEntry

ERR_NOT_SET_UP = "not_set_up"
ERR_SOURCE = "source_unavailable"


@callback
def async_register_commands(hass: HomeAssistant) -> None:
    """Register the panel's websocket commands."""
    websocket_api.async_register_command(hass, ws_config)
    websocket_api.async_register_command(hass, ws_radar)
    websocket_api.async_register_command(hass, ws_nowcast)


def _entry(hass: HomeAssistant) -> HomePanelConfigEntry | None:
    entries: list[HomePanelConfigEntry] = hass.config_entries.async_loaded_entries(
        DOMAIN
    )
    return entries[0] if entries else None


def panel_config(options: dict[str, Any]) -> dict[str, Any]:
    """Return the panel's settings with every key present."""
    config: dict[str, Any] = {key: options.get(key) for key in ENTITY_OPTIONS}
    config.update({key: list(options.get(key) or []) for key in LIST_OPTIONS})
    return config


@websocket_api.websocket_command({vol.Required("type"): "home_panel/config"})
@callback
def ws_config(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Send the panel's entity settings."""
    entry = _entry(hass)
    if entry is None:
        connection.send_error(msg["id"], ERR_NOT_SET_UP, "Home Panel is not set up")
        return
    connection.send_result(msg["id"], panel_config(dict(entry.options)))


@websocket_api.websocket_command({vol.Required("type"): "home_panel/radar"})
@websocket_api.async_response
async def ws_radar(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Send recent radar frames."""
    entry = _entry(hass)
    if entry is None:
        connection.send_error(msg["id"], ERR_NOT_SET_UP, "Home Panel is not set up")
        return
    try:
        radar = await entry.runtime_data.radar()
    except WeatherSourceError as err:
        connection.send_error(msg["id"], ERR_SOURCE, str(err))
        return
    connection.send_result(msg["id"], radar.as_dict())


@websocket_api.websocket_command({vol.Required("type"): "home_panel/nowcast"})
@websocket_api.async_response
async def ws_nowcast(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Send the rain nowcast for home."""
    entry = _entry(hass)
    if entry is None:
        connection.send_error(msg["id"], ERR_NOT_SET_UP, "Home Panel is not set up")
        return
    try:
        nowcast = await entry.runtime_data.nowcast()
    except WeatherSourceError as err:
        connection.send_error(msg["id"], ERR_SOURCE, str(err))
        return
    connection.send_result(msg["id"], nowcast.as_dict())
