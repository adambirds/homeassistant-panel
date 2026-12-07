"""Tests for reusing HA's Sonarr, Radarr and qBittorrent integrations."""

from __future__ import annotations

from collections.abc import Iterator

from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant
import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.home_panel.media_discovery import discovered_servers, is_local


@pytest.mark.parametrize(
    ("url", "local"),
    [
        ("http://192.168.0.10:8989", True),
        ("http://nas.local:7878", True),
        ("https://seedbox.example.com/sonarr", False),
        ("https://8.8.8.8", False),
    ],
)
def test_is_local(url: str, local: bool) -> None:
    assert is_local(url) is local


@pytest.fixture
def entries(hass: HomeAssistant) -> Iterator[list[MockConfigEntry]]:
    """Mark the fake entries unloaded afterwards so teardown doesn't load them.

    The real integrations' libraries aren't installed for these tests.
    """
    added: list[MockConfigEntry] = []
    yield added
    for entry in added:
        entry.mock_state(hass, ConfigEntryState.NOT_LOADED)


def add(
    entries: list[MockConfigEntry],
    hass: HomeAssistant,
    domain: str,
    title: str,
    data: dict[str, object],
    state: ConfigEntryState = ConfigEntryState.LOADED,
) -> MockConfigEntry:
    entry = MockConfigEntry(domain=domain, title=title, data=data, state=state)
    entry.add_to_hass(hass)
    entries.append(entry)
    return entry


async def test_discovers_loaded_entries(
    hass: HomeAssistant, entries: list[MockConfigEntry]
) -> None:
    remote = add(
        entries,
        hass,
        "sonarr",
        "seedbox.example.com",
        {
            "url": "https://seedbox.example.com/sonarr/",
            "api_key": "k1",
            "verify_ssl": True,
        },
    )
    add(
        entries,
        hass,
        "radarr",
        "Radarr",
        {"url": "http://192.168.0.10:7878", "api_key": "k2", "verify_ssl": False},
    )
    add(
        entries,
        hass,
        "qbittorrent",
        "qBittorrent",
        {
            "url": "https://seedbox.example.com/qbittorrent",
            "username": "u",
            "password": "p",
            "verify_ssl": True,
        },
    )
    add(
        entries,
        hass,
        "sonarr",
        "broken",
        {"url": "http://x", "api_key": "k"},
        state=ConfigEntryState.SETUP_ERROR,
    )

    servers = {server.kind: server for server in discovered_servers(hass)}

    assert set(servers) == {"sonarr", "radarr", "qbittorrent"}
    sonarr = servers["sonarr"]
    assert sonarr.id == remote.entry_id
    assert sonarr.name == "Remote"
    assert sonarr.role == "active"
    assert sonarr.url == "https://seedbox.example.com/sonarr"
    assert sonarr.api_key == "k1"
    radarr = servers["radarr"]
    assert radarr.name == "Local"
    assert radarr.role == "archive"
    assert radarr.verify_ssl is False
    assert servers["qbittorrent"].password == "p"
