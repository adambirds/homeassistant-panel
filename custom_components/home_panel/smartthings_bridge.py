"""Read and control SmartThings appliances through HA's SmartThings integration.

HA's SmartThings entities cover only part of what a Samsung washer can do: the
wash cycle and Delay End have no entities. This reuses the client the
SmartThings integration already holds (no extra login) to read the device's
full status and to send a fixed allowlist of commands.
"""

from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass
from typing import Any, Protocol

from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant
from homeassistant.helpers import device_registry as dr

SMARTTHINGS = "smartthings"
MAIN = "main"
MAX_DELAY_MINUTES = 24 * 60


class SmartThingsClient(Protocol):
    """The parts of pysmartthings' client this uses."""

    async def get_raw_device_status(self, device_id: str) -> dict[str, Any]:
        """Return the device's status as SmartThings sends it."""

    async def execute_device_command(
        self,
        device_id: str,
        capability: str,
        command: str,
        component: str = MAIN,
        argument: Any = None,
    ) -> None:
        """Send one command to the device."""


class BridgeError(Exception):
    """The appliance can't be reached or the request isn't allowed."""


def _no_argument(arguments: list[Any]) -> bool:
    return not arguments


def _one_of(*values: str) -> Callable[[list[Any]], bool]:
    def check(arguments: list[Any]) -> bool:
        return len(arguments) == 1 and arguments[0] in values

    return check


def _one_text(arguments: list[Any]) -> bool:
    return (
        len(arguments) == 1
        and isinstance(arguments[0], str)
        and 0 < len(arguments[0]) <= 64
    )


def _minutes(arguments: list[Any]) -> bool:
    return (
        len(arguments) == 1
        and isinstance(arguments[0], int)
        and not isinstance(arguments[0], bool)
        and 0 <= arguments[0] <= MAX_DELAY_MINUTES
        and arguments[0] % 5 == 0
    )


# (capability, command) -> check for its arguments. Anything else is refused.
COMMANDS: dict[tuple[str, str], Callable[[list[Any]], bool]] = {
    ("washerOperatingState", "setMachineState"): _one_of("run", "pause", "stop"),
    ("samsungce.washerOperatingState", "start"): _no_argument,
    ("samsungce.washerOperatingState", "pause"): _no_argument,
    ("samsungce.washerOperatingState", "cancel"): _no_argument,
    ("samsungce.washerCycle", "setWasherCycle"): _one_text,
    ("samsungce.washerDelayEnd", "setDelayTime"): _minutes,
    ("custom.washerSpinLevel", "setWasherSpinLevel"): _one_text,
    ("custom.washerWaterTemperature", "setWasherWaterTemperature"): _one_text,
    ("custom.washerRinseCycles", "setWasherRinseCycles"): _one_text,
    ("custom.washerSoilLevel", "setWasherSoilLevel"): _one_text,
    ("samsungce.washerBubbleSoak", "on"): _no_argument,
    ("samsungce.washerBubbleSoak", "off"): _no_argument,
    ("samsungce.autoDispenseDetergent", "setAmount"): _one_text,
    ("switch", "on"): _no_argument,
    ("switch", "off"): _no_argument,
}


@dataclass(frozen=True)
class Appliance:
    """A SmartThings device and the client that controls it."""

    client: SmartThingsClient
    device_id: str


def find_appliance(hass: HomeAssistant, ha_device_id: str) -> Appliance:
    """Resolve an HA device id to its SmartThings device and client."""
    device = dr.async_get(hass).async_get(ha_device_id)
    if device is None:
        raise BridgeError("Unknown device")
    st_id = next(
        (ident for domain, ident in device.identifiers if domain == SMARTTHINGS),
        None,
    )
    if st_id is None:
        raise BridgeError("Not a SmartThings device")
    entry = hass.config_entries.async_get_entry(device.config_entry_id or "")
    if (
        entry is not None
        and entry.domain == SMARTTHINGS
        and entry.state is ConfigEntryState.LOADED
    ):
        return Appliance(client=entry.runtime_data.client, device_id=st_id)
    raise BridgeError("SmartThings is not loaded")


def simplify_status(raw: dict[str, Any]) -> dict[str, dict[str, Any]]:
    """Main component as {capability: {attribute: value}}."""
    main = (raw.get("components") or {}).get(MAIN) or {}
    return {
        capability: {
            attribute: status.get("value") if isinstance(status, dict) else None
            for attribute, status in (attributes or {}).items()
        }
        for capability, attributes in main.items()
    }


async def appliance_status(hass: HomeAssistant, ha_device_id: str) -> dict[str, Any]:
    """Fresh status straight from SmartThings."""
    appliance = find_appliance(hass, ha_device_id)
    try:
        raw = await appliance.client.get_raw_device_status(appliance.device_id)
    except Exception as err:
        raise BridgeError(f"SmartThings didn't answer: {err}") from err
    return simplify_status(raw)


async def send_command(
    hass: HomeAssistant,
    ha_device_id: str,
    capability: str,
    command: str,
    arguments: list[Any],
) -> None:
    """Send one allowlisted command."""
    check = COMMANDS.get((capability, command))
    if check is None:
        raise BridgeError(f"{capability}.{command} isn't allowed")
    if not check(arguments):
        raise BridgeError(f"Bad arguments for {capability}.{command}")
    appliance = find_appliance(hass, ha_device_id)
    kwargs: dict[str, Any] = {}
    if arguments:
        kwargs["argument"] = arguments[0] if len(arguments) == 1 else arguments
    try:
        await appliance.client.execute_device_command(
            appliance.device_id, capability, command, MAIN, **kwargs
        )
    except Exception as err:
        raise BridgeError(f"SmartThings refused it: {err}") from err
