"""Sonarr, Radarr and qBittorrent clients for the Media page.

This module has no Home Assistant imports so it can be tested on its own.
API keys and passwords stay here: the summaries sent to the browser never
include them.
"""

from __future__ import annotations

import asyncio
from collections.abc import Mapping, Sequence
from dataclasses import dataclass
from datetime import UTC, datetime, timedelta
from typing import Any, Literal

import aiohttp

from .cache import SourceError, TTLCache

type Kind = Literal["sonarr", "radarr", "qbittorrent"]
type Role = Literal["active", "archive"]
type Json = dict[str, Any]

KINDS: tuple[Kind, ...] = ("sonarr", "radarr", "qbittorrent")
ROLES: tuple[Role, ...] = ("active", "archive")
UPCOMING_DAYS = 14
QUEUE_LIMIT = 50
REQUEST_TIMEOUT = aiohttp.ClientTimeout(total=20)


class MediaSourceError(SourceError):
    """A media server could not be reached or sent bad data."""


class MediaAuthError(MediaSourceError):
    """A media server rejected the API key or login."""


@dataclass(frozen=True, slots=True)
class MediaServer:
    """One configured Sonarr, Radarr or qBittorrent server."""

    id: str
    name: str
    kind: Kind
    url: str
    role: Role = "active"
    api_key: str = ""
    username: str = ""
    password: str = ""
    verify_ssl: bool = True

    @classmethod
    def from_dict(cls, data: Mapping[str, Any]) -> MediaServer:
        """Build a server from the integration's stored options."""
        kind = str(data["kind"])
        role = str(data.get("role", "active"))
        if kind not in KINDS:
            raise ValueError(f"Unknown media server kind: {kind}")
        if role not in ROLES:
            raise ValueError(f"Unknown media server role: {role}")
        return cls(
            id=str(data["id"]),
            name=str(data["name"]),
            kind=kind,
            url=str(data["url"]).rstrip("/"),
            role=role,
            api_key=str(data.get("api_key") or ""),
            username=str(data.get("username") or ""),
            password=str(data.get("password") or ""),
            verify_ssl=bool(data.get("verify_ssl", True)),
        )

    def public(self) -> Json:
        """What the browser may know about the server."""
        return {"id": self.id, "name": self.name, "kind": self.kind, "role": self.role}


def _text(value: Any) -> str:
    return value if isinstance(value, str) else ""


def _number(value: Any) -> float:
    return float(value) if isinstance(value, int | float) else 0.0


def _poster(item: Mapping[str, Any]) -> str | None:
    """The public poster URL (TheTVDB/TMDB) from an *arr images list."""
    images = item.get("images")
    if not isinstance(images, list):
        return None
    for image in images:
        if isinstance(image, Mapping) and image.get("coverType") == "poster":
            url = _text(image.get("remoteUrl"))
            if url.startswith("https://"):
                return url
    return None


def _progress(size: float, left: float) -> float:
    if size <= 0:
        return 0.0
    return round(max(0.0, min(100.0, (size - left) / size * 100)), 1)


def _parse_time(value: str) -> datetime | None:
    if not value:
        return None
    try:
        parsed = datetime.fromisoformat(value.replace("Z", "+00:00"))
    except ValueError:
        return None
    return parsed if parsed.tzinfo else parsed.replace(tzinfo=UTC)


def parse_sonarr_calendar(episodes: Sequence[Any]) -> list[Json]:
    """Upcoming episodes, soonest first."""
    upcoming: list[Json] = []
    for episode in episodes:
        if not isinstance(episode, Mapping):
            continue
        series = episode.get("series")
        series = series if isinstance(series, Mapping) else {}
        when = _text(episode.get("airDateUtc"))
        if not when:
            continue
        upcoming.append(
            {
                "title": _text(series.get("title")) or "Unknown series",
                "subtitle": "S{:02d}E{:02d} · {}".format(
                    int(_number(episode.get("seasonNumber"))),
                    int(_number(episode.get("episodeNumber"))),
                    _text(episode.get("title")) or "TBA",
                ),
                "date": when,
                "release": "TV",
                "has_file": bool(episode.get("hasFile")),
                "poster": _poster(series),
            }
        )
    return sorted(upcoming, key=lambda item: str(item["date"]))


