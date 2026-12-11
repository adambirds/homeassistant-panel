"""Tests for reading metrics from Grafana."""

from __future__ import annotations

from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.helpers.aiohttp_client import async_get_clientsession
import pytest
from pytest_homeassistant_custom_component.test_util.aiohttp import (
    AiohttpClientMocker,
)

from custom_components.home_panel.grafana_api import (
    QUERIES,
    GrafanaAuthError,
    GrafanaSettings,
    GrafanaSource,
    GrafanaSourceError,
    GrafanaWakingError,
    Rows,
    parse_alerts,
    parse_credentials,
    parse_dependencies,
    parse_hosts,
    parse_vector,
)

URL = "https://stack.grafana.net"
QUERY_URL = f"{URL}/api/datasources/proxy/uid/grafanacloud-prom/api/v1/query"
SETTINGS = GrafanaSettings(url=URL, token="glsa_secret")
SEC = "adb-software-solutions/"


def vector(*items: tuple[dict[str, str], float]) -> dict[str, Any]:
    return {
        "status": "success",
        "data": {
            "resultType": "vector",
            "result": [
                {"metric": labels, "value": [1_796_644_700.0, str(value)]}
                for labels, value in items
            ],
        },
    }


def test_parse_vector_skips_bad_values() -> None:
    payload = vector(({"host": "a"}, 1.5))
    payload["data"]["result"].append({"metric": {}, "value": [1, "NaN"]})
    payload["data"]["result"].append({"metric": {}, "value": "bad"})
    assert parse_vector(payload) == [({"host": "a"}, 1.5)]


@pytest.mark.parametrize("payload", [{"status": "error"}, {"status": "success"}, []])
def test_parse_vector_rejects_errors(payload: Any) -> None:
    with pytest.raises(GrafanaSourceError):
        parse_vector(payload)


def empty_results() -> dict[str, Rows]:
    return {name: [] for name in QUERIES}


def test_parse_hosts() -> None:
    results = empty_results()
    results["seen"] = [({"host": "ws03"}, 1), ({"host": "ws05"}, 1)]
    results["reporting"] = [({"host": "ws03"}, 1)]
    results["cpu"] = [({"host": "ws03"}, 12.345)]
    results["memory"] = [({"host": "ws03"}, 61.27)]
    results["disk"] = [({"host": "ws03"}, 40.0)]
    results["uptime"] = [({"host": "ws03"}, 86_400.4)]
    results["cores"] = [({"host": "ws03"}, 2)]
    results["container_memory"] = [
        ({"host": "ws03", "container": "small"}, 1_000),
        ({"host": "ws03", "container": "big"}, 9_000),
        ({"host": "retired", "container": "x"}, 1),
    ]
    results["container_cpu"] = [({"host": "ws03", "container": "big"}, 3.21)]
    results["apps"] = [
        ({"host": "ws03", "application": "techwiki"}, 1),
        ({"host": "ws03", "application": "creatorclerk"}, 0),
    ]

    ws03, ws05 = parse_hosts(results)

    assert ws03["host"] == "ws03"
    assert ws03["reporting"] is True
    assert ws03["cpu"] == 12.3
    assert ws03["memory"] == 61.3
    assert ws03["cores"] == 2
    assert ws03["uptime"] == 86_400
    assert [c["name"] for c in ws03["containers"]] == ["big", "small"]
    assert ws03["containers"][0] == {"name": "big", "memory": 9_000, "cpu": 3.2}
    assert ws03["apps"] == [
        {"name": "creatorclerk", "up": False},
        {"name": "techwiki", "up": True},
    ]
    # Seen in the last hour but not now: shown as not reporting.
    assert ws05["reporting"] is False
    assert ws05["cpu"] is None
    assert ws05["containers"] == []


