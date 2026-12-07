"""Tests for the SmartThings appliance bridge."""

from __future__ import annotations

from collections.abc import AsyncGenerator
from types import SimpleNamespace
from typing import Any

from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant
from homeassistant.helpers import device_registry as dr
import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.typing import WebSocketGenerator

from custom_components.home_panel.const import DOMAIN
from custom_components.home_panel.smartthings_bridge import (
    BridgeError,
    find_appliance,
    simplify_status,
)

CYCLE = "Table_00_Course_5B"
ST_ID = "00000000-0000-0000-0000-000000000001"
RAW = {
    "components": {
        "main": {
            "samsungce.washerCycle": {
                "washerCycle": {"value": "Table_00_Course_5B"},
                "supportedCycles": {"value": [{"cycle": "5B"}]},
            },
            "remoteControlStatus": {"remoteControlEnabled": {"value": "true"}},
        },
        "sub": {"switch": {"switch": {"value": "off"}}},
    }
}


class FakeClient:
    """Records commands and serves a canned status."""

    def __init__(self) -> None:
        self.commands: list[tuple[Any, ...]] = []
        self.fail = False

    async def get_raw_device_status(self, device_id: str) -> dict[str, Any]:
        assert device_id == ST_ID
        if self.fail:
            raise RuntimeError("boom")
        return RAW

    async def execute_device_command(
        self,
        device_id: str,
        capability: str,
        command: str,
        component: str = "main",
        argument: Any = None,
    ) -> None:
        if self.fail:
            raise RuntimeError("422 not in remote control")
        self.commands.append((device_id, capability, command, component, argument))


@pytest.fixture
async def setup(hass: HomeAssistant) -> AsyncGenerator[tuple[str, FakeClient]]:
    """A loaded panel plus a fake loaded SmartThings washer."""
    panel = MockConfigEntry(domain=DOMAIN, options={})
    panel.add_to_hass(hass)
    assert await hass.config_entries.async_setup(panel.entry_id)
    await hass.async_block_till_done()

    client = FakeClient()
    st_entry = MockConfigEntry(domain="smartthings")
    st_entry.add_to_hass(hass)
    st_entry.mock_state(hass, ConfigEntryState.LOADED)
    st_entry.runtime_data = SimpleNamespace(client=client)
    device = dr.async_get(hass).async_get_or_create(
        config_entry_id=st_entry.entry_id,
        identifiers={("smartthings", ST_ID)},
        name="Washing machine",
    )
    yield device.id, client
    # Teardown would unload it, which imports the real (uninstalled) integration.
    st_entry.mock_state(hass, ConfigEntryState.NOT_LOADED)


def test_simplify_status_keeps_main_values() -> None:
    assert simplify_status(RAW) == {
        "samsungce.washerCycle": {
            "washerCycle": "Table_00_Course_5B",
            "supportedCycles": [{"cycle": "5B"}],
        },
        "remoteControlStatus": {"remoteControlEnabled": "true"},
    }
    assert simplify_status({}) == {}


async def test_find_appliance_rejects_other_devices(hass: HomeAssistant) -> None:
    other = MockConfigEntry(domain="hue")
    other.add_to_hass(hass)
    device = dr.async_get(hass).async_get_or_create(
        config_entry_id=other.entry_id, identifiers={("hue", "x")}
    )
    with pytest.raises(BridgeError, match="Not a SmartThings"):
        find_appliance(hass, device.id)
    with pytest.raises(BridgeError, match="Unknown"):
        find_appliance(hass, "nope")


async def test_find_appliance_needs_loaded_smartthings(hass: HomeAssistant) -> None:
    entry = MockConfigEntry(domain="smartthings")
    entry.add_to_hass(hass)
    device = dr.async_get(hass).async_get_or_create(
        config_entry_id=entry.entry_id, identifiers={("smartthings", ST_ID)}
    )
    with pytest.raises(BridgeError, match="not loaded"):
        find_appliance(hass, device.id)


