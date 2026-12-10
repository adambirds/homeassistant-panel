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
from urllib.parse import urlsplit, urlunsplit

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
SEARCH_LIMIT = 20
LIBRARY_IDS_SECONDS = 300
RECENT_HOURS = 24
RECENT_LIMIT = 30
WEBHOOK_NAME = "Home Panel"
# History events shown as "Recently added", by what the page calls them.
HISTORY_EVENTS = {"grabbed": "grabbed", "downloadFolderImported": "imported"}
WEBHOOK_TRIGGERS = ("onGrab", "onDownload", "onUpgrade", "onImportComplete")

type Media = Literal["movie", "series"]
AVAILABILITIES: tuple[str, ...] = ("announced", "inCinemas", "released")
ARR_FOR: dict[Media, Kind] = {"movie": "radarr", "series": "sonarr"}
# Sonarr and Radarr name the external id differently.
ID_FIELD: dict[Kind, str] = {"sonarr": "tvdbId", "radarr": "tmdbId"}
ADD_FIELDS: dict[Kind, tuple[str, ...]] = {
    "radarr": ("tmdbId", "imdbId", "title", "originalTitle", "year", "titleSlug"),
    "sonarr": (
        "tvdbId",
        "imdbId",
        "tvMazeId",
        "title",
        "year",
        "titleSlug",
        "seriesType",
        "seasons",
    ),
}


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
        """What the browser may know about the server (never its keys)."""
        return {
            "id": self.id,
            "name": self.name,
            "kind": self.kind,
            "role": self.role,
            "web_url": web_url(self.url),
        }


@dataclass(frozen=True, slots=True)
class RequestPrefs:
    """How new titles are added: set in the integration's options."""

    sonarr_profile: str = ""
    radarr_profile: str = ""
    radarr_availability: str = "released"

    @classmethod
    def from_dict(cls, data: Mapping[str, Any] | None) -> RequestPrefs:
        """Read the stored options; anything missing uses the defaults."""
        data = data or {}
        availability = str(data.get("radarr_availability") or "released")
        return cls(
            sonarr_profile=str(data.get("sonarr_profile") or "").strip(),
            radarr_profile=str(data.get("radarr_profile") or "").strip(),
            radarr_availability=(
                availability if availability in AVAILABILITIES else "released"
            ),
        )

    def profile(self, kind: Kind) -> str:
        """The quality profile name chosen for this server kind, if any."""
        return self.sonarr_profile if kind == "sonarr" else self.radarr_profile


def web_url(url: str) -> str | None:
    """The server's own web page, for linking to; None unless plain http(s).

    Anything typed into the address (user:password@) is dropped so it never
    reaches the browser.
    """
    parsed = urlsplit(url)
    if parsed.scheme not in ("http", "https") or not parsed.hostname:
        return None
    host = parsed.hostname
    if ":" in host:  # IPv6
        host = f"[{host}]"
    if parsed.port:
        host = f"{host}:{parsed.port}"
    return urlunsplit((parsed.scheme, host, parsed.path.rstrip("/") + "/", "", ""))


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


def parse_history(kind: Kind, records: Any) -> list[Json]:
    """Grabs and imports, newest first, one row per title and episode."""
    if not isinstance(records, list):
        raise MediaSourceError(f"Unexpected {kind} history data")
    recent: dict[tuple[str, str], Json] = {}
    for record in records:
        if not isinstance(record, Mapping):
            continue
        event = HISTORY_EVENTS.get(_text(record.get("eventType")))
        when = _parse_time(_text(record.get("date")))
        if event is None or when is None:
            continue
        subtitle = ""
        if kind == "sonarr":
            item = record.get("series")
            episode = record.get("episode")
            if isinstance(episode, Mapping):
                subtitle = "S{:02d}E{:02d}".format(
                    int(_number(episode.get("seasonNumber"))),
                    int(_number(episode.get("episodeNumber"))),
                )
                if name := _text(episode.get("title")):
                    subtitle = f"{subtitle} · {name}"
        else:
            item = record.get("movie")
            if isinstance(item, Mapping) and (year := int(_number(item.get("year")))):
                subtitle = str(year)
        if not isinstance(item, Mapping) or not (title := _text(item.get("title"))):
            continue
        row: Json = {
            "title": title,
            "subtitle": subtitle,
            "event": event,
            "date": when.isoformat(),
            "poster": _poster(item),
        }
        key = (title, subtitle)
        existing = recent.get(key)
        # An import is the more useful row; otherwise keep the newest.
        if (
            existing is None
            or (event == "imported" and existing["event"] != "imported")
            or (event == existing["event"] and row["date"] > existing["date"])
        ):
            recent[key] = row
    rows = sorted(recent.values(), key=lambda row: row["date"], reverse=True)
    return rows[:RECENT_LIMIT]


