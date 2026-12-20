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
- **Lighting**: every light by floor and room, with on/off for a room, a
  floor or the whole house, brightness sliders and the room's scenes
- **Climate**: indoor, outside, humidity and heating at a glance, the 24-hour
  chart, heater controls (on/off and target temperature) and every room's
  comfort. Heater changes show straight away while they're sent, and quick
  taps are sent as one change
- **Appliances**: ovens, dishwashers and washing machines with their
  programme, a progress ring, finish time and warnings (salt, rinse aid); daily energy
  use for the last week from Home Assistant's statistics; printer ink and smart
  plugs. Samsung washers (SmartThings) get full controls: cycle, temperature,
  spin, rinses, detergent, Bubble Soak, a "finish by" Delay End, and
  start/pause/stop. These go through the SmartThings integration's own
  connection, and the washer only accepts them while Smart Control is on.
  Home Connect dishwashers and ovens (Bosch, Siemens, Neff…) can be started
  from the panel: the dishwasher's programme, its options and a start time;
  the oven's heating mode, temperature, timer and fast pre-heat, and its
  temperature while it's running. Both need Remote Start turned on at the
  appliance, and starting the oven takes a second tap
- **Security**: the doorbell camera (tap for the live view), its motion
  switch and volume, a 48-hour timeline of rings and motion, sirens (testing
  one needs a second tap) and who's home. When the doorbell rings, the
  camera pops up over whichever page is open
- **Pets**: a pet camera (live where Home Assistant can stream it) beside each
  pet feeder: today's portions and weight, today's feeds, a portion picker
  and Feed now (second tap to confirm), child lock and any problem the feeder
  reports. Feeders are found automatically (the Aqara pet feeder through
  ZHA, or anything with the same entities); the camera is a panel setting.
  The page only appears when there is something to show, and the overview
  gets a summary card
