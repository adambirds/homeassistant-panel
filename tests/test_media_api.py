"""Tests for the Sonarr, Radarr and qBittorrent clients."""

from __future__ import annotations

import asyncio
from dataclasses import replace
from datetime import UTC, datetime
from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.helpers.aiohttp_client import async_get_clientsession
import pytest
from pytest_homeassistant_custom_component.test_util.aiohttp import (
    AiohttpClientMocker,
)

from custom_components.home_panel.media_api import (
    MediaAuthError,
    MediaClient,
    MediaServer,
    MediaSourceError,
    MediaSources,
    parse_arr_queue,
    parse_library,
    parse_qbittorrent,
    parse_radarr_calendar,
    parse_sonarr_calendar,
    web_url,
)

SONARR = MediaServer(
    id="s1",
    name="Seedbox",
    kind="sonarr",
    url="https://media.example.com/sonarr",
    api_key="secret-key",
)
QBIT = MediaServer(
    id="q1",
    name="Torrents",
    kind="qbittorrent",
    url="https://qbit.example.com",
    username="admin",
    password="secret-password",
)


def poster(url: str) -> list[dict[str, str]]:
    return [
        {"coverType": "banner", "remoteUrl": "https://img.example.com/banner.jpg"},
        {"coverType": "poster", "remoteUrl": url},
    ]


def test_server_from_options_strips_trailing_slash() -> None:
    server = MediaServer.from_dict(
        {"id": "a", "name": "Local", "kind": "radarr", "url": "http://nas:7878/"}
    )
    assert server.url == "http://nas:7878"
    assert server.role == "active"
    assert server.public() == {
        "id": "a",
        "name": "Local",
        "kind": "radarr",
        "role": "active",
        "web_url": "http://nas:7878/",
    }


@pytest.mark.parametrize(
    ("url", "expected"),
    [
        ("https://box.example:443/sonarr", "https://box.example:443/sonarr/"),
        ("http://user:secret@nas:8989/", "http://nas:8989/"),
        ("http://[::1]:7878", "http://[::1]:7878/"),
        ("ftp://nas", None),
    ],
)
def test_web_url(url: str, expected: str | None) -> None:
    assert web_url(url) == expected


@pytest.mark.parametrize("field", ["kind", "role"])
def test_server_from_options_rejects_unknown_values(field: str) -> None:
    data = {"id": "a", "name": "x", "kind": "sonarr", "url": "http://x", field: "bad"}
    with pytest.raises(ValueError):
        MediaServer.from_dict(data)


def test_sonarr_calendar_sorts_and_formats() -> None:
    episodes = [
        {
            "seasonNumber": 2,
            "episodeNumber": 5,
            "title": "Later",
            "airDateUtc": "2026-12-10T21:00:00Z",
            "hasFile": False,
            "series": {"title": "Show B", "images": poster("https://img/b.jpg")},
        },
        {
            "seasonNumber": 1,
            "episodeNumber": 1,
            "title": "",
            "airDateUtc": "2026-12-08T21:00:00Z",
            "hasFile": True,
            "series": {"title": "Show A", "images": []},
        },
        {"title": "No date"},
    ]

    upcoming = parse_sonarr_calendar(episodes)

    assert [item["title"] for item in upcoming] == ["Show A", "Show B"]
    assert upcoming[0]["subtitle"] == "S01E01 · TBA"
    assert upcoming[0]["poster"] is None
    assert upcoming[1]["subtitle"] == "S02E05 · Later"
    assert upcoming[1]["poster"] == "https://img/b.jpg"
    assert upcoming[1]["has_file"] is False


def test_radarr_calendar_uses_first_release_in_window() -> None:
    start = datetime(2026, 12, 7, tzinfo=UTC)
    end = datetime(2026, 12, 21, tzinfo=UTC)
    movies = [
        {
            "title": "Film",
            "year": 2026,
            "inCinemas": "2026-10-01T00:00:00Z",
            "digitalRelease": "2026-12-12T00:00:00Z",
            "physicalRelease": "2027-01-20T00:00:00Z",
            "images": poster("https://img/f.jpg"),
        },
        {"title": "Out of range", "inCinemas": "2027-03-01T00:00:00Z"},
    ]

    upcoming = parse_radarr_calendar(movies, start, end)

    assert len(upcoming) == 1
    assert upcoming[0]["subtitle"] == "2026 · Digital"
    assert upcoming[0]["date"].startswith("2026-12-12")


