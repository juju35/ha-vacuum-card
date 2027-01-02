# Changelog

## 2.37.0 - 2027-01-02

### Features
- **Mini card: what asks for a look**: when the robot or its station has a fault, a tank to see to or a part worn out or nearly, the pill says which of the two and what, like *Dock · Dirty water · Full*, and opens its detail; the status goes under the title. Several of them: their number, and a list by robot and station at a tap. `maintenance_path` opens the page you follow the maintenance on. Nothing is reset nor started from there (#176).

## 2.36.0 - 2027-01-01

### Features
- **Planned starts**: a routine already planned at the same day and time, in the card or in Scheduler, is no longer planned twice. The card says *Already planned* and **Show** opens the schedule; the same goes when a start is moved (#174).

### Fixes
- **Planned starts**: *Choose a time to come* goes as soon as another day or time is typed.

## 2.35.0 - 2027-01-01

### Features
- **`animations: false`**: stops everything that moves in one card, its animations and its transitions, and keeps its states and its buttons. In YAML and in the visual editor, for the full card and the mini card. Nothing changes without it, and the reduced motion setting of the system still stops them everywhere.

## 2.34.2 - 2027-01-01

### Fixes
- **Header icon**: the robot vacuum, the mopping robot and the wet-dry vacuum now show a Material Design icon, as on the other cards.

## 2.34.1 - 2026-12-31

### Performance
- The JavaScript files of the release are minified: they are about a quarter smaller, so dashboards download and read them faster. Nothing else changes.
- `roborock-card.js`, the former name of the file, is no longer a full copy of the card: it only loads `vacuum-card.js`. With the Marketplace, nothing to do; after a manual install that still uses the former name, copy `vacuum-card.js` into the same folder too.

## 2.34.0 - 2026-12-30

### Features
- **Overview in a room of House Card**: the model each device is drawn as can be chosen in the visual editor of House Card, among the pictures of this card.

## 2.33.2 - 2026-12-29

### Fixes
- **Overview in a room of House Card** (`fold`): a single device has the same header as several, with its state, its name and the fold button, instead of a header of its own beside the others. Nothing changes without `fold`.

## 2.33.1 - 2026-12-29

### Fixes
- The Narwal logo is on a transparent background: it had a grey checkerboard behind it.

## 2.33.0 - 2026-12-29

### Features
- **`fold`**: the overview folds on its header, with the button of the mini cards. `auto` unfolds it when a robot is at work. House Card (1.12.0 or later) uses it for the open rooms; nothing changes without it.

## 2.32.1 - 2026-12-29

### Performance
- The card is lighter (500 → 428 KB, 186 → 131 KB compressed): the brand logos it carries are stored in fewer colors.

### Fixes
- **Overview on a phone**: the only button of a tile is round, as on a wide screen, no longer stretched over its width.

## 2.32.0 - 2026-12-29

### Features
- **Vacuum Overview** (`custom:vacuum-overview-card`): the robot vacuums of a room (`area`), of a list (`entities`) or of the whole home. A robot at work takes the whole row, with its room, its progress and its buttons; the others are small tiles with their battery, and what needs a hand is written on them. A tap on a tile unfolds the full card under its row.
- Its header is illustrated like the other cards' (`illustration: false` for the plain one), with how many robots work or are to check, and a button that sends them all to their dock when several are out.
- A home with a **single robot** gets that robot's own header, with its buttons, rather than a list of one.
- Its visual editor lists the robots: drag them in the order you want, tap a picture to choose another one or its colour, hide one with its eye.
- The page never jumps: a card unfolds under the row of its tile, and the tiles keep their places for a minute after they moved or the card was touched (ten seconds for a new alert).

## 2.31.0 - 2026-12-28

### Features
- **Cleaning settings in the card**: a tap on the cleaning mode, the suction power, the mop intensity or the route opens its choices in the card, like the rooms, instead of Home Assistant's window. The title of the choices still opens that window, with the history (#155).

## 2.30.0 - 2026-12-28

### Features
- **`room_type`**: choose the room behind the device of the illustrated header, in YAML or in the visual editor: `none` for a plain wall, or one of 26 rooms (kitchen, bedroom, laundry…) with its walls, its floor and its furniture. Without it, the living room as before.


## 2.29.1 - 2026-12-27

### Fixes
- With the classic header (`illustration: false`), a page scrolled to its end no longer moves up when the card is drawn again.

## 2.29.0 - 2026-12-27

### Features
- **Start a routine later**: with the Scheduler integration installed, the confirmation of a routine offers **Now** or **Later**, then the day and the time. Home Assistant starts it once, the card closed or not. The starts to come show under the routines, in **Planned**, where they are moved or removed; one missed because Home Assistant was off says so. `schedule_conditions` (YAML) lists what must be true at that time: nobody home, the alarm off… Without Scheduler, nothing changes (#150).

## 2.28.3 - 2026-12-25

### Fixes
- Cards that left the page are freed from the browser's memory. Without `valetudo-map-card` (or Vacuum Map) installed, every card ever shown was kept until the page was reloaded.

## 2.28.2 - 2026-12-25

### Fixes
- Narwal: the map picture of the integration follows the robot while it cleans, in the card and enlarged (#137). It only changed when the page was reloaded or the camera's access token renewed.
- Map picture: on a slow connection, a frame that takes longer to load than the next one to come is shown, instead of being dropped each time, which left the map on its first picture.
- Maintenance: on a very narrow card (two columns on a phone), the name of each part takes its own line, above its remaining life, instead of being cut to its first letter.

## 2.28.1 - 2026-12-23

### Fixes
- Eufy and Ecovacs: with Vacuum Map 1.13.0 (Eufy) or 1.14.0 (Ecovacs) or later, a robot without a map gets no empty map section. The live map is shown for the robots whose integration has a map camera (Eufy) or a map image (Ecovacs).

## 2.28.0 - 2026-12-23

### Features
- **Eufy** (#143): robots of the [Eufy Robovac MQTT](https://github.com/jeppesens/eufy-clean) integration (`robovac_mqtt`) are found and read — status (washing, drying, emptying the bin and charging included), battery, current room, current clean, cleaning mode, mop water, error, map, totals, and each maintenance part against its full life, with its reset button — with the Eufy logo and its blue. The room selector lists the rooms of the current map. The station shows what it is doing, its clean and dirty water, and **Empty bin**, **Wash mop** and **Dry mop** buttons, on the models whose station does it.
- **Eufy pictures**: a drawing for all 46 models, from the RoboVac 11S to the Omni S2 — slim, LiDAR, twin-turbine or squared body, mopping cloth, round pads or HydroJet roller — each in front of its own station, animated while it cleans, returns, or while its station washes, dries or empties the bin. The models are in the `image` presets and the README model list.
- Eufy robots over Matter get the Eufy logo and color.

## 2.27.0 - 2026-12-22

### Features
- The living room of the illustrated header is redrawn, day and night: a window, a sofa with its cat, a floor lamp lit at night and a soft light behind the vacuum, which is drawn larger.
- The vacuum keeps its own picture and animations; it now cleans around a rug, and an error turns the light red with a warning sign.
- The picture fades in right of the text, whatever the length of the title and the width of the card.

## 2.26.0 - 2026-12-14

### Features
- **Valetudo**: robots that run [Valetudo](https://valetudo.cloud) are found over the [MQTT](https://www.home-assistant.io/integrations/mqtt/) integration (`mqtt`), by the manufacturer `Valetudo` of their device. The cards read the status, the battery, the fan speed and the error: an alert with the message of the robot while its severity is not `none`. The logo, the color and the picture come from the model of the robot (for example `Roborock S5`), read as the model id Valetudo detects it by: the Xiaomi robots Valetudo names after their maker (`Dreame 1C`, `Roborock V1`…) keep the Xiaomi logo. A brand the cards have no logo for (Viomi, Eureka…) shows the Valetudo logo and its blue. The error and map segments sensors are found by their attributes, so renamed entities still work.
- **Valetudo rooms**: the room selector lists the map segments of the robot and cleans them over MQTT (`mqtt.publish` to `<prefix>/<identifier>/MapSegmentationCapability/clean/set`). Home Assistant lets only admin users call `mqtt.publish`, so only they get the room selector. The new `valetudo_topic_prefix` option sets the MQTT prefix, if you changed it in Valetudo (YAML only).
- **Valetudo map**: if [valetudo-map-card](https://github.com/Hypfer/lovelace-valetudo-map-card) is installed, the map section of a Valetudo robot shows its map (rooms, walls, dock, path and robot), without its title, status, battery and buttons, zoomed out to the width of the card and shown full screen on click. The new `valetudo_map` option (`false` brings the map picture back) and `valetudo_map_options` option (options of valetudo-map-card, YAML only) control it.

- **Dreame models**: the robots Valetudo runs on join the model table, so the Dreame Vacuum integration recognizes them too — D9 Pro, D10s Plus / Pro, L10 Ultra, L10s Pro, L10s Pro Ultra Heat, L20 Ultra, L40 Ultra, W10 / W10 Pro, X30 Ultra, X40 Ultra, X40 Master, MOVA Z500, S20 Ultra and P10 Pro Ultra (picture, presets and README model list).

## 2.25.0 - 2026-12-12

### Features
- **Narwal** (#137): robots of the [Narwal](https://github.com/sjmotew/NarwalIntegration) integration (`narwal`) are found and read — status, battery, current room and progress (attributes of the vacuum), current clean, cleaning mode and mopping humidity, error with its code — with the Narwal logo (the integration's icon) and a teal accent. Their station, a separate "… Dock" device, is attached to its robot: **Empty bin**, **Wash mop** and **Dry mop** buttons, clean and dirty water tanks, dust bin and bags, detergent left, and the dust bag health as a maintenance line.
- **Narwal pictures**: a drawing per model — the Flow / Flow 2 with their FlowWash track mop, the Freo robots and the JX with two round mop pads (the Freo 20 Edge's swung out), each in front of its own station (Flow, Flow 2 with its light strip, Freo Z10 Ultra, Freo Z Ultra in graphite, Freo Z10 Pro / Turbo, Freo 20, Freo X10 Pro, JX) — animated while it cleans, returns, or while its station washes, dries or empties the bin. The models are in the `image` presets and the README model list.

## 2.24.2 - 2026-12-12

### Fixes
- Translations: a card drawn while its language file was loading is redrawn in that language once it is in, even when it is not on the page then (masonry view, a view kept in cache, a cold start of the Home Assistant app), as is its visual editor. A language file that fails to load is fetched again a few times, and the language picked in Home Assistant is fetched at once, before the cards are drawn.
- Buttons and room choices: outlined on a see-through face, as on the other ha-* cards (no filled button); the main action, the chosen rooms and a running dock action keep an accent outline.

## 2.24.1 - 2026-12-10

### Fixes
- Status pill: placed again whenever the card's width changes, even by a fraction of a pixel. The width was rounded, so a card crossing a CSS breakpoint by a fraction of a pixel kept the old placement, the title cut beside the pill.

## 2.24.0 - 2026-12-02

### Features
- **Roomba+ support** ([johnnyh1975/ha_roomba_plus](https://github.com/johnnyh1975/ha_roomba_plus), `roomba_plus`): iRobot Roomba and Braava robots of this custom integration are found like the others, with the iRobot logo and pictures (from their SKU). The card reads the battery, current room, mission progress, the current clean from the vacuum's attributes and the last mission (start, area and duration) in the header and statistics, errors and bin full, the cleaning passes, the filter, main brush, side brush and Clean Base bag hours left — each against the full life Roomba+ gives — with their reset buttons (on a Prime robot, its cloud-counted parts, in hours or as a count of routines or evacuations), its favorites as routines, the mission statistics and water tanks, and the robot's phase in the vacuum's attributes, as with the core integration (charging, Clean Base emptying the bin). Its live cleaning map is the map picture (then its room map; not the coverage heatmap or raw map), and with [Vacuum Map](https://github.com/juju35/ha-vacuum-map) 1.8.0 or later its live vector map — an older Vacuum Map leaves the picture in place.

## 2.23.0 - 2026-11-30

### Features
- Dreame Vacuum: the wash map of the last job (the second map of a cleaning record in the Dreame app: mopped areas and the stains washed again), read from the map camera's cleaning history (`cleaning_history_picture`), with a **Live / Wash map** switch above the map when the job has one; a click enlarges it full screen. Shown once the job is over (the live map comes back when the next job starts); the answer is looked up once per job for all the cards of the page, and asked again after a minute if the lookup failed. New `wash_map` option (on by default, in the visual editor) to hide it (#125).

### Fixes
- Dreame X50 Ultra Complete recognized from its regional model ids too (`dreame.vacuum.r50485`, `r5048a`, `r2532a`…, `r9446k`), and the X50 Ultra from `r2489a`…`r9538u`: every id of the Dreame Vacuum supported device list; `r2518` is named X50 Ultra (Enhanced Edition), as in that list (#122).

## 2.22.0 - 2026-11-29

### Features
- Matter robot vacuums (`matter` integration): status (`operational_state`), error (`operational_error`), cleaning mode (`clean_mode`), battery and controls; the brand (logo, accent, picture) comes from the device's manufacturer, since Matter is a protocol (SwitchBot also as Woan Technology; another manufacturer gets the Matter mark and a neutral accent, not the Roborock logo) — only Matter devices with a vacuum are listed. Dreame, Xiaomi and Ecovacs robots over Matter are drawn white, as with their own integrations. The SwitchBot K11+ Pro is recognized from the model it reports over Matter (`K11+ pro`). Running counts as cleaning and seeking the charger as returning.

### Fixes
- An Identify button (`device_class: identify`) is no longer listed as a routine, whatever the integration.

## 2.21.0 - 2026-11-27

### Features
- Dreame Vacuum: the Station section reads the station sensors the integration puts on the robot — self-wash base status, auto-empty, clean and dirty water tanks, dust bag, detergent, low water warning and drying progress — with Empty bin, Wash mop and Dry mop buttons; a full or missing tank turns the header icon red, and the picture draws the robot in front of its station, washing or drying its mops (#122).
- Dreame X50 Ultra (`dreame.vacuum.r2518`) and X50 Ultra Complete (`dreame.vacuum.r2532`) recognized, in the model list of the editor (white by default, black with `color: dark`) (#122).

## 2.20.1 - 2026-11-27

### Fixes
- Idle states use the theme's secondary text colour (`--secondary-text-color`), like every ha-* card.

## 2.20.0 - 2026-11-26

### Features
- A picture for every SwitchBot model: the K11+ / K11+ Pro in front of their compact base under its wooden lid (black with `color: dark`), the K20+ Pro under its FusionPlatform, the S10 with its separate water station, the S30 in its compact dock with the mini water station.
- More SwitchBot robots recognized: the K11+ Pro (`Robot Vacuum Cleaner K11 Plus Pro`) and the S30 (`Robot Vacuum Cleaner S30`), plus the other spellings of the SwitchBot API for the K11+ and the K20+ Pro — as soon as the integration lists them.

### Fixes
- The model list files the short SwitchBot Cloud types (`K10+`, `K10+ Pro`, `K20+ Pro`, `S20`) under SwitchBot, not Roborock.

## 2.19.0 - 2026-11-26

### Features
- `keep_last_map` option (also in the visual editor): once a cleaning job ends, the map keeps its last frame of the job, with the cleaned path, instead of the integration's next picture (Dreame and others clear the path when the robot docks), until the next job starts. With `show_map: cleaning`, the map also stays on screen after the job. Off by default. Closes #118.

## 2.18.0 - 2026-11-26

### Features
- SwitchBot robot vacuums, from the SwitchBot integration over Bluetooth (`switchbot`) and from SwitchBot Cloud (`switchbot_cloud`): status, battery (Bluetooth), suction power and Pause (Cloud), Start and Return to dock, the SwitchBot logo and red buttons.
- Drawn SwitchBot pictures: the K series (K10+, K10+ Pro, K10+ Pro Combo with its handheld vacuum, K11+, K20+ Pro) as a mini robot in front of its slim auto-empty tower, the S1 / S1 Plus full-size, the S10 / S20 with their roller mop (the S20 in its OmniStation); animated while vacuuming and returning, the roller turning only when the robot reports mopping (SwitchBot Cloud starts a vacuum-only clean). 17 Bluetooth models and Cloud device types recognized (the short Cloud types only on a SwitchBot integration), offered in the editor's model list.

## 2.17.2 - 2026-11-25

### Fixes
- Vacuum Map: an update while the map was already shown no longer fails with `Cannot read properties of null (reading 'dataset')`. The map element kept from the previous render left no slot to read the robot from; the robot is now carried on the element itself. The error made Home Assistant swap the card for a "Configuration error" card and back, which also moved the page back to the top in Safari and the iOS app. Fixes #114.

## 2.17.1 - 2026-11-24

### Fixes
- Room selector: **Whole home** with ×2 or ×3 now cleans every room of the list with that number of passes (it ran a single full cleaning before, whatever the passes shown); ×1 still starts the robot's own full cleaning.
- Room selector: the passes buttons can be used while the robot is offline, like the room buttons (only the cleaning buttons are blocked).
- Room selector: the passes buttons carry their own `data-passes` attribute instead of reusing `data-room`, so they can never be mistaken for a room; the room selector screenshots show ×2 selected.
- Dutch: "Doorgangen" for the passes row.

## 2.17.0 - 2026-11-24

### Features
- Room selector: a **Passes** row (×1, ×2, ×3) cleans the selected rooms once, twice or three times, like the robot's app — sent as `repeat` in Roborock's `app_segment_clean` and as `repeats` in `dreame_vacuum.vacuum_clean_segment` (only above ×1). Not offered with Xiaomi Miio, whose segment cleaning has no number of passes.

## 2.16.2 - 2026-11-23

### Maintenance
- The card source is split into ES modules under `src/` (entry `src/index.js`: illustrations, models, integrations, helpers, styles, base card, full card, mini card, editors) and the translations into one file per language (`src/i18n/<lang>.js`). The build bundles them with esbuild into the same single `dist/vacuum-card.js` and per-language files as before (the translation files are byte-identical); the tests evaluate that bundle.

## 2.16.1 - 2026-11-23

### Fixes
- Braava 240 with [braava_240_ble](https://github.com/mtheli/braava_240_ble) 0.4.1+: the robot is found again ("Robot vacuum not found" before); the vacuum entity now has a translation key (`braava`), mapped like the Dreame and Ecovacs vacuums (#107).

## 2.16.0 - 2026-11-22

### Features
- iRobot Braava 240 ([braava_240_ble](https://github.com/mtheli/braava_240_ble) 0.4.0): the attached pad (`pad_type` sensor) and the wetness of that kind of pad (`wetness_*` selects) as tags, **No pad** as an alert (the robot will not start); successful and failed missions and the average mission time in the statistics; the runtime of the current job (`runtime_minutes` attribute) while cleaning.

### Fixes
- Braava 240: the error line shows the mission status translated by the integration (`hass.formatEntityAttributeValue`), the raw value made readable with older versions.

## 2.15.0 - 2026-11-22

### Features
- iRobot Braava 240 set up with the [Braava 240 BLE](https://github.com/mtheli/braava_240_ble) integration (`braava_240_ble`): found like the other robots, with the iRobot logo and green buttons, the white mopping robot picture, battery, cleaning mode and statistics; the reason of a job ended with an error (`mission_status`: stuck, low battery, invalid pad…) is shown as the error line.
- The command buttons follow the vacuum's supported features: Pause, Stop, Dock and Locate are left out when the vacuum does not support them; while cleaning without Pause, Stop is the main button (Start when Stop is missing too). Vacuums that report no supported features keep every button. Integrations that do not report a feature lose that button, e.g. the legacy Ecovacs vacuums (no Pause) now show Stop while cleaning, and the Dyson 360 robots (no Stop, no Locate) show Start or Pause and Dock only.

### Fixes
- The Braava jet pictures are smaller, in proportion to the Roombas: the Braava jet m6 a bit smaller than a Roomba, the Braava 240 smaller still; they were drawn taller than a Roomba in the illustrated header.

## 2.14.4 - 2026-11-22

### Performance
- Card picker: the previews are back (`preview: true`), and light. Each card's preview is drawn only once it scrolls into view of Home Assistant's card picker, which otherwise builds the preview of every card at once: until then it holds Home Assistant's state (no render, no history request, no animation). On a dashboard or in the card editor the card is drawn as before.

## 2.14.3 - 2026-11-22

### Performance
- Card picker: the cards no longer ask Home Assistant for a live preview (`preview: false` in `window.customCards`). The picker drew every card at once (history requests, animations), which made the list slow to open; it now shows each card's description instead.

## 2.14.2 - 2026-11-20

### Fixes
- The page no longer moves by itself on state updates: the card is patched in place instead of being rewritten (pictures, illustration and icons stay the same nodes, animations no longer restart, the height stays the same on every frame); updates of entities the card does not show still change nothing. The status pill is measured again once Home Assistant's card frame has drawn its content: measured before (no size yet), it jumped back to the title row and the classic header lost 10 px on each update. The confirmation popup takes the focus without scrolling the page.

### Maintenance
- The commit-msg hook works again (the commitlint config is an ES module, as `package.json` declares).

## 2.14.1 - 2026-11-18

### Fixes
- Illustrated header: `auto` now follows the Home Assistant theme alone — a light theme keeps the day picture after sunset, a dark theme still shows the night one.

## 2.14.0 - 2026-11-17

### Features
- Illustrated header on the card and the mini card (90 px): the title and the status on the wall of a living room, the device's own drawing shown big at the right (robot with its dock or Clean Base, robot on the floor, Dyson, wet-dry vacuum), standing on a parquet strip and animated by what it does. Every model with a base is drawn at the same size. Night version after sunset (`sun.sun`) or with the dark theme even while the sun is up, forced with the new `illustration_theme: day | night`; `illustration: false` keeps the classic header. Both options are in the visual editors.
- The header icon's color always tells the device's state: the state color while it runs, neutral grey at rest (docked, charging, idle), amber on a warning, red on an error.
- Status pill (dot and state, e.g. "Charging") in the illustrated header, in the icon's colour on a frosted tint. In every header (illustrated or classic, full and mini card) it is placed by measurement, in every language: on the title row right after the title only when the whole title and its whole label fit there, otherwise on its own line under the subtitle (cut to one line); only its dot when the banner has no room left above its ground strip, and on a card of 200 px or less. The mini card's expand / collapse button is a 24 px frosted round button 5 px from the top right corner of the banner.

## 2.13.0 - 2026-11-15

### Features
- New `show_map: always_folded`: the map is always available but shown as a collapsible **Map** section — folded while the robot is idle, unfolded while it cleans, and foldable by hand anytime. On both the card and the mini card.

## 2.12.3 - 2026-11-14

### Fixes
- Translations load again when another card ships a file of the same name, such as the community vacuum-card (`vacuum-card.js`): the card looked for its language files next to the first `vacuum-card.js` it found, which could be the other card's, and stayed in English. It now finds its own file, and tries the other candidates before falling back to English.

## 2.12.2 - 2026-11-14

### Fixes
- The mini card's visual editor now offers the full card's options its detail view uses (`show_modes`, `show_routines`, `show_dock`, `show_consumables`, `show_stats`, `vector_map`, `collapsed`, `map_entity`, `crop`): they could only be set in YAML. `vector_map_options` stays YAML only, as documented.

## 2.12.1 - 2026-11-13

### Fixes
- No more focus ring around the robot picture (or another element) after a tap or a click: Home Assistant gives the focus back to the element that opened its more-info dialog when it closes, and the ring was then drawn as for the keyboard. It is only shown when the card is used with the keyboard.

## 2.12.0 - 2026-11-13

### Features
- Mini card: the map under the robot while it cleans, as on the full card — the Vacuum Map live map for a Roborock robot when it is installed, else the map picture. `show_map` (`cleaning` by default, `always`, `never`) now works on the mini card's compact view too, and is in its visual editor.

## 2.11.0 - 2026-11-13

### Features
- Roborock: with [Vacuum Map](https://github.com/juju35/ha-vacuum-map) installed, the map section shows its live map instead of the Roborock map picture — rooms with their name and icon, walls, dock, zones, the robot travelling its path, a **2D / 3D** switch and a full screen button. A click on the map opens it full screen. Nothing to configure: `vector_map: false` brings the picture back, `vector_map_options` passes options to the map (`view: 3d`, `rotation`, `rooms`…). `map_entity` still wins over both.

## 2.10.2 - 2026-11-13

### Fixes
- The confirmation popup closes when the card leaves the page (another dashboard view, a conditional card hidden), like the rest of the card: it no longer comes back open, and nothing is run.

## 2.10.1 - 2026-11-13

### Fixes
- Folding back on a tap elsewhere now works on iOS (Safari and the companion app): a tap on something that is not clickable sent no click to the page, so the unfolded sections of the card and the detailed view of the mini card stayed open. The press and the release are caught instead; a slider dragged out of the card and a scroll do not fold anything.
- Leaving the card (another dashboard view, a conditional card hidden) brings it back in its default state: sections folded as configured, mini card compact (a confirmation popup still open stays open, as before).
- A click could do nothing: Home Assistant updates the card several times a second, and a rewrite of the card between the press and the release replaced the element pressed, so that the click was lost. The card is no longer rewritten while a press is in progress; the pending update is drawn right after the click.
- No focus ring after a mouse click or a tap: the focus is kept across updates only for the keyboard.

## 2.10.0 - 2026-11-12

### Features
- `show_title` and `show_subtitle` options (also in the visual editor) hide the header's title and its subtitle, separately, for a card placed under a section heading of its own (asked in juju35/ha-vehicle-card#72).

## 2.9.0 - 2026-11-10

### Features
- The header icon takes the color of the device state, on the full and the mini card: red on an error, offline, an empty clean water tank, a full dirty water tank, an empty cleaning fluid tank or a worn-out consumable; orange when paused, a water tank is low (25 % or less) or a consumable is nearly due; otherwise the color of the status (blue while cleaning, green docked or charging, grey idle). It keeps the brand color when the device reports no status.

## 2.8.1 - 2026-11-09

### Fixes
- Translations: the cards are defined once the page's language file has arrived (at most 1.5 s; Home Assistant builds a card when its element gets defined), so the first render is already translated instead of English then redrawn; until a language file is in, a missing text reads the English one wherever the card has no fallback of its own.

## 2.8.0 - 2026-11-09

### Performance
- **Translations load on demand**: the bundle keeps English only (296 KB → 192 KB) and each other language is its own `vacuum-card.i18n.<lang>.js` file next to it, fetched the first time a card needs it. Home Assistant loads every dashboard resource on every dashboard, so each page used to download and parse all 22 languages to use one. Until a language file has arrived (a few milliseconds), texts fall back to English, and the cards redraw once it is there.

### Maintenance
- Build: `scripts/i18n-split.mjs` splits the built bundle and rebuilds every table from the split files to check them (the build fails on any difference); `src/` keeps every language as before.
- Release: every file of `dist/` is attached. Manual installation copies the translation files too.

## 2.7.2 - 2026-11-08

### Features
- iRobot: Roomba 976 (`r976020`) recognized and offered as an `image` preset; the 974 and 976 are drawn with their silver faceplate (picture added to the README gallery).

## 2.7.1 - 2026-11-08

### Fixes
- Mini card: the 40 px robot type icon keeps its size in the narrowest compact view (it shrank to 28 px below 200 px); the name gives way instead.
- "Last clean … ago" no longer freezes: the card re-checks it every minute while it is on the page.

## 2.7.0 - 2026-11-07

### Features
- Room selection: the Start button also opens the room selector with Dreame Vacuum (rooms of the current map, cleaned with `dreame_vacuum.vacuum_clean_segment`) and Xiaomi Miio (cleaned with `xiaomi_miio.vacuum_clean_segment`).
- New `rooms` option: a list of rooms (`id`, `name`) for the room selector, needed with Xiaomi Miio, which cannot list them, and replacing the rooms read from the robot elsewhere.
- Durations (cleaning time, maintenance, mop drying, totals) are written with the units of the card's language ("2 h 30 min", "2 Std. 30 Min.", "2 ч 30 мин").
- Enlarged map: it shows the new map frames while open, and it is a modal dialog for screen readers that takes the keyboard focus and gives it back on close.

## 2.6.0 - 2026-11-07

### Features
- Map: no new map frame is loaded while the card is off-screen or the browser tab is hidden; the latest one is shown as soon as the card can be seen again.
- Mini card: it tells the Sections view to size its height to its content (`rows: auto`), in the compact and the full view.
- Editor: the form's fields are only rebuilt when the language, the device list or the map size change, not on every update of Home Assistant.

## 2.5.3 - 2026-11-05

### Fixes
- Map: the map no longer flickers and the card no longer jumps in height while the robot cleans. A new map frame (every few seconds with Dreame) no longer redraws the whole card: the same image is kept and each new frame is shown only once it has loaded, the previous one staying visible meanwhile or if a frame fails to load (thanks @nvcs, #60).

## 2.5.2 - 2026-11-04

### Documentation
- README: images and links use absolute URLs, so the screenshots, icons, badges and links display in HACS (relative paths broke there).
- README: screenshots get a display size, so cards no longer show oversized in HACS and on GitHub.

## 2.5.1 - 2026-11-04
### Changes
- Added Romanian, Danish, Swedish, Bulgarian, Russian, Ukrainian, Hungarian, Slovak, Czech, Slovenian, Latvian and Greek translations (`ro`, `da`, `sv`, `bg`, `ru`, `uk`, `hu`, `sk`, `cs`, `sl`, `lv`, `el`), also offered in the editor's language list.

## 2.5.0 - 2026-11-03
### Features
- Header: the brand logo becomes an icon of the kind of device (robot vacuum, mopping robot, wet-dry vacuum), tinted with the brand color, with the brand logo as a badge, on the full card and the mini card. A robot that mops (mop, water tank, mop washing in the dock, Braava, Combo) gets the mopping robot icon. The device picture is unchanged.

## 2.4.8 - 2026-11-02
### Fixes
- Mini card: the brand logo keeps its full size (40 px) in the compact view, like the full card.

## 2.4.7 - 2026-11-01
### Fixes
- An unavailable vacuum (or one whose state is unknown with no status sensor to tell more) no longer shows active buttons that do nothing: Start, Pause, Stop, Dock, Locate and the routines are greyed out until it is back.
- Narrow cards no longer break. The mini card at its default 6 columns keeps its name readable and its detail button inside the card: its buttons move under the robot and, below 200 px, the picture makes room for the battery and the info lines.
- The full card now needs at least 9 of 12 columns in a Sections view (it allowed 6, where the maintenance labels disappeared and the values and reset buttons were cut off). On both cards below 230 px, the status chip keeps only its colored dot (its text shows on hover and is read by screen readers); above that, a long name no longer pushes the chip into an ellipsis ("Charg…"): the name gives way first and the chip keeps its whole label. At narrow widths the full card's maintenance bars give way to their labels (the value keeps its color), the statistics take one column and long labels (statistics, mode tags, buttons, section titles) end with an ellipsis instead of being cut.
- The cards no longer collapse to a sliver in containers that size them by their content (layout-card or a grid with `auto` columns, an inline block), and they still shrink to their column in a two-column layout-card, grid or horizontal stack on a phone. Below 200 px wide, the full card's picture and battery figure get smaller so that "100 %" is no longer cut.
- iRobot: a Roomba whose state Home Assistant reports as unknown while it still reports its status ("Charging"…) keeps its buttons, as its status chip shows it online.
- Mini card: opening or closing the full view from the keyboard no longer scrolls the page.

## 2.4.6 - 2026-11-01
### Changes
- Added Italian, Dutch, European Portuguese and Polish translations (`it`, `nl`, `pt`, `pl`), also offered in the editor's language list. A Home Assistant set to `pt-BR` uses the European Portuguese texts.

## 2.4.5 - 2026-11-01
### Changes
- Serbian translations by @cpmarexel2f (#44): Cyrillic (`sr`) and Latin (`sr-Latn`), also offered in the editor's language list. A Home Assistant set to `sr-Latn` picks the Latin variant on its own.
## 2.4.4
### Fixes
- Keyboard: the section titles (Station, Statistics, Consumables, Routines) can now be reached with Tab and folded or unfolded with Enter or Space, so the dock actions (empty the bin, wash and dry the mops) are no longer out of reach of keyboard users. The same goes for every other clickable part of the cards (status chip, picture, battery, tiles, consumables, map…), and the focus stays on the element when the card updates.
- Text in a status or brand color (status chip, warnings and errors, worn consumables, primary buttons, selected rooms, running dock action) is now readable on light and dark themes (contrast of at least 4.5:1); dots, bars and icons keep their color.
- With "reduce motion" turned on in the system, the folding chevron and the battery bar no longer animate.

## 2.4.3
### Fixes
- Dreame Vacuum: vacuums whose entity has the `dreame_vacuum` translation key are now discovered (thanks @nvcs, #42).

## 2.4.2
### Fixes
- The area of the last clean, of the current clean and the total area now show the unit of their sensor: an area sensor switched to ft² in its entity settings (Ecovacs, Roborock…) was still labeled m².
- Removed an unused translation string.

## 2.4.1
### Fixes
- iRobot: the Clean Base emptying the bin is now detected (the integration reports it as "Emptying Bin"): the card shows "Emptying the bin" and its animation instead of "Returning to dock".
- iRobot: the area of the current clean is shown in ft² when Home Assistant uses the US customary unit system (it was always labeled m²).

## 2.4.0
### Changes
- **iRobot** (core `roomba` integration): Roomba and Braava jet vacuums discovered; status from the vacuum, with its `status` attribute telling the Clean Base emptying the bin ("Emptying the bin") and the robot charging; battery sensor, current clean (time and area from the vacuum's attributes), errors from the `error` attribute and the **Bin full** sensor as alerts, statistics (`total_missions`, `total_cleaned_area`, `total_cleaning_time`, last mission), robot water tank (Braava, Combo) and Clean Base water tank (Combo j9+). Start cleans right away (no room selector).
- 21 iRobot models recognized from their SKU, whatever the region (`…020`, `…840`…): Roomba 675 / 694 / 696 / 960 / 974 / 980, e5, i3 / i3+, i5 / i5+, i7 / i7+, s9 / s9+, j7 / j7+, j9+, Combo j7+ / j9+ and Braava jet m6, also offered as `image` presets.
- iRobot drawings: Roomba round with its CLEAN button and light ring (the s9 D-shaped, the j series with its front camera), the "+" models in front of a slim Clean Base (wider for the Combo, with its water tank), the Braava jet m6 a white rounded square. Animations: vacuuming (single side brush, dust), mopping (Braava; Combo vacuums and mops), returning to the base, and a new **emptying** animation (dust rising up the Clean Base).
- iRobot logo (HA brands, green rounded tile) and accent color `#4a8209` / `#64a70b` (light / dark theme).

### Documentation
- README: iRobot in the supported integrations, screenshots (Roomba j7+, Braava jet m6), model gallery and animations (cleaning, returning, emptying, Braava mopping), and a **Recognized models** list of every model and its model ids, generated by `scripts/models.mjs` (kept in sync by the Screenshots workflow and a test).

## 2.3.2
### Fixes
- Closing the enlarged map with a click no longer folds the sections you unfolded, and no longer sends the mini card back to its compact view.

## 2.3.1
### Fixes
- The map set with `map_entity` (Xiaomi Cloud Map Extractor, Valetudo…) now refreshes on its own: a new map or a renewed picture token no longer leaves a frozen, then broken, image.
- A station section unfolded or folded by hand keeps that state when a station problem appears or clears.
- Mini card: no empty band under the card when the room list belongs to another vacuum.
- Visual editor: picking a device without a map no longer shows the previous device's map size in the crop help.
- German: the station drying tile shows "Läuft" instead of "Reinigt"; shorter labels for total area, total time and the station brush, so they are no longer cut off; "Mopp" and "Max" used throughout.
- Spanish: the dust emptying button reads "Vaciar polvo"; Spanish and French "mild" and "light" levels are now told apart.

### Maintenance
- Screenshots workflow: fork-safe checkout, and a clear failure when all three apt attempts fail.
- Screenshots workflow: the Chromium download is time-boxed and retried, and after pushing refreshed screenshots the job re-runs the lint, validate and HACS checks on that commit (a GITHUB_TOKEN push does not trigger them).
- Internal: CSS custom properties, test and script names left over from the old `roborock-card` name now use the `vc` prefix (no visual change).

## 2.3.0
### Changes
- Spanish translation, and an "Español" choice in the visual editor's language list.

## 2.2.0
### Changes
- German translation, and a "Deutsch" choice in the visual editor's language list, contributed by domwu0001.

## 2.1.2
### Fixes
- The battery bar width stays between 0 and 100 % on both cards (consumable bars already did).
- Masonry views re-measure the mini card after its detail button switches to the full card and back.
- Visual editor: switching device no longer lets the previous device's map size overwrite the new one.
- No deferred re-render once the card has been removed from the dashboard; device pictures are looked up faster on each render.

### Maintenance
- Release gated on the tests; screenshot commits guarded against forks and manual runs; the screenshots script fails on page errors and also regenerates the README model galleries.
- Unused ruff tooling, dead Zeo entity keys and a duplicate mini card style rule removed; brand-neutral file header.

## 2.1.1
### Fixes
- Only vacuums are listed: Roborock devices that are neither a robot vacuum nor a wet-dry vacuum (Zeo washing machine) are skipped, like the fans, purifiers and air conditioners of the other integrations.

## 2.1.0
### Changes
- **Ecovacs** (core `ecovacs` integration): DEEBOT vacuums discovered; current / total cleaning, cleaning mode and water amount, maintenance in percent (brushes, filter, mop) with the `reset_lifespan_*` buttons, error code with its description (`0`: no error), map image. About 17 DEEBOT models recognized from their name (N8, OZMO, T8 to T30, X1 / X2 / X5), drawn white, Omni / + models with their station.
- **Dyson** (custom `dyson_local` integration): 360 Eye, 360 Heurist, 360 Vis Nav vacuums discovered (vacuum and battery from its `battery_level` attribute).
- Ecovacs and Dyson logos (HA brands, on a white rounded tile to stay visible in the dark theme) and accent colors: Ecovacs blue `#0b6bc4` / `#3d9be9`, Dyson grey `#4a4a4a` / `#b8b8b8` (light / dark theme).
- Battery taken from the vacuum's `battery_level` attribute when the integration has no battery sensor.
- Percentage consumables (Roborock A01, Ecovacs) get their reset button when the integration exposes one.
- Ecovacs station state (`station_state`): the picture shows the mops being washed / dried by the Omni station.
- Dyson 360 robots get their own drawing: a drum on tank tracks with the 360° camera (Vis Nav wider, purple band); tracks roll and dust while vacuuming, slide home when returning.
- Animations (GIF) for Ecovacs (cleaning, returning, mop washing, mop drying) and Dyson (cleaning, returning) in the README, Ecovacs wordmark, DEEBOT names in the gallery.

### Documentation
- README: Ecovacs and Dyson in the supported integrations, screenshots and galleries.

## 2.0.0
### Changes
- The cards are renamed **Vacuum Card** / **Vacuum Mini Card**, types `custom:vacuum-card` / `custom:vacuum-mini-card` (card picker and HACS name too). The former types `roborock-card`, `roborock-mini-card`, `robot-vacuum-card` and `robot-vacuum-mini-card` stay registered: existing dashboards keep working.
- The file is now `vacuum-card.js` (`hacs.json`, build, release). Releases still attach a `roborock-card.js` copy for manual installs. **After updating, check that the dashboard resource points to `vacuum-card.js`.**
- If another card already registered `vacuum-card` (denysdovhan/vacuum-card), use `custom:robot-vacuum-card`.
- The repository is renamed `ha-vacuum-card` (formerly `ha-roborock-card`, GitHub redirects the former address); links updated.
- README rewritten brand-neutral (supported integrations, card types, brands, pictures, integrations).

### Maintenance
- Source `src/vacuum-card.js`, classes `VacuumCard` / `VacuumMiniCard`, editors `vacuum-card-editor` / `vacuum-mini-card-editor`; CI release attaches both files; screenshots workflow also runs when `images/` changes.

## 1.16.0
### Changes
- The Dreame logo has rounded corners, like the Xiaomi and Mi Home ones (card header and README).
- Buttons, room chips and section icons follow the brand of the device instead of always the Roborock red: Roborock red, Xiaomi orange, Mi Home green, Dreame gold (colors taken from the logos). In the light theme a darker shade is used (contrast at least that of the Roborock red on a white card), the logo color in the dark theme (Home Assistant's `themes.darkMode`).

## 1.15.1
### Fixes
- Dreame Vacuum: the battery level is shown (its `battery_level` sensor was not read).

### Changes
- Dreame models recognized (F9, D9, Z10 Pro, L10 Pro, D10 Plus, L10s Ultra), with the Dreame logo; Dreame robots are drawn white.

### Documentation
- README: Roborock / Xiaomi / Dreame screenshots side by side at the top, one section per brand with its logo, card screenshots and a gallery of the drawn models (`scripts/models.mjs` renders `images/models-*.svg`, replacing `images/models.svg`).
- Xiaomi screenshots show a Mi Robot Vacuum 1S (Xiaomi logo), new Dreame screenshots (L10s Ultra, dark theme, `custom:robot-vacuum-card`).

## 1.15.0
### Changes
- Dreame robots set up with the Dreame Vacuum custom integration (Tasshack/dreame-vacuum) are supported: status, room, progress, error, cleaning statistics, maintenance with reset buttons and the map camera of the integration.
- Dreame logo: shown for `dreame.*` models (except the ones sold by Xiaomi, which keep the Xiaomi logo) and for unknown models of the Dreame Vacuum integration.
- Brand-neutral aliases `custom:robot-vacuum-card` and `custom:robot-vacuum-mini-card` (same cards and options); `vacuum-card` is left to denysdovhan/vacuum-card.
- README: Xiaomi and Dreame integrations, aliases, logos.

## 1.14.0
### Changes
- About 90 Roborock and Xiaomi / Mijia models compatible with the integrations are recognized from their model id (`roborock.vacuum.a72` → Q5 Pro, `roborock.vacuum.m1s` → Mi Robot Vacuum 1S, `dreame.vacuum.mc1808` → Mi Robot Vacuum-Mop 1C, `roborock.wetdryvac.a56` → Dyad Pro…): the device picture and its animations follow the model even when the device was renamed. New rules: E / C1 series and Mi Vacuum-Mop Essential / 1C without LiDAR turret, Mi / Xiaomi robots white, G10 / G30 series, `+`, Omni and Self-Cleaning models with their station. Sources: python-roborock, python-miio, the tested vacuums of python-roborock's local server and the Mijia list of Tasshack/dreame-vacuum.
- The `image` option accepts a model id, and the visual editor lists every recognized Roborock and Xiaomi model by name (the former six presets still work).
- The logo follows the brand of the model: Roborock for Roborock models (also on Xiaomi Miio / Xiaomi Home), Xiaomi for the Mi / Xiaomi robots (`rockrobo.vacuum.v1`, `roborock.vacuum.m1s`, the Mi / Mijia models sold by Dreame and Viomi, `xiaomi.*`, `mijia.*`, `ijai.*`); other models keep the integration's logo (Mi Home on Xiaomi Miio).
- Wet-dry vacuums reported as `roborock.wetdryvac.*` are recognized (was `roborock.wdv.*` only).
- New `color` option (both cards, visual editor): `auto` (per model), `white` or `dark` drawn picture, also applied to the `image` presets — for models sold in both colors (F25 Ultra, S7, Q5…).

## 1.13.0
### Changes
- Roborock robots set up with the Xiaomi Miio or Xiaomi Home integration are supported (#16): their vacuums are discovered with the Roborock devices (other Xiaomi devices are skipped). Xiaomi Miio sensors are matched by their `translation_key` (current / last clean, totals, maintenance with reset buttons) and errors come from the vacuum's `error` attribute; Xiaomi Home shows the vacuum and battery. No room selector for these integrations (no `roborock.get_maps`): Start cleans the whole home.
- The header logo follows the device's integration: Roborock, Xiaomi Mi Home (Xiaomi Miio) or Xiaomi (Xiaomi Home), each linking to its brand's site. Logos from the Home Assistant brands repository, embedded in the bundle.
- New `map_entity` option (full card, visual editor): a camera or image entity shown as the map, e.g. the camera of Xiaomi Cloud Map Extractor.

### Maintenance
- Mock Xiaomi Miio Q5 Pro (and a purifier that must be skipped), 4 new tests, `card-xiaomi` / `mini-card-xiaomi` screenshots.

## 1.12.0 - 2026-10-26
### Fixes
- Harden the `image` option against inherited property names: `_picture()` now uses `Object.hasOwn(IMAGES, img)` so that only real presets are recognised. A value matching an inherited prototype property (`__proto__`, `constructor`, `hasOwnProperty`…) no longer returns a truthy non-callable value that crashed the render with a `TypeError`. Legitimate values (`auto`, presets, custom URL, `none`) are unchanged.

## 1.11.0
### Changes
- The Roborock logo is fitted in a 40 × 40 px box (`object-fit: contain`), like the brand logos of the other ha-* cards; it looks the same.
- Mini card: the Roborock logo is back to 32 × 32 px, like the header icon of every ha-* mini card (the zoomed-in view keeps the full card's 40 px).
- Start / Pause, the mini card's round play / pause button, the room selector's Clean button and the popup's confirm button are tinted with the Roborock red instead of filled; the room chips are neutral (selected: tinted) instead of outlined, like the other ha-* cards.
- The battery level next to the picture is 30 px (was 24 px), like the other cards' main value.
- The content starts 8 px under the header (was 4 px), like the other cards.

### Maintenance
- Screenshots: English everywhere (no more French dark shots, English room and routine names), zoomed-in mini card at 460 px, on the shared 16 px frame and theme tokens.

## 1.10.0

### Changes
- Drawn device pictures that follow the model, instead of the two photos (Saros 20, F25 Ultra): robot with or without LiDAR turret (Saros), dark or white (Q series, Qrevo), with its dock when the integration reports one or the name implies it; upright wet-dry vacuum, dark for the Dyad series. The bundle is lighter.
- The picture is animated by what the device is doing: side brushes turning and dust sucked in while vacuuming, wet trail and drops while mopping (both in vacuum-and-mop mode), the robot rolling back into its dock when returning, bubbles while the mops are washed, heat waves while they dry. Upright wet-dry vacuums rock with their roller turning while cleaning, and show bubbles / heat waves while self-cleaning / drying. Motion is off with the system's reduced-motion setting.
- New `image` presets in the visual editor: `s8_maxv_ultra`, `qrevo`, `q7`, `dyad_pro` (`saros_20` and `f25_ultra` still work).

### Fixes
- The Roborock logo of the mini card is the same size as on the full card (40 px instead of 32 px).

### Maintenance
- Tests for the picture choice and its animation (25 in all); screenshots regenerated.

## 1.9.0

### Changes
- Mini card: a small detail button at the top right of the header (after the status pill) switches it to the full card's content, with the same device and options, and back. A click anywhere outside the card brings the compact view back; clicks inside the card or in a dialog opened from it (more-info) do not. From the keyboard, the focus stays on the button.
- New `zoom` option (default `true`, in the visual editor too): `zoom: false` removes the button.
- Zoomed in, the mini card reports the full card's size to the dashboard.

### Maintenance
- The mini card now builds on the full card (no duplicated markup); tests for the zoom (23 in all) and two new screenshots of the zoomed-in mini card.

## 1.8.2

### Fixes
- While the confirmation popup is open, an update of the vacuum no longer scrolls the page back to the card.
- Escape still closes the popup after the card was hidden and shown again (view switch, card editor).

### Maintenance
- Tests for both cases (19 in all); duplication checks run on Node 22.

## 1.8.1

### Fixes
- Escape closes the confirmation popup even when the card was redrawn while it was open (a battery change, for instance), and the keyboard focus goes back to the popup button that had it.
- A double click on OK presses the button once and no longer opens what lies under the popup.
- A click outside the card closes the popup the same way as Cancel.

### Changes
- Lighter redraws: the built-in logo and robot pictures are no longer rewritten into the page on every update (about 35 KB → 20 KB per redraw). Pictures set with `image:` are unchanged.

### Maintenance
- New tests for the popup and the redraws (17 in all); the screenshot script renders each capture in its own page, and the duplicate-code check ignores test folders.

## 1.8.0

### Changes
- Running a routine or resetting a consumable now asks for confirmation in a small popup at the top of the card instead of the browser's confirm dialog; Cancel, Escape or a click outside does nothing, OK presses the button once.
- The card is redrawn only when the vacuum, its dock or the "last clean" time change, not on every state change in Home Assistant: no more flicker, lost hover or focus.
- The "needs Home Assistant" message says 2024.8, as HACS and the README do.

### Fixes
- Durations no longer read "1 h 60" or "60 min": they round to "2 h", "1 h", and so on.
- The sections no longer fold when you click inside the more-info dialog.
- When a dock switch call fails, the switch goes back to its real state right away instead of showing the requested state for 45 s; failed calls no longer leave an error in the browser console.
- Removing the card from the page closes a zoomed map and clears its pending timer.
- The visual editor no longer rebuilds its form on every update.

### Maintenance
- Shared code between the full and mini cards; no visible change.
- CI: actions pinned by commit SHA, read-only token permissions, Dependabot for GitHub Actions, duplicate-code annotations, and a `node --test` suite run on every push.

## 1.7.2

### Maintenance
- Neutral room name in the screenshot mock data; screenshots regenerated.

## 1.7.1

### Maintenance
- Tooling only, no functional change: Biome linting, pre-commit and a Lint CI (duplication checks). Card source modernized (optional chaining, template literals), identical behavior.

## 1.7.0

### Changes
- More compact layout with the same information, like the other ha-* cards: 12 px card padding, 36 px header icon, 16 px name and 12 px subtitle, 11 px pills, tighter tiles and sections.
- Vacuum picture 120 × 132 → 96 × 104 px, battery 28 → 24 px, lower buttons, 12 px consumables.
- The mini card picks up the smaller pills and subtitle.

## 1.6.1

### Changes
- The status pill is back on the right of the header: moving it under the title in the previous version is undone.

## 1.6.0

### Changes
- The status pill sits under the title, as in the other ha-* cards, instead of on the right of the header.
- HACS now asks for Home Assistant 2024.8 or later, the version that brought the sections view the card supports; the README says so under **Prerequisites**.

### Maintenance
- CHANGELOG headings use the same plain English set as the other ha-* repositories.

## 1.5.0

### What's new
- Sections fold like the other ha-* cards: the chevron points right when folded and down when unfolded, and a click anywhere else on the page folds the sections back to their defaults (`collapsed`), as in ha-carburants-france.

## 1.4.1

### Development
- The built card is no longer committed in `dist/`: CI builds it on every push, and the release workflow builds it and attaches it to the release, which is where HACS downloads it from. Nothing changes for users.

## 1.4.0

### Changes
- The warning color falls back to Home Assistant's default `#ffa600` (was `#ffa000`), like the other ha-* cards.

### Development
- Releases are published when `version` in `package.json` has no tag yet: bump the version, add its CHANGELOG section and push, like the other ha-* repositories (the manual Release workflow run is no longer needed).
- Issue templates, stale workflow and a "Update release notes" workflow, shared with the other repositories.

## 1.3.2

### Changes
- The Roborock logo only shows the symbol, without the "roborock" text.

## 1.3.1

### What's new
- The Dock section unfolds on its own when the dock reports a problem (dock error, clean water tank empty, dirty water tank full, detergent empty), even when it is folded by default.

## 1.3.0

### What's new
- **Collapsible sections**: click the title of Routines, Dock, Maintenance or Statistics to fold or unfold it. Statistics and Dock are folded by default; choose the sections folded by default with the new `collapsed` option (also in the visual editor, `collapsed: []` to unfold everything).

## 1.2.2

### Fixes
- Statistics still at 0 are hidden, and the Statistics section too when all of them are (e.g. an F25 Ultra whose total cleaning time is 0).

## 1.2.1

### Fixes
- Map crop not applied in some browsers: the map size is now read from the image itself, even when it comes from the cache. The visual editor shows the size of the map image to help pick the crop values.
- Dock buttons show the requested state right away instead of waiting for the next update of the integration (up to about 30 s), and the drying tile shows "Running" until the remaining drying time is known.

## 1.2.0

### What's new
- **Dock actions**: Empty bin, Wash mop and Dry mop buttons in the dock section, using the integration's dock switches. A running action is highlighted and its button stops it. Hidden with `show_controls: false`.

## 1.1.0

### What's new
- **Room selector**: the Start button no longer starts the robot right away. It opens the list of rooms of the current map: pick one or more rooms and start cleaning them, or clean the whole home. Rooms come from the integration (`roborock.get_maps`). Set `room_selection: false` to start directly as before.
- The map is now shown while the robot is cleaning and hidden otherwise. The `show_map` option (a list in the visual editor) accepts `cleaning` (default), `always` / `true` or `never` / `false`.
- **Map crop**: the new `crop` option (`top`, `bottom`, `left`, `right`, in pixels of the map image) trims the empty borders of the map. Also in the visual editor.
- Clicking the map opens it full screen (cropped as configured). Click anywhere or press Escape to close it.

## 1.0.1

### Fixes
- Maintenance list misaligned on devices without reset buttons (such as the F25 Ultra).

## 1.0.0

First release of the Roborock cards for Home Assistant, built for the [Roborock integration](https://www.home-assistant.io/integrations/roborock/).

| Roborock Card | Roborock Mini Card |
|---|---|
| ![roborock-card](https://raw.githubusercontent.com/juju35/ha-roborock-card/main/screenshots/card.png) | ![roborock-mini-card](https://raw.githubusercontent.com/juju35/ha-roborock-card/main/screenshots/mini-card.png) |

### What's new
- **Roborock Card** (`custom:roborock-card`): device picture, battery, status, current room, cleaning progress, cleaning settings, start / pause / stop / dock / locate buttons, routines, dock (water tanks, detergent, auto-empty, mop drying), maintenance (brushes, filter, sensors…) with reset buttons, statistics and optional map.
- **Roborock Mini Card** (`custom:roborock-mini-card`): compact overview with picture, battery, room or error and quick start / pause and dock buttons.
- Robot vacuums (Saros 20 picture) and wet-dry vacuums (F25 Ultra picture), picked automatically per model, or a picture of your own.
- **Automatic discovery** through the entity and device registries: no entity to pick, several devices supported, dock entities merged with their robot, works with entity ids in any language.
- **Visual editor** for both cards: device, title, picture, sections to display and language.
- Clicking the Roborock logo opens [roborock.com](https://www.roborock.com) in a new tab.
- Click any value to open its history (more-info dialog).
- Light and dark mode, English and French.
- Single file with no external dependency.

### Installation
[![Open your Home Assistant instance and open a repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=juju35&repository=ha-roborock-card&category=plugin)

Open the link above (or add `https://github.com/juju35/ha-roborock-card` as a **Dashboard** custom repository in HACS), click **Download**, then reload your browser. Manual install: copy `roborock-card.js` from the assets below to `/config/www/` and add `/local/roborock-card.js` as a JavaScript Module resource.

### Quick start
```yaml
type: custom:roborock-card
```

```yaml
type: custom:roborock-mini-card
```

All options are described in the [README](https://github.com/juju35/ha-roborock-card#configuration).
