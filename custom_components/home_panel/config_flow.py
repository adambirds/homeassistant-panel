"""Config and options flow for Home Panel."""

from __future__ import annotations

from typing import Any
from uuid import uuid4

from homeassistant.config_entries import (
    ConfigEntry,
    ConfigFlow,
    ConfigFlowResult,
    OptionsFlow,
)
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.selector import (
    BooleanSelector,
    EntitySelector,
    EntitySelectorConfig,
    SelectOptionDict,
    SelectSelector,
    SelectSelectorConfig,
    SelectSelectorMode,
    TextSelector,
    TextSelectorConfig,
    TextSelectorType,
)
import probatio as vol

from .const import (
    CONF_CALENDAR_ENTITIES,
    CONF_CAMERA_ENTITY,
    CONF_CHECKS,
    CONF_CONTROL_ENTITIES,
    CONF_DOORBELL_ENTITY,
    CONF_GRAFANA,
    CONF_HEATER_ENTITIES,
    CONF_MEDIA_REQUESTS,
    CONF_MEDIA_SERVERS,
    CONF_MOTION_ENTITY,
    CONF_OUTDOOR_TEMPERATURE_ENTITY,
    CONF_PET_CAMERA_ENTITY,
    CONF_STATUS_ENTITIES,
    CONF_WEATHER_ENTITY,
    DOMAIN,
    ENTITY_OPTIONS,
    LIST_OPTIONS,
    SIDEBAR_TITLE,
)
from .grafana_api import (
    DEFAULT_DATASOURCE,
    GrafanaAuthError,
    GrafanaSettings,
    GrafanaSource,
    GrafanaSourceError,
)
from .media_api import (
    AVAILABILITIES,
    KINDS,
    ROLES,
    MediaAuthError,
    MediaClient,
    MediaServer,
    MediaSourceError,
    RequestPrefs,
)
from .monitor import CHECK_KINDS, Check
from .websocket import media_servers

CONF_SERVERS_TO_REMOVE = "servers"
CONF_CHECKS_TO_REMOVE = "checks"


def _selector(
    domain: str | list[str] | None = None,
    device_class: str | None = None,
    multiple: bool = False,
) -> EntitySelector:
    config = EntitySelectorConfig(multiple=multiple)
    if domain is not None:
        config["domain"] = domain
    if device_class is not None:
        config["device_class"] = device_class
    return EntitySelector(config)


def _key(name: str, defaults: dict[str, Any], required: bool = False) -> vol.Marker:
    value = defaults.get(name)
    marker = vol.Required if required else vol.Optional
    if value in (None, [], ""):
        return marker(name)
    return marker(name, description={"suggested_value": value})


def options_schema(defaults: dict[str, Any]) -> vol.Schema:
    """Build the settings form, pre-filled with the current values."""
    return vol.Schema(
        {
            _key(CONF_WEATHER_ENTITY, defaults, required=True): _selector(
                domain="weather"
            ),
            _key(CONF_OUTDOOR_TEMPERATURE_ENTITY, defaults): _selector(
                domain="sensor", device_class="temperature"
            ),
            _key(CONF_CAMERA_ENTITY, defaults): _selector(domain="camera"),
            _key(CONF_DOORBELL_ENTITY, defaults): _selector(domain="event"),
            _key(CONF_MOTION_ENTITY, defaults): _selector(
                domain=["event", "binary_sensor"]
            ),
            _key(CONF_PET_CAMERA_ENTITY, defaults): _selector(domain="camera"),
            _key(CONF_HEATER_ENTITIES, defaults): _selector(
                domain=["climate", "switch"], multiple=True
            ),
            _key(CONF_CONTROL_ENTITIES, defaults): _selector(
                domain=["switch", "light", "climate", "fan", "input_boolean"],
                multiple=True,
            ),
            _key(CONF_STATUS_ENTITIES, defaults): _selector(multiple=True),
            _key(CONF_CALENDAR_ENTITIES, defaults): _selector(
                domain="calendar", multiple=True
            ),
        }
    )


