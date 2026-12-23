import assert from "node:assert/strict";
import { test } from "node:test";
import { devices, entities, states } from "../scripts/mock-states.mjs";
import { load } from "./load.mjs";

const vc = load();

// Intl puts non-breaking spaces between a number and its unit: compared with plain spaces.
const fh = (h, locale = "fr") => vc.fmtHours(h, locale)?.replace(/[\u00a0\u202f]/g, " ");

test("fmtHours carries rounded minutes over to the hours", () => {
  assert.equal(fh(1.995), "2 h");
  assert.equal(fh(9.996), "10 h");
  assert.equal(fh(0.999), "1 h");
  assert.equal(fh(0.9999), "1 h");
});

test("fmtHours keeps its other formats", () => {
  assert.equal(fh(null), "—");
  assert.equal(fh(0), "0 h");
  assert.equal(fh(0.001), "1 min");
  assert.equal(fh(0.5), "30 min");
  assert.equal(fh(1), "1 h");
  assert.equal(fh(2.5), "2 h 30 min");
  assert.equal(fh(1.05), "1 h 3 min");
  assert.equal(fh(12.4), "12 h");
  assert.equal(fh(1234), "1 234 h");
});

test("fmtHours writes the units of the language", () => {
  assert.equal(fh(2.5, "en"), "2 hr 30 min");
  assert.equal(fh(2.5, "de"), "2 Std. 30 Min.");
  assert.equal(fh(2.5, "ru"), "2 ч 30 мин");
  assert.equal(fh(0.5, "sr"), "30 мин");
});

test("the card writes durations in its language", () => {
  const hass = { entities, devices, states, language: "de", callService() {} };
  const card = new vc.VacuumCard();
  card.setConfig({ device: "l10", collapsed: [] });
  card.hass = hass;
  const html = card.shadowRoot.innerHTML.replace(/[\u00a0\u202f]/g, " ");
  assert.match(html, /242 Std\./); // total cleaning time, 14,520 min
  assert.doesNotMatch(html, /\d h\b/);
});

test("hours converts duration units", () => {
  const s = (state, unit) => ({ state, attributes: { unit_of_measurement: unit } });
  assert.equal(vc.hours(s("90", "min")), 1.5);
  assert.equal(vc.hours(s("7200", "s")), 2);
  assert.equal(vc.hours(s("1", "d")), 24);
  assert.equal(vc.hours(s("3", "h")), 3);
  assert.equal(vc.hours(s("unknown", "h")), null);
});

test("statusClass maps states to colors", () => {
  assert.equal(vc.statusClass("error"), "crit");
  assert.equal(vc.statusClass("paused"), "warn");
  assert.equal(vc.statusClass("segment_cleaning"), "active");
  assert.equal(vc.statusClass("charging"), "ok");
  assert.equal(vc.statusClass("idle"), "idle");
});

test("esc escapes text and attribute values", () => {
  assert.equal(vc.esc(`<b title="x">'&`), "&lt;b title=&quot;x&quot;&gt;&#39;&amp;");
});

test("resolve merges the dock into its robot", () => {
  const model = vc.resolve({ entities, devices, states });
  const saros = model.devices.find((d) => d.id === "saros");
  assert.equal(saros.vacuum, "vacuum.aspirateur");
  assert.ok(Object.keys(saros.dock).length > 0);
  assert.ok(!model.devices.some((d) => d.id === "saros_dock"));
});