def webhook_settings(
    schema: Any, existing: Mapping[str, Any] | None, url: str
) -> Json | None:
    """The Webhook connection to save, or None when ``existing`` already fits.

    Built from the server's own schema, so the fields match its version.
    """
    template = existing
    if template is None:
        template = (
            next(
                (
                    item
                    for item in schema
                    if isinstance(item, Mapping)
                    and item.get("implementation") == "Webhook"
                ),
                None,
            )
            if isinstance(schema, list)
            else None
        )
        if template is None:
            raise MediaSourceError("The server doesn't offer Webhook connections")
    fields = template.get("fields")
    if not isinstance(fields, list):
        raise MediaSourceError("Unexpected Webhook connection data")
    current = {
        _text(field.get("name")): field.get("value")
        for field in fields
        if isinstance(field, Mapping)
    }
    triggers = [key for key in WEBHOOK_TRIGGERS if key in template]
    if (
        existing is not None
        and current.get("url") == url
        and current.get("method") == 1
        and all(existing.get(key) is True for key in triggers)
    ):
        return None
    wanted = {"url": url, "method": 1}
    settings: Json = {
        **template,
        "name": WEBHOOK_NAME,
        "fields": [
            {**field, "value": wanted[name]}
            if isinstance(field, Mapping)
            and (name := _text(field.get("name"))) in wanted
            else field
            for field in fields
        ],
    }
    for key in triggers:
        settings[key] = True
    return settings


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


def library_ids(kind: Kind, items: Any) -> set[int]:
    """The TVDB (Sonarr) or TMDB (Radarr) ids of everything in a library."""
    if not isinstance(items, list):
        raise MediaSourceError(f"Unexpected {kind} library data")
    field = ID_FIELD[kind]
    return {
        int(item[field])
        for item in items
        if isinstance(item, Mapping) and isinstance(item.get(field), int)
    }


def _poster_any(item: Mapping[str, Any]) -> str | None:
    """A poster from a lookup result: its images, or the remotePoster field."""
    found = _poster(item)
    if found:
        return found
    url = _text(item.get("remotePoster"))
    return url if url.startswith("https://") else None


def parse_lookup(
    kind: Kind,
    results: Any,
    remote: set[int],
    local: set[int],
) -> list[Json]:
    """Search results with where each title already is, if anywhere."""
    if not isinstance(results, list):
        raise MediaSourceError(f"Unexpected {kind} search data")
    field = ID_FIELD[kind]
    parsed: list[Json] = []
    seen: set[int] = set()
    for item in results:
        if not isinstance(item, Mapping):
            continue
        ident = item.get(field)
        if not isinstance(ident, int) or ident <= 0 or ident in seen:
            continue
        seen.add(ident)
        overview = _text(item.get("overview"))
        parsed.append(
            {
                "id": ident,
                "title": _text(item.get("title")) or "Unknown",
                "year": int(_number(item.get("year"))) or None,
                "overview": overview[:300],
                "poster": _poster_any(item),
                "on_remote": ident in remote,
                "on_local": ident in local,
            }
        )
        if len(parsed) >= SEARCH_LIMIT:
            break
    return parsed


def most_used(items: Any, field: str) -> Any:
    """The value of `field` used by the most library items, if any."""
    counts: dict[Any, int] = {}
    if isinstance(items, list):
        for item in items:
            if isinstance(item, Mapping) and (value := item.get(field)) is not None:
                counts[value] = counts.get(value, 0) + 1
    return max(counts, key=lambda value: counts[value]) if counts else None