RELEASES = (
    ("digitalRelease", "Digital"),
    ("physicalRelease", "Blu-ray"),
    ("inCinemas", "Cinema"),
)


def parse_radarr_calendar(
    movies: Sequence[Any], start: datetime, end: datetime
) -> list[Json]:
    """Movies with a release in the window, soonest first.

    A film can be listed for its cinema, digital and Blu-ray dates; only the
    first one inside the window is shown.
    """
    upcoming: list[Json] = []
    for movie in movies:
        if not isinstance(movie, Mapping):
            continue
        dates = [
            (when, label)
            for key, label in RELEASES
            if (when := _parse_time(_text(movie.get(key)))) and start <= when <= end
        ]
        if not dates:
            continue
        when, label = min(dates)
        year = int(_number(movie.get("year")))
        upcoming.append(
            {
                "title": _text(movie.get("title")) or "Unknown film",
                "subtitle": f"{year} · {label}" if year else label,
                "date": when.isoformat(),
                "release": label,
                "has_file": bool(movie.get("hasFile")),
                "poster": _poster(movie),
            }
        )
    return sorted(upcoming, key=lambda item: str(item["date"]))


def parse_arr_queue(kind: Kind, payload: Any) -> list[Json]:
    """Downloads Sonarr or Radarr is waiting on."""
    records = payload.get("records") if isinstance(payload, Mapping) else None
    if not isinstance(records, list):
        raise MediaSourceError(f"Unexpected {kind} queue data")
    queue: list[Json] = []
    for record in records:
        if not isinstance(record, Mapping):
            continue
        size = _number(record.get("size"))
        left = _number(record.get("sizeleft"))
        title = _text(record.get("title"))
        detail = ""
        if kind == "sonarr":
            series = record.get("series")
            episode = record.get("episode")
            if isinstance(series, Mapping):
                title = _text(series.get("title")) or title
            if isinstance(episode, Mapping):
                detail = "S{:02d}E{:02d}".format(
                    int(_number(episode.get("seasonNumber"))),
                    int(_number(episode.get("episodeNumber"))),
                )
        else:
            movie = record.get("movie")
            if isinstance(movie, Mapping):
                title = _text(movie.get("title")) or title
                year = int(_number(movie.get("year")))
                detail = str(year) if year else ""
        queue.append(
            {
                "title": title or "Unknown",
                "detail": detail,
                "progress": _progress(size, left),
                "size": size,
                "status": _text(record.get("trackedDownloadState"))
                or _text(record.get("status")),
                "eta": _text(record.get("estimatedCompletionTime")) or None,
            }
        )
    return queue


def _disk_for(path: str, disks: Sequence[Any]) -> Mapping[str, Any] | None:
    """The mount a root folder lives on: the longest matching path."""
    best: Mapping[str, Any] | None = None
    for disk in disks:
        if not isinstance(disk, Mapping):
            continue
        mount = _text(disk.get("path"))
        longer = best is None or len(mount) > len(_text(best.get("path")))
        if mount and path.startswith(mount) and longer:
            best = disk
    return best


def parse_library(
    kind: Kind,
    items: Sequence[Any],
    root_folders: Sequence[Any],
    disks: Sequence[Any],
) -> Json:
    """Library size and free space for a Sonarr or Radarr server."""
    titles = [item for item in items if isinstance(item, Mapping)]
    if kind == "sonarr":
        stats: list[Mapping[str, Any]] = [
            stat
            for item in titles
            if isinstance(stat := item.get("statistics"), Mapping)
        ]
        files = int(sum((_number(s.get("episodeFileCount")) for s in stats), 0.0))
        size = sum((_number(s.get("sizeOnDisk")) for s in stats), 0.0)
    else:
        files = sum(1 for item in titles if item.get("hasFile"))
        size = sum((_number(item.get("sizeOnDisk")) for item in titles), 0.0)

    storage: list[Json] = []
    seen: set[str] = set()
    for folder in root_folders:
        if not isinstance(folder, Mapping):
            continue
        path = _text(folder.get("path"))
        disk = _disk_for(path, disks)
        free = _number(folder.get("freeSpace"))
        total = _number(folder.get("totalSpace"))
        if disk is not None:
            free = _number(disk.get("freeSpace")) or free
            total = _number(disk.get("totalSpace")) or total
            mount = _text(disk.get("path"))
            if mount in seen:
                continue
            seen.add(mount)
        storage.append({"path": path, "free": free, "total": total})
    return {"titles": len(titles), "files": files, "size": size, "storage": storage}


