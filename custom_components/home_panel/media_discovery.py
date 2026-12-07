"""Find media servers already set up in Home Assistant's own integrations.

The Sonarr, Radarr and qBittorrent integrations store each server's URL and
credentials, so the panel reuses them instead of asking for them again.
"""

from __future__ import annotations

from collections.abc import Mapping
import ipaddress
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
import yarl

from .media_api import KINDS, Kind, MediaServer, Role

GENERIC_TITLES = {"sonarr", "radarr", "qbittorrent"}


def is_local(url: str) -> bool:
    """Whether a URL points at the home network rather than a remote host."""
    host = yarl.URL(url).host or ""
    try:
        return ipaddress.ip_address(host).is_private
    except ValueError:
        return host == "localhost" or host.endswith((".local", ".lan", ".home.arpa"))


def server_from_entry(kind: Kind, entry: ConfigEntry) -> MediaServer | None:
    """A media server from an integration's config entry, if it has a URL."""
    data: Mapping[str, Any] = entry.data
    url = data.get("url")
    if not isinstance(url, str) or not url:
        return None
    local = is_local(url)
    # A server on the home network is the archive; remote ones download.
    role: Role = "archive" if local else "active"
    name = entry.title
    if not name or name.lower() in GENERIC_TITLES or name == yarl.URL(url).host:
        name = "Local" if local else "Remote"
    return MediaServer(
        id=entry.entry_id,
        name=name,
        kind=kind,
        url=url.rstrip("/"),
        role=role,
        api_key=str(data.get("api_key") or ""),
        username=str(data.get("username") or ""),
        password=str(data.get("password") or ""),
        verify_ssl=bool(data.get("verify_ssl", True)),
    )


def discovered_servers(hass: HomeAssistant) -> list[MediaServer]:
    """Servers from loaded Sonarr, Radarr and qBittorrent integrations."""
    servers: list[MediaServer] = []
    for kind in KINDS:
        for entry in hass.config_entries.async_loaded_entries(kind):
            server = server_from_entry(kind, entry)
            if server is not None:
                servers.append(server)
    return servers