def add_payload(
    kind: Kind,
    found: Mapping[str, Any],
    library: Any,
    profiles: Any,
    roots: Any,
    legacy_language_profile: int | None = None,
    prefs: RequestPrefs | None = None,
) -> Json:
    """The body that adds a looked-up title, set up like the rest of the library.

    Quality profile and root folder follow what most of the library already
    uses, falling back to the server's first ones.
    """
    prefs = prefs or RequestPrefs()
    wanted = prefs.profile(kind)
    profile: Any = None
    if wanted:
        profile = (
            next(
                (
                    item.get("id")
                    for item in profiles
                    if isinstance(item, Mapping)
                    and _text(item.get("name")).casefold() == wanted.casefold()
                ),
                None,
            )
            if isinstance(profiles, list)
            else None
        )
        if profile is None:
            raise MediaSourceError(
                f'The remote {kind} has no quality profile called "{wanted}"'
            )
    else:
        profile = most_used(library, "qualityProfileId")
    if profile is None and isinstance(profiles, list) and profiles:
        first = profiles[0]
        profile = first.get("id") if isinstance(first, Mapping) else None
    root_paths = (
        [
            _text(root.get("path"))
            for root in roots
            if isinstance(root, Mapping) and _text(root.get("path"))
        ]
        if isinstance(roots, list)
        else []
    )
    root = most_used(library, "rootFolderPath")
    if root not in root_paths:
        root = root_paths[0] if root_paths else None
    if not isinstance(profile, int) or not root:
        raise MediaSourceError(f"The remote {kind} has no quality profile or folder")
    # Only the fields that describe the title: the lookup also returns the
    # server's own record ids (such as movieMetadataId), and sending those back
    # can tie the new entry to a different title already on the server.
    body: Json = {
        key: found[key] for key in ADD_FIELDS[kind] if found.get(key) is not None
    }
    body.update(
        {"qualityProfileId": profile, "rootFolderPath": root, "monitored": True}
    )
    if kind == "radarr":
        body["minimumAvailability"] = prefs.radarr_availability
        body["addOptions"] = {"searchForMovie": True}
    else:
        body["seasonFolder"] = True
        body["addOptions"] = {
            "monitor": "all",
            "searchForMissingEpisodes": True,
            "searchForCutoffUnmetEpisodes": False,
        }
        if legacy_language_profile is not None:
            body["languageProfileId"] = legacy_language_profile
    return body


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
        self._live_ttl = live_ttl
        self._slow_ttl = slow_ttl
        self._live: TTLCache[Json] = TTLCache(live_ttl)
        self._slow: TTLCache[Json] = TTLCache(slow_ttl)
        self._cookie: str | None = None
        self._login_lock = asyncio.Lock()
        self._ids: TTLCache[set[int]] = TTLCache(LIBRARY_IDS_SECONDS)

    async def _request(
        self,
        method: str,
        path: str,
        params: Mapping[str, str] | None = None,
        data: Mapping[str, str] | None = None,
        json: Any = None,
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
                json=json,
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

    async def _login(self, stale: str | None = None) -> None:
        """Start a qBittorrent session. Skipped when no username is set.

        Logins run one at a time; a caller whose session (``stale``) has
        already been replaced by another login just uses the new one.
        """
        if not self.server.username:
            return
        async with self._login_lock:
            if self._cookie is not None and self._cookie != stale:
                return
            self._cookie = None
            response = await self._request(
                "POST",
                "/api/v2/auth/login",
                data={
                    "username": self.server.username,
                    "password": self.server.password,
                },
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
            if body.strip() != "Ok.":
                raise MediaAuthError(f"{self.server.name} rejected the login")
            # "Ok." without a new cookie means the session sent along (from the
            # shared cookie jar) is still valid, so keep using that one.
            self._cookie = cookie or ""

    async def _qbit_json(
        self, path: str, params: Mapping[str, str] | None = None
    ) -> Any:
        if self._cookie is None:
            await self._login()
        used = self._cookie
        try:
            return await self._json(path, params)
        except MediaAuthError:
            # The session expired: log in again once.
            await self._login(stale=used)
            return await self._json(path, params)

    async def check(self) -> None:
        """Raise unless the server answers with these credentials."""
        if self.server.kind == "qbittorrent":
            self._cookie = None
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
        since = datetime.now(UTC) - timedelta(hours=RECENT_HOURS)
        history_params = {"date": since.strftime("%Y-%m-%dT%H:%M:%SZ"), include: "true"}
        if self.server.kind == "sonarr":
            history_params["includeEpisode"] = "true"
        payload, recent = await asyncio.gather(
            self._json("/api/v3/queue", params), self._recent(history_params)
        )
        result: Json = {"queue": parse_arr_queue(self.server.kind, payload)}
        if recent is not None:
            result["recent"] = recent
        return result

    async def _recent(self, params: Mapping[str, str]) -> list[Json] | None:
        """Recent grabs and imports; a nice-to-have, so None on failure."""
        try:
            history = await self._json("/api/v3/history/since", params)
            return parse_history(self.server.kind, history)
        except MediaSourceError:
            return None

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

    async def _send(self, path: str, body: Json, method: str = "POST") -> Any:
        response = await self._request(method, path, json=body)
        try:
            return await response.json(content_type=None)
        except aiohttp.ClientError, ValueError:
            return None
        finally:
            response.release()

    def _library_path(self) -> str:
        return "/api/v3/series" if self.server.kind == "sonarr" else "/api/v3/movie"

    async def _load_ids(self) -> set[int]:
        return library_ids(self.server.kind, await self._json(self._library_path()))

    async def library_ids(self) -> set[int]:
        """External ids already in this library, cached for a few minutes."""
        return await self._ids.get(self._load_ids)

    async def lookup(self, term: str) -> Any:
        """Search TheTVDB/TMDB through this server."""
        return await self._json(f"{self._library_path()}/lookup", {"term": term})

    async def quality_profiles(self) -> list[str]:
        """The names of this server's quality profiles."""
        profiles = await self._json("/api/v3/qualityprofile")
        if not isinstance(profiles, list):
            raise MediaSourceError(f"Unexpected {self.server.kind} profile data")
        return [
            name
            for item in profiles
            if isinstance(item, Mapping) and (name := _text(item.get("name")))
        ]

    async def add(self, ident: int, prefs: RequestPrefs | None = None) -> Json:
        """Add a title by TVDB/TMDB id, monitored, and start searching for it."""
        kind = self.server.kind
        if kind == "radarr":
            found = await self._json(
                "/api/v3/movie/lookup/tmdb", {"tmdbId": str(ident)}
            )
        else:
            results = await self._json(
                "/api/v3/series/lookup", {"term": f"tvdb:{ident}"}
            )
            found = (
                next(
                    (
                        item
                        for item in results
                        if isinstance(item, Mapping) and item.get("tvdbId") == ident
                    ),
                    None,
                )
                if isinstance(results, list)
                else None
            )
        if not isinstance(found, Mapping) or found.get(ID_FIELD[kind]) != ident:
            raise MediaSourceError("That title couldn't be found")
        library, profiles, roots = await asyncio.gather(
            self._json(self._library_path()),
            self._json("/api/v3/qualityprofile"),
            self._json("/api/v3/rootfolder"),
        )
        if ident in library_ids(kind, library):
            raise MediaSourceError("That's already in the library")
        legacy: int | None = None
        if kind == "sonarr":
            status = await self._json("/api/v3/system/status")
            version = (
                _text(status.get("version")) if isinstance(status, Mapping) else ""
            )
            if version.split(".")[0] in {"3"}:
                languages = await self._json("/api/v3/languageprofile")
                if isinstance(languages, list) and languages:
                    first = languages[0]
                    legacy = first.get("id") if isinstance(first, Mapping) else None
        body = add_payload(kind, found, library, profiles, roots, legacy, prefs)
        created = await self._send(self._library_path(), body)
        self._ids = TTLCache(LIBRARY_IDS_SECONDS)
        if isinstance(created, Mapping) and isinstance(created.get("id"), int):
            # Read it back: the reply can name the right title even when the
            # server has stored the entry against another one.
            stored = await self._json(f"{self._library_path()}/{created['id']}")
            if isinstance(stored, Mapping):
                created = stored
        if not isinstance(created, Mapping) or created.get(ID_FIELD[kind]) != ident:
            other = _text(created.get("title")) if isinstance(created, Mapping) else ""
            raise MediaSourceError(
                f"The {kind} added {other or 'something else'} instead; check it"
            )
        return {"id": ident, "title": _text(created.get("title"))}

    def invalidate(self) -> None:
        """Forget cached answers, after the server says something changed."""
        self._live = TTLCache(self._live_ttl)
        self._slow = TTLCache(self._slow_ttl)
        self._ids = TTLCache(LIBRARY_IDS_SECONDS)

    async def ensure_webhook(self, url: str) -> bool:
        """Add or update the server's Webhook connection; True if it changed."""
        connections = await self._json("/api/v3/notification")
        if not isinstance(connections, list):
            raise MediaSourceError(f"Unexpected {self.server.kind} connection data")
        existing = next(
            (
                item
                for item in connections
                if isinstance(item, Mapping)
                and item.get("name") == WEBHOOK_NAME
                and item.get("implementation") == "Webhook"
            ),
            None,
        )
        schema = (
            None
            if existing is not None
            else await self._json("/api/v3/notification/schema")
        )
        settings = webhook_settings(schema, existing, url)
        if settings is None:
            return False
        if existing is not None:
            await self._send(
                f"/api/v3/notification/{existing.get('id')}", settings, "PUT"
            )
        else:
            await self._send("/api/v3/notification", settings)
        return True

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

    def client(self, server_id: str) -> MediaClient | None:
        """The client for one server, if it's in use."""
        return self._clients.get(server_id)

    def webhook_clients(self) -> list[MediaClient]:
        """Remote Sonarr and Radarr servers, which send webhooks."""
        return [
            c
            for c in self._clients.values()
            if c.server.kind in ("sonarr", "radarr") and c.server.role == "active"
        ]

    @property
    def servers(self) -> list[MediaServer]:
        """The servers in use."""
        return [client.server for client in self._clients.values()]

    async def summary(self) -> list[Json]:
        """Every server's summary; one failing server doesn't hide the rest."""
        clients = list(self._clients.values())
        return list(await asyncio.gather(*(c.summary() for c in clients)))

    def _arr(self, media: Media, role: Role) -> list[MediaClient]:
        kind = ARR_FOR[media]
        return [
            c
            for c in self._clients.values()
            if c.server.kind == kind and c.server.role == role
        ]

    def _remote(self, media: Media) -> MediaClient:
        remote = self._arr(media, "active")
        if not remote:
            raise MediaSourceError(f"No remote {ARR_FOR[media]} is set up")
        return remote[0]

    async def search(self, media: Media, term: str) -> list[Json]:
        """Look a title up on the remote server and mark what's already owned.

        A local server that can't be reached just isn't counted.
        """
        remote = self._remote(media)
        local = self._arr(media, "archive")
        results, remote_ids, *local_ids = await asyncio.gather(
            remote.lookup(term),
            remote.library_ids(),
            *(client.library_ids() for client in local),
            return_exceptions=True,
        )
        for part in (results, remote_ids):
            if isinstance(part, BaseException):
                raise part
        owned_locally: set[int] = set()
        for ids in local_ids:
            if isinstance(ids, set):
                owned_locally |= ids
            elif not isinstance(ids, MediaSourceError):
                raise ids
        assert isinstance(remote_ids, set)
        return parse_lookup(remote.server.kind, results, remote_ids, owned_locally)

    async def add(
        self, media: Media, ident: int, prefs: RequestPrefs | None = None
    ) -> Json:
        """Add a title to the remote server only."""
        return await self._remote(media).add(ident, prefs)

    async def remote_profiles(self, media: Media) -> list[str]:
        """Quality profile names on the remote server, or none if unreachable."""
        try:
            return await self._remote(media).quality_profiles()
        except MediaSourceError:
            return []
