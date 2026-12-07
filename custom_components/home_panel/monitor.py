"""Ping, TCP and HTTP checks run from Home Assistant for the Servers page.

This module has no Home Assistant imports so it can be tested on its own.
Each check sends one small probe per run (one GET, one TCP connect or two
pings), runs at most a few at once and never retries, so the servers being
watched see very little traffic.
"""

from __future__ import annotations

import asyncio
from collections import deque
from collections.abc import Awaitable, Callable, Iterable, Mapping
from dataclasses import dataclass, field
import ipaddress
import time
from typing import Any, Literal
from urllib.parse import urlsplit

import aiohttp
from icmplib import ICMPLibError, SocketPermissionError, async_ping

type CheckKind = Literal["ping", "tcp", "http"]
type Json = dict[str, Any]

CHECK_KINDS: tuple[CheckKind, ...] = ("ping", "tcp", "http")
HISTORY_LENGTH = 1440
HISTORY_SECONDS = 24 * 60 * 60
SPARK_LENGTH = 60
CONCURRENCY = 4
TIMEOUT_SECONDS = 10.0
PING_COUNT = 2
USER_AGENT = "HomePanel-Monitor/1.0"


@dataclass(frozen=True, slots=True)
class Check:
    """One configured check."""

    id: str
    name: str
    kind: CheckKind
    target: str
    group: str = ""
    verify_ssl: bool = True

    @classmethod
    def from_dict(cls, data: Mapping[str, Any]) -> Check:
        """Build a check from the integration's stored options."""
        kind = str(data["kind"])
        if kind not in CHECK_KINDS:
            raise ValueError(f"Unknown check kind: {kind}")
        target = str(data["target"]).strip()
        validate_target(kind, target)
        return cls(
            id=str(data["id"]),
            name=str(data["name"]),
            kind=kind,
            target=target,
            group=str(data.get("group") or "").strip(),
            verify_ssl=bool(data.get("verify_ssl", True)),
        )

    @property
    def probe_key(self) -> tuple[str, str, bool]:
        """What the probe does; renaming or regrouping a check keeps its history."""
        return (self.kind, self.target, self.verify_ssl)


def split_host_port(target: str) -> tuple[str, int]:
    """Split "host:port" or "[v6]:port"."""
    host, sep, port = target.rpartition(":")
    if not sep or not host or not port.isdigit():
        raise ValueError("TCP checks need host:port")
    number = int(port)
    if not 0 < number < 65536:
        raise ValueError("Port out of range")
    return host.strip("[]"), number


def validate_target(kind: str, target: str) -> None:
    """Raise ValueError when a target can't be used for the kind."""
    if not target:
        raise ValueError("Empty target")
    if kind == "http":
        parts = urlsplit(target)
        if parts.scheme not in ("http", "https") or not parts.hostname:
            raise ValueError("HTTP checks need an http:// or https:// URL")
    elif kind == "tcp":
        split_host_port(target)
    elif any(char in target for char in "/ ") or (
        ":" in target and not _is_ipv6(target)
    ):
        raise ValueError("Ping checks need a hostname or IP address")


def _is_ipv6(value: str) -> bool:
    try:
        return isinstance(ipaddress.ip_address(value), ipaddress.IPv6Address)
    except ValueError:
        return False


@dataclass(frozen=True, slots=True)
class Probe:
    """The outcome of one probe."""

    ok: bool
    latency_ms: float | None
    detail: str


@dataclass(slots=True)
class Sample:
    """A stored probe result."""

    at: float
    ok: bool
    latency_ms: float | None


