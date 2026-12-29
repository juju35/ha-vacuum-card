// The README screenshots (PNG) and animations (GIF) rendered by scripts/screenshots.mjs.
// Every capture has a twin in the other theme ("-dark" for a light capture, "-light" for a dark one)
// that shows exactly the same state: only the theme differs (checked by test/screenshots.test.mjs).
import { schedules, cleaning, returning, washing, drying, f25Cleaning, ecovacsCleaning, ecovacsReturning, ecovacsWashing, ecovacsDrying, dysonCleaning, dysonReturning, irobotCleaning, irobotReturning, irobotEmptying, braavaMopping, switchbotCleaning, switchbotReturning, switchbotS10Cleaning, narwalCleaning, eufyCleaning, dreameHistory } from "./mock-states.mjs";

const OVERVIEW = ["vacuum.aspirateur", "vacuum.studio", "vacuum.couloir", "vacuum.grenier", "vacuum.salle_de_jeux"];

export const shots = [
  { file: "card", type: "vacuum-card", theme: "light", width: 460, config: {} },
  { file: "card-dark", type: "vacuum-card", theme: "dark", width: 460, config: {} },
  { file: "card-schedule", type: "vacuum-card", theme: "light", width: 460, config: { show_dock: false, show_consumables: false, show_stats: false }, schedules, clicks: ['[data-entity="button.aspirateur_cuisine"]', '[data-action="when_later"]'] },
  { file: "card-schedule-dark", type: "vacuum-card", theme: "dark", width: 460, config: { show_dock: false, show_consumables: false, show_stats: false }, schedules, clicks: ['[data-entity="button.aspirateur_cuisine"]', '[data-action="when_later"]'] },
  { file: "card-planned", type: "vacuum-card", theme: "light", width: 460, config: { show_dock: false, show_consumables: false, show_stats: false }, schedules },
  { file: "card-planned-dark", type: "vacuum-card", theme: "dark", width: 460, config: { show_dock: false, show_consumables: false, show_stats: false }, schedules },
  { file: "card-rooms", type: "vacuum-card", theme: "light", width: 460, config: { show_routines: false, show_dock: false, show_consumables: false, show_stats: false },
    clicks: ['[data-action="open_rooms"]', '[data-room="2"]', '[data-room="11"]', '[data-room="9"]', '[data-passes="2"]'] },
  { file: "card-rooms-dark", type: "vacuum-card", theme: "dark", width: 460, config: { show_routines: false, show_dock: false, show_consumables: false, show_stats: false },
    clicks: ['[data-action="open_rooms"]', '[data-room="2"]', '[data-room="11"]', '[data-room="9"]', '[data-passes="2"]'] },
  { file: "card-f25", type: "vacuum-card", theme: "light", width: 460, config: { device: "Roborock F25 Ultra" } },
  { file: "card-f25-dark", type: "vacuum-card", theme: "dark", width: 460, config: { device: "Roborock F25 Ultra" } },
  { file: "card-xiaomi", type: "vacuum-card", theme: "light", width: 460, config: { device: "Robot vacuum", show_map: "always", map_entity: "camera.dustbusters_map" } },
  { file: "card-xiaomi-dark", type: "vacuum-card", theme: "dark", width: 460, config: { device: "Robot vacuum", show_map: "always", map_entity: "camera.dustbusters_map" } },
  // The overview: its tiles, a robot unfolded, its plain header, a single robot.
  { file: "overview-tiles", type: "vacuum-overview-card", theme: "light", width: 460, overrides: cleaning, config: { entities: OVERVIEW } },
  { file: "overview-tiles-dark", type: "vacuum-overview-card", theme: "dark", width: 460, overrides: cleaning, config: { entities: OVERVIEW } },
  { file: "overview-open", type: "vacuum-overview-card", theme: "light", width: 460, overrides: cleaning, config: { entities: OVERVIEW }, clicks: ['[data-k="o-vacuum.studio"]'] },
  { file: "overview-open-dark", type: "vacuum-overview-card", theme: "dark", width: 460, overrides: cleaning, config: { entities: OVERVIEW }, clicks: ['[data-k="o-vacuum.studio"]'] },
  { file: "overview-plain", type: "vacuum-overview-card", theme: "light", width: 460, overrides: cleaning, config: { entities: OVERVIEW, illustration: false } },
  { file: "overview-plain-dark", type: "vacuum-overview-card", theme: "dark", width: 460, overrides: cleaning, config: { entities: OVERVIEW, illustration: false } },
  { file: "overview-single", type: "vacuum-overview-card", theme: "light", width: 460, overrides: cleaning, config: { entities: ["vacuum.aspirateur"] } },
  { file: "overview-single-dark", type: "vacuum-overview-card", theme: "dark", width: 460, overrides: cleaning, config: { entities: ["vacuum.aspirateur"] } },
  { file: "mini-card", type: "vacuum-mini-card", theme: "light", width: 380, config: {} },
  { file: "mini-card-dark", type: "vacuum-mini-card", theme: "dark", width: 380, config: {} },
  { file: "mini-card-room", type: "vacuum-mini-card", theme: "light", width: 380, config: { room_type: "kitchen" } },
  { file: "mini-card-room-dark", type: "vacuum-mini-card", theme: "dark", width: 380, config: { room_type: "kitchen" } },
  { file: "mini-card-f25", type: "vacuum-mini-card", theme: "light", width: 380, config: { device: "Roborock F25 Ultra" } },
  { file: "mini-card-f25-dark", type: "vacuum-mini-card", theme: "dark", width: 380, config: { device: "Roborock F25 Ultra" } },
  { file: "mini-card-xiaomi", type: "vacuum-mini-card", theme: "light", width: 380, config: { device: "Robot vacuum" } },
  { file: "card-dreame", type: "vacuum-card", theme: "dark", width: 460, config: { device: "Upstairs robot", show_map: "always", collapsed: ["stats"] } },
  { file: "card-dreame-light", type: "vacuum-card", theme: "light", width: 460, config: { device: "Upstairs robot", show_map: "always", collapsed: ["stats"] } },
  // Dreame: the wash map of the last job, chosen with the switch above the map.
  { file: "card-dreame-wash", type: "vacuum-card", theme: "light", width: 460, overrides: dreameHistory,
    config: { device: "Upstairs robot", show_map: "always", show_dock: false, show_consumables: false, show_stats: false }, clicks: ['[data-view="wash"]'] },
  { file: "card-dreame-wash-dark", type: "vacuum-card", theme: "dark", width: 460, overrides: dreameHistory,
    config: { device: "Upstairs robot", show_map: "always", show_dock: false, show_consumables: false, show_stats: false }, clicks: ['[data-view="wash"]'] },
  { file: "mini-card-dreame", type: "vacuum-mini-card", theme: "dark", width: 380, config: { device: "Upstairs robot" } },
  { file: "mini-card-dreame-light", type: "vacuum-mini-card", theme: "light", width: 380, config: { device: "Upstairs robot" } },
  { file: "mini-card-xiaomi-dark", type: "vacuum-mini-card", theme: "dark", width: 380, config: { device: "Robot vacuum" } },
  { file: "card-ecovacs", type: "vacuum-card", theme: "light", width: 460, config: { device: "Studio robot", show_map: "always", collapsed: ["stats"] } },
  { file: "card-ecovacs-dark", type: "vacuum-card", theme: "dark", width: 460, config: { device: "Studio robot", show_map: "always", collapsed: ["stats"] } },
  // The cleaning mode opened from its tag.
  ...["light", "dark"].map((theme) => ({ file: `card-settings${theme === "dark" ? "-dark" : ""}`, type: "vacuum-card", theme, width: 460,
    config: { device: "Studio robot", show_map: "never", show_consumables: false, show_stats: false, show_dock: false }, clicks: ['[data-action="open_setting"]'] })),
  { file: "mini-card-ecovacs", type: "vacuum-mini-card", theme: "light", width: 380, config: { device: "Studio robot" } },
  { file: "mini-card-ecovacs-dark", type: "vacuum-mini-card", theme: "dark", width: 380, config: { device: "Studio robot" } },
  { file: "card-dyson", type: "vacuum-card", theme: "dark", width: 460, config: { device: "Toy room robot" } },
  { file: "card-dyson-light", type: "vacuum-card", theme: "light", width: 460, config: { device: "Toy room robot" } },
  { file: "mini-card-dyson", type: "vacuum-mini-card", theme: "dark", width: 380, config: { device: "Toy room robot" } },
  { file: "mini-card-dyson-light", type: "vacuum-mini-card", theme: "light", width: 380, config: { device: "Toy room robot" } },
  { file: "card-irobot", type: "vacuum-card", theme: "light", width: 460, config: { device: "Workshop robot", collapsed: [] } },
  { file: "card-irobot-dark", type: "vacuum-card", theme: "dark", width: 460, config: { device: "Workshop robot", collapsed: [] } },
  { file: "mini-card-irobot", type: "vacuum-mini-card", theme: "light", width: 380, config: { device: "Workshop robot" } },
  { file: "mini-card-irobot-dark", type: "vacuum-mini-card", theme: "dark", width: 380, config: { device: "Workshop robot" } },
  { file: "card-braava", type: "vacuum-card", theme: "dark", width: 460, config: { device: "Washroom robot", collapsed: [] } },
  { file: "card-braava-light", type: "vacuum-card", theme: "light", width: 460, config: { device: "Washroom robot", collapsed: [] } },
  { file: "card-switchbot", type: "vacuum-card", theme: "light", width: 460, config: { device: "Study robot", collapsed: [] } },
  { file: "card-switchbot-dark", type: "vacuum-card", theme: "dark", width: 460, config: { device: "Study robot", collapsed: [] } },
  { file: "mini-card-switchbot", type: "vacuum-mini-card", theme: "dark", width: 380, config: { device: "Sitting room robot" } },
  { file: "mini-card-switchbot-light", type: "vacuum-mini-card", theme: "light", width: 380, config: { device: "Sitting room robot" } },
  { file: "card-narwal", type: "vacuum-card", theme: "light", width: 460, config: { device: "Second floor robot", collapsed: [] } },
  { file: "card-narwal-dark", type: "vacuum-card", theme: "dark", width: 460, config: { device: "Second floor robot", collapsed: [] } },
  { file: "mini-card-narwal", type: "vacuum-mini-card", theme: "dark", width: 380, config: { device: "Second floor robot" }, overrides: narwalCleaning },
  { file: "mini-card-narwal-light", type: "vacuum-mini-card", theme: "light", width: 380, config: { device: "Second floor robot" }, overrides: narwalCleaning },
  { file: "card-eufy", type: "vacuum-card", theme: "light", width: 460, config: { device: "Sunroom robot", collapsed: [] } },
  { file: "card-eufy-dark", type: "vacuum-card", theme: "dark", width: 460, config: { device: "Sunroom robot", collapsed: [] } },
  { file: "mini-card-eufy", type: "vacuum-mini-card", theme: "light", width: 380, config: { device: "Sunroom robot" }, overrides: eufyCleaning },
  { file: "mini-card-eufy-dark", type: "vacuum-mini-card", theme: "dark", width: 380, config: { device: "Sunroom robot" }, overrides: eufyCleaning },
  { file: "card-valetudo", type: "vacuum-card", theme: "light", width: 460, config: { device: "Utility room robot", collapsed: [] } },
  { file: "card-valetudo-dark", type: "vacuum-card", theme: "dark", width: 460, config: { device: "Utility room robot", collapsed: [] } },
  { file: "mini-card-braava", type: "vacuum-mini-card", theme: "dark", width: 380, config: { device: "Washroom robot" } },
  { file: "mini-card-braava-light", type: "vacuum-mini-card", theme: "light", width: 380, config: { device: "Washroom robot" } },
  { file: "mini-card-zoom", type: "vacuum-mini-card", theme: "light", width: 460, config: {}, clicks: [".zoom"] },
  { file: "mini-card-zoom-dark", type: "vacuum-mini-card", theme: "dark", width: 460, config: {}, clicks: [".zoom"] },
  // Narrow cards: the full card at its minimum width (9 of 12 columns of a 320 px Sections view, 238 px) and the
  // mini card at 6 columns of a phone's Sections view (170 px), with the bars, chip and buttons laid out for that width.
  { file: "card-narrow", type: "vacuum-card", theme: "light", width: 238, config: { collapsed: [] } },
  { file: "card-narrow-dark", type: "vacuum-card", theme: "dark", width: 238, config: { collapsed: [] } },
  { file: "mini-card-narrow", type: "vacuum-mini-card", theme: "light", width: 170, config: {} },
  { file: "mini-card-narrow-dark", type: "vacuum-mini-card", theme: "dark", width: 170, config: {} },
];

