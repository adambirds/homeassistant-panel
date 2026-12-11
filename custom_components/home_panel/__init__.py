"""Home Panel: a custom full-screen dashboard for Home Assistant."""

from __future__ import annotations

from dataclasses import dataclass
from datetime import timedelta
import logging
from pathlib import Path
from typing import Any

from aiohttp import ClientSession
from homeassistant.components import frontend, panel_custom
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.event import async_track_time_interval
from homeassistant.helpers.start import async_at_started
from homeassistant.helpers.storage import Store
from homeassistant.helpers.typing import ConfigType

from .const import (
    CHECK_SECONDS,
    CHECKS_SAVE_SECONDS,
    CHECKS_STORE_KEY,
    CHECKS_STORE_VERSION,
    CONF_CHECKS,
    CONF_GRAFANA,
    DOMAIN,
    FRONTEND_FILE,
    GRAFANA_CACHE_SECONDS,
    MEDIA_LIVE_SECONDS,
    MEDIA_SLOW_SECONDS,
    NOWCAST_CACHE_SECONDS,
    PANEL_URL_PATH,
    RADAR_CACHE_SECONDS,
    SIDEBAR_ICON,
    SIDEBAR_TITLE,
    STATIC_URL,
    WEBCOMPONENT_NAME,
)
from .grafana_api import GrafanaSettings, GrafanaSource, GrafanaSourceError
from .media_api import MediaSources
from .media_webhook import async_configure_servers, async_register
from .monitor import Check, Monitor
from .weather_api import WeatherSources
from .websocket import async_register_commands, media_servers

_LOGGER = logging.getLogger(__name__)

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)


@dataclass(slots=True)
class PanelData:
    """The data sources a loaded entry keeps."""

    weather: WeatherSources
    media: MediaSources
    monitor: Monitor
    grafana: GrafanaSource | None
    store: Store[dict[str, Any]]


type HomePanelConfigEntry = ConfigEntry[PanelData]

FRONTEND_DIR = Path(__file__).parent / "frontend"


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Serve the panel's JavaScript and register its websocket commands."""
    await hass.http.async_register_static_paths(
        [StaticPathConfig(STATIC_URL, str(FRONTEND_DIR), cache_headers=False)]
    )
    async_register_commands(hass)
    return True


def _bundle_version() -> str:
    """Return a cache-busting value that changes when the bundle changes."""
    bundle = FRONTEND_DIR / FRONTEND_FILE
    return str(int(bundle.stat().st_mtime)) if bundle.exists() else "0"


async def async_setup_entry(hass: HomeAssistant, entry: HomePanelConfigEntry) -> bool:
    """Add the panel to the sidebar."""
    session = async_get_clientsession(hass)
    entry.runtime_data = PanelData(
        weather=WeatherSources(
            session,
            hass.config.latitude,
            hass.config.longitude,
            radar_ttl=RADAR_CACHE_SECONDS,
            nowcast_ttl=NOWCAST_CACHE_SECONDS,
        ),
        media=MediaSources(
            session, live_ttl=MEDIA_LIVE_SECONDS, slow_ttl=MEDIA_SLOW_SECONDS
        ),
        monitor=Monitor(session),
        grafana=_grafana(session, entry.options.get(CONF_GRAFANA)),
        store=Store(hass, CHECKS_STORE_VERSION, CHECKS_STORE_KEY),
    )
    monitor = entry.runtime_data.monitor
    store = entry.runtime_data.store
    monitor.sync(Check.from_dict(c) for c in entry.options.get(CONF_CHECKS) or [])
    if entry.options.get(CONF_CHECKS):
        if saved := await store.async_load():
            monitor.restore(saved)

        async def _run_checks(_: Any = None) -> None:
            await monitor.run()
            store.async_delay_save(monitor.export, CHECKS_SAVE_SECONDS)

        entry.async_on_unload(
            async_track_time_interval(
                hass,
                _run_checks,
                timedelta(seconds=CHECK_SECONDS),
                name="Home Panel checks",
                cancel_on_shutdown=True,
            )
        )
        entry.async_create_background_task(hass, _run_checks(), "home_panel_checks")
    if (grafana := entry.runtime_data.grafana) is not None:
        # Refresh in the background so the Servers page opens with current
        # figures, and so a Grafana Cloud stack isn't left idle long enough
        # to go to sleep.
        async def _refresh_grafana(_: Any = None) -> None:
            try:
                await grafana.summary()
            except GrafanaSourceError as err:
                _LOGGER.debug("Grafana refresh failed: %s", err)

        entry.async_on_unload(
            async_track_time_interval(
                hass,
                _refresh_grafana,
                timedelta(seconds=GRAFANA_CACHE_SECONDS),
                name="Home Panel Grafana",
                cancel_on_shutdown=True,
            )
        )
        entry.async_create_background_task(
            hass, _refresh_grafana(), "home_panel_grafana"
        )
    entry.runtime_data.media.sync(media_servers(hass, dict(entry.options)))
    hook = async_register(hass, entry)

    async def _configure_servers(_: HomeAssistant) -> None:
        # Once started, so the other integrations and the external URL are ready.
        entry.runtime_data.media.sync(media_servers(hass, dict(entry.options)))
        await async_configure_servers(hass, entry, hook)

    entry.async_on_unload(async_at_started(hass, _configure_servers))
    version = await hass.async_add_executor_job(_bundle_version)
    await panel_custom.async_register_panel(
        hass,
        frontend_url_path=PANEL_URL_PATH,
        webcomponent_name=WEBCOMPONENT_NAME,
        sidebar_title=SIDEBAR_TITLE,
        sidebar_icon=SIDEBAR_ICON,
        module_url=f"{STATIC_URL}/{FRONTEND_FILE}?v={version}",
        embed_iframe=False,
        require_admin=False,
    )
    entry.async_on_unload(entry.add_update_listener(_async_options_updated))
    return True


def _grafana(session: ClientSession, options: object) -> GrafanaSource | None:
    settings = GrafanaSettings.from_dict(options) if isinstance(options, dict) else None
    if settings is None:
        return None
    return GrafanaSource(session, settings, ttl=GRAFANA_CACHE_SECONDS)


async def _async_options_updated(
    hass: HomeAssistant, entry: HomePanelConfigEntry
) -> None:
    """Reload so an open panel picks up the new options."""
    await hass.config_entries.async_reload(entry.entry_id)


async def async_unload_entry(hass: HomeAssistant, entry: HomePanelConfigEntry) -> bool:
    """Save check history and remove the panel from the sidebar."""
    await entry.runtime_data.store.async_save(entry.runtime_data.monitor.export())
    frontend.async_remove_panel(hass, PANEL_URL_PATH, warn_if_unknown=False)
    return True