@dataclass(slots=True)
class CheckState:
    """A check plus its recent results."""

    check: Check
    samples: deque[Sample] = field(default_factory=lambda: deque(maxlen=HISTORY_LENGTH))
    detail: str = ""
    since: float | None = None

    def record(self, at: float, probe: Probe) -> None:
        """Store a result, noting when the up/down state changed."""
        last = self.samples[-1] if self.samples else None
        if last is None or last.ok != probe.ok:
            self.since = at
        self.samples.append(Sample(at, probe.ok, probe.latency_ms))
        self.detail = probe.detail

    def export(self) -> Json:
        """The state to save, with samples packed into one compact string."""
        return {
            "probe": list(self.check.probe_key),
            "detail": self.detail,
            "since": self.since,
            "samples": pack_samples(self.samples),
        }

    def restore(self, data: Mapping[str, Any], now: float) -> None:
        """Load saved state, dropping samples older than a day."""
        if tuple(data.get("probe") or ()) != self.check.probe_key:
            return
        samples = [
            s
            for s in unpack_samples(str(data.get("samples") or ""))
            if s.at >= now - HISTORY_SECONDS
        ]
        self.samples.extend(samples)
        if samples:
            self.detail = str(data.get("detail") or "")
            since = data.get("since")
            self.since = (
                float(since) if isinstance(since, int | float) else samples[0].at
            )

    def summary(self) -> Json:
        """What the Servers page shows for this check."""
        last = self.samples[-1] if self.samples else None
        status = "pending" if last is None else "up" if last.ok else "down"
        uptime = (
            round(sum(s.ok for s in self.samples) / len(self.samples) * 100, 2)
            if self.samples
            else None
        )
        recent = list(self.samples)[-SPARK_LENGTH:]
        return {
            "id": self.check.id,
            "name": self.check.name,
            "kind": self.check.kind,
            "target": self.check.target,
            "group": self.check.group,
            "status": status,
            "latency_ms": last.latency_ms if last else None,
            "detail": self.detail,
            "since": self.since,
            "checked": last.at if last else None,
            "uptime": uptime,
            "samples": len(self.samples),
            "history": [s.latency_ms if s.ok else None for s in recent],
        }


def pack_samples(samples: Iterable[Sample]) -> str:
    """ "at,ok,latency;..." with each time after the first stored as a delta."""
    parts: list[str] = []
    previous = 0
    for sample in samples:
        at = round(sample.at)
        latency = "" if sample.latency_ms is None else f"{sample.latency_ms:g}"
        parts.append(f"{at - previous},{int(sample.ok)},{latency}")
        previous = at
    return ";".join(parts)


def unpack_samples(packed: str) -> list[Sample]:
    """Reverse pack_samples, stopping at the first malformed entry."""
    samples: list[Sample] = []
    at = 0
    for part in packed.split(";") if packed else []:
        try:
            delta, ok, latency = part.split(",")
            at += int(delta)
            samples.append(Sample(at, ok == "1", float(latency) if latency else None))
        except ValueError:
            break
    return samples


type Pinger = Callable[[str], Awaitable[Probe]]


class IcmpPinger:
    """ICMP pings, falling back to unprivileged sockets when raw ones aren't allowed."""

    def __init__(self) -> None:
        self._privileged = True

    async def __call__(self, host: str) -> Probe:
        try:
            result = await self._ping(host)
        except SocketPermissionError:
            if not self._privileged:
                return Probe(False, None, "Ping isn't permitted on this system")
            self._privileged = False
            try:
                result = await self._ping(host)
            except SocketPermissionError:
                return Probe(False, None, "Ping isn't permitted on this system")
        if result is None:
            return Probe(False, None, "Couldn't resolve the host")
        if not result.is_alive:
            return Probe(False, None, "No reply")
        lost = round(result.packet_loss * 100)
        return Probe(
            True, round(result.avg_rtt, 1), f"{lost}% loss" if lost else "Replying"
        )

    async def _ping(self, host: str) -> Any:
        try:
            return await async_ping(
                host,
                count=PING_COUNT,
                interval=0.5,
                timeout=2,
                privileged=self._privileged,
            )
        except SocketPermissionError:
            raise
        except ICMPLibError:
            return None