test("the device picture follows the model, the image option overrides it", () => {
  const { autoSvg, IMAGES, robotSvg, wetdrySvg } = vc;
  const robot = (name, dock = {}) => autoSvg({ kind: "robot", rawName: name, dock });
  assert.equal(robot("Roborock Saros 20"), robotSvg({ turret: false }));
  assert.equal(robot("Roborock S8 MaxV Ultra"), robotSvg());
  assert.equal(robot("Roborock Qrevo Curv"), robotSvg({ white: true }));
  assert.equal(robot("Roborock Q7 Max"), robotSvg({ white: true, dock: false }));
  assert.equal(robot("Roborock S6", { dock_error: "sensor.x" }), robotSvg()); // dock reported by the integration
  assert.equal(robot("Roborock S5 Max"), robotSvg({ dock: false }));
  assert.equal(autoSvg({ kind: "wetdry", rawName: "Roborock F25 Ultra" }), wetdrySvg());
  assert.equal(autoSvg({ kind: "wetdry", rawName: "Roborock Dyad Pro" }), wetdrySvg({ white: false }));
  assert.equal(autoSvg({ kind: "other", rawName: "Roborock Saros 20 Dock" }), null);
  assert.equal(IMAGES.f25_ultra(), wetdrySvg());
  // Renamed devices: the model id gives the commercial name.
  const byModel = (model, kind = "robot") => autoSvg({ kind, rawName: "DustBusters", model });
  assert.equal(byModel("roborock.vacuum.a72"), robotSvg({ white: true, dock: false })); // Q5 Pro
  assert.equal(byModel("roborock.vacuum.a147"), robotSvg({ turret: false })); // Saros 10
  assert.equal(byModel("roborock.vacuum.a65"), robotSvg()); // S7 MaxV Ultra
  assert.equal(byModel("roborock.vacuum.a26"), robotSvg()); // G10S Pro, with its dock
  assert.equal(byModel("roborock.vacuum.a01"), robotSvg({ turret: false, dock: false })); // E4, no LiDAR
  assert.equal(byModel("roborock.vacuum.m1s"), robotSvg({ white: true, dock: false })); // Mi Robot Vacuum 1S
  assert.equal(byModel("xiaomi.vacuum.b108gl"), robotSvg({ white: true, dock: false })); // Xiaomi brand
  assert.equal(byModel("roborock.wetdryvac.a56", "wetdry"), wetdrySvg({ white: false })); // Dyad Pro
  assert.equal(byModel("roborock.vacuum.zz99"), robotSvg({ dock: false })); // unknown model
  // color option: forces white (true) or dark (false) on the automatic picture and the presets.
  assert.equal(autoSvg({ kind: "wetdry", rawName: "Roborock F25 Ultra" }, null, false), wetdrySvg({ white: false }));
  assert.equal(autoSvg({ kind: "robot", rawName: "Roborock Qrevo Curv" }, null, false), robotSvg());
  assert.equal(autoSvg({ kind: "robot", rawName: "Roborock S8 MaxV Ultra" }, null, true), robotSvg({ white: true }));
  assert.equal(IMAGES.f25_ultra(null, false), wetdrySvg({ white: false }));
  assert.equal(IMAGES.saros_20(null, undefined), robotSvg({ turret: false }));
  // Xiaomi models
  assert.equal(byModel("dreame.vacuum.mc1808"), robotSvg({ turret: false, white: true, dock: false })); // Mi 1C
  assert.equal(byModel("mijia.vacuum.v2"), robotSvg({ turret: false, white: true, dock: false })); // Essential G1
  assert.equal(byModel("dreame.vacuum.p2041o"), robotSvg({ white: true })); // Mop 2 Pro+, with its dock
  assert.equal(vc.brandOf("viomi.vacuum.v8"), "xiaomi");
  assert.equal(vc.brandOf("dreame.vacuum.p2009"), "dreame");
  assert.equal(vc.brandOf("viomi.vacuum.v99"), null);
  assert.equal(vc.brandOf("dreame.vacuum.p2114a"), "xiaomi"); // Mi Robot Vacuum X10+
  assert.equal(byModel("dreame.vacuum.p2114a"), robotSvg({ white: true })); // with its station
  // Dreame X50: the regional model ids of Tasshack's list too (r50485 reported by an X50 Ultra Complete, #122).
  for (const id of ["r50485", "r2532a", "r9446k", "r2489a", "r9538u"]) {
    assert.equal(vc.brandOf(`dreame.vacuum.${id}`), "dreame");
    assert.equal(byModel(`dreame.vacuum.${id}`), robotSvg({ white: true }), id); // white, with its station
  }
  assert.equal(vc.MODEL_NAMES["dreame.vacuum.r50485"], "X50 Ultra Complete");
  assert.equal(vc.MODEL_NAMES["dreame.vacuum.r2489a"], "X50 Ultra");
  assert.equal(byModel("xiaomi.vacuum.c102cn"), robotSvg({ white: true })); // Mijia Omni 2
  assert.equal(byModel("roborock.vacuum.a187"), robotSvg({ white: true })); // Qrevo Edge
  // Dyson 360: its own drawing (drum on tracks, 360° camera), Vis Nav wider with a purple band.
  assert.equal(byModel("n223"), vc.dysonSvg()); // 360 Eye
  assert.equal(byModel("277"), vc.dysonSvg({ visnav: true })); // 360 Vis Nav
  assert.match(vc.dysonSvg({ activity: "vacuum" }), /class="roll"/);
  assert.match(vc.dysonSvg({ activity: "returning" }), /class="home"/);
  assert.doesNotMatch(vc.dysonSvg(), /<style>/);
  // One editor preset per commercial name, labelled with the brand.
  const labels = vc.MODEL_PRESETS.map((p) => p.label);
  assert.equal(new Set(labels).size, labels.length);
  assert.ok(labels.includes("Roborock Q5 Pro") && labels.includes("Xiaomi Mi Robot Vacuum 1S") && labels.includes("Roborock F25 Ultra"));
});