def _choice(options: tuple[str, ...], key: str) -> SelectSelector:
    return SelectSelector(
        SelectSelectorConfig(
            options=list(options),
            mode=SelectSelectorMode.LIST,
            translation_key=key,
        )
    )


def _text(kind: TextSelectorType = TextSelectorType.TEXT) -> TextSelector:
    return TextSelector(TextSelectorConfig(type=kind))


def server_schema() -> vol.Schema:
    """The form for adding a Sonarr, Radarr or qBittorrent server."""
    return vol.Schema(
        {
            vol.Required("name"): _text(),
            vol.Required("kind"): _choice(KINDS, "kind"),
            vol.Required("url"): _text(TextSelectorType.URL),
            vol.Required("role", default="active"): _choice(ROLES, "role"),
            vol.Optional("api_key"): _text(TextSelectorType.PASSWORD),
            vol.Optional("username"): _text(),
            vol.Optional("password"): _text(TextSelectorType.PASSWORD),
            vol.Required("verify_ssl", default=True): BooleanSelector(),
        }
    )


def check_schema() -> vol.Schema:
    """The form for adding a ping, TCP or HTTP check."""
    return vol.Schema(
        {
            vol.Required("name"): _text(),
            vol.Required("kind", default="http"): _choice(CHECK_KINDS, "check_kind"),
            vol.Required("target"): _text(),
            vol.Optional("group"): _text(),
            vol.Required("verify_ssl", default=True): BooleanSelector(),
        }
    )


def grafana_schema(current: dict[str, Any]) -> vol.Schema:
    """The form for the Grafana connection. The token is never pre-filled."""
    return vol.Schema(
        {
            vol.Optional(
                "url", description={"suggested_value": current.get("url")}
            ): _text(TextSelectorType.URL),
            vol.Optional("token"): _text(TextSelectorType.PASSWORD),
            vol.Required(
                "datasource", default=current.get("datasource") or DEFAULT_DATASOURCE
            ): _text(),
        }
    )


def suggested_defaults(hass: HomeAssistant) -> dict[str, Any]:
    """Pick sensible first values from what the instance already has."""
    weather = sorted(hass.states.async_entity_ids("weather"))
    cameras = sorted(hass.states.async_entity_ids("camera"))
    heaters = sorted(hass.states.async_entity_ids("climate"))
    defaults: dict[str, Any] = {}
    if weather:
        defaults[CONF_WEATHER_ENTITY] = weather[0]
    if cameras:
        defaults[CONF_CAMERA_ENTITY] = cameras[0]
    if heaters:
        defaults[CONF_HEATER_ENTITIES] = heaters
        defaults[CONF_CONTROL_ENTITIES] = heaters
    calendars = sorted(hass.states.async_entity_ids("calendar"))
    if calendars:
        defaults[CONF_CALENDAR_ENTITIES] = calendars
    return defaults


def requests_schema(
    prefs: RequestPrefs, sonarr: list[str], radarr: list[str]
) -> vol.Schema:
    """Quality profiles (from the remote servers) and Radarr availability."""

    def profile(key: str, names: list[str], current: str) -> Any:
        choices = sorted({*names, *([current] if current else [])}, key=str.casefold)
        return {
            vol.Optional(key, description={"suggested_value": current or None}): (
                SelectSelector(
                    SelectSelectorConfig(
                        options=choices,
                        custom_value=True,
                        mode=SelectSelectorMode.DROPDOWN,
                    )
                )
            )
        }

    return vol.Schema(
        {
            **profile("sonarr_profile", sonarr, prefs.sonarr_profile),
            **profile("radarr_profile", radarr, prefs.radarr_profile),
            vol.Required(
                "radarr_availability", default=prefs.radarr_availability
            ): SelectSelector(
                SelectSelectorConfig(
                    options=list(AVAILABILITIES),
                    translation_key="radarr_availability",
                    mode=SelectSelectorMode.DROPDOWN,
                )
            ),
        }
    )


