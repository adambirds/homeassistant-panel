"""Websocket commands the panel calls."""

from __future__ import annotations

from typing import TYPE_CHECKING, Any

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.dispatcher import async_dispatcher_connect
import probatio as vol

from .const import (
    CONF_MEDIA_REQUESTS,
    CONF_MEDIA_SERVERS,
    DOMAIN,
    ENTITY_OPTIONS,
    LIST_OPTIONS,
    SIGNAL_MEDIA_UPDATED,
)
from .grafana_api import GrafanaSourceError, GrafanaWakingError
from .media_api import MediaServer, MediaSourceError, RequestPrefs
from .media_discovery import discovered_servers
from .smartthings_bridge import BridgeError, appliance_status, send_command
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
    websocket_api.async_register_command(hass, ws_media)
    websocket_api.async_register_command(hass, ws_servers)
    websocket_api.async_register_command(hass, ws_appliance_status)
    websocket_api.async_register_command(hass, ws_appliance_command)
    websocket_api.async_register_command(hass, ws_media_search)
    websocket_api.async_register_command(hass, ws_media_add)
    websocket_api.async_register_command(hass, ws_media_subscribe)


def _entry(hass: HomeAssistant) -> HomePanelConfigEntry | None:
    entries: list[HomePanelConfigEntry] = hass.config_entries.async_loaded_entries(
        DOMAIN
    )
    return entries[0] if entries else None


def media_servers(hass: HomeAssistant, options: dict[str, Any]) -> list[MediaServer]:
    """Servers from HA's media integrations plus any added in the panel."""
    added = [MediaServer.from_dict(s) for s in options.get(CONF_MEDIA_SERVERS) or []]
    return [*discovered_servers(hass), *added]


def panel_config(
    options: dict[str, Any], servers: list[MediaServer] | None = None
) -> dict[str, Any]:
    """Return the panel's settings with every key present."""
    config: dict[str, Any] = {key: options.get(key) for key in ENTITY_OPTIONS}
    config.update({key: list(options.get(key) or []) for key in LIST_OPTIONS})
    # Only names and kinds: API keys and passwords never leave the server.
    if servers is None:
        servers = [
            MediaServer.from_dict(s) for s in options.get(CONF_MEDIA_SERVERS) or []
        ]
    config[CONF_MEDIA_SERVERS] = [server.public() for server in servers]
    return config


def _for_user(
    connection: websocket_api.ActiveConnection, servers: list[dict[str, Any]]
) -> list[dict[str, Any]]:
    """Drop the links straight to each media app for anyone but an admin."""
    if connection.user is not None and connection.user.is_admin:
        return servers
    return [{**server, "web_url": None} for server in servers]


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
    options = dict(entry.options)
    config = panel_config(options, media_servers(hass, options))
    config[CONF_MEDIA_SERVERS] = _for_user(connection, config[CONF_MEDIA_SERVERS])
    connection.send_result(msg["id"], config)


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
        radar = await entry.runtime_data.weather.radar()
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
        nowcast = await entry.runtime_data.weather.nowcast()
    except WeatherSourceError as err:
        connection.send_error(msg["id"], ERR_SOURCE, str(err))
        return
    connection.send_result(msg["id"], nowcast.as_dict())