- **Car**: a top-down drawing of the car that lights up open doors,
  windows, the boot and bonnet (amber) and tyre, lamp and fluid warnings
  (red), with a label on each, and a diagnostics table below it: each
  tyre, fuel and fluids, the 12V and key fob batteries, and every lamp.
  Beside them are fuel and range, mileage, lock and unlock (unlocking needs
  a second tap), a refresh from the car, where it is on a map, doors and
  windows, and fuel economy. Cars come from the
  [Kia Uvo / Hyundai Bluelink](https://github.com/Hyundai-Kia-Connect/kia_uvo)
  integration; EV-only readings are left out. Distances are in miles. The
  page only appears when there is a car, and the overview gets a summary card
- **Cleaning**: each robot vacuum's status, battery and Wi-Fi, with start,
  pause, stop, dock and find, suction power, one-tap room cleans and the
  floor plan. Works with any vacuum integration; room buttons and the floor
  plan come from [shark2mqtt](https://github.com/CamSoper/shark2mqtt) for
  Shark robots
- **Media**: what's playing on Plex, downloads from qBittorrent, Sonarr and
  Radarr, the next two weeks of TV and films with posters, and each library's
  size and free space. Search for a film or series to see whether it's already
  on the remote or home server, and add it to the remote server to start
  downloading. Pick the quality profiles and Radarr's minimum availability under
  **Configure → Media requests**; without them it uses each library's most
  common profile. A "Recently added" strip shows the last day's grabs and
  imports, so even a download that finishes in seconds shows up
- **Calendar**: a month view of the calendars you choose, such as iCloud
  through the CalDAV integration. Switch months with the arrows or a swipe, tap
  a day to see its events, and add events to any calendar that accepts them
- **Weather**
  - a large animated radar with play/pause and a time slider
  - rain expected over the next 3 hours, 15 minutes at a time
  - the next 24 hours and the next 7 days
- **Servers** (admins only): your own ping, TCP and HTTP checks with
  response times and 24-hour uptime, plus, from Grafana, each server's CPU,
  memory, disk, containers and apps, firing alerts, open dependency security
  fixes and upgrades, and Entra credentials by days left
- **Automations** (admins only): every automation with when it last ran,
  what its last trigger did, and its next run. Next runs are worked out from
  each automation's time, sun and time pattern triggers. Problems lists
  automations that didn't load, whose last run failed or was skipped, or
  that missed a scheduled run. Tap one for its traces and on/off switch
- **System** (admins only): pending updates, backups, devices that are
  offline, battery levels and the internet connection: line speed from
  the Speedtest.net integration, if set up, and the router's live traffic

Most of the panel finds things by itself: appliances are devices that report
an operation or machine state, light scenes are `select` entities ending in
`_scene` in the room's area, and the System page reads update, backup,
battery, router and Speedtest.net entities.

Rooms come from your Home Assistant **areas** and **floors**. A room shows a
temperature and humidity when its area has those sensors set (Settings → Areas
→ the area → Related sensors), and its lights are every light in the area.

## Data sources

| What | Where from | Key needed |
|---|---|---|
| Rain radar | [RainViewer](https://www.rainviewer.com/api.html) (last 2 hours, every 10 minutes) | No |
| Rain in the next 3 hours | [Open-Meteo](https://open-meteo.com/) 15-minute forecast | No |
| Base map | Esri World Dark Gray Canvas, © Esri, HERE, Garmin, OpenStreetMap contributors | No |
| TV and films | Your Sonarr and Radarr servers | Their API keys |
| Downloads | Your qBittorrent server | Its Web UI login |
| Server checks | Ping, TCP and HTTP from Home Assistant itself | No |
| Server metrics | Your Grafana stack's Prometheus datasource | A service account token (Viewer) |
| Everything else | Your Home Assistant entities | – |

The integration fetches the radar frame list and the rain forecast and caches
them (5 and 10 minutes). Your location is rounded to two decimal places, about
1 km, before it is sent to Open-Meteo. The browser loads the map and radar
tiles directly. RainViewer's free tiles stop at zoom level 7, so closer zooms
are scaled up from that.

### Sonarr, Radarr and qBittorrent

If Home Assistant's own Sonarr, Radarr or qBittorrent integrations are set up,
the panel reuses their URLs and credentials, so there is nothing more to
enter. Servers on your home network are treated as archives (library and free
space only); remote ones as active (downloads too). Servers that aren't in
Home Assistant can be added under the integration's **Configure → Add a media
server**.

The integration talks to these servers itself and caches the answers (30
seconds for downloads, 15 minutes for upcoming releases and library sizes).
The Media page refreshes every 10 seconds while something is downloading and
every minute otherwise.

So the page updates the moment something is grabbed or imported, the
integration adds a **Home Panel** Webhook connection (Settings → Connect) to
each remote Sonarr and Radarr when Home Assistant starts, pointing at a
Home Assistant webhook with a long random address. This needs Home Assistant's
external URL to be set and reachable from those servers; without it the page
just refreshes on its timer. The webhook only tells the panel to refresh; it
doesn't accept any data.
API keys and passwords never reach the browser. Posters are loaded from
TheTVDB and TMDB through the public links Sonarr and Radarr provide.

### Servers page

Only admins see the Servers page, and the integration refuses its data to
anyone else, so other people in the household can't open it.

**Checks** are added under **Configure → Add a server check**: a ping to a
hostname or IP, a TCP connection to `host:port`, or an HTTP GET to a URL
(any status below 400 is up). Each check runs once a minute from Home
Assistant, sends a single probe with no retries, and at most four run at
once, so the servers see very little traffic. The last day of results, used
for the uptime figure and sparklines, is saved in Home Assistant's
`.storage/home_panel.checks` at most every five minutes and when Home
Assistant stops, so it survives restarts. Renaming or regrouping a check
keeps its history; changing its type or target starts afresh.

**Grafana** is connected under **Configure → Grafana metrics** with your
stack's URL and a service account token with the Viewer role. The integration
runs a handful of PromQL queries through Grafana's datasource proxy when the
page is open, at most every 2 minutes. Reading doesn't create series, so it
doesn't count towards Grafana Cloud's active-series limit. It expects
node exporter and cAdvisor metrics labelled by `host`, `up{job="app"}` with an
`application` label, and the dependency and Entra credential monitors'
metrics; sections without data are hidden. The token never reaches the
browser, and a blank token in the form keeps the saved one.

## Install

1. In HACS, open the menu → **Custom repositories**, add
   `https://github.com/adambirds/homeassistant-panel` as an **Integration**.
2. Install **Home Panel** and restart Home Assistant.
3. Settings → Devices & services → **Add integration** → **Home Panel**.
4. Pick your weather entity and, optionally, an outdoor temperature sensor,
   front door camera, doorbell and motion entities, heaters, quick controls
   status tiles and calendars. You can change these later from the
   integration's **Configure → Entities**.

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
