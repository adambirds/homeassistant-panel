"""Read server, container and bot metrics from Grafana for the Servers page.

Queries go through Grafana's datasource proxy with a service account token.
Reading doesn't add series, so it doesn't count towards the free tier's
active-series limit. This module has no Home Assistant imports so it can be
tested on its own. The token never leaves this module.
"""

from __future__ import annotations

import asyncio
from collections.abc import Mapping, Sequence
from dataclasses import dataclass
import math
from typing import Any

import aiohttp

from .cache import SourceError, TTLCache

type Json = dict[str, Any]
type Series = list[tuple[dict[str, str], float]]
type Rows = Sequence[tuple[dict[str, str], float]]

DEFAULT_DATASOURCE = "grafanacloud-prom"
REQUEST_TIMEOUT = aiohttp.ClientTimeout(total=20)
ORG_PREFIX = "adb-software-solutions/"
SEVERITIES = ("critical", "high", "medium", "low", "unknown")

QUERIES: dict[str, str] = {
    "seen": "max by (host) (last_over_time(node_uname_info[1h]))",
    "reporting": "max by (host) (node_uname_info)",
    "cpu": '100 * (1 - avg by (host) (rate(node_cpu_seconds_total{mode="idle"}[5m])))',
    "cores": 'count by (host) (node_cpu_seconds_total{mode="idle"})',
    "memory": "100 * (1 - max by (host) (node_memory_MemAvailable_bytes)"
    " / max by (host) (node_memory_MemTotal_bytes))",
    "memory_total": "max by (host) (node_memory_MemTotal_bytes)",
    "disk": '100 * (1 - max by (host) (node_filesystem_avail_bytes{mountpoint="/"})'
    ' / max by (host) (node_filesystem_size_bytes{mountpoint="/"}))',
    "disk_total": 'max by (host) (node_filesystem_size_bytes{mountpoint="/"})',
    "load": "max by (host) (node_load1)",
    "uptime": "max by (host) (time() - node_boot_time_seconds)",
    "container_memory": "max by (host, container)"
    ' (container_memory_working_set_bytes{container!=""})',
    "container_cpu": "100 * sum by (host, container)"
    ' (rate(container_cpu_usage_seconds_total{container!=""}[5m]))',
    "apps": 'min by (host, application) (up{job="app"})',
    "alerts": 'GRAFANA_ALERTS{alertstate="firing"}',
    "security": "dependency_monitor_security_fixes",
    "upgrades": "dependency_monitor_upgrades_available",
    "deps_checked": "min(dependency_monitor_last_success_timestamp_seconds)",
    "credentials": "entra_credential_days_left",
    "entra_checked": "min(entra_credential_monitor_last_success_timestamp_seconds)",
}


class GrafanaSourceError(SourceError):
    """Grafana could not be reached or sent bad data."""


class GrafanaAuthError(GrafanaSourceError):
    """Grafana rejected the token."""


class GrafanaWakingError(GrafanaSourceError):
    """An idle Grafana Cloud stack is starting up (HTTP 503 for a minute or so)."""

    def __init__(self) -> None:
        """Explain it in the panel's words."""
        super().__init__("Grafana is waking up; metrics will appear in a minute or two")


def _labels(item: Mapping[str, Any]) -> dict[str, str]:
    metric = item.get("metric")
    if not isinstance(metric, Mapping):
        return {}
    return {str(k): str(v) for k, v in metric.items()}


def parse_vector(payload: Any) -> Series:
    """Turn a Prometheus instant-query response into (labels, value) pairs."""
    if not isinstance(payload, Mapping) or payload.get("status") != "success":
        raise GrafanaSourceError("Grafana returned an error for a query")
    data = payload.get("data")
    result = data.get("result") if isinstance(data, Mapping) else None
    if not isinstance(result, list):
        raise GrafanaSourceError("Grafana returned an unexpected response")
    series: Series = []
    for item in result:
        if not isinstance(item, Mapping):
            continue
        value = item.get("value")
        if not isinstance(value, list) or len(value) != 2:
            continue
        try:
            number = float(value[1])
        except TypeError, ValueError:
            continue
        if math.isfinite(number):
            series.append((_labels(item), number))
    return series