def parse_qbittorrent(transfer: Any, torrents: Any) -> tuple[Json, list[Json]]:
    """Overall speeds and the torrents still downloading."""
    if not isinstance(transfer, Mapping) or not isinstance(torrents, list):
        raise MediaSourceError("Unexpected qBittorrent data")
    summary = {
        "download_speed": _number(transfer.get("dl_info_speed")),
        "upload_speed": _number(transfer.get("up_info_speed")),
    }
    downloads: list[Json] = []
    for torrent in torrents:
        if not isinstance(torrent, Mapping):
            continue
        eta = _number(torrent.get("eta"))
        downloads.append(
            {
                "title": _text(torrent.get("name")) or "Unknown",
                "detail": "",
                "progress": round(_number(torrent.get("progress")) * 100, 1),
                "size": _number(torrent.get("size")),
                "status": _text(torrent.get("state")),
                "speed": _number(torrent.get("dlspeed")),
                # qBittorrent uses 8640000 (100 days) for "unknown".
                "eta_seconds": int(eta) if 0 < eta < 8_640_000 else None,
            }
        )
    downloads.sort(key=lambda item: -float(item["speed"]))
    return summary, downloads


class MediaClient:
    """Talk to one server, caching slow and fast data separately."""

    def __init__(
        self,
        session: aiohttp.ClientSession,
        server: MediaServer,
        live_ttl: float,
        slow_ttl: float,
    ) -> None:
        self.server = server
        self._session = session
        self._live: TTLCache[Json] = TTLCache(live_ttl)
        self._slow: TTLCache[Json] = TTLCache(slow_ttl)
        self._cookie: str | None = None

    async def _request(
        self,
        method: str,
        path: str,
        params: Mapping[str, str] | None = None,
        data: Mapping[str, str] | None = None,
    ) -> aiohttp.ClientResponse:
        headers = {"Accept": "application/json"}
        if self.server.api_key:
            headers["X-Api-Key"] = self.server.api_key
        if self._cookie:
            headers["Cookie"] = self._cookie
        if self.server.kind == "qbittorrent":
            # qBittorrent's CSRF check wants a Referer from its own origin.
            headers["Referer"] = self.server.url
        try:
            response = await self._session.request(
                method,
                f"{self.server.url}{path}",
                params=params,
                data=data,
                headers=headers,
                timeout=REQUEST_TIMEOUT,
                ssl=self.server.verify_ssl,
            )
        except (aiohttp.ClientError, TimeoutError) as err:
            raise MediaSourceError(f"{self.server.name} is unreachable: {err}") from err
        if response.status in (401, 403):
            response.release()
            raise MediaAuthError(f"{self.server.name} rejected the credentials")
        if response.status >= 400:
            response.release()
            raise MediaSourceError(
                f"{self.server.name} returned HTTP {response.status}"
            )
        return response

    async def _json(self, path: str, params: Mapping[str, str] | None = None) -> Any:
        response = await self._request("GET", path, params=params)
        try:
            return await response.json(content_type=None)
        except (aiohttp.ClientError, ValueError) as err:
            raise MediaSourceError(f"{self.server.name} sent invalid JSON") from err
        finally:
            response.release()

    async def _login(self) -> None:
        """Start a qBittorrent session. Skipped when no username is set."""
        if not self.server.username:
            return
        self._cookie = None
        response = await self._request(
            "POST",
            "/api/v2/auth/login",
            data={"username": self.server.username, "password": self.server.password},
        )
        try:
            body = await response.text()
            cookie = next(
                (
                    f"{name}={morsel.value}"
                    for name, morsel in response.cookies.items()
                    if "SID" in name
                ),
                None,
            )
        finally:
            response.release()
        if body.strip() != "Ok." or cookie is None:
            raise MediaAuthError(f"{self.server.name} rejected the login")
        self._cookie = cookie

    async def _qbit_json(
        self, path: str, params: Mapping[str, str] | None = None
    ) -> Any:
        if self._cookie is None:
            await self._login()
        try:
            return await self._json(path, params)
        except MediaAuthError:
            # The session expired: log in again once.
            await self._login()
            return await self._json(path, params)

    async def check(self) -> None:
        """Raise unless the server answers with these credentials."""
        if self.server.kind == "qbittorrent":
            await self._login()
            await self._qbit_json("/api/v2/transfer/info")
        else:
            await self._json("/api/v3/system/status")

    async def _load_live(self) -> Json:
        if self.server.kind == "qbittorrent":
            transfer, torrents = await asyncio.gather(
                self._qbit_json("/api/v2/transfer/info"),
                self._qbit_json("/api/v2/torrents/info", {"filter": "downloading"}),
            )
            summary, downloads = parse_qbittorrent(transfer, torrents)
            return {"transfer": summary, "queue": downloads}
        include = "includeSeries" if self.server.kind == "sonarr" else "includeMovie"
        params = {"pageSize": str(QUEUE_LIMIT), include: "true"}
        if self.server.kind == "sonarr":
            params["includeEpisode"] = "true"
        payload = await self._json("/api/v3/queue", params)
        return {"queue": parse_arr_queue(self.server.kind, payload)}

    async def _load_slow(self) -> Json:
        if self.server.kind == "qbittorrent":
            return {}
        start = datetime.now(UTC)
        end = start + timedelta(days=UPCOMING_DAYS)
        params = {
            "start": start.strftime("%Y-%m-%dT%H:%M:%SZ"),
            "end": end.strftime("%Y-%m-%dT%H:%M:%SZ"),
            "unmonitored": "false",
        }
        library_path = (
            "/api/v3/series" if self.server.kind == "sonarr" else "/api/v3/movie"
        )
        if self.server.kind == "sonarr":
            params["includeSeries"] = "true"
        calendar, items, roots, disks = await asyncio.gather(
            self._json("/api/v3/calendar", params),
            self._json(library_path),
            self._json("/api/v3/rootfolder"),
            self._json("/api/v3/diskspace"),
        )
        for name, value in (("calendar", calendar), ("library", items)):
            if not isinstance(value, list):
                raise MediaSourceError(f"Unexpected {self.server.kind} {name} data")
        upcoming = (
            parse_sonarr_calendar(calendar)
            if self.server.kind == "sonarr"
            else parse_radarr_calendar(calendar, start, end)
        )
        library = parse_library(
            self.server.kind,
            items,
            roots if isinstance(roots, list) else [],
            disks if isinstance(disks, list) else [],
        )
        return {"upcoming": upcoming, "library": library}

    async def summary(self) -> Json:
        """Everything the Media page shows for this server, without secrets."""
        result: Json = {**self.server.public(), "ok": True, "error": None}
        live, slow = await asyncio.gather(
            self._live.get(self._load_live),
            self._slow.get(self._load_slow),
            return_exceptions=True,
        )
        for part in (live, slow):
            if isinstance(part, BaseException):
                if not isinstance(part, MediaSourceError):
                    raise part
                result["ok"] = False
                result["error"] = str(part)
            else:
                result.update(part)
        return result


class MediaSources:
    """All media servers, keeping each server's cache between requests."""

    def __init__(
        self, session: aiohttp.ClientSession, live_ttl: float, slow_ttl: float
    ) -> None:
        self._session = session
        self._live_ttl = live_ttl
        self._slow_ttl = slow_ttl
        self._clients: dict[str, MediaClient] = {}

    def sync(self, servers: Sequence[MediaServer]) -> None:
        """Use these servers, keeping clients whose settings haven't changed."""
        clients: dict[str, MediaClient] = {}
        for server in servers:
            existing = self._clients.get(server.id)
            clients[server.id] = (
                existing
                if existing is not None and existing.server == server
                else MediaClient(self._session, server, self._live_ttl, self._slow_ttl)
            )
        self._clients = clients

    @property
    def servers(self) -> list[MediaServer]:
        """The servers in use."""
        return [client.server for client in self._clients.values()]

    async def summary(self) -> list[Json]:
        """Every server's summary; one failing server doesn't hide the rest."""
        clients = list(self._clients.values())
        return list(await asyncio.gather(*(c.summary() for c in clients)))