async def tcp_probe(target: str) -> Probe:
    """Open and close one TCP connection."""
    host, port = split_host_port(target)
    start = time.monotonic()
    try:
        async with asyncio.timeout(TIMEOUT_SECONDS):
            _, writer = await asyncio.open_connection(host, port)
    except TimeoutError:
        return Probe(False, None, "Timed out")
    except OSError as err:
        return Probe(False, None, err.strerror or "Connection refused")
    latency = round((time.monotonic() - start) * 1000, 1)
    writer.close()
    try:
        async with asyncio.timeout(2):
            await writer.wait_closed()
    except TimeoutError, OSError:
        pass
    return Probe(True, latency, f"Port {port} open")


async def http_probe(session: aiohttp.ClientSession, check: Check) -> Probe:
    """Send one GET and look only at the status code."""
    start = time.monotonic()
    try:
        async with session.get(
            check.target,
            timeout=aiohttp.ClientTimeout(total=TIMEOUT_SECONDS),
            ssl=check.verify_ssl,
            headers={"User-Agent": USER_AGENT},
            allow_redirects=True,
        ) as response:
            status = response.status
    except TimeoutError:
        return Probe(False, None, "Timed out")
    except aiohttp.ClientSSLError:
        return Probe(False, None, "Certificate problem")
    except aiohttp.ClientError as err:
        return Probe(False, None, type(err).__name__)
    latency = round((time.monotonic() - start) * 1000, 1)
    return Probe(status < 400, latency, f"HTTP {status}")


class Monitor:
    """Run every configured check and keep about a day of results."""

    def __init__(
        self,
        session: aiohttp.ClientSession,
        clock: Callable[[], float] = time.time,
        pinger: Pinger | None = None,
        tcp: Callable[[str], Awaitable[Probe]] = tcp_probe,
    ) -> None:
        self._session = session
        self._clock = clock
        self._pinger: Pinger = pinger or IcmpPinger()
        self._tcp = tcp
        self._states: dict[str, CheckState] = {}
        self._lock = asyncio.Lock()

    def sync(self, checks: Iterable[Check]) -> None:
        """Match the configured checks, keeping history unless the probe changed."""
        states: dict[str, CheckState] = {}
        for check in checks:
            old = self._states.get(check.id)
            if old is not None and old.check.probe_key == check.probe_key:
                old.check = check
                states[check.id] = old
            else:
                states[check.id] = CheckState(check)
        self._states = states

    async def _probe(self, check: Check) -> Probe:
        if check.kind == "ping":
            return await self._pinger(check.target)
        if check.kind == "tcp":
            return await self._tcp(check.target)
        return await http_probe(self._session, check)

    async def run(self) -> None:
        """Probe every check once, a few at a time."""
        if self._lock.locked():
            return  # The last run is still going; skip rather than pile up.
        async with self._lock:
            limit = asyncio.Semaphore(CONCURRENCY)
            states = list(self._states.values())

            async def one(state: CheckState) -> tuple[CheckState, Probe]:
                async with limit:
                    try:
                        probe = await self._probe(state.check)
                    except Exception as err:  # one check must not stop the rest
                        probe = Probe(False, None, type(err).__name__)
                return state, probe

            results = await asyncio.gather(*(one(state) for state in states))
            at = self._clock()
            for state, probe in results:
                state.record(at, probe)

    def export(self) -> Json:
        """Every check's state, for saving across restarts."""
        return {"checks": {cid: state.export() for cid, state in self._states.items()}}

    def restore(self, data: Mapping[str, Any]) -> None:
        """Load saved state into checks that have none yet."""
        saved = data.get("checks")
        if not isinstance(saved, Mapping):
            return
        now = self._clock()
        for cid, state in self._states.items():
            entry = saved.get(cid)
            if isinstance(entry, Mapping) and not state.samples:
                state.restore(entry, now)

    def summary(self) -> list[Json]:
        """Every check's state, down ones first."""
        rank = {"down": 0, "pending": 1, "up": 2}
        items = [state.summary() for state in self._states.values()]
        return sorted(items, key=lambda c: (rank[c["status"]], c["group"], c["name"]))