class HomePanelConfigFlow(ConfigFlow, domain=DOMAIN):
    """Set up Home Panel."""

    VERSION = 1

    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Choose the entities the panel shows."""
        if user_input is not None:
            return self.async_create_entry(
                title=SIDEBAR_TITLE, data={}, options=user_input
            )
        return self.async_show_form(
            step_id="user",
            data_schema=options_schema(suggested_defaults(self.hass)),
        )

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: ConfigEntry) -> HomePanelOptionsFlow:
        """Return the options flow."""
        return HomePanelOptionsFlow()


class HomePanelOptionsFlow(OptionsFlow):
    """Change what the panel shows and which media servers it reads."""

    def _servers(self) -> list[dict[str, Any]]:
        return list(self.config_entry.options.get(CONF_MEDIA_SERVERS) or [])

    def _checks(self) -> list[dict[str, Any]]:
        return list(self.config_entry.options.get(CONF_CHECKS) or [])

    def _save(self, options: dict[str, Any]) -> ConfigFlowResult:
        return self.async_create_entry(data=options)

    def _with(self, key: str, value: Any) -> ConfigFlowResult:
        """Save the current options with one key replaced."""
        options = dict(self.config_entry.options)
        if value is None:
            options.pop(key, None)
        else:
            options[key] = value
        return self._save(options)

    async def async_step_init(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Choose what to change."""
        menu = ["entities", "add_server"]
        if self._servers():
            menu.append("remove_server")
        menu.append("add_check")
        if self._checks():
            menu.append("remove_check")
        menu.append("media_requests")
        menu.append("grafana")
        return self.async_show_menu(step_id="init", menu_options=menu)

    async def async_step_media_requests(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Quality profile and availability used when adding titles."""
        if user_input is not None:
            prefs = RequestPrefs.from_dict(user_input)
            return self._with(
                CONF_MEDIA_REQUESTS,
                {
                    "sonarr_profile": prefs.sonarr_profile,
                    "radarr_profile": prefs.radarr_profile,
                    "radarr_availability": prefs.radarr_availability,
                },
            )
        prefs = RequestPrefs.from_dict(
            self.config_entry.options.get(CONF_MEDIA_REQUESTS)
        )
        sonarr: list[str] = []
        radarr: list[str] = []
        data = getattr(self.config_entry, "runtime_data", None)
        if data is not None:
            media = data.media
            media.sync(media_servers(self.hass, dict(self.config_entry.options)))
            sonarr = await media.remote_profiles("series")
            radarr = await media.remote_profiles("movie")
        return self.async_show_form(
            step_id="media_requests",
            data_schema=requests_schema(prefs, sonarr, radarr),
        )

    async def async_step_entities(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Choose the entities the panel shows."""
        if user_input is not None:
            # Cleared fields are missing from user_input, so drop the old
            # entity choices first and keep everything else (servers, checks).
            kept = {
                key: value
                for key, value in self.config_entry.options.items()
                if key not in (*ENTITY_OPTIONS, *LIST_OPTIONS)
            }
            return self._save({**kept, **user_input})
        return self.async_show_form(
            step_id="entities",
            data_schema=options_schema(dict(self.config_entry.options)),
        )

    async def async_step_add_server(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Add a Sonarr, Radarr or qBittorrent server after checking it."""
        errors: dict[str, str] = {}
        if user_input is not None:
            stored = {"id": uuid4().hex, **user_input}
            server = MediaServer.from_dict(stored)
            if server.kind != "qbittorrent" and not server.api_key:
                errors["api_key"] = "api_key_required"
            else:
                client = MediaClient(
                    async_get_clientsession(self.hass), server, live_ttl=0, slow_ttl=0
                )
                try:
                    await client.check()
                except MediaAuthError:
                    errors["base"] = "invalid_auth"
                except MediaSourceError:
                    errors["base"] = "cannot_connect"
            if not errors:
                options = dict(self.config_entry.options)
                options[CONF_MEDIA_SERVERS] = [*self._servers(), stored]
                return self._save(options)
        return self.async_show_form(
            step_id="add_server",
            data_schema=self.add_suggested_values_to_schema(
                server_schema(), user_input or {}
            ),
            errors=errors,
        )

    async def async_step_remove_server(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Remove media servers."""
        servers = self._servers()
        if user_input is not None:
            remove = set(user_input[CONF_SERVERS_TO_REMOVE])
            options = dict(self.config_entry.options)
            options[CONF_MEDIA_SERVERS] = [s for s in servers if s["id"] not in remove]
            return self._save(options)
        choices = [
            SelectOptionDict(value=str(s["id"]), label=f"{s['name']} ({s['kind']})")
            for s in servers
        ]
        return self.async_show_form(
            step_id="remove_server",
            data_schema=vol.Schema(
                {
                    vol.Required(CONF_SERVERS_TO_REMOVE): SelectSelector(
                        SelectSelectorConfig(options=choices, multiple=True)
                    )
                }
            ),
        )

    async def async_step_add_check(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Add a ping, TCP or HTTP check."""
        errors: dict[str, str] = {}
        if user_input is not None:
            stored = {"id": uuid4().hex, **user_input}
            try:
                Check.from_dict(stored)
            except ValueError:
                errors["target"] = f"invalid_{user_input['kind']}_target"
            else:
                return self._with(CONF_CHECKS, [*self._checks(), stored])
        return self.async_show_form(
            step_id="add_check",
            data_schema=self.add_suggested_values_to_schema(
                check_schema(), user_input or {}
            ),
            errors=errors,
        )

    async def async_step_remove_check(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Remove checks."""
        checks = self._checks()
        if user_input is not None:
            remove = set(user_input[CONF_CHECKS_TO_REMOVE])
            return self._with(CONF_CHECKS, [c for c in checks if c["id"] not in remove])
        choices = [
            SelectOptionDict(value=str(c["id"]), label=f"{c['name']} ({c['target']})")
            for c in checks
        ]
        return self.async_show_form(
            step_id="remove_check",
            data_schema=vol.Schema(
                {
                    vol.Required(CONF_CHECKS_TO_REMOVE): SelectSelector(
                        SelectSelectorConfig(options=choices, multiple=True)
                    )
                }
            ),
        )

    async def async_step_grafana(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Connect Grafana, change it, or clear the URL to disconnect it."""
        current: dict[str, Any] = dict(
            self.config_entry.options.get(CONF_GRAFANA) or {}
        )
        errors: dict[str, str] = {}
        if user_input is not None:
            url = str(user_input.get("url") or "").strip().rstrip("/")
            if not url:
                return self._with(CONF_GRAFANA, None)
            stored = {
                "url": url,
                # A blank token keeps the saved one.
                "token": user_input.get("token") or current.get("token") or "",
                "datasource": str(user_input.get("datasource") or "").strip()
                or DEFAULT_DATASOURCE,
            }
            settings = GrafanaSettings.from_dict(stored)
            if settings is None:
                errors["token"] = "token_required"
            else:
                source = GrafanaSource(
                    async_get_clientsession(self.hass), settings, ttl=0
                )
                try:
                    await source.check()
                except GrafanaAuthError:
                    errors["base"] = "invalid_auth"
                except GrafanaSourceError:
                    errors["base"] = "cannot_connect"
            if not errors:
                return self._with(CONF_GRAFANA, stored)
        return self.async_show_form(
            step_id="grafana",
            data_schema=grafana_schema(current),
            errors=errors,
        )
