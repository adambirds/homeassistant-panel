"""Tests for the RainViewer and Open-Meteo helpers."""

from __future__ import annotations

from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.helpers.aiohttp_client import async_get_clientsession
import pytest
from pytest_homeassistant_custom_component.test_util.aiohttp import (
    AiohttpClientMocker,
)

from custom_components.home_panel.cache import TTLCache
from custom_components.home_panel.weather_api import (
    OPEN_METEO_URL,
    RAINVIEWER_MAX_ZOOM,
    RAINVIEWER_URL,
    NowcastStep,
    WeatherSourceError,
    WeatherSources,
    parse_open_meteo,
    parse_rainviewer,
    summarise,
)

RAINVIEWER = {
    "host": "https://tilecache.rainviewer.com",
    "radar": {
        "past": [
            {"time": 1700000600, "path": "/v2/radar/b"},
            {"time": 1700000000, "path": "/v2/radar/a"},
        ],
        "nowcast": [],
    },
}


def open_meteo(amounts: list[float | None]) -> dict[str, Any]:
    times = [
        f"2026-12-07T{10 + i // 4:02d}:{(i % 4) * 15:02d}" for i in range(len(amounts))
    ]
    return {"minutely_15": {"time": times, "precipitation": amounts}}


def steps(amounts: list[float]) -> list[NowcastStep]:
    data = open_meteo(list(amounts))["minutely_15"]
    return [NowcastStep(t, a) for t, a in zip(data["time"], amounts, strict=True)]


def test_parse_rainviewer_sorts_frames_and_builds_tile_urls() -> None:
    radar = parse_rainviewer(RAINVIEWER)

    assert [frame.time for frame in radar.frames] == [1700000000, 1700000600]
    assert radar.frames[0].tile_url == (
        "https://tilecache.rainviewer.com/v2/radar/a/256/{z}/{x}/{y}/2/1_1.png"
    )
    assert radar.max_zoom == RAINVIEWER_MAX_ZOOM


@pytest.mark.parametrize(
    "payload",
    [{}, {"host": "h", "radar": {"past": []}}, {"host": "h", "radar": {"past": [{}]}}],
)
def test_parse_rainviewer_rejects_bad_data(payload: dict[str, Any]) -> None:
    with pytest.raises(WeatherSourceError):
        parse_rainviewer(payload)


@pytest.mark.parametrize(
    ("amounts", "summary", "raining"),
    [
        ([0, 0, 0, 0, 0, 0, 0, 0], "No rain expected in the next 2 hours", False),
        ([0, 0, 0.3, 0.5], "Rain from 10:30", False),
        ([0.4, 0.2, 0, 0], "Rain easing around 10:30", True),
        ([0.4, 0.4, 0.4, 0.4], "Rain for the next few hours", True),
        ([0.05, 0, 0, 0], "No rain expected in the next 1 hours", False),
    ],
)
def test_summarise(amounts: list[float], summary: str, raining: bool) -> None:
    assert summarise(steps(amounts)) == (summary, raining)


def test_summarise_without_data() -> None:
    assert summarise([]) == ("No rain forecast data", False)


def test_parse_open_meteo_treats_missing_values_as_dry() -> None:
    nowcast = parse_open_meteo(open_meteo([None, 0.2]))

    assert [step.precipitation for step in nowcast.steps] == [0.0, 0.2]
    assert nowcast.summary == "Rain from 10:15"
    assert not nowcast.raining_now


def test_parse_open_meteo_rejects_bad_data() -> None:
    with pytest.raises(WeatherSourceError):
        parse_open_meteo({"minutely_15": {"time": ["a"], "precipitation": []}})


class FakeClock:
    def __init__(self) -> None:
        self.now = 0.0

    def __call__(self) -> float:
        return self.now


async def test_cache_reuses_value_until_expiry() -> None:
    clock = FakeClock()
    cache: TTLCache[int] = TTLCache(60, clock)
    calls = 0

    async def load() -> int:
        nonlocal calls
        calls += 1
        return calls

    assert await cache.get(load) == 1
    clock.now = 59
    assert await cache.get(load) == 1
    clock.now = 61
    assert await cache.get(load) == 2


async def test_cache_keeps_old_value_when_reload_fails() -> None:
    clock = FakeClock()
    cache: TTLCache[int] = TTLCache(60, clock)

    async def good() -> int:
        return 1

    async def bad() -> int:
        raise WeatherSourceError("down")

    await cache.get(good)
    clock.now = 120
    assert await cache.get(bad) == 1


async def test_cache_raises_when_nothing_cached() -> None:
    cache: TTLCache[int] = TTLCache(60, FakeClock())

    async def bad() -> int:
        raise WeatherSourceError("down")

    with pytest.raises(WeatherSourceError):
        await cache.get(bad)


async def test_sources_fetch_and_round_location(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    aioclient_mock.get(RAINVIEWER_URL, json=RAINVIEWER)
    aioclient_mock.get(OPEN_METEO_URL, json=open_meteo([0, 0.3]))
    sources = WeatherSources(
        async_get_clientsession(hass), 51.12345, -1.98765, 300, 600
    )

    radar = await sources.radar()
    nowcast = await sources.nowcast()
    await sources.radar()

    assert len(radar.frames) == 2
    assert nowcast.summary == "Rain from 10:15"
    assert aioclient_mock.call_count == 2
    query = aioclient_mock.mock_calls[1][1].query
    assert query["latitude"] == "51.12"
    assert query["longitude"] == "-1.99"


async def test_sources_wrap_http_errors(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    aioclient_mock.get(RAINVIEWER_URL, status=503)
    sources = WeatherSources(async_get_clientsession(hass), 51.0, -1.0, 300, 600)

    with pytest.raises(WeatherSourceError):
        await sources.radar()