def test_queue_progress_and_titles() -> None:
    payload = {
        "records": [
            {
                "title": "Show.S01E02.1080p",
                "size": 1000,
                "sizeleft": 250,
                "trackedDownloadState": "downloading",
                "series": {"title": "Show"},
                "episode": {"seasonNumber": 1, "episodeNumber": 2},
            }
        ]
    }

    [item] = parse_arr_queue("sonarr", payload)

    assert item["title"] == "Show"
    assert item["detail"] == "S01E02"
    assert item["progress"] == 75.0
    assert item["status"] == "downloading"

    with pytest.raises(MediaSourceError):
        parse_arr_queue("radarr", {"bad": True})


def test_library_counts_and_storage() -> None:
    series = [
        {"statistics": {"episodeFileCount": 10, "sizeOnDisk": 5_000}},
        {"statistics": {"episodeFileCount": 3, "sizeOnDisk": 1_000}},
        {"title": "no stats"},
    ]
    roots = [{"path": "/data/tv"}, {"path": "/data/tv2"}]
    disks = [
        {"path": "/", "freeSpace": 1, "totalSpace": 2},
        {"path": "/data", "freeSpace": 400, "totalSpace": 1000},
    ]

    library = parse_library("sonarr", series, roots, disks)

    assert library["titles"] == 3
    assert library["files"] == 13
    assert library["size"] == 6_000
    # Both root folders sit on the same disk, so it is listed once.
    assert library["storage"] == [{"path": "/data/tv", "free": 400, "total": 1000}]

    movies = [{"hasFile": True, "sizeOnDisk": 7}, {"hasFile": False}]
    assert parse_library("radarr", movies, [], [])["files"] == 1


def test_qbittorrent_downloads_sorted_by_speed() -> None:
    summary, downloads = parse_qbittorrent(
        {"dl_info_speed": 2048, "up_info_speed": 10},
        [
            {"name": "slow", "progress": 0.5, "dlspeed": 1, "eta": 8640000},
            {"name": "fast", "progress": 0.25, "dlspeed": 900, "eta": 60},
        ],
    )

    assert summary == {"download_speed": 2048, "upload_speed": 10}
    assert [d["title"] for d in downloads] == ["fast", "slow"]
    assert downloads[0]["progress"] == 25.0
    assert downloads[0]["eta_seconds"] == 60
    assert downloads[1]["eta_seconds"] is None


def mock_sonarr(aioclient_mock: AiohttpClientMocker, url: str = SONARR.url) -> None:
    aioclient_mock.get(f"{url}/api/v3/queue", json={"records": []})
    aioclient_mock.get(
        f"{url}/api/v3/history/since",
        json=[
            {
                "eventType": "downloadFolderImported",
                "date": "2026-12-07T19:00:00Z",
                "series": {"title": "Show"},
                "episode": {"seasonNumber": 2, "episodeNumber": 3, "title": "Pilot"},
            }
        ],
    )
    aioclient_mock.get(
        f"{url}/api/v3/calendar",
        json=[
            {
                "seasonNumber": 1,
                "episodeNumber": 1,
                "airDateUtc": "2026-12-08T21:00:00Z",
                "series": {"title": "Show"},
            }
        ],
    )
    aioclient_mock.get(f"{url}/api/v3/series", json=[{"statistics": {}}])
    aioclient_mock.get(f"{url}/api/v3/rootfolder", json=[])
    aioclient_mock.get(f"{url}/api/v3/diskspace", json=[])


