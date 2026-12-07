"""Tests for searching for titles and adding them to the remote server."""

from __future__ import annotations

from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.helpers.aiohttp_client import async_get_clientsession
import pytest
from pytest_homeassistant_custom_component.test_util.aiohttp import (
    AiohttpClientMocker,
)

from custom_components.home_panel.media_api import (
    MediaServer,
    MediaSourceError,
    MediaSources,
    RequestPrefs,
    add_payload,
    library_ids,
    most_used,
    parse_lookup,
)

REMOTE_RADARR = MediaServer(
    id="r1",
    name="Remote",
    kind="radarr",
    url="https://remote.example.com/radarr",
    role="active",
    api_key="remote-key",
)
LOCAL_RADARR = MediaServer(
    id="r2",
    name="Local",
    kind="radarr",
    url="http://nas.local:7878",
    role="archive",
    api_key="local-key",
)
REMOTE_SONARR = MediaServer(
    id="s1",
    name="Remote",
    kind="sonarr",
    url="https://remote.example.com/sonarr",
    role="active",
    api_key="remote-key",
)

MOVIE = {
    "title": "Example Film",
    "year": 2024,
    "tmdbId": 101,
    "overview": "A film.",
    "remotePoster": "https://img.example.com/101.jpg",
    "images": [],
}


def sources(hass: HomeAssistant, *servers: MediaServer) -> MediaSources:
    media = MediaSources(async_get_clientsession(hass), 30, 900)
    media.sync(list(servers))
    return media


def test_library_ids_reads_the_right_field() -> None:
    assert library_ids("radarr", [{"tmdbId": 1}, {"tmdbId": "x"}, "bad"]) == {1}
    assert library_ids("sonarr", [{"tvdbId": 7}, {"tmdbId": 1}]) == {7}
    with pytest.raises(MediaSourceError):
        library_ids("radarr", {"not": "a list"})


def test_parse_lookup_marks_owned_titles_and_skips_junk() -> None:
    results = [
        MOVIE,
        {**MOVIE, "title": "Duplicate"},
        {"title": "No id"},
        {"title": "Owned locally", "tmdbId": 202, "year": 0},
        {"title": "On both", "tmdbId": 303, "overview": "x" * 500},
    ]
    parsed = parse_lookup("radarr", results, remote={303}, local={202, 303})
    assert [item["title"] for item in parsed] == [
        "Example Film",
        "Owned locally",
        "On both",
    ]
    first, local, both = parsed
    assert first == {
        "id": 101,
        "title": "Example Film",
        "year": 2024,
        "overview": "A film.",
        "poster": "https://img.example.com/101.jpg",
        "on_remote": False,
        "on_local": False,
    }
    assert local["year"] is None
    assert local["on_local"] and not local["on_remote"]
    assert both["on_remote"] and both["on_local"]
    assert len(both["overview"]) == 300


def test_most_used() -> None:
    items = [{"q": 1}, {"q": 4}, {"q": 4}, {"other": 1}]
    assert most_used(items, "q") == 4
    assert most_used([], "q") is None
    assert most_used(None, "q") is None


def test_add_payload_follows_the_library() -> None:
    library = [
        {"qualityProfileId": 4, "rootFolderPath": "/data/films"},
        {"qualityProfileId": 4, "rootFolderPath": "/data/films"},
        {"qualityProfileId": 1, "rootFolderPath": "/old"},
    ]
    roots = [{"path": "/data/films"}, {"path": "/data/other"}]
    found = {**MOVIE, "id": 0, "movieMetadataId": 70, "path": "/x", "hasFile": False}
    body = add_payload("radarr", found, library, [], roots)
    assert body["qualityProfileId"] == 4
    assert body["rootFolderPath"] == "/data/films"
    assert body["monitored"] is True
    assert body["addOptions"] == {"searchForMovie": True}
    assert body["minimumAvailability"] == "released"
    assert body["tmdbId"] == 101
    assert set(body) == {
        "tmdbId",
        "title",
        "year",
        "qualityProfileId",
        "rootFolderPath",
        "monitored",
        "minimumAvailability",
        "addOptions",
    }


def test_add_payload_falls_back_for_an_empty_library() -> None:
    body = add_payload(
        "sonarr",
        {"title": "Show", "tvdbId": 9},
        [],
        [{"id": 2, "name": "HD"}],
        [{"path": "/tv"}],
        legacy_language_profile=1,
    )
    assert body["qualityProfileId"] == 2
    assert body["rootFolderPath"] == "/tv"
    assert body["seasonFolder"] is True
    assert body["addOptions"]["searchForMissingEpisodes"] is True
    assert body["languageProfileId"] == 1


