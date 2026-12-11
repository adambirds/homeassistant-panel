"""Constants for the Home Panel integration."""

from typing import Final

DOMAIN: Final = "home_panel"
PANEL_URL_PATH: Final = "home-panel"
WEBCOMPONENT_NAME: Final = "home-panel"
STATIC_URL: Final = "/home_panel_static"
FRONTEND_FILE: Final = "home-panel.js"
SIDEBAR_TITLE: Final = "Home Panel"
SIDEBAR_ICON: Final = "mdi:monitor-dashboard"

CONF_WEATHER_ENTITY: Final = "weather_entity"
CONF_OUTDOOR_TEMPERATURE_ENTITY: Final = "outdoor_temperature_entity"
CONF_CAMERA_ENTITY: Final = "camera_entity"
CONF_DOORBELL_ENTITY: Final = "doorbell_entity"
CONF_MOTION_ENTITY: Final = "motion_entity"
CONF_PET_CAMERA_ENTITY: Final = "pet_camera_entity"
CONF_HEATER_ENTITIES: Final = "heater_entities"
CONF_CONTROL_ENTITIES: Final = "control_entities"
CONF_STATUS_ENTITIES: Final = "status_entities"
CONF_CALENDAR_ENTITIES: Final = "calendar_entities"
CONF_MEDIA_SERVERS: Final = "media_servers"
CONF_CHECKS: Final = "checks"
CONF_GRAFANA: Final = "grafana"
CONF_MEDIA_REQUESTS: Final = "media_requests"
CONF_WEBHOOK_ID: Final = "webhook_id"
SIGNAL_MEDIA_UPDATED: Final = f"{DOMAIN}_media_updated"

ENTITY_OPTIONS: Final = (
    CONF_WEATHER_ENTITY,
    CONF_OUTDOOR_TEMPERATURE_ENTITY,
    CONF_CAMERA_ENTITY,
    CONF_DOORBELL_ENTITY,
    CONF_MOTION_ENTITY,
    CONF_PET_CAMERA_ENTITY,
)
LIST_OPTIONS: Final = (
    CONF_HEATER_ENTITIES,
    CONF_CONTROL_ENTITIES,
    CONF_STATUS_ENTITIES,
    CONF_CALENDAR_ENTITIES,
)

RADAR_CACHE_SECONDS: Final = 300
NOWCAST_CACHE_SECONDS: Final = 600
MEDIA_LIVE_SECONDS: Final = 30
MEDIA_SLOW_SECONDS: Final = 900
CHECK_SECONDS: Final = 60
# Check history survives restarts in .storage: saved at most every 5 minutes,
# when the entry unloads and when Home Assistant stops.
CHECKS_STORE_KEY: Final = f"{DOMAIN}.checks"
CHECKS_STORE_VERSION: Final = 1
CHECKS_SAVE_SECONDS: Final = 300
GRAFANA_CACHE_SECONDS: Final = 120