async def test_sonarr_summary_sends_key_and_hides_it(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    mock_sonarr(aioclient_mock)
    client = MediaClient(async_get_clientsession(hass), SONARR, 30, 900)

    summary = await client.summary()

    assert summary["ok"] is True
    assert summary["upcoming"][0]["title"] == "Show"
    assert summary["library"]["titles"] == 1
    assert summary["recent"][0]["subtitle"] == "S02E03 · Pilot"
    assert "secret-key" not in repr(summary)
    headers = [call[3] for call in aioclient_mock.mock_calls]
    assert all(h["X-Api-Key"] == "secret-key" for h in headers)


async def test_one_failing_server_does_not_hide_others(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    mock_sonarr(aioclient_mock)
    broken = MediaServer(
        id="r1", name="Local", kind="radarr", url="http://nas:7878", api_key="k"
    )
    aioclient_mock.get("http://nas:7878/api/v3/queue", status=401)
    aioclient_mock.get("http://nas:7878/api/v3/history/since", status=401)
    aioclient_mock.get("http://nas:7878/api/v3/calendar", status=500)
    sources = MediaSources(async_get_clientsession(hass), 30, 900)
    sources.sync([SONARR, broken])

    first, second = await sources.summary()

    assert first["ok"] is True
    assert second["ok"] is False
    assert "Local" in second["error"]


async def test_qbittorrent_logs_in_and_reuses_cookie(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    aioclient_mock.post(
        f"{QBIT.url}/api/v2/auth/login", text="Ok.", cookies={"SID": "abc"}
    )
    aioclient_mock.get(f"{QBIT.url}/api/v2/transfer/info", json={"dl_info_speed": 5})
    aioclient_mock.get(
        f"{QBIT.url}/api/v2/torrents/info",
        json=[{"name": "t", "progress": 1, "dlspeed": 0}],
    )
    client = MediaClient(async_get_clientsession(hass), QBIT, 30, 900)

    summary = await client.summary()

    assert summary["transfer"]["download_speed"] == 5
    assert summary["queue"][0]["title"] == "t"
    logins = [c for c in aioclient_mock.mock_calls if c[1].path.endswith("login")]
    assert len(logins) == 1
    gets: list[Any] = [c[3] for c in aioclient_mock.mock_calls if c[0] == "GET"]
    assert all(h["Cookie"] == "SID=abc" for h in gets)
    assert "secret-password" not in repr(summary)


async def test_qbittorrent_ok_without_a_new_cookie_is_a_login(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    # qBittorrent answers "Ok." with no cookie when the session sent is valid.
    aioclient_mock.post(f"{QBIT.url}/api/v2/auth/login", text="Ok.")
    aioclient_mock.get(f"{QBIT.url}/api/v2/transfer/info", json={})
    client = MediaClient(async_get_clientsession(hass), QBIT, 30, 900)

    await client.check()


async def test_qbittorrent_expired_session_logs_in_once(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    aioclient_mock.post(
        f"{QBIT.url}/api/v2/auth/login", text="Ok.", cookies={"SID": "new"}
    )
    client = MediaClient(async_get_clientsession(hass), QBIT, 30, 900)
    client._cookie = "SID=old"

    # Two requests found SID=old expired; only the first logs in again.
    await asyncio.gather(client._login(stale="SID=old"), client._login(stale="SID=old"))

    logins = [c for c in aioclient_mock.mock_calls if c[1].path.endswith("login")]
    assert len(logins) == 1
    assert client._cookie == "SID=new"


async def test_qbittorrent_rejected_login(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    aioclient_mock.post(f"{QBIT.url}/api/v2/auth/login", text="Fails.")
    client = MediaClient(async_get_clientsession(hass), QBIT, 30, 900)

    with pytest.raises(MediaAuthError):
        await client.check()


async def test_unreachable_server(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    aioclient_mock.get(f"{SONARR.url}/api/v3/system/status", exc=TimeoutError())
    client = MediaClient(async_get_clientsession(hass), SONARR, 30, 900)

    with pytest.raises(MediaSourceError) as err:
        await client.check()
    assert not isinstance(err.value, MediaAuthError)


async def test_sync_keeps_unchanged_clients(hass: HomeAssistant) -> None:
    sources = MediaSources(async_get_clientsession(hass), 30, 900)
    sources.sync([SONARR, QBIT])
    [sonarr, _] = sources._clients.values()

    sources.sync([SONARR])
    assert list(sources._clients.values()) == [sonarr]

    sources.sync([replace(SONARR, api_key="new")])
    assert sources._clients["s1"] is not sonarr
    assert sources.servers[0].api_key == "new"