test("the picture animation follows the status, the cleaning mode and the dock drying", () => {
  const { activityOf, robotSvg } = vc;
  assert.equal(activityOf("segment_cleaning", "vacuum"), "vacuum");
  assert.equal(activityOf("cleaning", "vac_and_mop"), "vacmop");
  assert.equal(activityOf("zoned_cleaning", "mop"), "mop");
  assert.equal(activityOf("mopping", "vac_and_mop"), "mop");
  assert.equal(activityOf("cleaning", undefined), "vacuum");
  assert.equal(activityOf("returning_home"), "returning");
  assert.equal(activityOf("going_to_wash_the_mop"), "returning");
  assert.equal(activityOf("washing_the_mop"), "washing");
  assert.equal(activityOf("drying"), "drying");
  assert.equal(activityOf("charging", "vacuum", true), "drying");
  assert.equal(activityOf("cleaning", "vacuum", true), "vacuum"); // out cleaning: the dock flag does not count
  assert.equal(activityOf("charging", "vacuum"), null);
  assert.doesNotMatch(robotSvg(), /<style>/); // at rest: no animation
  assert.match(robotSvg({ activity: "vacuum" }), /class="spin"/);
  assert.match(robotSvg({ activity: "mop" }), /class="drop/);
  assert.match(robotSvg({ activity: "returning" }), /class="home"/);
  assert.match(robotSvg({ activity: "washing" }), /class="bub/);
  assert.match(robotSvg({ activity: "drying" }), /class="heat/);
});

const LANGS = ["fr", "de", "es", "sr", "sr-Latn", "it", "nl", "pt", "pl", "ro", "da", "sv", "bg", "ru", "uk", "hu", "sk", "cs", "sl", "lv", "el"];

test("every language has exactly the English keys and placeholders, and no empty value", () => {
  const en = Object.keys(vc.STRINGS.en).sort();
  const vars = (s) => (String(s).match(/\{\w+\}/g) || []).sort().join();
  assert.deepEqual(Object.keys(vc.STRINGS).sort(), ["en", ...LANGS].sort());
  for (const l of ["en", ...LANGS]) {
    assert.ok(vc.STRINGS[l], `missing language ${l}`);
    assert.deepEqual(Object.keys(vc.STRINGS[l]).sort(), en, `keys of ${l}`);
    for (const k of en) {
      assert.equal(typeof vc.STRINGS[l][k], "string", `type of ${l}.${k}`);
      assert.ok(vc.STRINGS[l][k].trim(), `empty ${l}.${k}`);
      assert.equal(vars(vc.STRINGS[l][k]), vars(vc.STRINGS.en[k]), `placeholders of ${l}.${k}`);
    }
  }
});

test("Serbian: the Cyrillic and Latin blocks keep to their script", () => {
  // Brand names, Home Assistant, units and placeholders stay in Latin letters in the Cyrillic block.
  const latin = (s) => String(s).replace(/\{\w+\}|Home Assistant|Roborock|Xiaomi Cloud Map Extractor|Vacuum Map|valetudo-map-card|Xiaomi|Dreame|Ecovacs|Dyson|iRobot|SwitchBot|Narwal|Eufy|Valetudo|SmartPlan|px/g, "");
  for (const [k, v] of Object.entries(vc.STRINGS.sr)) assert.doesNotMatch(latin(v), /[A-Za-z]/, `Latin letter in sr.${k}`);
  for (const [k, v] of Object.entries(vc.STRINGS["sr-Latn"])) assert.doesNotMatch(v, /[\u0400-\u04FF]/, `Cyrillic letter in sr-Latn.${k}`);
});

test("the language: full code if translated, else the part before the dash, else English", () => {
  const hass = (language) => ({ language });
  assert.equal(vc.lang(hass("fr-FR")), "fr");
  assert.equal(vc.lang(hass("de-CH")), "de");
  assert.equal(vc.lang(hass("sr-Latn")), "sr-Latn");
  assert.equal(vc.lang(hass("sr")), "sr");
  assert.equal(vc.lang(hass("it-IT")), "it");
  assert.equal(vc.lang(hass("nl-BE")), "nl");
  assert.equal(vc.lang(hass("pt")), "pt");
  assert.equal(vc.lang(hass("pt-BR")), "pt"); // assumed fallback to European Portuguese
  assert.equal(vc.lang(hass("pl-PL")), "pl");
  assert.equal(vc.lang(hass("ro-RO")), "ro");
  assert.equal(vc.lang(hass("da")), "da");
  assert.equal(vc.lang(hass("sv-FI")), "sv");
  assert.equal(vc.lang(hass("bg")), "bg");
  assert.equal(vc.lang(hass("ru-RU")), "ru");
  assert.equal(vc.lang(hass("uk")), "uk");
  assert.equal(vc.lang(hass("hu")), "hu");
  assert.equal(vc.lang(hass("sk")), "sk");
  assert.equal(vc.lang(hass("cs-CZ")), "cs");
  assert.equal(vc.lang(hass("sl")), "sl");
  assert.equal(vc.lang(hass("lv-LV")), "lv");
  assert.equal(vc.lang(hass("el-GR")), "el");
  assert.equal(vc.lang(hass("ja")), "en");
  assert.equal(vc.lang({ language: "en", locale: { language: "sr-Latn" } }), "sr-Latn");
  assert.equal(vc.lang(hass("fr"), { language: "sr-Latn" }), "sr-Latn");
  assert.equal(vc.lang(undefined, undefined), "en");
});

test("the Intl locale: pt becomes pt-PT, regional locales are kept, the language: option wins", () => {
  const hass = (language, locale) => ({ language, locale: locale && { language: locale } });
  assert.equal(vc.intlLocale(hass("pt")), "pt-PT");
  assert.equal(vc.intlLocale(hass("en", "pt")), "pt-PT");
  assert.equal(vc.intlLocale(hass("pt-BR")), "pt-BR");
  assert.equal(vc.intlLocale(hass("de-CH")), "de-CH");
  assert.equal(vc.intlLocale(hass("sr-Latn")), "sr-Latn");
  assert.equal(vc.intlLocale(hass("ja")), "en");
  assert.equal(vc.intlLocale(hass("pt-BR"), { language: "fr" }), "fr");
  assert.equal(vc.intlLocale(hass("fr"), { language: "pt" }), "pt-PT");
  assert.equal(vc.intlLocale(hass("pt"), { language: "pt-BR" }), "pt-BR");
  assert.equal(vc.intlLocale(undefined, undefined), "en");
  assert.equal((1234.5).toLocaleString(vc.intlLocale(hass("pt")), { maximumFractionDigits: 1 }), "1234,5");
});

test("iRobot: the SKU gives the model name and the brand, the picture follows the model", () => {
  const { irobotName, brandOf, autoSvg, roombaSvg } = vc;
  assert.equal(irobotName("R980020"), "Roomba 980");
  assert.equal(irobotName("i755840"), "Roomba i7+"); // American SKU
  assert.equal(irobotName("i715020"), "Roomba i7");
  assert.equal(irobotName("s955020"), "Roomba s9+");
  assert.equal(irobotName("j755020"), "Roomba j7+");
  assert.equal(irobotName("c975020"), "Roomba Combo j9+");
  assert.equal(irobotName("e515020"), "Roomba e5");
  assert.equal(irobotName("m613820"), "Braava jet m6");
  assert.equal(irobotName("roborock.vacuum.a72"), null);
  assert.equal(irobotName("n223"), null);
  assert.equal(brandOf("j755020"), "irobot");
  assert.equal(brandOf("277"), "dyson");
  const byModel = (model, platform) => autoSvg({ kind: "robot", rawName: "Robot", model, platform, dock: {} });
  assert.equal(byModel("r980020"), roombaSvg());
  assert.equal(byModel("i755020"), roombaSvg({ base: true }));
  assert.equal(byModel("s955840"), roombaSvg({ shape: "d", base: true }));
  assert.equal(byModel("j715020"), roombaSvg({ camera: true }));
  assert.equal(byModel("c755020"), roombaSvg({ camera: true, base: true, combo: true }));
  assert.equal(byModel("m611020"), roombaSvg({ shape: "square", white: true }));
  assert.equal(byModel(null, "roomba"), roombaSvg());
  // Braava jets: smaller than a Roomba, the 240 smaller still, all drawn in the Roomba's floor box.
  const height = (svg) => /data-box="([^"]+)"/.exec(svg)[1];
  assert.equal(height(roombaSvg({ shape: "square" })), height(roombaSvg()));
  assert.equal(autoSvg({ kind: "robot", rawName: "Braava 240", model: "Braava 240", platform: "braava_240_ble", dock: {} }), roombaSvg({ shape: "square", white: true, small: true }));
  assert.notEqual(roombaSvg({ shape: "square", small: true }), roombaSvg({ shape: "square" })); // no SKU reported: the integration still gives a Roomba
  assert.equal(autoSvg({ kind: "robot", rawName: "Robot", model: "m611020", dock: {} }, null, false), roombaSvg({ shape: "square" }));
  // Animations: side brush and dust, Braava mopping, Combo both, returning to and emptying at the Clean Base.
  assert.doesNotMatch(roombaSvg({ base: true }), /<style>/);
  assert.match(roombaSvg({ activity: "vacuum" }), /class="spin"/);
  assert.doesNotMatch(roombaSvg({ shape: "square", activity: "vacuum" }), /class="(spin|dust)/);
  assert.match(roombaSvg({ shape: "square", activity: "vacuum" }), /class="drop/);
  assert.match(roombaSvg({ combo: true, activity: "vacuum" }), /class="drop[\s\S]*|class="dust/);
  assert.match(roombaSvg({ base: true, activity: "returning" }), /class="home"/);
  assert.match(roombaSvg({ base: true, activity: "emptying" }), /class="evac/);
  // Every recognized SKU is an editor preset labelled iRobot.
  const labels = vc.MODEL_PRESETS.map((p) => p.label);
  assert.ok(labels.includes("iRobot Roomba j7+") && labels.includes("iRobot Braava jet m6") && labels.includes("iRobot Roomba Combo j9+"));
});

test("SwitchBot: the Bluetooth model or the Cloud device type gives the name, the brand and the picture", () => {
  const { brandOf, autoSvg, switchbotSvg, deviceTypeOf, MODEL_NAMES } = vc;
  assert.equal(MODEL_NAMES["k10+ pro vacuum"], "K10+ Pro");
  assert.equal(MODEL_NAMES["robot vacuum cleaner s10"], "S10");
  assert.equal(brandOf("K10+ Pro Combo Vacuum"), "switchbot");
  assert.equal(brandOf("Robot Vacuum Cleaner S1 Plus"), "switchbot");
  // The short Cloud types are SwitchBot only on a SwitchBot platform.
  assert.equal(brandOf("S20"), null);
  assert.equal(autoSvg({ kind: "robot", model: "S20", platform: "switchbot_cloud", dock: {} }), switchbotSvg({ roller: true, base: "station" }));
  const byModel = (model, platform = "switchbot") => autoSvg({ kind: "robot", model, platform, dock: {} });
  assert.equal(byModel("K10+ Vacuum"), switchbotSvg({ mini: true, base: "tower" }));
  assert.equal(byModel("Robot Vacuum Cleaner K10+ Pro Combo", "switchbot_cloud"), switchbotSvg({ mini: true, base: "tower", combo: true }));
  assert.equal(byModel("Robot Vacuum Cleaner S1", "switchbot_cloud"), switchbotSvg());
  assert.equal(byModel("Robot Vacuum Cleaner S1 Plus", "switchbot_cloud"), switchbotSvg({ base: "squat" }));
  assert.equal(byModel("S10 Vacuum"), switchbotSvg({ roller: true, base: "squat_water" }));
  assert.equal(byModel("S20 Vacuum"), switchbotSvg({ roller: true, base: "station" }));
  // An unknown model of the integration still gets a SwitchBot robot, drawn from its device name.
  assert.equal(autoSvg({ kind: "robot", rawName: "Robot", model: "WoNew", platform: "switchbot", dock: {} }), switchbotSvg());
  // Cleaning: out on the floor; the roller-mop models vacuum and mop, the others vacuum.
  assert.match(switchbotSvg({ mini: true, base: "tower", activity: "vacuum" }), /class="spin"/);
  // The roller turns only while the robot mops (SwitchBot Cloud starts a vacuum-only clean).
  assert.doesNotMatch(switchbotSvg({ roller: true, base: "squat", activity: "vacuum" }), /class="roll"/);
  assert.match(switchbotSvg({ roller: true, base: "squat", activity: "vacmop" }), /class="roll"[\s\S]*class="drop/);
  assert.match(switchbotSvg({ roller: true, activity: "mop" }), /class="roll"/);
  assert.doesNotMatch(switchbotSvg({ roller: true, activity: "mop" }), /class="spin"/);
  assert.doesNotMatch(switchbotSvg({ mini: true, activity: "mop" }), /class="roll"/);
  assert.match(switchbotSvg({ mini: true, base: "tower", activity: "returning" }), /class="home"/);
  assert.doesNotMatch(switchbotSvg({ base: "station" }), /<style>/);
  // A renamed robot keeps the picture of its model; a model id inherited from Object.prototype is no SwitchBot.
  assert.equal(autoSvg({ kind: "robot", rawName: "S10 study", model: "K10+ Vacuum", platform: "switchbot", dock: {} }), switchbotSvg({ mini: true, base: "tower" }));
  assert.equal(brandOf("constructor"), null);
  assert.doesNotMatch(switchbotSvg({ mini: true, base: "tower", activity: "washing" }), /<style>/);
  // The K10+ Pro "Combo" is a robot vacuum, the roller-mop S10 a mopping robot.
  assert.equal(deviceTypeOf({ kind: "robot", model: "K10+ Pro Combo Vacuum", platform: "switchbot", entities: {}, dock: {} }), "robot_vacuum");
  assert.equal(deviceTypeOf({ kind: "robot", model: "Robot Vacuum Cleaner S10", platform: "switchbot_cloud", entities: {}, dock: {} }), "robot_mop");
  // A renamed robot keeps its type; an unknown model falls back on the device name.
  assert.equal(deviceTypeOf({ kind: "robot", rawName: "S10 study", model: "K10+ Vacuum", platform: "switchbot", entities: {}, dock: {} }), "robot_vacuum");
  assert.equal(deviceTypeOf({ kind: "robot", rawName: "S20", model: "WoNew", platform: "switchbot", entities: {}, dock: {} }), "robot_mop");
  // The model list files the short Cloud types under SwitchBot, not Roborock.
  for (const id of ["k10+", "k10+ pro", "k20+ pro", "s20"]) assert.equal(vc.modelBrand(id), "switchbot", id);
  assert.equal(vc.modelBrand("roborock.vacuum.a70"), "roborock");
  assert.equal(MODEL_NAMES["robot vacuum cleaner k11 plus pro"], "K11+ Pro");
  assert.equal(MODEL_NAMES["robot vacuum cleaner k20 plus pro"], "K20+ Pro");
  assert.equal(byModel("Robot Vacuum Cleaner K11 Plus Pro", "switchbot_cloud"), switchbotSvg({ mini: true, base: "compact" }));
  assert.equal(byModel("K11+ Vacuum"), switchbotSvg({ mini: true, base: "compact" }));
  // The K20+ Pro carries its FusionPlatform; the black K11+ with `color: dark`, the other models stay white.
  assert.equal(byModel("K20 Vacuum"), switchbotSvg({ mini: true, base: "tower", platform: true }));
  assert.equal(vc.autoSvg({ kind: "robot", model: "K11+ Vacuum", platform: "switchbot", dock: {} }, null, false), switchbotSvg({ mini: true, base: "compact", dark: true }));
  assert.equal(vc.autoSvg({ kind: "robot", model: "K10+ Vacuum", platform: "switchbot", dock: {} }, null, false), switchbotSvg({ mini: true, base: "tower" }));
  // Every model has its own picture, but the K10+ / K10+ Pro and the K11+ / K11+ Pro (the same robots, more suction).
  const pics = new Map();
  for (const n of ["K10+", "K10+ Pro Combo", "K11+", "K20+ Pro", "S1", "S1 Plus", "S10", "S20", "S30"]) pics.set(vc.switchbotPicture(n), n);
  assert.equal(pics.size, 9);
  assert.equal(byModel("Robot Vacuum Cleaner S30", "switchbot_cloud"), switchbotSvg({ roller: true, base: "station_compact" }));
  assert.equal(deviceTypeOf({ kind: "robot", model: "Robot Vacuum Cleaner S30", platform: "switchbot_cloud", entities: {}, dock: {} }), "robot_mop");
  const labels = vc.MODEL_PRESETS.map((p) => p.label);
  for (const n of ["K10+", "K10+ Pro", "K10+ Pro Combo", "K11+", "K11+ Pro", "K20+ Pro", "S1", "S1 Plus", "S10", "S20", "S30"]) assert.ok(labels.includes(`SwitchBot ${n}`), n);
  assert.ok(!labels.some((l) => /^Roborock (K1|S[123]0\b|S1\b)/.test(l)), "no SwitchBot model under Roborock");
});

test("the README lists every recognized model (node scripts/models.mjs keeps it in sync)", async () => {
  const { readFileSync } = await import("node:fs");
  const readme = readFileSync(new URL("../README.md", import.meta.url), "utf8");
  const list = readme.slice(readme.indexOf("<!-- models:start -->"), readme.indexOf("<!-- models:end -->"));
  for (const id of Object.keys(vc.MODEL_NAMES)) assert.ok(list.includes(`\`${id}\``), `${id} missing from the README model list`);
});

test("every translation key is read somewhere in the code (no orphan key)", async () => {
  const { source: src } = await import("./source.mjs");
  // The code outside the STRINGS table: keys are always written as string literals there (also the
  // ones looked up through a variable, which come from tables of literals).
  const start = src.search(/\b(?:const|var) STRINGS = \{/);
  const end = src.indexOf("\n};", start);
  const code = src.slice(0, start) + src.slice(end);
  // Keys built from a prefix (`color_${v}` over ["auto", "white", "dark"]): prefix + quoted suffix.
  const prefixes = [...code.matchAll(/`(\w+_)\$\{/g)].map((m) => m[1]);
  // Keys looked up from an entity state by _fmt(state, "s_") are state values of the integrations: not checked.
  const statePrefixes = [...code.matchAll(/_fmt\([^,()]*, "(\w+_)"/g)].map((m) => m[1]);
  assert.ok(statePrefixes.includes("s_"));
  const read = (k) =>
    statePrefixes.some((p) => k.startsWith(p)) || code.includes(`"${k}"`) || prefixes.some((p) => k.startsWith(p) && code.includes(`"${k.slice(p.length)}"`));
  for (const k of Object.keys(vc.STRINGS.en)) assert.ok(read(k), `orphan translation key ${k}`);
});

test("deviceTypeOf: wet-dry vacuum, mopping robot, robot vacuum", () => {
  const { deviceTypeOf } = vc;
  assert.equal(deviceTypeOf({ kind: "wetdry", model: "roborock.wetdryvac.a56", entities: {} }), "wet_dry");
  assert.equal(deviceTypeOf({ kind: "robot", model: "roborock.vacuum.a15", entities: { mop_intensity: "select.x" } }), "robot_mop");
  assert.equal(deviceTypeOf({ kind: "robot", model: "roborock.vacuum.a15", entities: {}, dock: { mop_drying_status: "binary_sensor.x" } }), "robot_mop");
  assert.equal(deviceTypeOf({ kind: "robot", name: "Braava jet m6", entities: {}, dock: {} }), "robot_mop");
  assert.equal(deviceTypeOf({ kind: "robot", name: "Roomba i7+", entities: {}, dock: {} }), "robot_vacuum");
});

// A SwitchBot K11+ Pro over Matter, as Home Assistant 2026.11 exposes it (issue #27 of ha-notify-hub), next to a Matter
// light that must stay out.
const matterHass = () => ({
  devices: {
    rvc: { id: "rvc", name: "K11+ Pro", manufacturer: "SwitchBot", model: "K11+ pro", identifiers: [["matter", "x"]] },
    lamp: { id: "lamp", name: "Lamp", manufacturer: "Signify", model: "Hue", identifiers: [["matter", "y"]] },
  },
  entities: {
    "vacuum.k11": { entity_id: "vacuum.k11", platform: "matter", device_id: "rvc", translation_key: "vacuum" },
    "sensor.k11_state": { entity_id: "sensor.k11_state", platform: "matter", device_id: "rvc", translation_key: "operational_state" },
    "sensor.k11_error": { entity_id: "sensor.k11_error", platform: "matter", device_id: "rvc", translation_key: "operational_error" },
    "select.k11_mode": { entity_id: "select.k11_mode", platform: "matter", device_id: "rvc", translation_key: "clean_mode" },
    "button.k11_identify": { entity_id: "button.k11_identify", platform: "matter", device_id: "rvc" },
    "light.lamp": { entity_id: "light.lamp", platform: "matter", device_id: "lamp" },
  },
  states: {},
});

test("Matter: robot vacuums only, their keys mapped, the brand from the manufacturer", () => {
  const { devices: found } = vc.resolve(matterHass());
  assert.equal(found.length, 1);
  const [dev] = found;
  assert.equal(dev.kind, "robot");
  assert.equal(dev.vacuum, "vacuum.k11");
  assert.equal(dev.entities.status, "sensor.k11_state");
  assert.equal(dev.entities.vacuum_error, "sensor.k11_error");
  assert.equal(dev.entities.cleaning_mode, "select.k11_mode");
  assert.equal(vc.platformBrand(dev), "switchbot");
  assert.equal(vc.brandFor(dev).name, "SwitchBot");
  assert.equal(vc.autoSvg({ ...dev, dock: {} }), vc.switchbotPicture("K11+ Pro"));
  assert.equal(vc.deviceTypeOf(dev), "robot_vacuum");
  // An unknown manufacturer gets the Matter mark, not the Roborock logo.
  assert.equal(vc.brandFor({ platform: "matter", manufacturer: "Acme", model: "R1" }).name, "Matter");
  // A Dreame robot over Matter is drawn white, as with the Dreame Vacuum integration.
  assert.equal(vc.autoSvg({ kind: "robot", platform: "matter", manufacturer: "Dreame", model: "L10s", dock: {} }), vc.autoSvg({ kind: "robot", model: "L10s", dock: {} }, null, true));
  for (const [manufacturer, brand] of [["Roborock", "roborock"], ["Dreame Technology", "dreame"], ["ECOVACS", "ecovacs"], ["iRobot", "irobot"], ["Woan Technology (Shenzhen) Co., Ltd.", "switchbot"], ["Acme", "matter"]])
    assert.equal(vc.platformBrand({ platform: "matter", manufacturer }), brand);
});

test("Matter: operational states give the color and the animation", () => {
  assert.equal(vc.statusClass("running"), "active");
  assert.equal(vc.statusClass("seeking_charger"), "active");
  assert.equal(vc.statusClass("docked"), "ok");
  assert.equal(vc.activityOf("running", "Deep Clean"), "vacuum");
  assert.equal(vc.activityOf("seeking_charger"), "returning");
  assert.equal(vc.activityOf("stopped"), null);
});

test("Narwal: every model of the integration gets its own drawing, robot and station (#137)", () => {
  const { autoSvg, narwalSvg, narwalPicture, modelBrand, NARWAL_MODELS, MODEL_PRESETS } = vc;
  const byModel = (model, activity = null) => autoSvg({ kind: "robot", model, platform: "narwal", dock: {} }, activity);
  assert.equal(byModel("Flow (AX12)"), narwalSvg({ mop: "track", base: "flow" }));
  assert.equal(byModel("Flow 2"), narwalSvg({ mop: "track", base: "flow2" }));
  assert.equal(byModel("Freo Z10 Ultra"), narwalSvg({ base: "tall" }));
  assert.equal(byModel("Freo Z Ultra (CX7)"), narwalSvg({ base: "tall_dark" }));
  assert.equal(byModel("Freo Z10 Pro / Turbo"), narwalSvg({ base: "mid" }));
  assert.equal(byModel("Freo X10 Pro"), narwalSvg({ base: "low" }));
  assert.equal(byModel("JX"), narwalSvg({ base: "compact" }));
  assert.equal(byModel("Freo 20"), narwalSvg({ base: "round" }));
  assert.equal(byModel("Freo 20 Edge"), narwalSvg({ base: "round", edge: true }));
  // Nine distinct pictures, one per model of the integration.
  assert.equal(new Set(Object.keys(NARWAL_MODELS).map((m) => byModel(m))).size, 9);
  // An unknown model (« Unknown (key) ») is drawn from the device name, else as a Freo.
  assert.equal(autoSvg({ kind: "robot", rawName: "Flow upstairs", model: "Unknown (abc)", platform: "narwal", dock: {} }), narwalSvg({ mop: "track", base: "flow" }));
  assert.equal(autoSvg({ kind: "robot", rawName: "Robot", model: "Unknown", platform: "narwal", dock: {} }), narwalSvg({ base: "mid" }));
  // Mopping: the track rolls, the pads spin; vacuuming: the side brush spins, the mops stay still.
  assert.match(narwalPicture("Flow", "mop"), /class="roll"/);
  assert.match(narwalPicture("Freo 20", "mop"), /<g class="spin"><ellipse/);
  assert.doesNotMatch(narwalPicture("Flow", "vacuum"), /class="roll"/);
  // The station washes, dries or empties the bin; returning, the robot slides in.
  assert.match(narwalPicture("Flow 2", "washing"), /class="bub/);
  assert.match(narwalPicture("Freo Z Ultra", "drying"), /class="heat/);
  assert.match(narwalPicture("Freo Z10 Ultra", "emptying"), /class="evac/);
  assert.match(narwalPicture("JX", "returning"), /class="home"/);
  assert.doesNotMatch(narwalPicture("JX"), /<style>/);
  // The short model ids name Narwal only in the model list, never on another integration's robot.
  assert.equal(modelBrand("flow 2"), "narwal");
  assert.equal(vc.brandOf("Flow 2"), null);
  assert.ok(MODEL_PRESETS.some((p) => p.label === "Narwal Freo 20 Edge"));
});

test("Eufy: every model has its drawing: body, mop and station (#143)", () => {
  const { autoSvg, eufySvg, eufyLook, eufyModel, eufyPicture, modelBrand, deviceTypeOf, EUFY_MODELS, MODEL_PRESETS } = vc;
  const look = (name) => JSON.parse(JSON.stringify(eufyLook(name)));
  for (const [id, name] of Object.entries(EUFY_MODELS)) {
    assert.ok(eufyLook(name), name);
    assert.equal(modelBrand(id), "eufy");
    assert.equal(autoSvg({ kind: "robot", model: id, dock: {} }), eufySvg(eufyLook(name)), name);
    assert.doesNotMatch(eufyPicture(name), /NaN|undefined/);
    assert.ok(MODEL_PRESETS.some((p) => p.label === `Eufy ${name}`), name);
  }
  assert.deepEqual(look("RoboVac 11S"), { body: "glass", mop: null, base: null, ring: null });
  assert.deepEqual(look("RoboVac 30C MAX"), { body: "glass", mop: null, base: null, ring: "max" });
  assert.deepEqual(look("RoboVac G40 Hybrid+"), { body: "gyro", mop: "cloth", base: "tower", ring: null });
  assert.deepEqual(look("RoboVac L60 SES"), { body: "lidar", mop: null, base: "bin", ring: null });
  assert.deepEqual(look("RoboVac X8 Pro SES"), { body: "twin", mop: null, base: "tower", ring: null });
  assert.deepEqual(look("Auto-Empty C10"), { body: "flat", mop: null, base: "bin", ring: null });
  assert.deepEqual(look("X9 Pro"), { body: "lidar", mop: "pads", base: "wash", ring: null });
  assert.deepEqual(look("X10 Pro Omni"), { body: "lidar", mop: "pads", base: "omni_x10", ring: null });
  assert.deepEqual(look("Omni S1 Pro"), { body: "square", mop: "roller", base: "omni_s", ring: null });
  assert.equal(eufyLook("Kitchen robot"), null);
  // A full product code, a model of no table.
  assert.equal(eufyModel("T2352V11"), "t2352");
  assert.equal(eufyModel("T2080A"), "t2080a");
  assert.equal(eufyModel("T9999"), "T9999");
  assert.match(autoSvg({ kind: "robot", model: "T9999", platform: "robovac_mqtt", name: "New one", dock: {} }), /^<svg/);
  // The name of a robot of no table counts when it reads like a product, not once renamed.
  const unknown = (name) => ({ kind: "robot", model: "T9999", platform: "robovac_mqtt", name, entities: { mop_intensity: "x" }, dock: {} });
  assert.equal(autoSvg(unknown("eufy Omni C28")), eufyPicture("Omni C28"));
  assert.equal(autoSvg(unknown("Robot C3")), autoSvg(unknown("Upstairs")));
  assert.equal(deviceTypeOf(unknown("Robot C3")), "robot_mop", "what it reports");
  // Animations: what the robot and its station do; a robot without a mop only vacuums.
  assert.match(eufyPicture("Omni E25", "mop"), /class="roll"/);
  assert.match(eufyPicture("X10 Pro Omni", "vacmop"), /<g class="spin"><ellipse/);
  assert.doesNotMatch(eufyPicture("RoboVac L60", "vacmop"), /class="wet"/);
  assert.match(eufyPicture("Omni C28", "washing"), /class="bub/);
  assert.match(eufyPicture("X9 Pro", "drying"), /class="heat/);
  assert.match(eufyPicture("Auto-Empty C10", "emptying"), /class="evac/);
  assert.match(eufyPicture("Omni S2", "returning"), /class="home"/);
  assert.notEqual(eufyPicture("Omni E25", null, true), eufyPicture("Omni E25"));
  assert.equal(deviceTypeOf({ kind: "robot", model: "t2267", platform: "robovac_mqtt", entities: { mop_intensity: "x" }, dock: {} }), "robot_vacuum");
  assert.equal(deviceTypeOf({ kind: "robot", model: "t2353", platform: "robovac_mqtt", entities: {}, dock: {} }), "robot_mop");
});

test("Eufy: entities found by their name, else by the end of their id (#143)", () => {
  const key = (entity_id, name) => vc.eufyKey({ entity_id, name });
  assert.equal(key("vacuum.attic"), "_vacuum");
  assert.equal(key("sensor.attic_total_cleaning_time"), "total_cleaning_time");
  assert.equal(key("sensor.attic_cleaning_time"), "cleaning_time");
  assert.equal(key("sensor.attic_clean_water_level"), "dock:eufy_clean_level");
  assert.equal(key("sensor.attic_water_level"), "dock:eufy_clean_percent");
  assert.equal(key("select.attic_water_level"), "mop_intensity");
  assert.equal(key("sensor.brosse", "Rolling Brush Remaining"), "main_brush_time_left");
  assert.equal(key("button.attic_stop_dry_mop"), "dock:eufy_stop_drying_button");
  assert.equal(key("button.attic_dry_mop"), "dock:manual_drying_button");
  assert.equal(key("button.attic_start_cleaning"), null);
  assert.equal(key("camera.attic_camera"), null);
  assert.equal(key("camera.attic_map"), "map");
});
