# Home Panel for Home Assistant

A full-screen, dark neon dashboard for Home Assistant, built for a wall tablet
but just as happy on a PC or phone. It adds a **Home Panel** page to the
Home Assistant sidebar.

## What it shows

- **Overview**
  - a clock with a greeting
  - current weather with a live rainfall radar and the hourly forecast
  - "Home live" rings: lights on, average indoor temperature, heating
  - a 24-hour chart of every room's temperature, with outside underneath on
    its own scale so you can see the house follow the weather
  - the front door camera, last ring and last motion
  - quick controls: heaters, plugs, lights
  - room cards (tap to switch a room's lights) and what's playing
- **Weather**
  - a large animated radar with play/pause and a time slider
  - rain expected over the next 3 hours, 15 minutes at a time
  - the next 24 hours and the next 7 days

Rooms come from your Home Assistant **areas** and **floors**. A room shows a
temperature and humidity when its area has those sensors set (Settings → Areas
→ the area → Related sensors), and its lights are every light in the area.

## Data sources

| What | Where from | Key needed |
|---|---|---|
| Rain radar | [RainViewer](https://www.rainviewer.com/api.html) (last 2 hours, every 10 minutes) | No |
| Rain in the next 3 hours | [Open-Meteo](https://open-meteo.com/) 15-minute forecast | No |
| Base map | Esri World Dark Gray Canvas, © Esri, HERE, Garmin, OpenStreetMap contributors | No |
| Everything else | Your Home Assistant entities | – |

The integration fetches the radar frame list and the rain forecast and caches
them (5 and 10 minutes). Your location is rounded to two decimal places, about
1 km, before it is sent to Open-Meteo. The browser loads the map and radar
tiles directly. RainViewer's free tiles stop at zoom level 7, so closer zooms
are scaled up from that.

## Install

1. In HACS, open the menu → **Custom repositories**, add
   `https://github.com/adambirds/homeassistant-panel` as an **Integration**.
2. Install **Home Panel** and restart Home Assistant.
3. Settings → Devices & services → **Add integration** → **Home Panel**.
4. Pick your weather entity and, optionally, an outdoor temperature sensor,
   front door camera, doorbell and motion entities, heaters, quick controls
   and status tiles. You can change these later from the integration's
   **Configure** button.

For the outdoor line on the temperature chart, use a real outdoor sensor if
you have one. Otherwise a template sensor that copies your weather entity's
`temperature` attribute works; give it the temperature device class and the
measurement state class so Home Assistant keeps long-term statistics.

## Development

The integration is Python; the panel is TypeScript with Lit and Leaflet,
bundled by esbuild into `custom_components/home_panel/frontend/home-panel.js`.
The bundle is committed so HACS can install without a build step, and CI
checks it matches the source.

```bash
# Python
uv venv -p 3.14 .venv
uv pip install --python .venv -r requirements-dev.txt
.venv/bin/ruff check . && .venv/bin/mypy custom_components tests && .venv/bin/pytest

# Frontend
cd frontend
npm ci
npm run typecheck && npm test && npm run build
```

## Licence

MIT
