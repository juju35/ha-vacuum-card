# ha-vacuum-card

<!-- ha-marketplace:exclude-start -->
[![Marketplace](https://img.shields.io/badge/Marketplace-Custom-41BDF5.svg)](https://www.home-assistant.io/integrations/marketplace/)
[![HACS Validation](https://github.com/juju35/ha-vacuum-card/actions/workflows/hacs.yml/badge.svg)](https://github.com/juju35/ha-vacuum-card/actions/workflows/hacs.yml)
[![Validate](https://github.com/juju35/ha-vacuum-card/actions/workflows/validate.yml/badge.svg)](https://github.com/juju35/ha-vacuum-card/actions/workflows/validate.yml)
[![Lint](https://github.com/juju35/ha-vacuum-card/actions/workflows/lint.yml/badge.svg)](https://github.com/juju35/ha-vacuum-card/actions/workflows/lint.yml)
[![Release](https://img.shields.io/github/v/release/juju35/ha-vacuum-card)](https://github.com/juju35/ha-vacuum-card/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/juju35/ha-vacuum-card/blob/main/LICENSE)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-FFDD00?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/julienstep9)
<!-- ha-marketplace:exclude-end -->

<p align="center"><img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/icon.svg" alt="Vacuum Card" width="120"></p>

<p align="center">💛 <b>Free and open source.</b> Support my work with a coffee or a <a href="https://github.com/juju35/ha-vacuum-card">star on GitHub ⭐</a><br>
<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="36"></a></p>

<p align="center">
  <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/logo.svg" alt="Roborock" width="64">&nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/xiaomi.png" alt="Xiaomi" width="64">&nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/mihome.png" alt="Xiaomi Mi Home" width="64">&nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/dreame.png" alt="Dreame" width="64">&nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/ecovacs.png" alt="Ecovacs" width="64">&nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/dyson.png" alt="Dyson" width="64">&nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/irobot.png" alt="iRobot" width="64">&nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/switchbot.png" alt="SwitchBot" width="64">&nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/narwal.png" alt="Narwal" width="64">&nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/eufy.png" alt="Eufy" width="64">&nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/matter.svg" alt="Matter" width="64">&nbsp;&nbsp;
  <a href="https://valetudo.cloud"><img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/valetudo.svg" alt="Valetudo" width="64"></a>
</p>

Lovelace cards for Home Assistant to monitor and control robot vacuums and wet-dry vacuums from **[Roborock](https://www.roborock.com)**, **Xiaomi / Mijia**, **[Dreame](https://www.dreametech.com)**, **[Ecovacs](https://www.ecovacs.com)**, **[Dyson](https://www.dyson.com)**, **[iRobot](https://www.irobot.com)** (Roomba, Braava), **[SwitchBot](https://www.switch-bot.com)**, **[Narwal](https://www.narwal.com)** and **[Eufy](https://www.eufy.com)**, and robots that run **[Valetudo](https://valetudo.cloud)**: status, battery, room, maintenance, statistics and map at a glance, plus room selection (Roborock, Dreame, Eufy, Xiaomi Miio, Valetudo), routines and dock for Roborock (routines also from the Roomba+ favorites).

The cards work on top of the integrations you already use — [Roborock](https://www.home-assistant.io/integrations/roborock/), [Xiaomi Miio](https://www.home-assistant.io/integrations/xiaomi_miio/), [Xiaomi Home](https://github.com/XiaoMi/ha_xiaomi_home), [Dreame Vacuum](https://github.com/Tasshack/dreame-vacuum), [Ecovacs](https://www.home-assistant.io/integrations/ecovacs/), [Dyson](https://github.com/libdyson-wg/ha-dyson), [iRobot Roomba and Braava](https://www.home-assistant.io/integrations/roomba/), [Roomba+](https://github.com/johnnyh1975/ha_roomba_plus), [iRobot Braava 240 BLE](https://github.com/mtheli/braava_240_ble), [SwitchBot Bluetooth](https://www.home-assistant.io/integrations/switchbot/), [SwitchBot Cloud](https://www.home-assistant.io/integrations/switchbot_cloud/), [Narwal](https://github.com/sjmotew/NarwalIntegration), [Eufy Robovac MQTT](https://github.com/jeppesens/eufy-clean), [Matter](https://www.home-assistant.io/integrations/matter/) and [Valetudo](https://valetudo.cloud) (over [MQTT](https://www.home-assistant.io/integrations/mqtt/)). Entities are **discovered automatically** from the Home Assistant registries: you don't pick them one by one, and it works whatever your Home Assistant language or entity ids. The logo, the button color and the drawn picture follow the brand and the model of each robot.

[![Open your Home Assistant instance and open a repository inside the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-vacuum-card&category=plugin)

| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/logo.svg" alt="" width="20"> Roborock | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/xiaomi.png" alt="" width="20"> Xiaomi | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/dreame.png" alt="" width="20"> Dreame |
|---|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/card.png" alt="roborock card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/card-xiaomi.png" alt="xiaomi card" width="360"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/card-dreame.png" alt="dreame card" width="350"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/mini-card.png" alt="roborock mini card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/mini-card-xiaomi.png" alt="xiaomi mini card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/mini-card-dreame.png" alt="dreame mini card" width="400"> |

| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/ecovacs.png" alt="" width="20"> Ecovacs | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/dyson.png" alt="" width="20"> Dyson | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/irobot.png" alt="" width="20"> iRobot |
|---|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/card-ecovacs.png" alt="ecovacs card" width="360"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/card-dyson.png" alt="dyson card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/card-irobot.png" alt="irobot card" width="400"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/mini-card-ecovacs.png" alt="ecovacs mini card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/mini-card-dyson.png" alt="dyson mini card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/mini-card-irobot.png" alt="irobot mini card" width="400"> |

| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/switchbot.png" alt="" width="20"> SwitchBot | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/narwal.png" alt="" width="20"> Narwal |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/card-switchbot.png" alt="switchbot card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/card-narwal.png" alt="narwal card" width="400"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/mini-card-switchbot-light.png" alt="switchbot mini card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/mini-card-narwal-light.png" alt="narwal mini card" width="400"> |

| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/eufy.png" alt="" width="20"> Eufy | |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/card-eufy.png" alt="eufy card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/mini-card-eufy.png" alt="eufy mini card" width="400"> |

## Features

- Two cards: a full **Vacuum Card** (`custom:vacuum-card`) and a compact **Vacuum Mini Card** (`custom:vacuum-mini-card`)
- Robot vacuums and wet-dry vacuums, several devices supported, Roborock dock merged with its robot
- Drawn device picture that follows the model (about 180 Roborock, Xiaomi / Mijia, Dreame, Ecovacs, Dyson, iRobot, SwitchBot, Narwal and Eufy models recognized, see [Recognized models](#recognized-models) from their model id, even when the device was renamed), animated by what the robot is doing, white or dark (`color`), or your own picture
- Illustrated header (90 px, the card and the mini card): the title and the status on the wall of a living room (a window, a sofa and its cat, a lamp lit at night), the device's own picture drawn big at the right (with its dock or Clean Base, every model with a base at the same size), standing on a parquet strip, animated by what it does — on its rug while it cleans, a warning sign on an error; night version with a dark Home Assistant theme, or forced with `illustration_theme`, `illustration: false` for the classic header
- Header icon of the kind of device (robot vacuum, mopping robot or wet-dry vacuum) with the brand logo (Roborock, Xiaomi, Mi Home, Dreame, Ecovacs, Dyson, iRobot, SwitchBot, Narwal or Eufy) as a badge, opening the brand's site, and buttons in the brand's color, readable in the light and dark themes
- The header icon takes the color of the device state, the worst of the robot status, the water tanks and the consumables: red on an error, offline, an empty clean water tank, a full dirty water tank, an empty cleaning fluid tank or a worn-out consumable; orange when paused, a water tank is at 25 % or less or a consumable is nearly due; blue (the Home Assistant vacuum state color when the theme sets one) while the device runs (cleaning, returning, washing, drying, emptying); neutral grey at rest (docked, charging, idle) or without a status
- Battery (sensor, or the vacuum's attribute when the integration has no sensor), status, current room, cleaning progress and errors
- Cleaning settings: mode, suction power, mop intensity and route
- Start / pause, stop, return to dock and locate buttons
- Maintenance: main brush, side brush, filter, sensors, mop, dock strainer… with remaining time or percentage, and a reset button (with confirmation) when the integration provides one
- Statistics: last clean, number of cleanings, total area and time
- Map of the current floor while the robot is cleaning (or always, always folded when idle, or never), with optional cropping, enlarged full screen on click; any camera or image entity can be used (`map_entity`); with Valetudo, the map of [valetudo-map-card](https://github.com/Hypfer/lovelace-valetudo-map-card) when it is installed; with Dreame, the wash map of the last job (mopped areas and stains washed again) next to the live map
- Room selector on the Start button: Roborock, Dreame Vacuum, Valetudo, and Xiaomi Miio with the `rooms` option (see [Room selection](#room-selection))
- Roborock: routines of the Roborock app as one-tap buttons, or started [later](#planned-starts) with Scheduler, dock (water tanks, detergent, auto-empty mode, mop drying, Empty bin / Wash mop / Dry mop buttons)
- Collapsible sections (statistics and dock folded by default)
- Sections view: the full card takes 12 columns by default and at least 9, the mini card 6; narrow widths get their own layout (see [Screenshots](#screenshots))
- Command buttons disabled while the vacuum is unavailable, and left out when the vacuum does not support them (no Pause or Dock on a robot without them)
- Detail button on the mini card (top right): it switches the mini card to the full card's content and back; a click anywhere outside the card brings the compact view back
- Click any value to open its Home Assistant history (more-info dialog)
- Visual editor in the dashboard UI for both cards (no YAML needed)
- Light and dark mode, English, French, German, Spanish, Serbian (Cyrillic and Latin), Italian, Dutch, European Portuguese, Polish, Romanian, Danish, Swedish, Bulgarian, Russian, Ukrainian, Hungarian, Slovak, Czech, Slovenian, Latvian and Greek
- Single file, no external dependency, the logos and pictures are embedded

### Vacuum Overview

`custom:vacuum-overview-card` — The robot vacuums of `entities`, else of `area`, else of the whole home, one tile each.

- **On a tile**: a robot at work takes the whole row, with its room, how far it is and its pause / dock buttons; the others are small, with their battery; what needs a hand (an error, a dock to see to, a worn part) is written on the tile, in red or amber; a tap on the rest unfolds the **full card** under its row, folded back by its cross, Escape, a second tap or a click elsewhere; a long press opens the device's dialog
- **Illustrated header**, like the other cards': the robot that needs a hand, else the one at work, in what it does, how many work, and a button that sends them all to their dock; `illustration: false` for the plain header
- **Robots** are found through the registries, as on the full card; lawn mowers are left out
- **A single device** gets a header of its own, with its buttons, rather than a list of one
- **Its visual editor** lists the devices: drag them in the order you want (or move them with ↑ and ↓), tap a picture to choose another one, hide one with its eye

| Overview | Unfolded |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/overview-tiles.png" alt="The overview" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/overview-open.png" alt="A device unfolded" width="400"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/overview-tiles-dark.png" alt="The overview, dark theme" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/overview-open-dark.png" alt="A device unfolded, dark theme" width="400"> |

| `illustration: false` | A single device |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/overview-plain.png" alt="The overview without its picture" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/overview-single.png" alt="A single device" width="400"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/overview-plain-dark.png" alt="The overview without its picture, dark theme" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/overview-single-dark.png" alt="A single device, dark theme" width="400"> |

## Supported integrations

| Integration | Brands | What the cards show |
|---|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/logo.svg" alt="" width="16"> [Roborock](https://www.home-assistant.io/integrations/roborock/) (core) | Roborock, Mi Robot Vacuum (1S…) | Everything: status, room, progress, modes, controls, **room selector**, **routines**, **dock**, maintenance with reset, statistics, map |
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/mihome.png" alt="" width="16"> [Xiaomi Miio](https://www.home-assistant.io/integrations/xiaomi_miio/) (core) | Roborock and Xiaomi robots paired with Mi Home | Status, errors, fan speed, controls, maintenance with reset, statistics; room selector with the `rooms` option; map with `map_entity` |
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/xiaomi.png" alt="" width="16"> [Xiaomi Home](https://github.com/XiaoMi/ha_xiaomi_home) (custom) | Xiaomi / Mijia robots | Vacuum (status, fan speed, controls) and battery |
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/dreame.png" alt="" width="16"> [Dreame Vacuum](https://github.com/Tasshack/dreame-vacuum) (custom) | Dreame, Xiaomi / Mijia robots built by Dreame | Status, room, progress, errors, controls, **room selector**, maintenance (mop included) with reset, statistics, map with the **wash map** of the last job |
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/ecovacs.png" alt="" width="16"> [Ecovacs](https://www.home-assistant.io/integrations/ecovacs/) (core) | Ecovacs DEEBOT | Status, errors, cleaning mode and water amount, controls, maintenance in % (mop included) with reset, statistics, map |
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/dyson.png" alt="" width="16"> [Dyson](https://github.com/libdyson-wg/ha-dyson) (custom, `dyson_local`) | Dyson 360 Eye, 360 Heurist, 360 Vis Nav | Vacuum (status, power mode, controls) and battery |
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/irobot.png" alt="" width="16"> [iRobot Roomba and Braava](https://www.home-assistant.io/integrations/roomba/) (core, `roomba`) | iRobot Roomba (600, 900, e, i, s, j, Combo) and Braava jet m6 | Status (Clean Base emptying the bin included), battery, current clean, errors and bin full, fan speed or mopping behavior, water tanks, controls, statistics |
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/irobot.png" alt="" width="16"> [Roomba+](https://github.com/johnnyh1975/ha_roomba_plus) (custom, `roomba_plus`) | iRobot Roomba (e, i, s, j, Combo…) and Braava jet | Status (Clean Base emptying the bin included), battery, current room, mission progress, current clean and last mission, errors and bin full, cleaning passes, filter, main brush, side brush and Clean Base bag left (with their reset buttons; Prime parts too), its favorites as routines, statistics, water tanks, its map image (the live cleaning map, not the coverage heatmap) — or the live map of [Vacuum Map](https://github.com/juju35/ha-vacuum-map) 1.8.0 or later |
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/irobot.png" alt="" width="16"> [iRobot Braava 240 BLE](https://github.com/mtheli/braava_240_ble) (custom, `braava_240_ble`) | iRobot Braava jet 240 (Bluetooth) | Status and error reason, battery, cleaning mode, pad and its wetness, current job runtime, controls (start, stop, locate), statistics (missions, successful / failed, average time) |
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/switchbot.png" alt="" width="16"> [SwitchBot Bluetooth](https://www.home-assistant.io/integrations/switchbot/) (core, `switchbot`) | SwitchBot K10+, K10+ Pro, K10+ Pro Combo, K11+, K20+ Pro, S10, S20 (Bluetooth) | Status, battery, controls (start, return to dock) |
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/switchbot.png" alt="" width="16"> [SwitchBot Cloud](https://www.home-assistant.io/integrations/switchbot_cloud/) (core, `switchbot_cloud`) | SwitchBot K10+, K10+ Pro, K10+ Pro Combo, K11+, K11+ Pro, K20+ Pro, S1, S1 Plus, S10, S20, S30 (the K11+ Pro and S30 as soon as the integration lists them) | Status, suction power (quiet / standard / strong / max), controls (start, pause, return to dock) |
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/narwal.png" alt="" width="16"> [Narwal](https://github.com/sjmotew/NarwalIntegration) (custom, `narwal`) | Narwal Flow, Flow 2, Freo Z10 Ultra, Freo Z10 Pro / Turbo, Freo X10 Pro, Freo Z Ultra, Freo 20, Freo 20 Edge, JX | Status, battery, current room and progress, cleaning mode, mopping humidity, error, current clean; station: empty / wash / dry tasks, water tanks, dust bin and bags, detergent, dust bag health |
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/eufy.png" alt="" width="16"> [Eufy Robovac MQTT](https://github.com/jeppesens/eufy-clean) (custom, `robovac_mqtt`) | RoboVac 11C / 11S, 15C MAX, 25C, 30C (MAX), 35C, G10 to G50 (Hybrid, Verge, +, SES), L60, L70, LR20 / LR30 / LR35, X8 (Pro, SES), X9 Pro, X10 Pro Omni, C10, Omni C20, C28, E25, E28, E35, S1, S1 Pro and S2 | Status, battery, current room, error, cleaning mode, mop water, current clean, **room selector**, map, maintenance with resets, statistics; station: empty / wash / dry buttons, status, clean and dirty water, on the models that have one |
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/valetudo.svg" alt="" width="16"> [Valetudo](https://valetudo.cloud) over [MQTT](https://www.home-assistant.io/integrations/mqtt/) (core, `mqtt`) | Robots that run Valetudo (Roborock, Dreame, Viomi…) | Status, battery, error, fan speed, controls, **room selector** (map segments); logo, color and picture from the model; map of [valetudo-map-card](https://github.com/Hypfer/lovelace-valetudo-map-card) (rooms, path, robot), or `map_entity` |
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/matter.svg" alt="" width="16"> [Matter](https://www.home-assistant.io/integrations/matter/) (core, `matter`) | Any Matter robot vacuum (SwitchBot K11+ Pro, Roborock, Dreame, Ecovacs, iRobot…) | Status, error, cleaning mode, battery when the robot reports one, controls (start, pause, stop, return to dock); logo, color and picture from the manufacturer |

Only robot vacuums and wet-dry vacuums are listed: the other devices of these integrations (fans, purifiers, air conditioners, lamps, mowers, the Roborock Zeo washing machine…) are skipped. Details in [Integrations](#integrations).

## Prerequisites

Home Assistant 2024.8 or later, with at least one of the [supported integrations](#supported-integrations) configured.

## Installation

<!-- ha-marketplace:exclude-start -->
### Via the Marketplace (recommended)

Click the button below to add the repository directly:

[![Add to the Marketplace](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-vacuum-card&category=plugin)

Then click **Install**, and reload your browser when the Marketplace asks you to.

Or manually:

1. Open **Settings → Marketplace → Add from link** (top right; this needs a GitHub account connected)
2. Add `https://github.com/juju35/ha-vacuum-card` — Type: **Dashboard**
3. Open **Vacuum Card** and click **Install**
4. Clear your browser cache and refresh

### Manual

1. Download `vacuum-card.js` and the `vacuum-card.i18n.*.js` translation files from the [latest release](https://github.com/juju35/ha-vacuum-card/releases/latest)
2. Copy them all to `/config/www/` (without the translation files, the cards show in English)
3. Go to **Settings → Dashboards → ⋮ → Resources** → Add resource:
   - URL: `/local/vacuum-card.js`
   - Type: **JavaScript Module**
4. Clear your browser cache and refresh
<!-- ha-marketplace:exclude-end -->

### Upgrading from ha-roborock-card (1.x)

The repository was renamed from `ha-roborock-card` to `ha-vacuum-card` (GitHub redirects the former address, the Marketplace keeps updating it) and the file from `roborock-card.js` to `vacuum-card.js`. With the Marketplace, check after the update that **Settings → Dashboards → ⋮ → Resources** points to `vacuum-card.js` (`/local/community/ha-vacuum-card/vacuum-card.js` for a new install; an existing install may keep its `ha-roborock-card` folder) and remove the former `roborock-card.js` resource. For a manual install, replace the file and the resource URL as above; the releases still carry a small `roborock-card.js` for the transition, which only loads `vacuum-card.js` from the same folder: install both. Dashboards using `custom:roborock-card` keep working: the former types stay registered (see [Card types](#card-types)).

## Configuration

### Card types

| Card | Type | Former types (same card) |
|---|---|---|
| Vacuum Card | `custom:vacuum-card` | `custom:roborock-card`, `custom:robot-vacuum-card` |
| Vacuum Mini Card | `custom:vacuum-mini-card` | `custom:roborock-mini-card`, `custom:robot-vacuum-mini-card` |

The former types are identical (same options, same editor), whatever the brand of the robot: existing dashboards keep working.

> [!NOTE]
> `custom:vacuum-card` is also the type of [denysdovhan/vacuum-card](https://github.com/denysdovhan/vacuum-card). When both are installed, the one loaded first gets `vacuum-card`; use `custom:robot-vacuum-card` / `custom:robot-vacuum-mini-card` for this one, they are always available.

### Visual editor

Edit a dashboard, click **Add card** and search for **Vacuum Card** or **Vacuum Mini Card**. The first robot vacuum is preselected; pick another device in the list if you have several, set an optional title, choose the picture and its color, the sections to display and the language. The preview updates live, and options left at their default are kept out of the generated YAML.

### Minimal

```yaml
type: custom:vacuum-card
```

```yaml
type: custom:vacuum-mini-card
```

### Full options

```yaml
type: custom:vacuum-card
device: Roborock Saros 20
title: Saros
image: auto
color: auto
illustration: true
illustration_theme: auto
show_logo: true
show_controls: true
room_selection: true
show_modes: true
show_routines: true
show_dock: true
show_consumables: true
show_stats: true
show_map: cleaning
map_entity: camera.dustbusters_map
collapsed:
  - stats
  - dock
crop:
  top: 170
  bottom: 190
  left: 180
  right: 150
language: fr
```

```yaml
type: custom:vacuum-mini-card
device: Roborock F25 Ultra
title: F25
image: auto
color: dark
show_logo: true
show_controls: true
room_selection: true
zoom: true
language: fr
```

### Options reference

| Option | Card | Default | Description |
|---|---|---|---|
| `device` | both | First robot vacuum | Device to display: its name (as shown in Home Assistant) or its device id (set by the visual editor) |
| `title` | both | Device name | Card title |
| `show_title` | both | `true` | Show the title in the header (e.g. `false` under a section heading of your own) |
| `show_subtitle` | both | `true` | Show the subtitle under the title |
| `image` | both | `auto` | Device picture: `auto` (per model), a model id to draw another model (e.g. `roborock.vacuum.a72` for the Q5 Pro — the visual editor lists the models by brand and name), `none`, or the URL of your own picture (e.g. `/local/my-robot.png`). The former presets `saros_20`, `s8_maxv_ultra`, `qrevo`, `q7`, `f25_ultra` and `dyad_pro` still work |
| `color` | both | `auto` | Color of the drawn picture: `auto` (per model), `white` or `dark` — for models sold in both colors (F25 Ultra, S7, Q5…); SwitchBot robots are drawn white, but the K11+ / K11+ Pro (also sold in black) |
| `illustration` | both | `true` | Illustrated header: the device's picture in a living room, on a parquet strip; `false` keeps the classic header (icon, title, status chip) with the picture beside the battery |
| `animations` | both | `true` | The animations and the transitions: `false` stops everything that moves in this card, as the reduced motion setting of the system does for all of them |
| `illustration_theme` | both | `auto` | Day or night look of the illustrated header: `auto` (follows the Home Assistant theme: night with a dark theme, day with a light theme), `day` or `night` |
| `room_type` | both | — | The room behind the device of the illustrated header. Not set: the living room. `none`: a plain wall; or a room, with its walls, its floor and its furniture: `living`, `kitchen`, `dining`, `bedroom`, `kids`, `nursery`, `teen`, `guest`, `bathroom`, `toilets`, `hallway`, `entry`, `office`, `laundry`, `garage`, `workshop`, `cellar`, `attic`, `cinema`, `gym`, `games`, `loggia`, `veranda`, `terrace`, `garden`, `pool` |
| `show_logo` | both | `true` | Show the header icon of the kind of device, colored with the device state (running: state color, at rest: grey, warning: amber, error: red), with the brand logo (opens the brand's site in a new tab), see [Brands](#brands) |
| `show_controls` | both | `true` | Start / pause, stop, dock and locate buttons (robot vacuums), dock actions (empty bin, wash and dry mop) and maintenance reset buttons |
| `room_selection` | both | `true` | Roborock, Dreame Vacuum, Valetudo and Xiaomi Miio (with `rooms`): the Start button opens the room selector; `false` starts a full cleaning right away |
| `rooms` | both | — | Rooms of the room selector, as a list of `id` (segment id) and `name`, in the order shown: needed with Xiaomi Miio, which cannot list them; with Roborock, Dreame Vacuum and Valetudo, replaces the rooms read from the robot. See [Room selection](#room-selection) |
| `valetudo_topic_prefix` | both | `valetudo` | Valetudo only: the MQTT topic prefix set in Valetudo (**Connectivity → MQTT**). The room selector sends its commands under this prefix. Change it only if you changed it in Valetudo. YAML only |
| `zoom` | mini | `true` | Detail button at the top right of the mini card: it shows the full card's content (with the same options, so `show_modes`, `show_dock`, `show_map`, `collapsed`, `map_entity`, `crop`… can be set on the mini card too, in YAML or in its visual editor) and switches back to the compact view; a click outside the card also brings the compact view back. `false` removes the button |
| `maintenance_path` | mini | — | The page where you follow the maintenance (`/maintenance`, a dashboard): the pill of the mini card opens it, see [What asks for a look](#what-asks-for-a-look) |
| `show_modes` | both | `true` | Cleaning mode, suction power, mop intensity and route; a tap on one opens its choices in the card, or its details when it can only be read |
| `show_routines` | both | `true` | Routines buttons (Roborock integration; the favorites of the iRobot app with Roomba+), and their [planned starts](#planned-starts) |
| `schedule_conditions` | both | — | *YAML only.* What must be true for a planned routine to start (see [Planned starts](#planned-starts)) |
| `show_dock` | both | `true` | Dock status (Roborock integration; the station sensors and buttons of Dreame Vacuum — self-wash base, auto-empty, clean / dirty water tanks, dust bag, detergent, drying; the Clean Base water tank of the iRobot Combo j9+) |
| `show_consumables` | both | `true` | Maintenance (remaining time of brushes, filter, sensors…) |
| `show_stats` | both | `true` | Cleaning statistics |
| `show_map` | both | `cleaning` | Map of the current floor: `cleaning` (only while the robot is cleaning), `always` (or `true`), `always_folded` (always shown, as a collapsible **Map** section that is folded while the robot is idle and unfolds while it cleans — fold or unfold it by hand anytime) or `never` (or `false`). On the mini card, under the robot in the compact view |
| `keep_last_map` | both | `false` | Once a cleaning job ends, the map keeps its last frame of the job — with the cleaned path — instead of the integration's next picture (Dreame and other integrations clear the path when the robot docks), until the next job starts. With `show_map: cleaning`, the map then also stays on screen after the job. Kept in the browser only: after a page reload, the integration's current picture is shown. Not used by the Vacuum Map live map (`vector_map`) |
| `wash_map` | both | `true` | Dreame Vacuum: when the last job of the cleaning history has a wash map (the second map of the record in the Dreame app: mopped areas and the stains washed again), a **Live / Wash map** switch above the map shows it; a click enlarges it full screen. `false` hides the switch. See [Dreame wash map](#dreame-wash-map) |
| `collapsed` | both | `[stats, dock]` | Sections folded by default, among `routines`, `schedules`, `dock`, `consumables` and `stats` (`[]` to unfold everything). Click a section title (or Tab to it and press Enter or Space) to fold or unfold it. The dock section unfolds on its own when the dock reports a problem |
| `vector_map` | both | `true` | Roborock, Roomba+ (Vacuum Map 1.8.0 or later), Dreame (1.10.0 or later) Eufy (1.13.0 or later, robots with a map camera), Narwal and Ecovacs (1.14.0 or later; Ecovacs robots with a map image): the live map of [Vacuum Map](https://github.com/juju35/ha-vacuum-map) (rooms, path, robot, 2D / 3D, full screen) instead of the map picture, when it is installed |
| `vector_map_options` | both | — | Options of the Vacuum Map card, e.g. `{view: 3d, rotation: 90}` (see its [options](https://github.com/juju35/ha-vacuum-map#card)). YAML only (the visual editor keeps it) |
| `valetudo_map` | both | `true` | Valetudo: the map of [valetudo-map-card](https://github.com/Hypfer/lovelace-valetudo-map-card) (rooms, path, robot) instead of the map picture, when it is installed (see [Valetudo map](#valetudo-map)) |
| `valetudo_map_options` | both | — | Options of valetudo-map-card, e.g. `{map_scale: 0.8, rotate: 90}` (see its [README](https://github.com/Hypfer/lovelace-valetudo-map-card)). YAML only (the visual editor keeps it) |
| `map_entity` | both | — | Camera or image entity to show as the map instead of the integration's map, e.g. the camera of [Xiaomi Cloud Map Extractor](https://github.com/PiotrMachowski/Home-Assistant-custom-components-Xiaomi-Cloud-Map-Extractor) |
| `crop` | both | — | Crop the map, in pixels of the map image: `top`, `bottom`, `left` and/or `right` (see below) |
| `language` | both | Auto | Force language: `fr`, `en`, `de`, `es`, `sr`, `sr-Latn`, `it`, `nl`, `pt`, `pl`, `ro`, `da`, `sv`, `bg`, `ru`, `uk`, `hu`, `sk`, `cs`, `sl`, `lv` or `el` (auto-detects from HA settings) |

### What asks for a look

On the mini card, the pill says it when the robot or its station needs something, and which of the two: *Robot · Side brush · 4 %*, *Dock · Dirty water · Full*. The status goes under the title meanwhile.

- It counts a fault, a tank to fill or to empty, a bag to replace, and a part worn out or nearly (under 10 %, or 10 hours). With `show_consumables: false`, the parts are left out.
- A single one: a tap opens its detail in Home Assistant, or the page of `maintenance_path`.
- Several: the pill says how many, and a tap lists them by robot and station. Each line opens its detail, and a button the page of `maintenance_path`.

It only shows: nothing is reset nor started from there.

```yaml
type: custom:vacuum-mini-card
device: Upstairs robot
maintenance_path: /maintenance   # a page of your Home Assistant
```

### Planned starts

With the [Scheduler](https://github.com/nielsfaber/scheduler-component) integration installed, a tap on a routine offers **Now** or **Later**. Later asks for the day and the time, on Home Assistant's clock, and plans a single start: tomorrow at 10:00, once, without an automation. Home Assistant starts the routine, whether the card is open or not. Without Scheduler, the confirmation is as before.

A routine already planned at that day and time, here or in Scheduler, cannot be planned twice: the card says *Already planned*, and **Show** opens the schedule. Moving a start leaves itself out of the check. For a schedule that repeats, only its next start is known.

The starts to come show under the routines, in **Planned**, the soonest first, each with a button to move it and one to remove it. They are in Scheduler too, with the tag `vacuum-card`; a schedule made there that presses one of the routines shows in the card as well, without the buttons, and so does a start made more than a single one in Scheduler (every Monday, a second action…): it is edited there. Once done, a start removes itself. If Home Assistant was off at that time, it stays with *Missed*, to be moved or removed.

To start only if nobody is home, say, list the conditions; all of them must be true at the time planned, or the start is skipped:

```yaml
type: custom:vacuum-card
schedule_conditions:
  - entity_id: zone.home        # nobody home
    value: 0
  - entity_id: alarm_control_panel.home
    value: disarmed
    match_type: not             # is (default), not, below or above
```

They go with the starts planned from then on. To change those of a start already planned, edit it in Scheduler: moving it in the card keeps them.

> [!NOTE]
> A start also needs the robot at that time: if its routine is unavailable, it is skipped.

### Vacuum Map

With the [Vacuum Map](https://github.com/juju35/ha-vacuum-map) integration installed (1.8.0 or later for Roomba+, 1.10.0 for Dreame, 1.13.0 for Eufy, 1.14.0 for Narwal and Ecovacs), a Roborock, Roomba+, Dreame, Eufy, Narwal or Ecovacs robot's map section shows its live vector map instead of the integration's map picture: rooms with their name and icon, walls and doors, dock, no-go zones, the robot travelling its path, a **2D / 3D** switch and a full screen button (a click on the map opens it full screen too). Nothing to configure:

```yaml
type: custom:vacuum-card
vector_map_options:
  view: 3d        # open in 3D
  rotation: 90
```

`vector_map: false` brings the map picture back; a `map_entity` is always shown as set. `vector_map_options` is YAML only (the visual editor keeps it).

### Valetudo map

If [valetudo-map-card](https://github.com/Hypfer/lovelace-valetudo-map-card) is installed, the map section of a Valetudo robot shows its map: rooms, walls, dock, no-go areas, the path and the robot. The card shows only the map: its title, status, battery and buttons are hidden, because the vacuum card already shows them. Nothing to configure:

```yaml
type: custom:vacuum-card
valetudo_map_options:
  map_scale: 2  # a sharper map (larger drawing, zoomed out to the card's width)
  rotate: 90
```

valetudo-map-card reads the map from the camera `camera.<vacuum>_map_data`, where `<vacuum>` is the end of the vacuum's entity id (`camera.valetudo_quiethappyotter_map_data` for `vacuum.valetudo_quiethappyotter`). If you renamed this camera, or if it does not exist, the map section shows the map picture instead. The map is zoomed out to the width of the card when it is wider (never enlarged), and a click shows it full screen, as large as the screen allows, with its live updates. `valetudo_map: false` brings the map picture back; a `map_entity` is always shown as set. `valetudo_map_options` is YAML only (the visual editor keeps it).

### Dreame wash map

With [Dreame Vacuum](https://github.com/Tasshack/dreame-vacuum), the map camera lists the cleaning history of the robot. When its last job mopped and the Dreame app shows a second map for it (the wash map: mopped areas and the stains it washed again), a **Live / Wash map** switch appears above the map; **Wash map** shows that map, drawn by the integration, and a click enlarges it full screen. Nothing to configure (`wash_map: false` hides the switch). The cleaning history comes from the Dreame cloud: the integration must be set up with the cloud account. The `crop` option is not applied to the wash map.

The switch is shown once the job is over, with the map: with the default `show_map: cleaning`, the map (and so the switch) is hidden as soon as the robot stops. To see the wash map after a job, use `show_map: always` or `always_folded`, or `keep_last_map: true` (the map then stays on screen after the job). While the robot is out on a new job, the switch is hidden and the live map is shown: the last record of the history is still the previous job's.

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/card-dreame-wash.png" alt="dreame wash map" width="350"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/card-dreame-wash-dark.png" alt="dreame wash map dark" width="350"> |

### Cropping the map

Map images often have wide empty borders. Remove them with `crop`, in pixels of the original image (all four values are optional):

```yaml
type: custom:vacuum-card
crop:
  top: 170
  bottom: 190
  left: 180
  right: 150
```

In the visual editor, the values are under **Map crop (pixels)**.

Click the map to open it full screen; click anywhere or press Escape to close it.

### Vacuum Overview options

```yaml
type: custom:vacuum-overview-card

# The robots of a list, in its order
type: custom:vacuum-overview-card
title: Robots
entities:
  - vacuum.ground_floor
  - entity: vacuum.upstairs
    name: Upstairs
    image: qrevo
    color: dark
```

| Option | Type | Default | Description |
|---|---|---|---|
| `area` | string | the whole home | The room whose devices are shown |
| `entities` | list | the ones found | The devices shown, in this order. An item is an entity id, or an object with `entity` and its options, which its unfolded card then has too: `name`, `hidden: true` (kept in the list, not shown), `image`, `color`, `collapsed`, `rooms`… |
| `exclude` | list | | Devices left out of the ones found (YAML only) |
| `title` | string | the room's name | Card title |
| `sort` | string | `state`, or `config` with `entities` | `state` (what works or needs a hand first), `config` (the order of the list) or `name`. The tiles keep their places for a minute after they moved or the card was touched (ten seconds for a new alert), and while one is unfolded: never under a finger about to tap again. |
| `columns` | number | `2` | Tiles in a row, 1 to 4; one on a very narrow card |
| `fold` | boolean / `auto` | — | Folds the card on its header, with the button of the mini cards: `true` folded, `false` unfolded, `auto` unfolded when a robot is at work, or something is wrong. A single device then has the header of a list. Not set, nothing folds. **YAML only** |
| `illustration` | boolean | `true` | The illustrated header (`false`: the plain header) |
| `animations` | boolean | `true` | The animations and the transitions: `false` stops everything that moves in this card, as the reduced motion setting of the system does for all of them |
| `illustration_theme` | string | `auto` | `auto` (night with a dark theme), `day` or `night` |
| `room_type` | string | `default` | The room of the header, as on the other cards |
| `language` | string | Home Assistant's | The card's language |

## Screenshots

### Animations

The picture animates to match what the device is doing and settles back to a still card once it is idle, for every brand (Ecovacs, Dyson and iRobot animations in their sections below). Each state plays its own animation, and every one of them honours `prefers-reduced-motion`.

While the robot is out vacuuming and mopping, it sways across the floor, its side brushes spin, and dust and water trail behind it:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/cleaning.gif" alt="cleaning animation" width="239"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/cleaning-dark.gif" alt="cleaning animation dark" width="239"> |

Heading back, it slides in from the side and settles in front of its dock:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/returning.gif" alt="returning animation" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/returning-dark.gif" alt="returning animation dark" width="400"> |

Docked and washing its mop, blue bubbles rise at the dock:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/mop-washing.gif" alt="mop washing animation" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/mop-washing-dark.gif" alt="mop washing animation dark" width="400"> |

Docked and drying its mop, orange heat waves rise instead:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/mop-drying.gif" alt="mop drying animation" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/mop-drying-dark.gif" alt="mop drying animation dark" width="400"> |

A wet-dry vacuum (F25 Ultra) rocks on its handle and its floor roller turns while it cleans:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/f25-cleaning.gif" alt="F25 cleaning animation" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/f25-cleaning-dark.gif" alt="F25 cleaning animation dark" width="400"> |

### <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/logo.svg" alt="" width="24"> Roborock

Saros 20 with its dock, set up with the Roborock integration:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/card.png" alt="card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/card-dark.png" alt="card dark" width="400"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/mini-card.png" alt="mini card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/mini-card-dark.png" alt="mini card dark" width="400"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/mini-card-room.png" alt="a robot in the kitchen, room_type: kitchen" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/mini-card-room-dark.png" alt="a robot in the kitchen, room_type: kitchen, dark" width="400"> |

Mini card zoomed in with its detail button (top right, click it again or anywhere outside the card to go back):

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/mini-card-zoom.png" alt="mini card zoomed in" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/mini-card-zoom-dark.png" alt="mini card zoomed in dark" width="400"> |

Narrow cards on a phone: the full card at its minimum width (9 of 12 columns of a Sections view, 238 px) and the mini card at 6 columns (170 px). The consumable bars give way to their labels, the status chip keeps its label (below 230 px, only its colored dot: its text shows on hover) and the mini card's buttons move under the robot, its picture making room for the battery and the info lines:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/card-narrow.png" alt="narrow card" width="105"> <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/mini-card-narrow.png" alt="narrow mini card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/card-narrow-dark.png" alt="narrow card dark" width="105"> <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/mini-card-narrow-dark.png" alt="narrow mini card dark" width="400"> |

Room selector (opened by the Start button):

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/card-rooms.png" alt="room selector" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/card-rooms-dark.png" alt="room selector dark" width="400"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/card-schedule.png" alt="a routine started later" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/card-schedule-dark.png" alt="a routine started later dark" width="400"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/card-planned.png" alt="planned starts" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/card-planned-dark.png" alt="planned starts dark" width="400"> |

Wet-dry vacuum (F25 Ultra):

| | Card | Mini card |
|---|---|---|
| Light | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/card-f25.png" alt="card f25" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/mini-card-f25.png" alt="mini card f25" width="400"> |
| Dark | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/card-f25-dark.png" alt="card f25 dark" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/mini-card-f25-dark.png" alt="mini card f25 dark" width="400"> |

Drawn Roborock models (a few of the ~60 recognized):

<p align="center"><img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/models-roborock.svg" alt="Roborock device pictures" width="760"></p>

### <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/xiaomi.png" alt="" width="24"> Xiaomi / Mijia

Mi Robot Vacuum 1S renamed « Robot vacuum », set up with Xiaomi Miio, map from Xiaomi Cloud Map Extractor (`map_entity`):

| | Card | Mini card |
|---|---|---|
| Light | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/card-xiaomi.png" alt="card xiaomi" width="360"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/mini-card-xiaomi.png" alt="mini card xiaomi" width="400"> |
| Dark | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/card-xiaomi-dark.png" alt="card xiaomi dark" width="360"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/mini-card-xiaomi-dark.png" alt="mini card xiaomi dark" width="400"> |

Drawn Xiaomi / Mijia models (white; the ones with a station are drawn in it):

<p align="center"><img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/models-xiaomi.svg" alt="Xiaomi device pictures" width="760"></p>

### <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/dreame.png" alt="" width="24"> Dreame

L10s Ultra renamed « Upstairs robot », set up with Dreame Vacuum, with the map camera of the integration:

| | Card | Mini card |
|---|---|---|
| Dark | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/card-dreame.png" alt="card dreame" width="350"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/mini-card-dreame.png" alt="mini card dreame" width="400"> |
| Light | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/card-dreame-light.png" alt="card dreame light" width="350"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/mini-card-dreame-light.png" alt="mini card dreame light" width="400"> |

Drawn Dreame models:

<p align="center"><img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/models-dreame.svg" alt="Dreame device pictures" width="560"></p>

### <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/ecovacs.png" alt="" width="24"> Ecovacs

<p><img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/ecovacs-logo.png" alt="Ecovacs" height="32"></p>

DEEBOT X1 Omni renamed « Studio robot », set up with the Ecovacs integration, with its map image; maintenance in percent with the reset buttons of the integration:

| | Card | Mini card |
|---|---|---|
| Light | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/card-ecovacs.png" alt="card ecovacs" width="360"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/mini-card-ecovacs.png" alt="mini card ecovacs" width="400"> |
| Dark | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/card-ecovacs-dark.png" alt="card ecovacs dark" width="360"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/mini-card-ecovacs-dark.png" alt="mini card ecovacs dark" width="400"> |

A tap on the cleaning mode, the suction power, the mop intensity or the route opens its choices in the card:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/card-settings.png" alt="cleaning modes in the card" width="360"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/card-settings-dark.png" alt="cleaning modes in the card, dark" width="360"> |

Drawn Ecovacs models:

<p align="center"><img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/models-ecovacs.svg" alt="Ecovacs device pictures" width="700"></p>

Animations of the DEEBOT: out vacuuming and mopping, heading back to its station, then the station washing and drying the mops — read from the integration's **Station state** sensor (`washing_mop`, `drying_mop`):

| | Cleaning | Returning |
|---|---|---|
| Light | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/ecovacs-cleaning.gif" alt="ecovacs cleaning animation" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/ecovacs-returning.gif" alt="ecovacs returning animation" width="400"> |
| Dark | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/ecovacs-cleaning-dark.gif" alt="ecovacs cleaning animation dark" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/ecovacs-returning-dark.gif" alt="ecovacs returning animation dark" width="400"> |

| | Washing the mops | Drying the mops |
|---|---|---|
| Dark | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/ecovacs-mop-washing.gif" alt="ecovacs mop washing animation" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/ecovacs-mop-drying.gif" alt="ecovacs mop drying animation" width="400"> |
| Light | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/ecovacs-mop-washing-light.gif" alt="ecovacs mop washing animation light" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/ecovacs-mop-drying-light.gif" alt="ecovacs mop drying animation light" width="400"> |

### <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/dyson.png" alt="" width="24"> Dyson

360 Vis Nav renamed « Toy room robot », set up with the Dyson integration (`dyson_local`): the vacuum and its battery:

| | Card | Mini card |
|---|---|---|
| Dark | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/card-dyson.png" alt="card dyson" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/mini-card-dyson.png" alt="mini card dyson" width="400"> |
| Light | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/card-dyson-light.png" alt="card dyson light" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/mini-card-dyson-light.png" alt="mini card dyson light" width="400"> |

Drawn Dyson models:

<p align="center"><img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/models-dyson.svg" alt="Dyson device pictures" width="420"></p>

The Dyson 360 robots have their own drawing — a tall drum on two tank tracks with the 360° camera on top (wider and lower for the Vis Nav, with its purple band). Vacuuming, the tracks roll and dust is sucked in; heading back, the robot slides in from the side:

| | Cleaning | Returning |
|---|---|---|
| Dark | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/dyson-cleaning.gif" alt="dyson cleaning animation" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/dyson-returning.gif" alt="dyson returning animation" width="400"> |
| Light | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/dyson-cleaning-light.gif" alt="dyson cleaning animation light" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/dyson-returning-light.gif" alt="dyson returning animation light" width="400"> |

### <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/irobot.png" alt="" width="24"> iRobot

<p><img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/irobot-logo.png" alt="iRobot" height="32"></p>

Roomba j7+ renamed « Workshop robot », set up with the iRobot integration (`roomba`): status, battery, mission statistics and the last mission (robots set up with Roomba+, `roomba_plus`, are drawn and branded the same way, from their SKU):

| | Card | Mini card |
|---|---|---|
| Light | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/card-irobot.png" alt="card irobot" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/mini-card-irobot.png" alt="mini card irobot" width="400"> |
| Dark | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/card-irobot-dark.png" alt="card irobot dark" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/mini-card-irobot-dark.png" alt="mini card irobot dark" width="400"> |

Braava jet m6 renamed « Washroom robot »: mopping behavior and the robot's water tank:

| | Card | Mini card |
|---|---|---|
| Dark | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/card-braava.png" alt="card braava" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/mini-card-braava.png" alt="mini card braava" width="400"> |
| Light | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/card-braava-light.png" alt="card braava light" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/mini-card-braava-light.png" alt="mini card braava light" width="400"> |

Drawn iRobot models — Roomba round with its CLEAN button and light ring (the s9 D-shaped, the j series with its front camera), the "+" models in front of their slim Clean Base (wider for the Combo j9+, with its water tank), the Braava jet m6 a white rounded square:

<p align="center"><img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/models-irobot.svg" alt="iRobot device pictures" width="980"></p>

Animations of the Roomba j7+: vacuuming (it sways, its single side brush spins and dust trails behind), heading back to its Clean Base, then the base emptying the bin — dust rises up its duct, read from the vacuum's `status` attribute (`Emptying Bin`):

| | Cleaning | Returning |
|---|---|---|
| Light | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/irobot-cleaning.gif" alt="irobot cleaning animation" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/irobot-returning.gif" alt="irobot returning animation" width="400"> |
| Dark | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/irobot-cleaning-dark.gif" alt="irobot cleaning animation dark" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/irobot-returning-dark.gif" alt="irobot returning animation dark" width="400"> |

| | Emptying the bin | Braava jet m6 mopping |
|---|---|---|
| Dark | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/irobot-emptying.gif" alt="irobot emptying animation" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/braava-mopping.gif" alt="braava mopping animation" width="400"> |
| Light | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/irobot-emptying-light.gif" alt="irobot emptying animation light" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/braava-mopping-light.gif" alt="braava mopping animation light" width="400"> |

The Braava mops (wet trail and spray drops), the Combo models vacuum and mop at once, the other Roombas vacuum.

### <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/switchbot.png" alt="" width="24"> SwitchBot

<p><img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/switchbot-logo.png" alt="SwitchBot" height="32"></p>

K10+ Pro renamed « Study robot », set up with the SwitchBot integration over Bluetooth (`switchbot`): status, battery, Start and Dock; and an S10 renamed « Sitting room robot », set up with SwitchBot Cloud (`switchbot_cloud`), with its suction power and Pause:

| | Card (K10+ Pro) | Mini card (S10) |
|---|---|---|
| Light | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/card-switchbot.png" alt="card switchbot" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/mini-card-switchbot-light.png" alt="mini card switchbot light" width="400"> |
| Dark | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/card-switchbot-dark.png" alt="card switchbot dark" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/mini-card-switchbot.png" alt="mini card switchbot" width="400"> |

Drawn SwitchBot models — white robots with the red status light of the brand: the K10+ / K10+ Pro a mini robot (≈ 25 cm) in front of its slim auto-empty tower (the K10+ Pro Combo with its handheld vacuum clipped on the side), the K11+ / K11+ Pro in front of their compact base under its wooden lid (black with `color: dark`), the K20+ Pro under its FusionPlatform, the S1 full-size (the S1 Plus in front of its auto-empty base), the S10 / S20 / S30 with their roller mop — the S10 with its separate water station, the S20 in its OmniStation, the S30 in its compact dock with the mini water station. The K10+ and K10+ Pro, like the K11+ and K11+ Pro, are the same robots (more suction on the Pro) and share their picture:

<p align="center"><img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/models-switchbot.svg" alt="SwitchBot device pictures" width="980"></p>

Animations: the K10+ Pro vacuuming (it sways, its side brush spins and dust trails behind) and heading back to its tower, the S10 vacuuming — SwitchBot Cloud starts a vacuum-only clean, so its roller mop stays still (it turns over a wet trail only when the robot reports mopping):

| | K10+ Pro cleaning | K10+ Pro returning |
|---|---|---|
| Light | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/switchbot-cleaning.gif" alt="switchbot cleaning animation" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/switchbot-returning.gif" alt="switchbot returning animation" width="400"> |
| Dark | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/switchbot-cleaning-dark.gif" alt="switchbot cleaning animation dark" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/switchbot-returning-dark.gif" alt="switchbot returning animation dark" width="400"> |

| | S10 vacuuming |
|---|---|
| Dark | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/switchbot-s10-cleaning.gif" alt="switchbot S10 cleaning animation" width="400"> |
| Light | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/switchbot-s10-cleaning-light.gif" alt="switchbot S10 cleaning animation light" width="400"> |

### <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/narwal.png" alt="" width="24"> Narwal

Narwal Flow renamed « Second floor robot », set up with the [Narwal](https://github.com/sjmotew/NarwalIntegration) integration (`narwal`): status, battery, cleaning mode and mopping humidity, and its station — the empty, wash and dry tasks, the water tanks, the station bag, the detergent left and the dust bag health; the mini card while it cleans the kitchen (current room and progress from the vacuum's attributes):

| | Vacuum Card | Vacuum Mini Card |
|---|---|---|
| Light | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/card-narwal.png" alt="card narwal" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/mini-card-narwal-light.png" alt="mini card narwal light" width="400"> |
| Dark | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/card-narwal-dark.png" alt="card narwal dark" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/mini-card-narwal.png" alt="mini card narwal" width="400"> |

Drawn Narwal models — white robots with the teal ring of the brand around their LiDAR turret: the Flow / Flow 2 with their FlowWash track mop across the back, the Freo robots and the JX with two round mop pads (the Freo 20 Edge swings its right pad out). Each in front of its own station: the Flow's tall base with its tanks under a smoked lid (the Flow 2 with its ambient light strip), the Freo Z10 Ultra's tall station (the Freo Z Ultra's in graphite), the Freo Z10 Pro / Turbo's mid-height one, the Freo 20's arched one, the Freo X10 Pro's low tank-only base and the JX's compact one. The station washes (bubbles), dries (heat waves) or empties the bin while its task switch is on:

<p align="center"><img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/models-narwal.svg" alt="Narwal device pictures" width="980"></p>

### <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/eufy.png" alt="" width="24"> Eufy

Eufy Omni E25 renamed « Sunroom robot », set up with the [Eufy Robovac MQTT](https://github.com/jeppesens/eufy-clean) integration (`robovac_mqtt`, [#143](https://github.com/juju35/ha-vacuum-card/issues/143)): status, battery, cleaning mode and mop water, its station — what it is doing, the clean and dirty water, the empty, wash and dry buttons — and the maintenance with its resets; the mini card while it cleans the kitchen, its roller mop turning:

| | Vacuum Card | Vacuum Mini Card |
|---|---|---|
| Light | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/card-eufy.png" alt="card eufy" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/mini-card-eufy.png" alt="mini card eufy" width="400"> |
| Dark | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/card-eufy-dark.png" alt="card eufy dark" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/mini-card-eufy-dark.png" alt="mini card eufy dark" width="400"> |

Every Eufy model of the integration is drawn, black by default (`color: white` for a white one): the slim RoboVac 11S and C series under their glass lid, the G series, the LR, L and X series with their LiDAR turret (the X8 with its two turbines), the squared S1 / S1 Pro / S2; the Hybrid models with their mopping cloth, the X9 Pro, X10 Pro Omni and C20 with two round pads, the C28, E and S series with their HydroJet roller. Each stands in front of its own station: the auto-empty tower of the + and SES, the low bin of the L60 SES and C10, the X9 Pro's wash station, and the all-in-one stations of the Omni models (the E28's with its portable deep cleaner on top):

<p align="center"><img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/models-eufy.svg" alt="Eufy device pictures" width="980"></p>

### Valetudo

Roborock S5 that runs Valetudo, renamed « Utility room robot », set up over MQTT: status, battery and fan speed, with the Roborock logo and picture of its model:

| | Card |
|---|---|
| Light | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/card-valetudo.png" alt="card valetudo" width="400"> |
| Dark | <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/screenshots/card-valetudo-dark.png" alt="card valetudo dark" width="400"> |

## How it works

The cards read the Home Assistant entity and device registries instead of entity ids: every entity of a supported integration is matched by its `translation_key` (`status`, `current_room`, `main_brush_time_left`…) and by the device it belongs to. The keys of Xiaomi Miio, Dreame Vacuum, Ecovacs, iRobot (core and Roomba+), SwitchBot and Narwal are mapped onto the Roborock ones, so the same card reads all of them. Roomba+'s keys are mapped too; its battery sensor, which has no `translation_key`, is found by the end of its entity id (`…_battery`) or its device class. Valetudo's entities have no `translation_key`: its error and map segments sensors are found by their attributes. Entity ids can therefore be in any language or renamed without breaking the cards.

States and errors are shown with the card's own translations when available, otherwise with Home Assistant's translation of the integration.

### Brands

The brand comes from the model id of the device: `roborock.*` → Roborock, the Mi / Xiaomi / Mijia robots (`rockrobo.vacuum.v1`, `roborock.vacuum.m1s`, `xiaomi.*`, `mijia.*`, `ijai.*` and the Mi models built by Dreame or Viomi) → Xiaomi, other `dreame.*` → Dreame, `DEEBOT …` → Ecovacs, Dyson product types (`N223`, `276`, `277`) → Dyson, iRobot SKUs (`R980020`, `i755020`, `j755840`, `m611020`…) → iRobot, SwitchBot models (`K10+ Pro Vacuum` over Bluetooth, `Robot Vacuum Cleaner S10` from the Cloud…) → SwitchBot, Eufy product codes (`T2351`, `T2080A`…) → Eufy. A model of another brand gets the brand of its integration: Mi Home for Xiaomi Miio, Xiaomi for Xiaomi Home, Dreame for Dreame Vacuum, Ecovacs for Ecovacs, Dyson for Dyson, iRobot for iRobot, Roomba+ and Braava 240 BLE, SwitchBot for SwitchBot and SwitchBot Cloud, Narwal for Narwal, Eufy for Eufy Robovac MQTT. Over Matter, a protocol rather than a brand, the brand is the device's manufacturer (SwitchBot / Woan Technology, Roborock, Dreame, Ecovacs, iRobot, Dyson, Xiaomi, Narwal, Eufy); another manufacturer gets the Matter mark and a neutral accent. Valetudo is a firmware, not a brand: its model name (`Roborock S5`, `Dreame L10S Ultra`) is matched to the model id of the same name (`roborock.vacuum.s5`), and a model the cards do not know gets the brand of the first word of its name. A Q5 Pro set up with Xiaomi Miio therefore shows the Roborock logo, an X10+ (built by Dreame, sold by Xiaomi) the Xiaomi one.

The brand gives the logo and the color of the buttons, taken from the logo, with a darker shade in the light theme so that they stay readable on a white card:

| Brand | Light theme | Dark theme |
|---|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/logo.svg" alt="" width="16"> Roborock | `#ea0029` | `#ea0029` |
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/xiaomi.png" alt="" width="16"> Xiaomi | `#c24c00` | `#ff6900` |
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/mihome.png" alt="" width="16"> Mi Home | `#2a7f57` | `#43b17e` |
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/dreame.png" alt="" width="16"> Dreame | `#8a6a3c` | `#c9a46e` |
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/ecovacs.png" alt="" width="16"> Ecovacs | `#0b6bc4` | `#3d9be9` |
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/dyson.png" alt="" width="16"> Dyson | `#4a4a4a` | `#b8b8b8` |
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/irobot.png" alt="" width="16"> iRobot | `#4a8209` | `#64a70b` |
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/switchbot.png" alt="" width="16"> SwitchBot | `#b8292b` | `#e5484d` |
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/narwal.png" alt="" width="16"> Narwal | `#04788a` | `#06a8bf` |
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/eufy.png" alt="" width="16"> Eufy | `#005d8e` | `#2f9fd6` |
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/matter.svg" alt="" width="16"> Matter (other manufacturers) | `#475569` | `#94a3b8` |
| <img src="https://raw.githubusercontent.com/juju35/ha-vacuum-card/main/images/valetudo.svg" alt="" width="16"> Valetudo (other brands) | `#0076ff` | `#52aeff` |

The Ecovacs, Dyson, Eufy, Matter and Valetudo logos are drawn on a white rounded tile, so that they stay visible on a dark card; the iRobot and SwitchBot logos are their green and red rounded tiles. Narwal shows the icon of its integration (a teal robot on a white tile).

### Device pictures

The picture is drawn from the device name and the commercial name of its model id (`roborock.vacuum.a72` → Q5 Pro…), for about 180 models compatible with the integrations: Roborock E2 / S4 to S8, Q5 to Q10, the Qrevo range (Edge, Curv 2, S Pro…), Saros 10 / 20, G10 / G30, Dyad and F25; Xiaomi / Mijia Mi Robot Vacuum, 1S, Vacuum-Mop Essential / 1C / P / 2 / 2 Pro+ / 2 Ultra, X10 / X10+ / X20+, S10+, Omni 2, M40…; Dreame F9, D9 (Pro), Z10 Pro, W10 (Pro), L10 Pro / Ultra, D10 Plus, D10s Plus / Pro, L10s Pro / Ultra / Pro Ultra Heat, L20 / L40 Ultra, X30 / X40 / X50 Ultra, X40 Master, MOVA Z500 / S20 Ultra / P10 Pro Ultra; Ecovacs DEEBOT N8, OZMO, T8 to T30, X1 / X2 / X5 (Omni, Turbo); Dyson 360 Eye, 360 Heurist, 360 Vis Nav; iRobot Roomba 600 / 900, e5, i3 / i5 / i7, s9, j7 / j9, Combo j7+ / j9+ (with or without Clean Base) and Braava jet m6 — from their SKU, whatever the region (`…020` Europe, `…840` America…); SwitchBot K10+, K10+ Pro (Combo), K11+, K11+ Pro, K20+ Pro, S1, S1 Plus, S10, S20 and S30, from the Bluetooth model or the Cloud device type; Narwal Flow, Flow 2, Freo Z10 Ultra, Freo Z10 Pro / Turbo, Freo X10 Pro, Freo Z Ultra, Freo 20, Freo 20 Edge and JX, from the model the integration reports; Eufy RoboVac 11C / 11S, 15C MAX, 25C, 30C (MAX), 35C, G10 to G50 (Hybrid, Verge, +, SES), L60, L70, LR20 / LR30 / LR35, X8 (Pro, SES), X9 Pro, X10 Pro Omni, C10, Omni C20, C28, E25, E28, E35, S1, S1 Pro and S2, from their product code. A renamed device keeps the right picture. The full list is in [Recognized models](#recognized-models).

Saros robots, the E / C1 series and the Mi Vacuum-Mop Essential / 1C have no LiDAR turret; the Q series (Q5…Q10, Qrevo), the Xiaomi, Dreame and Ecovacs robots are white, the other robots (S series…) are dark; the dock is drawn when the integration reports one or the name implies it (Ultra, Plus / +, Qrevo, Saros, Omni, Self-Cleaning, G10 / G30). Wet-dry vacuums (`roborock.wdv.*`, `roborock.wetdryvac.*`) show an upright vacuum, dark for the Dyad series. iRobot robots have their own drawing: Roombas dark (the s9 D-shaped, the j series with its front camera) and in front of their Clean Base for the "+" models, the Braava jet white. SwitchBot robots are white (the K11+ / K11+ Pro black on demand): the K10+ / K20+ in front of their auto-empty tower (the K20+ Pro under its FusionPlatform), the K11+ in front of its compact wooden-lid base, the S10 / S20 / S30 with their roller mop (the S10 with its water station, the S20 in its OmniStation, the S30 in its compact dock).

The picture is animated by the current activity, from the status, the cleaning mode and the dock drying: vacuuming (side brushes and dust), mopping (wet trail and drops), both, returning to the dock, washing the mops (bubbles) and drying them (heat waves), emptying the bin into an iRobot Clean Base (dust rising up the base); it stays still otherwise and with the reduced-motion setting. Use the `image` option to pick another model or your own picture, and `color` (`white` / `dark`) when your model exists in both colors.

### Room selection

The Start button opens a list of rooms to clean (or **Whole home**) when the integration can clean rooms (segments):

| Integration | Rooms listed from | Cleaned with |
|---|---|---|
| Roborock | `roborock.get_maps` (current map) | `vacuum.send_command` `app_segment_clean` |
| Dreame Vacuum | the vacuum's `rooms` attribute (current map, `selected_map`) | `dreame_vacuum.vacuum_clean_segment` |
| Xiaomi Miio | the `rooms` option only (the integration cannot list them) | `xiaomi_miio.vacuum_clean_segment` |
| Valetudo | its **Map segments** sensor (segment id and name) | `mqtt.publish` to `<prefix>/<identifier>/MapSegmentationCapability/clean/set` |

With Roborock, Dreame Vacuum and Valetudo, a **Passes** row (×1, ×2, ×3) sets how many times the selected rooms are cleaned, like in the robot's app: it is sent as `repeat` (Roborock `app_segment_clean`), `repeats` (`dreame_vacuum.vacuum_clean_segment`) or `iterations` (Valetudo), and only above ×1. With ×2 or ×3, **Whole home** cleans every room of the list with that number of passes; with ×1 it starts the robot's own full cleaning. Xiaomi Miio's segment cleaning has no number of passes.

The segment ids of a Xiaomi Miio robot can be read with [Xiaomi Cloud Map Extractor](https://github.com/PiotrMachowski/Home-Assistant-custom-components-Xiaomi-Cloud-Map-Extractor) (`rooms` attribute of its camera) or found by trying `xiaomi_miio.vacuum_clean_segment` from the developer tools:

```yaml
type: custom:vacuum-card
device: Living room robot
rooms:
  - id: 16
    name: Kitchen
  - id: 17
    name: Living room
  - id: 18
    name: Bedroom
```

The option can be set on the mini card too. It is YAML only (the visual editor keeps it).

Home Assistant lets only admin users call `mqtt.publish`, so only they get the Valetudo room selector. For the other users, the Start button cleans the whole home. Valetudo sends the name of each segment. A segment without a name shows its id: name your rooms in the Valetudo map editor, or with the `rooms` option. The `<identifier>` of the topic is the one of the device in Home Assistant (the **MQTT identifier** of Valetudo). The `<prefix>` is `valetudo`, or the `valetudo_topic_prefix` option.

### Integrations

- **Roborock**: the dock entities, which the integration puts on a separate "… Dock" device, are attached to their robot. The room selector reads the rooms of the current map (the one chosen in the integration's **Selected map** select) with the `roborock.get_maps` service, then cleans the selected rooms with the same `app_segment_clean` command the integration uses; when the robot is paused, the Start button resumes the cleaning instead. Routines created in the Roborock app appear as buttons in the integration; the card lists them and asks for confirmation before running one.
- **Xiaomi Miio**: current / last clean (`clean_time`, `clean_area`), totals (`total_duration`, `total_area`, `count`), last clean start / end, maintenance (`main_brush_left`, `side_brush_left`, `filter_left`, `sensor_dirty_left`) with their **Reset** buttons. The status comes from the vacuum entity, errors from its `error` attribute. Some of these sensors are disabled by default in the integration (totals, DND): enable them to see the statistics. No map: set `map_entity` to the camera of [Xiaomi Cloud Map Extractor](https://github.com/PiotrMachowski/Home-Assistant-custom-components-Xiaomi-Cloud-Map-Extractor).
- **Xiaomi Home**: its entities have no `translation_key`, so the cards show the vacuum (status, fan speed, controls) and the battery only. No map: use `map_entity` as for Xiaomi Miio.
- **Dreame Vacuum**: status, battery, current room, cleaning progress, error, current and total cleaning, maintenance (`main_brush_time_left`, `side_brush_time_left`, `filter_time_left`, `sensor_dirty_time_left`, `mop_pad_time_left`) with the **Reset** buttons of the integration, and its map camera, with the wash map of the last job from its `cleaning_history_picture` attribute (see [Dreame wash map](#dreame-wash-map)).
- **Ecovacs**: current and total cleaning (`stats_area`, `stats_time`, `total_stats_*`), cleaning mode (`work_mode`) and water amount (`water_amount`), maintenance in percent (`lifespan_brush`, `lifespan_side_brush`, `lifespan_filter`, `lifespan_round_mop`) with the `reset_lifespan_*` buttons, error code (`0`: no error) with its description, the station state (`station_state`: mops washed / dried, animated on the picture), and the map image. The error sensor is disabled by default in the integration: enable it to see the errors.
- **Dyson** (`dyson_local`): the vacuum entity only — status, power mode, controls — and the battery from its `battery_level` attribute. The picture is a dedicated Dyson 360 drawing.
- **iRobot** (`roomba`): the vacuum (status, fan speed — Automatic / Eco / Performance on the Roombas with Carpet Boost — or mopping behavior of the Braava, controls), the battery sensor, the current clean (time and area, attributes of the vacuum while it cleans; the area in m², or ft² with the US customary unit system), the error (`error` attribute) and the **Bin full** sensor as alerts, the statistics (`total_missions`, `total_cleaned_area`, `total_cleaning_time`, `last_mission`), the robot's water tank (`tank_level`, Braava and Combo) and the Clean Base's (`dock_tank_level`, Combo j9+). The vacuum's `status` attribute tells the Clean Base emptying the bin (`Emptying Bin`, shown and animated) and the robot charging. No map and no maintenance counters (the integration has none).
- **Roomba+** (`roomba_plus`, custom): the vacuum (status, Clean Base emptying the bin and charging from its `status` attribute, error from its `error` attribute), the battery sensor, the current room (`current_room`), the mission progress (`mission_progress`), the current clean (attributes of the vacuum while it cleans) and the last mission (`last_mission`, `last_mission_area`, `last_mission_duration`), the error sensor (`error`) and **Bin full** as alerts, the cleaning passes (`clean_mode`), the filter, main brush, side brush and Clean Base bag hours left (`filter_remaining_hours`, `brush_remaining_hours`, `part_edge_brush`, `part_dirt_bag`, each against its own full life) with their `reset_*` buttons — on a Prime robot its parts counted by the cloud (`prime_part_*`, in hours, or a count of routines or evacuations shown as it is, no reset button) —, its favorites (buttons without a translation key) as routines, the statistics (`total_missions`, `successful_missions`, `failed_missions`, `average_mission_time`, `total_cleaned_area`, `total_cleaning_time`), the water tanks (`tank_level`, `dock_tank_level`) and its map image (`map` or `cleaning_map`, then `rooms_map`; the raw map, floor plans and `coverage_map` heatmap are left out), or the Vacuum Map live map (1.8.0 or later). Room cleaning (`roomba_plus.clean_room`) is not wired yet.
- **iRobot Braava 240** (`braava_240_ble`, over Bluetooth): the vacuum (status, controls), the battery sensor, the cleaning mode (`cleaning_mode` select), the statistics (`total_missions`, `successful_missions`, `failed_missions`, `total_cleaning_time`, `average_mission_time`), the `cleaning` binary sensor for a running job and its runtime (`runtime_minutes` attribute of the vacuum), the attached pad (`pad_type` sensor) with the wetness of that kind of pad (`wetness_*` selects; none for the dry pads) as tags — **No pad** is an alert, the robot will not start — and the reason of a job ended with an error (`mission_status` attribute of the vacuum: stuck, low battery, invalid pad…) as the error line, translated by the integration since its 0.4.0. The robot has no dock and no pause: the full card shows Start, Stop and Locate only (the mini card Start, or Stop while cleaning), and Stop ends a running job. Drawn as a small white mopping robot with the iRobot logo.
- **SwitchBot** (`switchbot`, over Bluetooth): the vacuum (`vacuum` key: status, Start and Return to dock — the integration has no pause) and the battery sensor (by its device class). **SwitchBot Cloud** (`switchbot_cloud`): the vacuum (status, Start, Pause, Return to dock, suction power `quiet` / `standard` / `strong` / `max`); the robot reports no battery to Home Assistant there. No map, no maintenance counters, no statistics (neither integration has them). The K10+ Pro Combo is a robot vacuum (its "Combo" is the handheld vacuum on the dock); the S10 / S20 / S30 mop with their roller.
- **Narwal** (`narwal`, custom): the vacuum (`vacuum` key: status, fan speed, controls; the current room and the progress from its `current_room` / `progress` attributes while it cleans), the battery sensor (by its device class), the current clean (`cleaning_area`, `cleaning_time`), the cleaning mode (`work_mode`) and mopping humidity (`water`) as tags, and the error (`error` binary sensor, with its error code). Its station is a separate "… Dock" device, attached to its robot like Roborock's: the **Empty bin**, **Wash mop** and **Dry mop** task switches (`empty_dustbin`, `wash_mop`, `dry_mop`), the clean and dirty water tanks (`clean_water_tank`, `sewage_tank`), the dust bin and bags (`dust_box`, `dust_bag`, `station_bag`), the detergent left (`detergent_remaining`) and the dust bag health (`dust_bag_health`, as a maintenance line in percent). No room selection the cards know yet, no maintenance reset.
- **Matter** (`matter`): the vacuum (`vacuum` key: status, Start, Pause, Stop, Return to dock), the operational state (`operational_state`: stopped, running, paused, error, seeking charger, charging, docked), the operational error (`operational_error`, an alert unless `no_error`), the cleaning mode (`clean_mode` select) and the battery sensor when there is one (by its device class). Only the Matter devices with a vacuum are listed (no light, plug…). The Identify button is not shown as a routine, whatever the integration.
- **Valetudo** (over `mqtt`): only the MQTT devices whose manufacturer is `Valetudo` are read. The cards show the vacuum (status, fan speed, controls, locate), the battery sensor (by its device class) and the error sensor, found by its attributes (`severity`, `subsystem`): an alert while its severity is not `none`, with the message of the robot. The room selector lists the map segments and cleans them over MQTT, for admin users only (see [Room selection](#room-selection)). Valetudo's map camera is a placeholder picture that holds the map data for map cards, so the cards do not show it as a picture: they show the map of valetudo-map-card when it is installed (see [Valetudo map](#valetudo-map)), or the camera or image set in `map_entity`. Its buttons (locate sound…) are not shown as routines. The model name Valetudo gives (`Roborock S5`, `Dreame X40 Ultra`, `Dreame 1C`…) is read as the model id it detects the robot by, for the logo and the picture; a brand the cards have no logo for (Viomi, Eureka…) shows the Valetudo logo. No maintenance and no statistics yet.
- **Eufy** (`robovac_mqtt`, custom): its entities have no translation key, they are found by their English name in the registry, or by the end of their entity id once renamed (`…_rolling_brush_remaining`): keep that end if you rename an entity id. The vacuum (status, fan speed, controls), the battery, the current room, the current clean, the cleaning mode and the mop water as tags, the error message, the map camera (not the live video one), the totals, and the time left before each part is replaced or cleaned, against the full life the integration gives, with its reset button. Room selection from the `segments` of the vacuum (`room_clean` command). The station's status, water levels and **Empty bin**, **Wash mop** and **Dry mop** buttons (dry again to stop) show only on the models whose station does it: the integration gives them to every robot. A model the cards do not know shows everything it reports.
- Xiaomi Home, Ecovacs, Dyson, iRobot (core, Roomba+ and Braava 240), SwitchBot, Narwal and Matter have no room cleaning the cards know: the Start button starts a full cleaning (no room selector). Roborock, Narwal and Eufy have the dock section; Roborock has the routine section, as does Roomba+ (its favorites).

Each maintenance line has a reset button when the integration exposes the matching reset button, and asks for confirmation before resetting the counter. The remaining time turns orange under 10 % of the part lifetime (or under 10 h when the lifetime is unknown), and red when it reaches 0; a percentage (Ecovacs, Roborock wet-dry vacuums) turns orange under 10 % and red at 0 %. Bars use the robot lifetimes: main brush 300 h, side brush 200 h, filter 150 h, sensors 30 h.

### Recognized models

Models the cards recognize from the model id the integration reports (drawn picture, logo and buttons of their brand). Any of these model ids can also be set as the `image` option to draw that model; the visual editor lists them by brand and name. iRobot SKUs of other regions are recognized all the same.

<!-- models:start -->
<details><summary>Roborock (58)</summary>

| Model | Model id |
|---|---|
| C1 | `roborock.vacuum.c1` |
| Dyad | `roborock.wetdryvac.a01` |
| Dyad Air | `roborock.wetdryvac.a107` |
| Dyad Pro | `roborock.wetdryvac.a56` |
| Dyad Pro Combo | `roborock.wetdryvac.a83` |
| E2 | `roborock.vacuum.e2` |
| E4 | `roborock.vacuum.a01` |
| F25 Ultra | `roborock.wdv.a194` |
| G10 | `roborock.vacuum.a29`, `roborock.vacuum.a30` |
| G10S | `roborock.vacuum.a46` |
| G10S Pro | `roborock.vacuum.a26` |
| G30 | `roborock.vacuum.a146` |
| P30 Pro | `roborock.vacuum.a306` |
| Q5 | `roborock.vacuum.a34` |
| Q5 Max+ | `roborock.vacuum.a125` |
| Q5 Pro | `roborock.vacuum.a72` |
| Q7 | `roborock.vacuum.a40` |
| Q7 Max | `roborock.vacuum.a38` |
| Q7 Series | `roborock.vacuum.sc01`, `roborock.vacuum.sc05` |
| Q8 Max | `roborock.vacuum.a73` |
| Q10 | `roborock.vacuum.ss07` |
| Qrevo | `roborock.vacuum.a75` |
| Qrevo 2 Pro | `roborock.vacuum.a294` |
| Qrevo C | `roborock.vacuum.a170` |
| Qrevo Curv | `roborock.vacuum.a135` |
| Qrevo Curv 2 Flow | `roborock.vacuum.a245` |
| Qrevo Edge | `roborock.vacuum.a187` |
| Qrevo Edge 2 | `roborock.vacuum.a298` |
| Qrevo Master | `roborock.vacuum.a117` |
| Qrevo MaxV | `roborock.vacuum.a87` |
| Qrevo Plus | `roborock.vacuum.a123` |
| Qrevo Pro | `roborock.vacuum.a101` |
| Qrevo S | `roborock.vacuum.a104` |
| Qrevo S Pro | `roborock.vacuum.a326` |
| QV 35A | `roborock.vacuum.a168` |
| S4 | `roborock.vacuum.s4` |
| S4 Max | `roborock.vacuum.a19` |
| S5 | `roborock.vacuum.s5` |
| S5 Max | `roborock.vacuum.s5e` |
| S6 | `roborock.vacuum.s6` |
| S6 MaxV | `roborock.vacuum.a10` |
| S6 Pure | `roborock.vacuum.a08` |
| S7 | `roborock.vacuum.a15` |
| S7 MaxV | `roborock.vacuum.a27` |
| S7 MaxV Ultra | `roborock.vacuum.a65` |
| S7 Pro Ultra | `roborock.vacuum.a62` |
| S8 | `roborock.vacuum.a51` |
| S8 MaxV Ultra | `roborock.vacuum.a97` |
| S8 Pro Ultra | `roborock.vacuum.a70` |
| Saros 10 | `roborock.vacuum.a147` |
| Saros 10R | `roborock.vacuum.a143`, `roborock.vacuum.a144` |
| Saros 20 | `roborock.vacuum.a288` |
| Saros 20 Flow | `roborock.vacuum.a307` |
| Saros 20 Sonic | `roborock.vacuum.a279` |
| T6 | `roborock.vacuum.t6` |
| T7 | `roborock.vacuum.a11` |
| T7S | `roborock.vacuum.a14` |
| T7S Plus | `roborock.vacuum.a23` |

</details>

<details><summary>Xiaomi (26)</summary>

| Model | Model id |
|---|---|
| Mi Robot Vacuum | `rockrobo.vacuum.v1` |
| Mi Robot Vacuum 1S | `roborock.vacuum.m1s` |
| Mi Robot Vacuum X10 | `dreame.vacuum.r2209` |
| Mi Robot Vacuum X10+ | `dreame.vacuum.p2114a` |
| Mi Robot Vacuum X20+ | `xiaomi.vacuum.c102gl` |
| Mi Robot Vacuum-Mop | `dreame.vacuum.p2150o` |
| Mi Robot Vacuum-Mop 1C | `dreame.vacuum.mc1808` |
| Mi Robot Vacuum-Mop 2 | `dreame.vacuum.p2140o`, `dreame.vacuum.p2140p`, `dreame.vacuum.p2140q` |
| Mi Robot Vacuum-Mop 2 Pro | `ijai.vacuum.v3` |
| Mi Robot Vacuum-Mop 2 Pro+ | `dreame.vacuum.p2041o` |
| Mi Robot Vacuum-Mop 2 Ultra | `dreame.vacuum.p2150a` |
| Mi Robot Vacuum-Mop 2 Ultra Set | `dreame.vacuum.p2150b` |
| Mi Robot Vacuum-Mop Essential | `mijia.vacuum.v1` |
| Mi Robot Vacuum-Mop Essential G1 | `mijia.vacuum.v2` |
| Mi Robot Vacuum-Mop P | `viomi.vacuum.v7`, `viomi.vacuum.v8` |
| Mi Robot Vacuum-Mop Ultra Slim | `dreame.vacuum.p2148o` |
| Mijia 1S | `dreame.vacuum.r2254` |
| Mijia 1T | `dreame.vacuum.p2041` |
| Mijia 2C | `dreame.vacuum.p2140`, `dreame.vacuum.p2140a` |
| Mijia Cleaning and Mopping Robot 2 Pro | `dreame.vacuum.r2210` |
| Mijia M40 | `xiaomi.vacuum.d110ch` |
| Mijia Omni 2 | `xiaomi.vacuum.c102cn` |
| Mijia Omni M30S | `xiaomi.vacuum.d103cn` |
| Mijia Self-Cleaning Robot Vacuum-Mop | `dreame.vacuum.p2114o` |
| Mijia Self-Cleaning Robot Vacuum-Mop Pro | `dreame.vacuum.p2149o` |
| Robot Vacuum S10+ | `dreame.vacuum.r2211o` |

</details>

<details><summary>Dreame (25)</summary>

| Model | Model id |
|---|---|
| D9 | `dreame.vacuum.p2009` |
| D9 Pro | `dreame.vacuum.p2187` |
| D10 Plus | `dreame.vacuum.r2205` |
| D10s Plus | `dreame.vacuum.r2240` |
| D10s Pro | `dreame.vacuum.r2250` |
| F9 | `dreame.vacuum.p2008` |
| L10 Pro | `dreame.vacuum.p2029` |
| L10 Ultra | `dreame.vacuum.r2257o` |
| L10s Pro | `dreame.vacuum.r2216o` |
| L10s Pro Ultra Heat | `dreame.vacuum.r2338`, `dreame.vacuum.r2338a`, `dreame.vacuum.r2338h` |
| L10s Ultra | `dreame.vacuum.r2228o` |
| L20 Ultra | `dreame.vacuum.r2394j`, `dreame.vacuum.r2394k`, `dreame.vacuum.r2394s` |
| L40 Ultra | `dreame.vacuum.r2492a`, `dreame.vacuum.r2492b`, `dreame.vacuum.r2492j` |
| MOVA P10 Pro Ultra | `dreame.vacuum.r2491`, `dreame.vacuum.r2491a` |
| MOVA S20 Ultra | `dreame.vacuum.r2385`, `dreame.vacuum.r2385a` |
| MOVA Z500 | `dreame.vacuum.p2156o` |
| W10 | `dreame.vacuum.p2027` |
| W10 Pro | `dreame.vacuum.r2104` |
| X30 Ultra | `dreame.vacuum.r9316k`, `dreame.vacuum.r9316t` |
| X40 Master | `dreame.vacuum.r2465a` |
| X40 Ultra | `dreame.vacuum.r2416`, `dreame.vacuum.r2416a`, `dreame.vacuum.r2416c`, `dreame.vacuum.r2449a`, `dreame.vacuum.r2449k` |
| X50 Ultra | `dreame.vacuum.r24896`, `dreame.vacuum.r24898`, `dreame.vacuum.r2489a`, `dreame.vacuum.r2489b`, `dreame.vacuum.r2489c`, `dreame.vacuum.r2489e`, `dreame.vacuum.r2489f`, `dreame.vacuum.r2489h`, `dreame.vacuum.r2489j`, `dreame.vacuum.r2489k`, `dreame.vacuum.r2489l`, `dreame.vacuum.r2489p`, `dreame.vacuum.r2489q`, `dreame.vacuum.r2489s`, `dreame.vacuum.r2489t`, `dreame.vacuum.r2489u`, `dreame.vacuum.r2489z`, `dreame.vacuum.r9538a`, `dreame.vacuum.r9538b`, `dreame.vacuum.r9538c`, `dreame.vacuum.r9538e`, `dreame.vacuum.r9538h`, `dreame.vacuum.r9538k`, `dreame.vacuum.r9538l`, `dreame.vacuum.r9538t`, `dreame.vacuum.r9538u` |
| X50 Ultra (Enhanced Edition) | `dreame.vacuum.r2518` |
| X50 Ultra Complete | `dreame.vacuum.r2532`, `dreame.vacuum.r2532a`, `dreame.vacuum.r2532d`, `dreame.vacuum.r2532h`, `dreame.vacuum.r2532v`, `dreame.vacuum.r2532w`, `dreame.vacuum.r2532z`, `dreame.vacuum.r2538a`, `dreame.vacuum.r2538z`, `dreame.vacuum.r50485`, `dreame.vacuum.r5048a`, `dreame.vacuum.r5048h`, `dreame.vacuum.r9446a`, `dreame.vacuum.r9446b`, `dreame.vacuum.r9446c`, `dreame.vacuum.r9446h`, `dreame.vacuum.r9446j`, `dreame.vacuum.r9446k` |
| Z10 Pro | `dreame.vacuum.p2028`, `dreame.vacuum.p2028a` |

</details>

<details><summary>Ecovacs (17)</summary>

| Model | Model id |
|---|---|
| DEEBOT N8 | `deebot n8` |
| DEEBOT N8 Pro | `deebot n8 pro` |
| DEEBOT N8 Pro+ | `deebot n8 pro+` |
| DEEBOT OZMO 920 | `deebot ozmo 920` |
| DEEBOT OZMO 950 | `deebot ozmo 950` |
| DEEBOT OZMO T8 | `deebot ozmo t8` |
| DEEBOT T8 AIVI | `deebot t8 aivi` |
| DEEBOT T8+ | `deebot t8+` |
| DEEBOT T9 | `deebot t9` |
| DEEBOT T9+ | `deebot t9+` |
| DEEBOT T10 Omni | `deebot t10 omni` |
| DEEBOT T20 Omni | `deebot t20 omni` |
| DEEBOT T30 Omni | `deebot t30 omni` |
| DEEBOT X1 Omni | `deebot x1 omni` |
| DEEBOT X1 Turbo | `deebot x1 turbo` |
| DEEBOT X2 Omni | `deebot x2 omni` |
| DEEBOT X5 Pro Omni | `deebot x5 pro omni` |

</details>

<details><summary>Dyson (3)</summary>

| Model | Model id |
|---|---|
| 360 Eye | `n223` |
| 360 Heurist | `276` |
| 360 Vis Nav | `277` |

</details>

<details><summary>iRobot (22)</summary>

| Model | Model id |
|---|---|
| Braava jet m6 | `m611020` |
| Roomba 675 | `r675020` |
| Roomba 694 | `r694020` |
| Roomba 696 | `r696020` |
| Roomba 960 | `r960020` |
| Roomba 974 | `r974020` |
| Roomba 976 | `r976020` |
| Roomba 980 | `r980020` |
| Roomba Combo j7+ | `c755020` |
| Roomba Combo j9+ | `c975020` |
| Roomba e5 | `e515020` |
| Roomba i3 | `i315020` |
| Roomba i3+ | `i355020` |
| Roomba i5 | `i515020` |
| Roomba i5+ | `i555020` |
| Roomba i7 | `i715020` |
| Roomba i7+ | `i755020` |
| Roomba j7 | `j715020` |
| Roomba j7+ | `j755020` |
| Roomba j9+ | `j955020` |
| Roomba s9 | `s915020` |
| Roomba s9+ | `s955020` |

</details>

<details><summary>SwitchBot (11)</summary>

| Model | Model id |
|---|---|
| K10+ | `k10+ vacuum`, `k10+` |
| K10+ Pro | `k10+ pro vacuum`, `k10+ pro` |
| K10+ Pro Combo | `k10+ pro combo vacuum`, `robot vacuum cleaner k10+ pro combo` |
| K11+ | `k11+ vacuum`, `robot vacuum cleaner k11 plus`, `robot vacuum cleaner k11+` |
| K11+ Pro | `robot vacuum cleaner k11 plus pro`, `k11+ pro` |
| K20+ Pro | `k20 vacuum`, `k20+ pro`, `robot vacuum cleaner k20 plus pro`, `robot vacuum cleaner k20+ pro` |
| S1 | `robot vacuum cleaner s1` |
| S1 Plus | `robot vacuum cleaner s1 plus` |
| S10 | `s10 vacuum`, `robot vacuum cleaner s10` |
| S20 | `s20 vacuum`, `robot vacuum cleaner s20`, `s20` |
| S30 | `robot vacuum cleaner s30` |

</details>

<details><summary>Narwal (9)</summary>

| Model | Model id |
|---|---|
| Flow | `flow (ax12)` |
| Flow 2 | `flow 2` |
| Freo 20 | `freo 20` |
| Freo 20 Edge | `freo 20 edge` |
| Freo X10 Pro | `freo x10 pro` |
| Freo Z Ultra | `freo z ultra (cx7)` |
| Freo Z10 Pro / Turbo | `freo z10 pro / turbo` |
| Freo Z10 Ultra | `freo z10 ultra` |
| JX | `jx` |

</details>

<details><summary>Eufy (46)</summary>

| Model | Model id |
|---|---|
| Auto-Empty C10 | `t2292` |
| Omni C20 | `t2280` |
| Omni C28 | `t211a` |
| Omni E25 | `t2353` |
| Omni E28 | `t2352` |
| Omni E35 | `t210m` |
| Omni S1 | `t2080` |
| Omni S1 Pro | `t2080a` |
| Omni S2 | `t2081` |
| RoboVac 11C | `t2103` |
| RoboVac 11S | `t2119` |
| RoboVac 15C MAX | `t2120`, `t2128` |
| RoboVac 25C | `t2123`, `t2132` |
| RoboVac 30C | `t2118` |
| RoboVac 30C MAX | `t2130` |
| RoboVac 35C | `t1250`, `t2117` |
| RoboVac G10 Hybrid | `t2150` |
| RoboVac G20 | `t2257` |
| RoboVac G20 Hybrid | `t2258` |
| RoboVac G30 | `t2250`, `t2251` |
| RoboVac G30 Hybrid | `t2253` |
| RoboVac G30 Verge | `t2252` |
| RoboVac G30+ SES | `t2272` |
| RoboVac G32 | `t2259` |
| RoboVac G35 | `t2254` |
| RoboVac G35+ | `t2270` |
| RoboVac G40 | `t2255` |
| RoboVac G40 Hybrid | `t2256` |
| RoboVac G40 Hybrid+ | `t2273` |
| RoboVac G50 | `t2210` |
| RoboVac L60 | `t2267` |
| RoboVac L60 Hybrid | `t2268` |
| RoboVac L60 Hybrid SES | `t2278` |
| RoboVac L60 SES | `t2277` |
| RoboVac L70 Hybrid | `t2190` |
| RoboVac LR20 | `t2192` |
| RoboVac LR30 Hybrid | `t2193` |
| RoboVac LR30 Hybrid+ | `t2181` |
| RoboVac LR35 Hybrid | `t2194` |
| RoboVac LR35 Hybrid+ | `t2182` |
| RoboVac X8 | `t2262` |
| RoboVac X8 Hybrid | `t2261` |
| RoboVac X8 Pro | `t2266` |
| RoboVac X8 Pro SES | `t2276` |
| X9 Pro | `t2320` |
| X10 Pro Omni | `t2351` |

</details>
<!-- models:end -->

## Development

```bash
npm install
npm run build        # bundles src/vacuum-card.js + the logos of images/ into dist/vacuum-card.js (and dist/roborock-card.js, which loads it)
npm run check        # builds and checks the card (run in CI)
node scripts/models.mjs  # renders the drawn model galleries (images/models-*.svg) and the recognized models list of the README
npm run screenshots  # renders the cards (and one GIF per animated state, needs ffmpeg) with mock data into screenshots/
```

The source is split into ES modules under `src/` (entry `src/index.js`, one file per language in `src/i18n/`); `npm run build` bundles them with esbuild into the single `dist/vacuum-card.js` the Marketplace serves.

`dist/` is not committed: `npm run build` creates it locally, CI builds it on every push, and the release workflow attaches the built file to the release, which is where the Marketplace installs it from.

### Releasing

1. Bump `version` in `package.json`
2. Add a `## <version>` section at the top of [CHANGELOG.md](https://github.com/juju35/ha-vacuum-card/blob/main/CHANGELOG.md)
3. Merge to `main`, then run the **Release** workflow by hand (`gh workflow run release.yml`): it builds the card, creates the tag and the GitHub release with the changelog section as notes, and attaches `vacuum-card.js` (and `roborock-card.js`, which loads it)

## Translations

The cards auto-detect the language from your Home Assistant settings. Currently supported:

| Language | Code |
|---|---|
| English | `en` |
| Français | `fr` |
| Deutsch | `de` |
| Español | `es` |
| Српски | `sr` |
| Srpski (latinica) | `sr-Latn` |
| Italiano | `it` |
| Nederlands | `nl` |
| Português (European; also used for `pt-BR`) | `pt` |
| Polski | `pl` |
| Română | `ro` |
| Dansk | `da` |
| Svenska | `sv` |
| Български | `bg` |
| Русский | `ru` |
| Українська | `uk` |
| Magyar | `hu` |
| Slovenčina | `sk` |
| Čeština | `cs` |
| Slovenščina | `sl` |
| Latviešu | `lv` |
| Ελληνικά | `el` |

Contributions for additional languages are welcome!

## Credits

Roborock, the Roborock logo and the product pictures are trademarks and property of Roborock; Xiaomi, Mi Home and their logos are trademarks of Xiaomi; Dreame and its logo are trademarks of Dreame Technology (logos from the [Home Assistant brands](https://github.com/home-assistant/brands) repository). Ecovacs, its logo and DEEBOT are trademarks of Ecovacs Robotics; Dyson and its logo are trademarks of Dyson (logos from the Home Assistant brands repository too). iRobot, Roomba, Braava and their logos are trademarks of iRobot Corporation. SwitchBot and its logo are trademarks of Wonderlabs (logos from the Home Assistant brands repository). This project is not affiliated with Roborock, Xiaomi, Dreame, Ecovacs, Dyson, iRobot or SwitchBot.

## License

[MIT](https://github.com/juju35/ha-vacuum-card/blob/main/LICENSE)

## Support

If you find this project useful, you can support its development:

<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="50"></a>