def _by_host(series: Rows) -> dict[str, float]:
    return {labels.get("host", ""): value for labels, value in series}


def _round(value: float | None, digits: int = 1) -> float | None:
    return None if value is None else round(value, digits)


def parse_hosts(results: Mapping[str, Rows]) -> list[Json]:
    """One entry per server seen in the last hour, with its containers and apps."""
    seen = sorted({h for h in _by_host(results["seen"]) if h})
    reporting = _by_host(results["reporting"])
    metrics = {
        name: _by_host(results[name])
        for name in (
            "cpu",
            "cores",
            "memory",
            "memory_total",
            "disk",
            "disk_total",
            "load",
            "uptime",
        )
    }
    containers: dict[str, dict[str, Json]] = {host: {} for host in seen}
    for name in ("container_memory", "container_cpu"):
        for labels, value in results[name]:
            host = labels.get("host", "")
            container = labels.get("container", "")
            if host not in containers or not container:
                continue
            entry = containers[host].setdefault(
                container, {"name": container, "memory": None, "cpu": None}
            )
            key = "memory" if name == "container_memory" else "cpu"
            entry[key] = round(value) if key == "memory" else round(value, 1)
    apps: dict[str, dict[str, bool]] = {host: {} for host in seen}
    for labels, value in results["apps"]:
        host = labels.get("host", "")
        app = labels.get("application", "")
        if host in apps and app:
            apps[host][app] = value >= 1
    hosts: list[Json] = []
    for host in seen:
        listed = sorted(containers[host].values(), key=lambda c: -(c["memory"] or 0))
        hosts.append(
            {
                "host": host,
                "reporting": host in reporting,
                "cpu": _round(metrics["cpu"].get(host)),
                "cores": int(metrics["cores"].get(host) or 0),
                "memory": _round(metrics["memory"].get(host)),
                "memory_total": metrics["memory_total"].get(host),
                "disk": _round(metrics["disk"].get(host)),
                "disk_total": metrics["disk_total"].get(host),
                "load": _round(metrics["load"].get(host), 2),
                "uptime": _round(metrics["uptime"].get(host), 0),
                "containers": listed,
                "apps": [
                    {"name": name, "up": up} for name, up in sorted(apps[host].items())
                ],
            }
        )
    return hosts


def parse_alerts(series: Rows) -> list[Json]:
    """Firing alert instances, critical first, without Grafana's own Asserts rules."""
    alerts: list[Json] = []
    for labels, _ in series:
        if "asserts_env" in labels:
            continue
        alerts.append(
            {
                "name": labels.get("alertname", "Alert"),
                "severity": labels.get("severity", "warning"),
                "area": labels.get("area", ""),
                "application": labels.get("application", ""),
                "host": labels.get("host", ""),
            }
        )
    rank = {"critical": 0, "warning": 1}
    return sorted(alerts, key=lambda a: (rank.get(a["severity"], 2), a["name"]))


def _repo(labels: Mapping[str, str]) -> str:
    name = labels.get("repository", "")
    return name.removeprefix(ORG_PREFIX)


def parse_dependencies(security: Rows, upgrades: Rows) -> list[Json]:
    """Open security fixes and upgrades per repository.

    Uses the deploy branch (what is in production) when a repository has one,
    otherwise main.
    """
    branches: dict[str, set[str]] = {}
    for labels, _ in [*security, *upgrades]:
        branches.setdefault(_repo(labels), set()).add(labels.get("branch", ""))
    chosen = {
        repo: "deploy" if "deploy" in names else "main"
        for repo, names in branches.items()
    }
    repos: dict[str, Json] = {
        repo: {
            "repository": repo,
            "branch": branch,
            "security": dict.fromkeys(SEVERITIES, 0),
            "upgrades": {"major": 0, "minor": 0},
        }
        for repo, branch in chosen.items()
    }
    for labels, value in security:
        repo = _repo(labels)
        if labels.get("branch") != chosen.get(repo):
            continue
        severity = labels.get("severity", "unknown")
        bucket = repos[repo]["security"]
        key = severity if severity in bucket else "unknown"
        bucket[key] += int(value)
    for labels, value in upgrades:
        repo = _repo(labels)
        if labels.get("branch") != chosen.get(repo):
            continue
        bump = labels.get("bump", "minor")
        bucket = repos[repo]["upgrades"]
        bucket[bump if bump in bucket else "minor"] += int(value)
    weights = (1000, 100, 10, 1, 1)

    def score(repo: Json) -> tuple[int, int, str]:
        security_score = sum(
            weight * repo["security"][severity]
            for weight, severity in zip(weights, SEVERITIES, strict=True)
        )
        upgrades_total = repo["upgrades"]["major"] + repo["upgrades"]["minor"]
        return (-security_score, -upgrades_total, repo["repository"])

    return sorted(repos.values(), key=score)