async def test_status_command(
    hass: HomeAssistant,
    hass_ws_client: WebSocketGenerator,
    setup: tuple[str, FakeClient],
) -> None:
    device_id, client = setup
    ws = await hass_ws_client(hass)
    await ws.send_json_auto_id(
        {"type": "home_panel/appliance/status", "device_id": device_id}
    )
    msg = await ws.receive_json()
    assert msg["success"]
    assert msg["result"]["status"]["samsungce.washerCycle"]["washerCycle"] == (
        "Table_00_Course_5B"
    )

    client.fail = True
    await ws.send_json_auto_id(
        {"type": "home_panel/appliance/status", "device_id": device_id}
    )
    msg = await ws.receive_json()
    assert not msg["success"]
    assert "boom" in msg["error"]["message"]


@pytest.mark.parametrize(
    ("capability", "command", "arguments", "argument"),
    [
        (
            "samsungce.washerCycle",
            "setWasherCycle",
            ["Table_00_Course_5B"],
            "Table_00_Course_5B",
        ),
        ("samsungce.washerDelayEnd", "setDelayTime", [180], 180),
        ("washerOperatingState", "setMachineState", ["run"], "run"),
        ("samsungce.washerBubbleSoak", "on", [], None),
    ],
)
async def test_allowed_commands_are_sent(
    hass: HomeAssistant,
    hass_ws_client: WebSocketGenerator,
    setup: tuple[str, FakeClient],
    capability: str,
    command: str,
    arguments: list[Any],
    argument: Any,
) -> None:
    device_id, client = setup
    ws = await hass_ws_client(hass)
    await ws.send_json_auto_id(
        {
            "type": "home_panel/appliance/command",
            "device_id": device_id,
            "capability": capability,
            "command": command,
            "arguments": arguments,
        }
    )
    msg = await ws.receive_json()
    assert msg["success"], msg
    assert client.commands == [(ST_ID, capability, command, "main", argument)]


@pytest.mark.parametrize(
    ("capability", "command", "arguments", "error"),
    [
        ("execute", "execute", [], "isn't allowed"),
        ("ocf", "postOcfCommand", [], "isn't allowed"),
        ("washerOperatingState", "setMachineState", ["explode"], "Bad arguments"),
        ("samsungce.washerDelayEnd", "setDelayTime", [99999], "Bad arguments"),
        ("samsungce.washerDelayEnd", "setDelayTime", ["60"], "Bad arguments"),
        ("samsungce.washerDelayEnd", "setDelayTime", [62], "Bad arguments"),
        ("samsungce.washerBubbleSoak", "on", ["x"], "Bad arguments"),
    ],
)
async def test_other_commands_are_refused(
    hass: HomeAssistant,
    hass_ws_client: WebSocketGenerator,
    setup: tuple[str, FakeClient],
    capability: str,
    command: str,
    arguments: list[Any],
    error: str,
) -> None:
    device_id, client = setup
    ws = await hass_ws_client(hass)
    await ws.send_json_auto_id(
        {
            "type": "home_panel/appliance/command",
            "device_id": device_id,
            "capability": capability,
            "command": command,
            "arguments": arguments,
        }
    )
    msg = await ws.receive_json()
    assert not msg["success"]
    assert error in msg["error"]["message"]
    assert client.commands == []


async def test_smartthings_errors_are_reported(
    hass: HomeAssistant,
    hass_ws_client: WebSocketGenerator,
    setup: tuple[str, FakeClient],
) -> None:
    device_id, client = setup
    client.fail = True
    ws = await hass_ws_client(hass)
    await ws.send_json_auto_id(
        {
            "type": "home_panel/appliance/command",
            "device_id": device_id,
            "capability": "switch",
            "command": "on",
        }
    )
    msg = await ws.receive_json()
    assert not msg["success"]
    assert "remote control" in msg["error"]["message"]
