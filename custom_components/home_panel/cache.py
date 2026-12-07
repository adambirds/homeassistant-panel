"""A small time-based cache shared by the panel's data sources."""

from __future__ import annotations

from collections.abc import Awaitable, Callable
import time


class SourceError(Exception):
    """An outside service could not be reached or sent bad data."""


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
        except SourceError:
            if self._value is not None:
                return self._value
            raise
        self._value = value
        self._expires = now + self._ttl
        return value