def parse_credentials(series: Rows) -> list[Json]:
    """Entra certificates and secrets, soonest to expire first."""
    credentials = [
        {
            "app": labels.get("app", ""),
            "name": labels.get("name", ""),
            "kind": labels.get("kind", ""),
            "days_left": int(value),
        }
        for labels, value in series
    ]
    return sorted(credentials, key=lambda c: (c["days_left"], c["app"]))


def _single(series: Rows) -> float | None:
    return series[0][1] if series else None


@dataclass(frozen=True, slots=True)
class GrafanaSettings:
    """Where to read metrics from."""

    url: str
    token: str
    datasource: str = DEFAULT_DATASOURCE

    @classmethod
    def from_dict(cls, data: Mapping[str, Any]) -> GrafanaSettings | None:
        """Settings from stored options, or None when Grafana isn't set up."""
        url = str(data.get("url") or "").strip().rstrip("/")
        token = str(data.get("token") or "")
        if not url or not token:
            return None
        datasource = str(data.get("datasource") or DEFAULT_DATASOURCE).strip()
        return cls(url=url, token=token, datasource=datasource or DEFAULT_DATASOURCE)


class GrafanaSource:
    """Cached summary of everything the Servers page shows from Grafana."""

    def __init__(
        self, session: aiohttp.ClientSession, settings: GrafanaSettings, ttl: float
    ) -> None:
        self._session = session
        self._settings = settings
        self._cache: TTLCache[Json] = TTLCache(ttl)

    @property
    def settings(self) -> GrafanaSettings:
        """The settings this source was built with."""
        return self._settings

    async def query(self, expr: str) -> Series:
        """Run one PromQL instant query."""
        settings = self._settings
        url = (
            f"{settings.url}/api/datasources/proxy/uid/"
            f"{settings.datasource}/api/v1/query"
        )
        try:
            async with self._session.get(
                url,
                params={"query": expr},
                headers={"Authorization": f"Bearer {settings.token}"},
                timeout=REQUEST_TIMEOUT,
            ) as response:
                if response.status in (401, 403):
                    raise GrafanaAuthError("Grafana rejected the token")
                if response.status == 503:
                    # Idle Grafana Cloud stacks sleep; the first requests get
                    # "Loading" or "DatasourceError" while they start again.
                    raise GrafanaWakingError
                if response.status >= 400:
                    raise GrafanaSourceError(f"Grafana returned HTTP {response.status}")
                payload = await response.json(content_type=None)
        except (aiohttp.ClientError, TimeoutError, ValueError) as err:
            raise GrafanaSourceError("Couldn't reach Grafana") from err
        return parse_vector(payload)

    async def check(self) -> None:
        """Raise if the URL, token or datasource doesn't work."""
        await self.query("vector(1)")

    async def _load(self) -> Json:
        names = list(QUERIES)
        series: Sequence[Series] = await asyncio.gather(
            *(self.query(QUERIES[name]) for name in names)
        )
        results = dict(zip(names, series, strict=True))
        return {
            "hosts": parse_hosts(results),
            "alerts": parse_alerts(results["alerts"]),
            "dependencies": parse_dependencies(
                results["security"], results["upgrades"]
            ),
            "dependencies_checked": _single(results["deps_checked"]),
            "credentials": parse_credentials(results["credentials"]),
            "credentials_checked": _single(results["entra_checked"]),
        }

    async def summary(self) -> Json:
        """The cached summary, refreshed once it's older than the TTL."""
        return await self._cache.get(self._load)
