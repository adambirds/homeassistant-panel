"""Webhooks from the remote Sonarr and Radarr, so the Media page updates at once.

The integration registers one Home Assistant webhook and adds a "Home Panel"
Webhook connection to each remote Sonarr and Radarr, pointing at it. When a
server grabs or imports something, it calls the webhook; the panel drops that
server's cached answers and tells open Media pages to reload.
"""

from __future__ import annotations

import logging
from typing import TYPE_CHECKING, Any
from urllib.parse import urlencode

from aiohttp import web
from homeassistant.components import webhook
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.dispatcher import async_dispatcher_send
from homeassistant.helpers.network import NoURLAvailableError, get_url

from .const import CONF_WEBHOOK_ID, DOMAIN, SIGNAL_MEDIA_UPDATED
from .media_api import MediaSourceError

if TYPE_CHECKING:
    from . import HomePanelConfigEntry

_LOGGER = logging.getLogger(__name__)


def webhook_id(hass: HomeAssistant, entry: HomePanelConfigEntry) -> str:
    """The entry's webhook id, created and saved the first time."""
    if ident := entry.data.get(CONF_WEBHOOK_ID):
        return str(ident)
    ident = webhook.async_generate_id()
    hass.config_entries.async_update_entry(
        entry, data={**entry.data, CONF_WEBHOOK_ID: ident}
    )
    return ident


@callback
def async_register(hass: HomeAssistant, entry: HomePanelConfigEntry) -> str:
    """Listen for the servers' webhooks until the entry unloads."""
    ident = webhook_id(hass, entry)

    async def handle(
        hass: HomeAssistant, _ident: str, request: web.Request
    ) -> web.Response:
        server = request.query.get("server", "")
        client = entry.runtime_data.media.client(server)
        if client is None:
            return web.Response(status=200)
        try:
            payload: Any = await request.json()
        except ValueError:
            payload = {}
        event = str(payload.get("eventType") or "") if isinstance(payload, dict) else ""
        client.invalidate()
        async_dispatcher_send(
            hass, SIGNAL_MEDIA_UPDATED, {"server": server, "event": event}
        )
        return web.Response(status=200)

    webhook.async_register(
        hass,
        DOMAIN,
        "Home Panel media",
        ident,
        handle,
        local_only=False,
        allowed_methods=["POST"],
    )
    entry.async_on_unload(lambda: webhook.async_unregister(hass, ident))
    return ident


async def async_configure_servers(
    hass: HomeAssistant, entry: HomePanelConfigEntry, ident: str
) -> None:
    """Point each remote Sonarr and Radarr's Webhook connection at Home Assistant."""
    clients = entry.runtime_data.media.webhook_clients()
    if not clients:
        return
    try:
        base = get_url(hass, allow_internal=False, prefer_external=True)
    except NoURLAvailableError:
        _LOGGER.warning(
            "Home Assistant has no external URL, so Sonarr and Radarr can't "
            "send webhooks; the Media page will refresh on a timer instead"
        )
        return
    path = webhook.async_generate_path(ident)
    for client in clients:
        url = f"{base}{path}?{urlencode({'server': client.server.id})}"
        try:
            changed = await client.ensure_webhook(url)
        except MediaSourceError as err:
            _LOGGER.warning(
                "Couldn't set up the webhook on %s %s: %s",
                client.server.kind,
                client.server.name,
                err,
            )
            continue
        if changed:
            _LOGGER.info(
                "Set up the Home Panel webhook on %s %s",
                client.server.kind,
                client.server.name,
            )