def test_parse_alerts_drops_asserts_and_sorts_critical_first() -> None:
    alerts = parse_alerts(
        [
            ({"alertname": "Error log burst", "severity": "warning"}, 1),
            ({"alertname": "asserts_up", "asserts_env": "asserts"}, 1),
            (
                {
                    "alertname": "Bot disconnected from Slack",
                    "severity": "critical",
                    "application": "dependency-monitor",
                    "host": "ws03",
                },
                1,
            ),
        ]
    )
    assert [a["name"] for a in alerts] == [
        "Bot disconnected from Slack",
        "Error log burst",
    ]
    assert alerts[0]["application"] == "dependency-monitor"


def test_parse_dependencies_prefers_deploy_branch() -> None:
    security = [
        ({"repository": f"{SEC}site", "branch": "deploy", "severity": "critical"}, 1),
        ({"repository": f"{SEC}site", "branch": "main", "severity": "critical"}, 5),
        ({"repository": f"{SEC}site", "branch": "deploy", "severity": "low"}, 2),
        ({"repository": f"{SEC}tool", "branch": "main", "severity": "weird"}, 1),
    ]
    upgrades = [
        ({"repository": f"{SEC}site", "branch": "deploy", "bump": "major"}, 3),
        ({"repository": f"{SEC}quiet", "branch": "main", "bump": "minor"}, 4),
    ]

    site, tool, quiet = parse_dependencies(security, upgrades)

    assert site["repository"] == "site"
    assert site["branch"] == "deploy"
    assert site["security"]["critical"] == 1
    assert site["security"]["low"] == 2
    assert site["upgrades"] == {"major": 3, "minor": 0}
    assert tool["branch"] == "main"
    assert tool["security"]["unknown"] == 1
    assert quiet["upgrades"]["minor"] == 4


def test_parse_credentials_soonest_first() -> None:
    credentials = parse_credentials(
        [
            ({"app": "B", "name": "cert", "kind": "certificate"}, 300.0),
            ({"app": "A", "name": "secret", "kind": "secret"}, 12.0),
        ]
    )
    assert [c["app"] for c in credentials] == ["A", "B"]
    assert credentials[0] == {
        "app": "A",
        "name": "secret",
        "kind": "secret",
        "days_left": 12,
    }


def test_settings_need_url_and_token() -> None:
    assert GrafanaSettings.from_dict({"url": URL}) is None
    assert GrafanaSettings.from_dict({"token": "x"}) is None
    settings = GrafanaSettings.from_dict({"url": f"{URL}/", "token": "x"})
    assert settings == GrafanaSettings(url=URL, token="x")


async def test_query_sends_token_and_parses(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    aioclient_mock.get(QUERY_URL, json=vector(({"host": "ws03"}, 1)))
    source = GrafanaSource(async_get_clientsession(hass), SETTINGS, ttl=60)

    assert await source.query("up") == [({"host": "ws03"}, 1.0)]

    _, url, _, headers = aioclient_mock.mock_calls[0]
    assert url.query["query"] == "up"
    assert headers["Authorization"] == "Bearer glsa_secret"


@pytest.mark.parametrize(
    ("status", "error"),
    [
        (401, GrafanaAuthError),
        (403, GrafanaAuthError),
        (502, GrafanaSourceError),
        (503, GrafanaWakingError),
    ],
)
async def test_query_errors(
    hass: HomeAssistant,
    aioclient_mock: AiohttpClientMocker,
    status: int,
    error: type[Exception],
) -> None:
    aioclient_mock.get(QUERY_URL, status=status)
    source = GrafanaSource(async_get_clientsession(hass), SETTINGS, ttl=60)
    with pytest.raises(error):
        await source.check()


async def test_summary_is_cached(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    aioclient_mock.get(QUERY_URL, json=vector())
    source = GrafanaSource(async_get_clientsession(hass), SETTINGS, ttl=60)

    first = await source.summary()
    second = await source.summary()

    assert first is second
    assert aioclient_mock.call_count == len(QUERIES)
    assert first["hosts"] == []
    assert first["credentials_checked"] is None
