"""Tests for the ping, TCP and HTTP checks."""

from __future__ import annotations

import asyncio
from typing import Any
from unittest.mock import AsyncMock, MagicMock, patch

import aiohttp
from homeassistant.core import HomeAssistant
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from icmplib import SocketPermissionError
import pytest
from pytest_homeassistant_custom_component.test_util.aiohttp import (
    AiohttpClientMocker,
)

from custom_components.home_panel.monitor import (
    HISTORY_LENGTH,
    HISTORY_SECONDS,
    Check,
    CheckState,
    IcmpPinger,
    Monitor,
    Probe,
    Sample,
    pack_samples,
    split_host_port,
    tcp_probe,
    unpack_samples,
)


def check(
    kind: str = "http", target: str = "https://example.com", **extra: Any
) -> Check:
    data = {"id": "c1", "name": "Site", "kind": kind, "target": target}
    return Check.from_dict({**data, **extra})


@pytest.mark.parametrize(
    ("kind", "target"),
    [
        ("http", "https://example.com/healthz"),
        ("http", "http://192.168.0.10:32400"),
        ("tcp", "server.example.com:22"),
        ("tcp", "[2001:db8::1]:443"),
        ("ping", "server.example.com"),
        ("ping", "192.168.0.1"),
        ("ping", "2001:db8::1"),
    ],
)
def test_valid_targets(kind: str, target: str) -> None:
    assert check(kind, target).target == target


@pytest.mark.parametrize(
    ("kind", "target"),
    [
        ("http", "example.com"),
        ("http", "ftp://example.com"),
        ("tcp", "example.com"),
        ("tcp", "example.com:99999"),
        ("ping", "https://example.com"),
        ("ping", "example.com:22"),
        ("ping", ""),
        ("smtp", "example.com"),
    ],
)
def test_invalid_targets(kind: str, target: str) -> None:
    with pytest.raises(ValueError):
        check(kind, target)


def test_split_host_port_handles_ipv6() -> None:
    assert split_host_port("[2001:db8::1]:443") == ("2001:db8::1", 443)


def test_state_tracks_changes_and_uptime() -> None:
    state = CheckState(check())
    assert state.summary()["status"] == "pending"

    state.record(100.0, Probe(True, 12.0, "HTTP 200"))
    state.record(160.0, Probe(True, 14.0, "HTTP 200"))
    assert state.since == 100.0
    state.record(220.0, Probe(False, None, "Timed out"))
    state.record(280.0, Probe(True, 11.0, "HTTP 200"))

    summary = state.summary()
    assert summary["status"] == "up"
    assert summary["since"] == 280.0
    assert summary["uptime"] == 75.0
    assert summary["latency_ms"] == 11.0
    assert summary["history"] == [12.0, 14.0, None, 11.0]
    assert summary["checked"] == 280.0


def test_history_is_capped() -> None:
    state = CheckState(check())
    for i in range(HISTORY_LENGTH + 10):
        state.record(float(i), Probe(True, 1.0, ""))
    assert len(state.samples) == HISTORY_LENGTH
    assert len(state.summary()["history"]) == 60