def test_add_payload_needs_a_profile_and_folder() -> None:
    with pytest.raises(MediaSourceError):
        add_payload("radarr", MOVIE, [], [], [])


async def test_search_checks_remote_and_local(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    aioclient_mock.get(
        f"{REMOTE_RADARR.url}/api/v3/movie/lookup",
        json=[MOVIE, {"title": "Owned", "tmdbId": 202}],
    )
    aioclient_mock.get(f"{REMOTE_RADARR.url}/api/v3/movie", json=[])
    aioclient_mock.get(f"{LOCAL_RADARR.url}/api/v3/movie", json=[{"tmdbId": 202}])
    media = sources(hass, REMOTE_RADARR, LOCAL_RADARR)

    results = await media.search("movie", "example")

    assert [(r["id"], r["on_remote"], r["on_local"]) for r in results] == [
        (101, False, False),
        (202, False, True),
    ]
    lookup = next(
        call for call in aioclient_mock.mock_calls if "lookup" in str(call[1])
    )
    assert lookup[1].query["term"] == "example"
    assert lookup[3]["X-Api-Key"] == "remote-key"


async def test_search_survives_an_unreachable_local_server(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    aioclient_mock.get(f"{REMOTE_RADARR.url}/api/v3/movie/lookup", json=[MOVIE])
    aioclient_mock.get(f"{REMOTE_RADARR.url}/api/v3/movie", json=[])
    aioclient_mock.get(f"{LOCAL_RADARR.url}/api/v3/movie", exc=TimeoutError())
    media = sources(hass, REMOTE_RADARR, LOCAL_RADARR)

    results = await media.search("movie", "example")

    assert results[0]["on_local"] is False


async def test_search_needs_a_remote_server(hass: HomeAssistant) -> None:
    media = sources(hass, LOCAL_RADARR)
    with pytest.raises(MediaSourceError, match="No remote radarr"):
        await media.search("movie", "example")


async def test_add_sends_only_to_the_remote_server(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    url = REMOTE_RADARR.url
    aioclient_mock.get(f"{url}/api/v3/movie/lookup/tmdb", json=MOVIE)
    aioclient_mock.get(
        f"{url}/api/v3/movie",
        json=[{"tmdbId": 5, "qualityProfileId": 3, "rootFolderPath": "/films"}],
    )
    aioclient_mock.get(f"{url}/api/v3/qualityprofile", json=[{"id": 1}])
    aioclient_mock.get(f"{url}/api/v3/rootfolder", json=[{"path": "/films"}])
    aioclient_mock.post(
        f"{url}/api/v3/movie", json={"id": 99, "tmdbId": 101, "title": "Example Film"}
    )
    aioclient_mock.get(
        f"{url}/api/v3/movie/99",
        json={"id": 99, "tmdbId": 101, "title": "Example Film"},
    )
    media = sources(hass, REMOTE_RADARR, LOCAL_RADARR)

    added = await media.add("movie", 101)

    assert added == {"id": 101, "title": "Example Film"}
    posts = [call for call in aioclient_mock.mock_calls if call[0] == "POST"]
    assert len(posts) == 1
    body: dict[str, Any] = posts[0][2]
    assert str(posts[0][1]).startswith(url)
    assert body["tmdbId"] == 101
    assert body["qualityProfileId"] == 3
    assert body["rootFolderPath"] == "/films"
    assert body["addOptions"] == {"searchForMovie": True}


async def test_add_refuses_a_title_already_there(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    url = REMOTE_RADARR.url
    aioclient_mock.get(f"{url}/api/v3/movie/lookup/tmdb", json=MOVIE)
    aioclient_mock.get(f"{url}/api/v3/movie", json=[{"tmdbId": 101}])
    aioclient_mock.get(f"{url}/api/v3/qualityprofile", json=[{"id": 1}])
    aioclient_mock.get(f"{url}/api/v3/rootfolder", json=[{"path": "/films"}])
    media = sources(hass, REMOTE_RADARR)

    with pytest.raises(MediaSourceError, match="already"):
        await media.add("movie", 101)
    assert not [call for call in aioclient_mock.mock_calls if call[0] == "POST"]


async def test_add_series_on_sonarr_v3_sets_a_language_profile(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    url = REMOTE_SONARR.url
    show = {"title": "Example Show", "tvdbId": 9, "year": 2020}
    aioclient_mock.get(
        f"{url}/api/v3/series/lookup", json=[{"title": "Other", "tvdbId": 8}, show]
    )
    aioclient_mock.get(f"{url}/api/v3/series", json=[])
    aioclient_mock.get(f"{url}/api/v3/qualityprofile", json=[{"id": 6}])
    aioclient_mock.get(f"{url}/api/v3/rootfolder", json=[{"path": "/tv"}])
    aioclient_mock.get(f"{url}/api/v3/system/status", json={"version": "3.0.10"})
    aioclient_mock.get(f"{url}/api/v3/languageprofile", json=[{"id": 1}])
    aioclient_mock.post(f"{url}/api/v3/series", json={"id": 1, "tvdbId": 9})
    aioclient_mock.get(f"{url}/api/v3/series/1", json={"id": 1, "tvdbId": 9})
    media = sources(hass, REMOTE_SONARR)

    await media.add("series", 9)

    [post] = [call for call in aioclient_mock.mock_calls if call[0] == "POST"]
    assert post[2]["tvdbId"] == 9
    assert post[2]["languageProfileId"] == 1
    assert post[2]["qualityProfileId"] == 6


async def test_add_unknown_title(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    url = REMOTE_SONARR.url
    aioclient_mock.get(f"{url}/api/v3/series/lookup", json=[])
    media = sources(hass, REMOTE_SONARR)
    with pytest.raises(MediaSourceError, match="couldn't be found"):
        await media.add("series", 9)


def test_request_prefs_from_options() -> None:
    assert RequestPrefs.from_dict(None) == RequestPrefs()
    prefs = RequestPrefs.from_dict(
        {"sonarr_profile": " TV ", "radarr_availability": "bogus"}
    )
    assert prefs.sonarr_profile == "TV"
    assert prefs.radarr_availability == "released"
    assert prefs.profile("sonarr") == "TV"
    assert prefs.profile("radarr") == ""


def test_add_payload_uses_the_chosen_profile_by_name() -> None:
    library = [{"qualityProfileId": 1}, {"qualityProfileId": 1}]
    profiles = [{"id": 1, "name": "Any"}, {"id": 7, "name": "Film Profile"}]
    prefs = RequestPrefs(radarr_profile="film profile", radarr_availability="inCinemas")
    body = add_payload(
        "radarr", MOVIE, library, profiles, [{"path": "/f"}], None, prefs
    )
    assert body["qualityProfileId"] == 7
    assert body["minimumAvailability"] == "inCinemas"


def test_add_payload_refuses_a_missing_profile() -> None:
    prefs = RequestPrefs(sonarr_profile="Gone")
    with pytest.raises(MediaSourceError, match='"Gone"'):
        add_payload(
            "sonarr",
            {"tvdbId": 1},
            [],
            [{"id": 1, "name": "Any"}],
            [{"path": "/tv"}],
            None,
            prefs,
        )


async def test_remote_profiles(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    aioclient_mock.get(
        f"{REMOTE_RADARR.url}/api/v3/qualityprofile",
        json=[{"id": 1, "name": "Any"}, {"id": 2, "name": "HD"}, {"id": 3}],
    )
    media = sources(hass, REMOTE_RADARR)
    assert await media.remote_profiles("movie") == ["Any", "HD"]
    assert await media.remote_profiles("series") == []


async def test_add_reports_when_the_server_adds_another_title(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    url = REMOTE_RADARR.url
    aioclient_mock.get(f"{url}/api/v3/movie/lookup/tmdb", json=MOVIE)
    aioclient_mock.get(f"{url}/api/v3/movie", json=[])
    aioclient_mock.get(f"{url}/api/v3/qualityprofile", json=[{"id": 1}])
    aioclient_mock.get(f"{url}/api/v3/rootfolder", json=[{"path": "/films"}])
    aioclient_mock.post(
        f"{url}/api/v3/movie", json={"id": 5, "tmdbId": 70, "title": "Wrong Film"}
    )
    aioclient_mock.get(
        f"{url}/api/v3/movie/5", json={"id": 5, "tmdbId": 70, "title": "Wrong Film"}
    )
    media = sources(hass, REMOTE_RADARR)

    with pytest.raises(MediaSourceError, match="Wrong Film instead"):
        await media.add("movie", 101)


async def test_add_reads_the_stored_entry_back(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    url = REMOTE_RADARR.url
    aioclient_mock.get(f"{url}/api/v3/movie/lookup/tmdb", json=MOVIE)
    aioclient_mock.get(
        f"{url}/api/v3/movie/124", json={"id": 124, "tmdbId": 5, "title": "Stored Film"}
    )
    aioclient_mock.get(f"{url}/api/v3/movie", json=[])
    aioclient_mock.get(f"{url}/api/v3/qualityprofile", json=[{"id": 1}])
    aioclient_mock.get(f"{url}/api/v3/rootfolder", json=[{"path": "/films"}])
    aioclient_mock.post(
        f"{url}/api/v3/movie", json={"id": 124, "tmdbId": 101, "title": "Example Film"}
    )
    media = sources(hass, REMOTE_RADARR)

    with pytest.raises(MediaSourceError, match="Stored Film instead"):
        await media.add("movie", 101)
