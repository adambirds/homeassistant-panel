"""Config and options flow for Home Panel."""

from __future__ import annotations

from typing import Any

from homeassistant.config_entries import (
    ConfigEntry,
    ConfigFlow,
    ConfigFlowResult,
    OptionsFlow,
)
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.selector import EntitySelector, EntitySelectorConfig
import probatio as vol

from .const import (
    CONF_CAMERA_ENTITY,
    CONF_CONTROL_ENTITIES,
    CONF_DOORBELL_ENTITY,
    CONF_HEATER_ENTITIES,
    CONF_MOTION_ENTITY,
    CONF_OUTDOOR_TEMPERATURE_ENTITY,
    CONF_STATUS_ENTITIES,
    CONF_WEATHER_ENTITY,
    DOMAIN,
    SIDEBAR_TITLE,
)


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
            _key(CONF_HEATER_ENTITIES, defaults): _selector(
                domain=["climate", "switch"], multiple=True
            ),
            _key(CONF_CONTROL_ENTITIES, defaults): _selector(
                domain=["switch", "light", "climate", "fan", "input_boolean"],
                multiple=True,
            ),
            _key(CONF_STATUS_ENTITIES, defaults): _selector(multiple=True),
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
    return defaults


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
    """Change which entities the panel shows."""

    async def async_step_init(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Show the settings form."""
        if user_input is not None:
            return self.async_create_entry(data=user_input)
        return self.async_show_form(
            step_id="init",
            data_schema=options_schema(dict(self.config_entry.options)),
        )
