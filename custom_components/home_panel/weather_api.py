"""Free weather sources: RainViewer radar frames and Open-Meteo nowcast.

This module has no Home Assistant imports so it can be tested on its own.
"""

from __future__ import annotations

from collections.abc import Awaitable, Callable, Mapping, Sequence
from dataclasses import asdict, dataclass
import time
from typing import Any

import aiohttp

RAINVIEWER_URL = "https://api.rainviewer.com/public/weather-maps.json"
OPEN_METEO_URL = "https://api.open-meteo.com/v1/forecast"
# RainViewer's free tiles stop at zoom 7; higher zooms return a placeholder.
RAINVIEWER_MAX_ZOOM = 7
# Below this many millimetres per 15 minutes counts as dry.
RAIN_THRESHOLD_MM = 0.1
NOWCAST_STEPS = 12  # 12 x 15 minutes = the next 3 hours
REQUEST_TIMEOUT = aiohttp.ClientTimeout(total=15)


class WeatherSourceError(Exception):
    """A weather source could not be reached or sent bad data."""


@dataclass(frozen=True, slots=True)
class RadarFrame:
    """One radar image set, as a Leaflet tile URL template."""

    time: int
    tile_url: str


@dataclass(frozen=True, slots=True)
class Radar:
    """Recent radar frames, oldest first."""

    frames: list[RadarFrame]
    max_zoom: int
    attribution: str

    def as_dict(self) -> dict[str, Any]:
        """Return a JSON-friendly dict."""
        return asdict(self)


@dataclass(frozen=True, slots=True)
class NowcastStep:
    """Rain expected in one 15-minute slot."""

    time: str
    precipitation: float


@dataclass(frozen=True, slots=True)
class Nowcast:
    """Rain over the next few hours with a one-line summary."""

    steps: list[NowcastStep]
    summary: str
    raining_now: bool

    def as_dict(self) -> dict[str, Any]:
        """Return a JSON-friendly dict."""
        return asdict(self)


def parse_rainviewer(payload: Mapping[str, Any]) -> Radar:
    """Build radar frames from RainViewer's weather-maps.json."""
    try:
        host = str(payload["host"])
        past: Sequence[Mapping[str, Any]] = payload["radar"]["past"]
        frames = [
            RadarFrame(
                time=int(frame["time"]),
                # size 256, colour scheme 2, smoothed, show snow
                tile_url=f"{host}{frame['path']}/256/{{z}}/{{x}}/{{y}}/2/1_1.png",
            )
            for frame in past
        ]
    except (KeyError, TypeError, ValueError) as err:
        raise WeatherSourceError(f"Unexpected RainViewer data: {err}") from err
    if not frames:
        raise WeatherSourceError("RainViewer returned no radar frames")
    frames.sort(key=lambda frame: frame.time)
    return Radar(
        frames=frames,
        max_zoom=RAINVIEWER_MAX_ZOOM,
        attribution='Radar <a href="https://www.rainviewer.com/">RainViewer</a>',
    )


def _clock(iso_time: str) -> str:
    return iso_time[11:16]


def summarise(steps: Sequence[NowcastStep]) -> tuple[str, bool]:
    """Describe the coming rain in one line, and whether it is raining now."""
    if not steps:
        return "No rain forecast data", False
    wet = [step.precipitation >= RAIN_THRESHOLD_MM for step in steps]
    if wet[0]:
        if all(wet):
            return "Rain for the next few hours", True
        return f"Rain easing around {_clock(steps[wet.index(False)].time)}", True
    if any(wet):
        return f"Rain from {_clock(steps[wet.index(True)].time)}", False
    hours = len(steps) * 15 // 60
    return f"No rain expected in the next {hours} hours", False


def parse_open_meteo(payload: Mapping[str, Any]) -> Nowcast:
    """Build a nowcast from Open-Meteo's minutely_15 response."""
    try:
        block = payload["minutely_15"]
        times: Sequence[str] = block["time"]
        amounts: Sequence[float | None] = block["precipitation"]
        steps = [
            NowcastStep(time=str(when), precipitation=float(amount or 0.0))
            for when, amount in zip(times, amounts, strict=True)
        ]
    except (KeyError, TypeError, ValueError) as err:
        raise WeatherSourceError(f"Unexpected Open-Meteo data: {err}") from err
    summary, raining_now = summarise(steps)
    return Nowcast(steps=steps, summary=summary, raining_now=raining_now)


class TTLCache[T]:
    """Keep one value for a fixed number of seconds."""

    def __init__(self, ttl: float, clock: Callable[[], float] = time.monotonic) -> None:
        self._ttl = ttl
        self._clock = clock
        self._value: T | None = None
        self._expires = 0.0

    async def get(self, load: Callable[[], Awaitable[T]]) -> T:
        """Return the cached value, loading it again once it has expired.

        If loading fails and an older value exists, the older value is kept.
        """
        now = self._clock()
        if self._value is not None and now < self._expires:
            return self._value
        try:
            value = await load()
        except WeatherSourceError:
            if self._value is not None:
                return self._value
            raise
        self._value = value
        self._expires = now + self._ttl
        return value


class WeatherSources:
    """Fetch and cache radar frames and the rain nowcast."""

    def __init__(
        self,
        session: aiohttp.ClientSession,
        latitude: float,
        longitude: float,
        radar_ttl: float,
        nowcast_ttl: float,
    ) -> None:
        self._session = session
        # Two decimal places (about 1 km) is plenty for a rain forecast.
        self._latitude = round(latitude, 2)
        self._longitude = round(longitude, 2)
        self._radar: TTLCache[Radar] = TTLCache(radar_ttl)
        self._nowcast: TTLCache[Nowcast] = TTLCache(nowcast_ttl)

    async def _get_json(
        self, url: str, params: Mapping[str, str] | None = None
    ) -> Mapping[str, Any]:
        try:
            async with self._session.get(
                url, params=params, timeout=REQUEST_TIMEOUT
            ) as response:
                response.raise_for_status()
                data: Any = await response.json()
        except (aiohttp.ClientError, TimeoutError) as err:
            raise WeatherSourceError(f"Request to {url} failed: {err}") from err
        if not isinstance(data, Mapping):
            raise WeatherSourceError(f"{url} did not return a JSON object")
        return data

    async def radar(self) -> Radar:
        """Return recent radar frames."""

        async def load() -> Radar:
            return parse_rainviewer(await self._get_json(RAINVIEWER_URL))

        return await self._radar.get(load)

    async def nowcast(self) -> Nowcast:
        """Return rain expected over the next few hours."""

        async def load() -> Nowcast:
            params = {
                "latitude": str(self._latitude),
                "longitude": str(self._longitude),
                "minutely_15": "precipitation",
                "forecast_minutely_15": str(NOWCAST_STEPS),
                "timezone": "auto",
            }
            return parse_open_meteo(await self._get_json(OPEN_METEO_URL, params))

        return await self._nowcast.get(load)