async def test_monitor_runs_each_kind(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    aioclient_mock.get("https://up.example.com", status=200)
    aioclient_mock.get("https://broken.example.com", status=502)
    aioclient_mock.get("https://slow.example.com", exc=TimeoutError())
    aioclient_mock.get("https://gone.example.com", exc=aiohttp.ClientConnectionError())
    pinger = AsyncMock(return_value=Probe(True, 5.0, "Replying"))
    tcp = AsyncMock(return_value=Probe(False, None, "Connection refused"))
    monitor = Monitor(
        async_get_clientsession(hass), clock=lambda: 1000.0, pinger=pinger, tcp=tcp
    )
    monitor.sync(
        [
            check("http", "https://up.example.com", id="up"),
            check("http", "https://broken.example.com", id="broken"),
            check("http", "https://slow.example.com", id="slow"),
            check("http", "https://gone.example.com", id="gone"),
            check("ping", "server.example.com", id="ping"),
            check("tcp", "server.example.com:22", id="tcp"),
        ]
    )

    await monitor.run()

    results = {c["id"]: c for c in monitor.summary()}
    assert results["up"]["status"] == "up"
    assert results["up"]["detail"] == "HTTP 200"
    assert results["broken"]["status"] == "down"
    assert results["broken"]["detail"] == "HTTP 502"
    assert results["slow"]["detail"] == "Timed out"
    assert results["gone"]["detail"] == "ClientConnectionError"
    assert results["ping"]["latency_ms"] == 5.0
    assert results["tcp"]["status"] == "down"
    pinger.assert_awaited_once_with("server.example.com")
    tcp.assert_awaited_once_with("server.example.com:22")
    # Down checks come first.
    assert [c["status"] for c in monitor.summary()][:4] == ["down"] * 4
    # One request per HTTP check, no retries.
    assert aioclient_mock.call_count == 4
    assert aioclient_mock.mock_calls[0][3]["User-Agent"].startswith("HomePanel")


async def test_one_failing_probe_does_not_stop_the_rest(hass: HomeAssistant) -> None:
    pinger = AsyncMock(side_effect=RuntimeError("boom"))
    tcp = AsyncMock(return_value=Probe(True, 3.0, "Port 22 open"))
    monitor = Monitor(async_get_clientsession(hass), pinger=pinger, tcp=tcp)
    monitor.sync([check("ping", "a.example.com", id="a"), check("tcp", "b:22", id="b")])

    await monitor.run()

    results = {c["id"]: c for c in monitor.summary()}
    assert results["a"]["detail"] == "RuntimeError"
    assert results["b"]["status"] == "up"


async def test_sync_keeps_history_only_for_unchanged_checks(
    hass: HomeAssistant,
) -> None:
    pinger = AsyncMock(return_value=Probe(True, 5.0, "Replying"))
    monitor = Monitor(async_get_clientsession(hass), pinger=pinger)
    monitor.sync([check("ping", "a.example.com", id="a"), check("ping", "b", id="b")])
    await monitor.run()

    monitor.sync(
        [
            check("ping", "a.example.com", id="a", name="Renamed", group="New"),
            check("ping", "c", id="b"),
        ]
    )

    results = {c["id"]: c for c in monitor.summary()}
    assert results["a"]["samples"] == 1
    assert results["a"]["name"] == "Renamed"
    assert results["a"]["group"] == "New"
    assert results["b"]["samples"] == 0


def test_samples_pack_and_unpack() -> None:
    samples = [
        Sample(1_000.4, True, 16.2),
        Sample(1_060, False, None),
        Sample(1_120, False, 230.0),
    ]
    packed = pack_samples(samples)
    assert packed == "1000,1,16.2;60,0,;60,0,230"
    assert unpack_samples(packed) == [
        Sample(1_000, True, 16.2),
        Sample(1_060, False, None),
        Sample(1_120, False, 230.0),
    ]
    assert unpack_samples("") == []
    assert unpack_samples("1000,1,5;bad") == [Sample(1_000, True, 5.0)]


async def test_history_survives_export_and_restore(hass: HomeAssistant) -> None:
    now = 1_000_000.0
    clock = MagicMock(return_value=now)
    pinger = AsyncMock(return_value=Probe(True, 5.0, "Replying"))
    session = async_get_clientsession(hass)
    first = Monitor(session, clock=clock, pinger=pinger)
    first.sync([check("ping", "a.example.com", id="a"), check("ping", "b", id="b")])
    await first.run()
    saved = first.export()
    # Of these, only the first is older than a day.
    saved["checks"]["a"]["samples"] = (
        f"{int(now) - HISTORY_SECONDS - 60},1,4;60,1,5;{HISTORY_SECONDS},1,6"
    )

    second = Monitor(session, clock=clock, pinger=pinger)
    second.sync([check("ping", "a.example.com", id="a"), check("ping", "c", id="b")])
    second.restore(saved)

    results = {c["id"]: c for c in second.summary()}
    assert results["a"]["samples"] == 2
    assert results["a"]["latency_ms"] == 6.0
    assert results["a"]["status"] == "up"
    assert results["a"]["detail"] == "Replying"
    # A changed target starts afresh.
    assert results["b"]["samples"] == 0
    second.restore({"checks": "not a mapping"})


async def test_overlapping_runs_are_skipped(hass: HomeAssistant) -> None:
    gate = asyncio.Event()

    async def slow(_: str) -> Probe:
        await gate.wait()
        return Probe(True, 1.0, "")

    pinger = AsyncMock(side_effect=slow)
    monitor = Monitor(async_get_clientsession(hass), pinger=pinger)
    monitor.sync([check("ping", "a.example.com")])

    first = asyncio.create_task(monitor.run())
    await asyncio.sleep(0)
    await monitor.run()  # Returns at once while the first is still going.
    gate.set()
    await first

    assert pinger.await_count == 1


class FakeHost:
    is_alive = True
    avg_rtt = 23.456
    packet_loss = 0.5


async def test_pinger_falls_back_to_unprivileged() -> None:
    calls: list[bool] = []

    async def fake_ping(host: str, **kwargs: Any) -> FakeHost:
        calls.append(kwargs["privileged"])
        if kwargs["privileged"]:
            raise SocketPermissionError(True)
        return FakeHost()

    with patch("custom_components.home_panel.monitor.async_ping", fake_ping):
        pinger = IcmpPinger()
        first = await pinger("a.example.com")
        second = await pinger("a.example.com")

    assert calls == [True, False, False]
    assert first == Probe(True, 23.5, "50% loss")
    assert second.ok


async def test_tcp_probe_opens_and_closes_a_connection() -> None:
    writer = MagicMock()
    writer.wait_closed = AsyncMock()
    opener = AsyncMock(return_value=(MagicMock(), writer))
    with patch("asyncio.open_connection", opener):
        probe = await tcp_probe("server.example.com:22")
    opener.assert_awaited_once_with("server.example.com", 22)
    writer.close.assert_called_once()
    assert probe.ok
    assert probe.detail == "Port 22 open"


@pytest.mark.parametrize(
    ("error", "detail"),
    [
        (TimeoutError(), "Timed out"),
        (ConnectionRefusedError(61, "Connection refused"), "Connection refused"),
    ],
)
async def test_tcp_probe_failures(error: Exception, detail: str) -> None:
    with patch("asyncio.open_connection", AsyncMock(side_effect=error)):
        probe = await tcp_probe("server.example.com:22")
    assert probe == Probe(False, None, detail)