@websocket_api.websocket_command({vol.Required("type"): "home_panel/media"})
@websocket_api.async_response
async def ws_media(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Send upcoming releases, downloads and library sizes."""
    entry = _entry(hass)
    if entry is None:
        connection.send_error(msg["id"], ERR_NOT_SET_UP, "Home Panel is not set up")
        return
    media = entry.runtime_data.media
    media.sync(media_servers(hass, dict(entry.options)))
    servers = await media.summary()
    connection.send_result(msg["id"], {"servers": _for_user(connection, servers)})


@websocket_api.websocket_command({vol.Required("type"): "home_panel/media/subscribe"})
@callback
def ws_media_subscribe(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Tell the Media page when a server's webhook says something changed."""

    @callback
    def forward(update: dict[str, str]) -> None:
        connection.send_message(websocket_api.event_message(msg["id"], update))

    connection.subscriptions[msg["id"]] = async_dispatcher_connect(
        hass, SIGNAL_MEDIA_UPDATED, forward
    )
    connection.send_result(msg["id"])


@websocket_api.require_admin
@websocket_api.websocket_command({vol.Required("type"): "home_panel/servers"})
@websocket_api.async_response
async def ws_servers(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Send check results and Grafana metrics. Admins only."""
    entry = _entry(hass)
    if entry is None:
        connection.send_error(msg["id"], ERR_NOT_SET_UP, "Home Panel is not set up")
        return
    data = entry.runtime_data
    grafana: dict[str, Any] | None = None
    grafana_error: str | None = None
    grafana_waking = False
    if data.grafana is not None:
        try:
            grafana = await data.grafana.summary()
        except GrafanaWakingError as err:
            grafana_error = str(err)
            grafana_waking = True
        except GrafanaSourceError as err:
            grafana_error = str(err)
    connection.send_result(
        msg["id"],
        {
            "checks": data.monitor.summary(),
            "grafana_configured": data.grafana is not None,
            "grafana": grafana,
            "grafana_error": grafana_error,
            "grafana_waking": grafana_waking,
        },
    )


@websocket_api.websocket_command(
    {
        vol.Required("type"): "home_panel/appliance/status",
        vol.Required("device_id"): str,
    }
)
@websocket_api.async_response
async def ws_appliance_status(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Send a SmartThings appliance's full, fresh status."""
    try:
        status = await appliance_status(hass, msg["device_id"])
    except BridgeError as err:
        connection.send_error(msg["id"], ERR_SOURCE, str(err))
        return
    connection.send_result(msg["id"], {"status": status})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "home_panel/appliance/command",
        vol.Required("device_id"): str,
        vol.Required("capability"): str,
        vol.Required("command"): str,
        vol.Optional("arguments", default=[]): [vol.Any(str, int)],
    }
)
@websocket_api.async_response
async def ws_appliance_command(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Send one allowlisted command to a SmartThings appliance."""
    try:
        await send_command(
            hass,
            msg["device_id"],
            msg["capability"],
            msg["command"],
            list(msg["arguments"]),
        )
    except BridgeError as err:
        connection.send_error(msg["id"], ERR_SOURCE, str(err))
        return
    connection.send_result(msg["id"], {})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "home_panel/media/search",
        vol.Required("media"): vol.In(["movie", "series"]),
        vol.Required("query"): vol.All(str, vol.Length(min=1, max=100)),
    }
)
@websocket_api.async_response
async def ws_media_search(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Search for a film or series and say where it already is."""
    entry = _entry(hass)
    if entry is None:
        connection.send_error(msg["id"], ERR_NOT_SET_UP, "Home Panel is not set up")
        return
    media = entry.runtime_data.media
    media.sync(media_servers(hass, dict(entry.options)))
    try:
        results = await media.search(msg["media"], msg["query"].strip())
    except MediaSourceError as err:
        connection.send_error(msg["id"], ERR_SOURCE, str(err))
        return
    connection.send_result(msg["id"], {"results": results})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "home_panel/media/add",
        vol.Required("media"): vol.In(["movie", "series"]),
        # Not "id": every websocket message's own "id" is its sequence number.
        vol.Required("title_id"): vol.All(int, vol.Range(min=1)),
    }
)
@websocket_api.async_response
async def ws_media_add(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Add a film or series to the remote server and start downloading it."""
    entry = _entry(hass)
    if entry is None:
        connection.send_error(msg["id"], ERR_NOT_SET_UP, "Home Panel is not set up")
        return
    media = entry.runtime_data.media
    media.sync(media_servers(hass, dict(entry.options)))
    try:
        prefs = RequestPrefs.from_dict(entry.options.get(CONF_MEDIA_REQUESTS))
        added = await media.add(msg["media"], msg["title_id"], prefs)
    except MediaSourceError as err:
        connection.send_error(msg["id"], ERR_SOURCE, str(err))
        return
    connection.send_result(msg["id"], added)