// One looping GIF per distinct animated state the card shows (each plays different keyframes):
//   cleaning     — robot out vacuuming and mopping (sway, spin, dust, wet, drop)
//   returning    — robot heading back to the dock (home)
//   mop-washing  — robot docked, washing its mop (bub)
//   mop-drying   — robot docked, drying its mop (heat)
//   f25-cleaning — F25 Ultra wet-dry vacuum mid-clean (tilt, roll)
//   ecovacs-cleaning / -returning / -mop-washing / -mop-drying — DEEBOT X1 Omni: out cleaning, heading home,
//                      its station washing then drying the mops (station_state sensor)
//   dyson-cleaning / dyson-returning — Dyson 360 Vis Nav: tracks rolling and dust / sliding home
//   irobot-cleaning / -returning / -emptying — Roomba j7+: single side brush and dust / sliding in front of its
//                      Clean Base / the base emptying the bin (evac); braava-mopping — Braava jet m6: wet trail and spray
//   switchbot-cleaning / -returning — K10+ Pro: the mini robot vacuuming / sliding in front of its auto-empty tower;
//                      switchbot-s10-cleaning — S10: vacuuming, its roller mop still (a vacuum-only clean)
// Each one is followed by its twin in the other theme: "-dark" for a light capture, "-light" for a dark one.
export const gifs = [
  { file: "cleaning", type: "vacuum-card", theme: "light", width: 460, config: {}, overrides: cleaning },
  { file: "cleaning-dark", type: "vacuum-card", theme: "dark", width: 460, config: {}, overrides: cleaning },
  { file: "returning", type: "vacuum-card", theme: "light", width: 460, config: {}, overrides: returning },
  { file: "returning-dark", type: "vacuum-card", theme: "dark", width: 460, config: {}, overrides: returning },
  { file: "mop-washing", type: "vacuum-card", theme: "light", width: 460, config: {}, overrides: washing },
  { file: "mop-washing-dark", type: "vacuum-card", theme: "dark", width: 460, config: {}, overrides: washing },
  { file: "mop-drying", type: "vacuum-card", theme: "light", width: 460, config: {}, overrides: drying },
  { file: "mop-drying-dark", type: "vacuum-card", theme: "dark", width: 460, config: {}, overrides: drying },
  { file: "f25-cleaning", type: "vacuum-card", theme: "light", width: 460, config: { device: "Roborock F25 Ultra" }, overrides: f25Cleaning },
  { file: "f25-cleaning-dark", type: "vacuum-card", theme: "dark", width: 460, config: { device: "Roborock F25 Ultra" }, overrides: f25Cleaning },
  { file: "ecovacs-cleaning", type: "vacuum-card", theme: "light", width: 460, config: { device: "Studio robot", show_map: "never" }, overrides: ecovacsCleaning },
  { file: "ecovacs-cleaning-dark", type: "vacuum-card", theme: "dark", width: 460, config: { device: "Studio robot", show_map: "never" }, overrides: ecovacsCleaning },
  { file: "ecovacs-returning", type: "vacuum-card", theme: "light", width: 460, config: { device: "Studio robot", show_map: "never" }, overrides: ecovacsReturning },
  { file: "ecovacs-returning-dark", type: "vacuum-card", theme: "dark", width: 460, config: { device: "Studio robot", show_map: "never" }, overrides: ecovacsReturning },
  { file: "ecovacs-mop-washing", type: "vacuum-card", theme: "dark", width: 460, config: { device: "Studio robot", show_map: "never" }, overrides: ecovacsWashing },
  { file: "ecovacs-mop-washing-light", type: "vacuum-card", theme: "light", width: 460, config: { device: "Studio robot", show_map: "never" }, overrides: ecovacsWashing },
  { file: "ecovacs-mop-drying", type: "vacuum-card", theme: "dark", width: 460, config: { device: "Studio robot", show_map: "never" }, overrides: ecovacsDrying },
  { file: "ecovacs-mop-drying-light", type: "vacuum-card", theme: "light", width: 460, config: { device: "Studio robot", show_map: "never" }, overrides: ecovacsDrying },
  { file: "dyson-cleaning", type: "vacuum-card", theme: "dark", width: 460, config: { device: "Toy room robot" }, overrides: dysonCleaning },
  { file: "dyson-cleaning-light", type: "vacuum-card", theme: "light", width: 460, config: { device: "Toy room robot" }, overrides: dysonCleaning },
  { file: "dyson-returning", type: "vacuum-card", theme: "dark", width: 460, config: { device: "Toy room robot" }, overrides: dysonReturning },
  { file: "dyson-returning-light", type: "vacuum-card", theme: "light", width: 460, config: { device: "Toy room robot" }, overrides: dysonReturning },
  { file: "irobot-cleaning", type: "vacuum-card", theme: "light", width: 460, config: { device: "Workshop robot" }, overrides: irobotCleaning },
  { file: "irobot-cleaning-dark", type: "vacuum-card", theme: "dark", width: 460, config: { device: "Workshop robot" }, overrides: irobotCleaning },
  { file: "irobot-returning", type: "vacuum-card", theme: "light", width: 460, config: { device: "Workshop robot" }, overrides: irobotReturning },
  { file: "irobot-returning-dark", type: "vacuum-card", theme: "dark", width: 460, config: { device: "Workshop robot" }, overrides: irobotReturning },
  { file: "irobot-emptying", type: "vacuum-card", theme: "dark", width: 460, config: { device: "Workshop robot" }, overrides: irobotEmptying },
  { file: "irobot-emptying-light", type: "vacuum-card", theme: "light", width: 460, config: { device: "Workshop robot" }, overrides: irobotEmptying },
  { file: "braava-mopping", type: "vacuum-card", theme: "dark", width: 460, config: { device: "Washroom robot" }, overrides: braavaMopping },
  { file: "braava-mopping-light", type: "vacuum-card", theme: "light", width: 460, config: { device: "Washroom robot" }, overrides: braavaMopping },
  { file: "switchbot-cleaning", type: "vacuum-card", theme: "light", width: 460, config: { device: "Study robot" }, overrides: switchbotCleaning },
  { file: "switchbot-cleaning-dark", type: "vacuum-card", theme: "dark", width: 460, config: { device: "Study robot" }, overrides: switchbotCleaning },
  { file: "switchbot-returning", type: "vacuum-card", theme: "light", width: 460, config: { device: "Study robot" }, overrides: switchbotReturning },
  { file: "switchbot-returning-dark", type: "vacuum-card", theme: "dark", width: 460, config: { device: "Study robot" }, overrides: switchbotReturning },
  { file: "switchbot-s10-cleaning", type: "vacuum-card", theme: "dark", width: 460, config: { device: "Sitting room robot" }, overrides: switchbotS10Cleaning },
  { file: "switchbot-s10-cleaning-light", type: "vacuum-card", theme: "light", width: 460, config: { device: "Sitting room robot" }, overrides: switchbotS10Cleaning },
];
