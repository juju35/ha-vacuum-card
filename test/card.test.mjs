import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { NOW, devices, entities, states } from "../scripts/mock-states.mjs";
import { load } from "./load.mjs";

// A fresh sandbox per test: no custom element, overlay, window.Image or timer left by another test, so each test
// passes alone and in any order.
let vc;
beforeEach(() => {
  vc = load();
});

const makeHass = (st = states) => {
  const calls = [];
  return { calls, entities, devices, states: st, language: "en", callService: (...a) => calls.push(a) };
};

const newCard = (hass) => {
  const card = new vc.VacuumCard();
  card.setConfig({ device: "saros", show_map: "never" });
  card.hass = hass;
  return card;
};

// A click on an element of the card, as composedPath() would report it.
const click = (card, dataset, extra = []) => {
  const el = { dataset };
  card._onClick({ composedPath: () => [el, ...extra], stopPropagation() {} });
  return el;
};

test("an unrelated state change does not rebuild the card", () => {
  const hass = makeHass();
  const card = newCard(hass);
  let renders = 0;
  const render = card._render.bind(card);
  card._render = () => {
    renders++;
    return render();
  };
  card.hass = { ...hass, states: { ...states, "light.elsewhere": { entity_id: "light.elsewhere", state: "on", attributes: {} } } };
  assert.equal(renders, 0);
  const batt = "sensor.aspirateur_batterie";
  card.hass = { ...hass, states: { ...states, [batt]: { ...states[batt], state: "99" } } };
  assert.equal(renders, 1);
  assert.match(card.shadowRoot.innerHTML, />99<small>/);
});

test("a routine asks for confirmation in the card, Cancel does nothing", () => {
  const hass = makeHass();
  const card = newCard(hass);
  click(card, { action: "routine", entity: "button.routine", label: "Morning" });
  assert.equal(hass.calls.length, 0);
  assert.match(card.shadowRoot.innerHTML, /class="dialog-open"/);
  assert.match(card.shadowRoot.innerHTML, /Run routine Morning\?/);
  click(card, { action: "confirm_cancel" });
  assert.equal(hass.calls.length, 0);
  assert.doesNotMatch(card.shadowRoot.innerHTML, /dialog-open/);
});

test("confirming presses the button once", () => {
  const hass = makeHass();
  const card = newCard(hass);
  click(card, { action: "reset", entity: "button.aspirateur_reinitialiser_sensor", label: "Sensors" });
  // Clicks elsewhere in the card do nothing while the popup is open.
  click(card, { action: "stop", entity: "vacuum.aspirateur" });
  assert.equal(hass.calls.length, 0);
  click(card, { action: "confirm_ok" });
  assert.deepEqual(JSON.parse(JSON.stringify(hass.calls)), [["button", "press", { entity_id: "button.aspirateur_reinitialiser_sensor" }]]);
  assert.doesNotMatch(card.shadowRoot.innerHTML, /dialog-open/);
});

test("a click inside the more-info dialog keeps the sections unfolded", () => {
  const card = newCard(makeHass());
  card.connectedCallback();
  click(card, { action: "toggle_section", section: "stats" });
  assert.equal(card._toggled.size, 1);
  card._onOutside({ composedPath: () => [{ tagName: "DIV" }, { tagName: "HA-MORE-INFO-DIALOG" }] });
  assert.equal(card._toggled.size, 1);
  card._onOutside({ composedPath: () => [{ tagName: "DIV" }] });
  assert.equal(card._toggled.size, 0);
});

test("no rewrite under a press: the pending update is drawn on release, a click renders at once", async () => {
  const card = newCard(makeHass());
  card.connectedCallback();
  click(card, { action: "toggle_section", section: "stats" });
  const open = card.shadowRoot.innerHTML;
  card.shadowRoot.listeners.pointerdown({});
  card._outside.tap({ composedPath: () => [{ tagName: "DIV" }] });
  assert.equal(card.shadowRoot.innerHTML, open, "no rewrite under the pointer");
  card._onPressEnd();
  await new Promise((r) => setTimeout(r, 10));
  assert.notEqual(card.shadowRoot.innerHTML, open, "drawn once released");
  // A click during a press renders at once.
  card.shadowRoot.listeners.pointerdown({});
  const before = card.shadowRoot.innerHTML;
  click(card, { action: "toggle_section", section: "stats" });
  assert.notEqual(card.shadowRoot.innerHTML, before);
  assert.equal(card._pressing, false);
  card.disconnectedCallback();
});

test("folding: a tap elsewhere (pointer), not a press in the card released outside; leaving the page folds back", () => {
  const card = newCard(makeHass());
  card.connectedCallback();
  click(card, { action: "toggle_section", section: "stats" });
  // A slider pressed in the card and released outside of it: nothing folds.
  card._outside.tap({ composedPath: () => [card] });
  assert.equal(card._toggled.size, 1);
  // A tap on a spot that sends no click (iOS): the pointer alone folds it.
  card._outside.tap({ composedPath: () => [{ tagName: "DIV" }] });
  assert.equal(card._toggled.size, 0);
  // Left with a section unfolded and back: folded.
  click(card, { action: "toggle_section", section: "stats" });
  card.disconnectedCallback();
  card.connectedCallback();
  assert.equal(card._toggled.size, 0);
  card.disconnectedCallback();
});

test("a failed dock switch call drops the pending state and leaves no unhandled rejection", async () => {
  const rejections = [];
  const onRejection = (e) => rejections.push(e);
  process.on("unhandledRejection", onRejection);
  try {
    const hass = { ...makeHass(), callService: () => Promise.reject(new Error("read-only")) };
    const card = newCard(hass);
    const id = "switch.station_vidage_de_la_poussiere";
    click(card, { action: "dock_toggle", entity: id });
    assert.ok(card._pending[id], "requested state shown meanwhile");
    await new Promise((r) => setTimeout(r, 10));
    assert.equal(card._pending[id], undefined);
    assert.equal(card._isOn(id), false);
    assert.equal(rejections.length, 0);
    card.disconnectedCallback();
  } finally {
    process.off("unhandledRejection", onRejection);
  }
});

test("detaching the card clears the pending timer and closes the zoomed map", () => {
  const card = newCard(makeHass());
  let closed = 0;
  card._pendingTimer = setTimeout(() => assert.fail("timer still running"), 20);
  card._closeZoom = () => closed++;
  card.disconnectedCallback();
  assert.equal(closed, 1);
  return new Promise((r) => setTimeout(r, 40));
});

test("the relative time formatter is built once per language", () => {
  const hass = makeHass();
  const iso = new Date(NOW - 2 * 3600e3).toISOString();
  vc.ago(hass, {}, iso);
  const fmt = vc.RTF.en;
  assert.ok(fmt);
  vc.ago(hass, {}, iso);
  assert.equal(vc.RTF.en, fmt);
  vc.ago(hass, { language: "fr" }, iso);
  assert.ok(vc.RTF.fr && vc.RTF.fr !== fmt);
});

test("the relative last clean time moves on: the card re-checks it every minute while it is on the page", () => {
  const card = newCard(makeHass());
  const { intervals, Date: SDate } = vc.window;
  const before = intervals.size;
  card.connectedCallback();
  assert.equal(intervals.size, before + 1);
  assert.match(card.shadowRoot.innerHTML, /20 hours ago/);
  const now = SDate.now;
  try {
    // Two hours later, with no new hass from Home Assistant.
    const t0 = now();
    SDate.now = () => t0 + 2 * 3600e3;
    [...intervals.values()].at(-1)();
    assert.match(card.shadowRoot.innerHTML, /22 hours ago/);
    // Unchanged text: no rebuild.
    let renders = 0;
    const render = card._render.bind(card);
    card._render = () => {
      renders++;
      return render();
    };
    [...intervals.values()].at(-1)();
    assert.equal(renders, 0);
  } finally {
    SDate.now = now;
  }
  card.disconnectedCallback();
  assert.equal(intervals.size, before);
  // Reattached: one timer again, not two.
  card.connectedCallback();
  card.connectedCallback();
  assert.equal(intervals.size, before + 1);
  card.disconnectedCallback();
});

test("the full and mini cards share the room, error and picture blocks", () => {
  const err = "sensor.aspirateur_erreur";
  const hass = makeHass({ ...states, [err]: { ...states[err], state: "main_brush_jammed" } });
  const full = newCard(hass);
  const mini = new vc.VacuumMiniCard();
  mini.setConfig({ device: "saros" });
  mini.hass = hass;
  for (const html of [full.shadowRoot.innerHTML, mini.shadowRoot.innerHTML]) {
    assert.match(html, /class="line clickable" role="button" tabindex="0" data-entity="sensor\.aspirateur_piece_actuelle"/);
    assert.match(html, /class="alert-line crit clickable" role="button" tabindex="0" data-entity="sensor\.aspirateur_erreur"/);
    assert.match(html, /class="picture clickable" role="button" tabindex="0" aria-label="[^"]*" data-entity="vacuum\.aspirateur"><img data-img="/);
  }
});

test("Escape still closes the popup after a re-render took the focus away", () => {
  const hass = makeHass();
  const card = newCard(hass);
  click(card, { action: "routine", entity: "button.routine", label: "Morning" });
  // A device state changes while the popup is open: the card is rewritten and the focus falls back to <body>,
  // so the keydown only reaches the window.
  const batt = "sensor.aspirateur_batterie";
  card.hass = { ...hass, states: { ...states, [batt]: { ...states[batt], state: "42" } } };
  assert.match(card.shadowRoot.innerHTML, /dialog-open/);
  vc.window.fire("keydown", { key: "Escape", stopPropagation() {} });
  assert.doesNotMatch(card.shadowRoot.innerHTML, /dialog-open/);
  assert.equal(hass.calls.length, 0);
});

test("the second click of a double click on OK does not reach the card under the popup", () => {
  const hass = makeHass();
  const card = newCard(hass);
  const SDate = vc.window.Date;
  const t0 = SDate.now();
  click(card, { action: "routine", entity: "button.routine", label: "Morning" });
  click(card, { action: "confirm_ok" });
  // What lies under OK once the popup is gone: the battery (more-info) or an action button, clicked within the
  // guard (CONFIRM_GUARD_MS, 400 ms), whatever the machine's speed.
  SDate.now = () => t0 + 399;
  click(card, { entity: "sensor.aspirateur_batterie" });
  click(card, { action: "stop", entity: "vacuum.aspirateur" });
  assert.equal(hass.calls.length, 1);
  assert.equal((card.events || []).length, 0);
  SDate.now = () => t0 + 1000;
  click(card, { entity: "sensor.aspirateur_batterie" });
  assert.equal(card.events.length, 1, "clicks act again afterwards");
});

test("inlined pictures are not written into the HTML of every render", () => {
  const card = new vc.VacuumCard();
  card.setConfig({ device: "saros", show_map: "never", image: "data:image/png;base64,AAAA" });
  card.hass = makeHass();
  assert.doesNotMatch(card.shadowRoot.innerHTML, /data:image\/png/);
  assert.match(card.shadowRoot.innerHTML, /class="picture clickable" role="button" tabindex="0" aria-label="[^"]*" data-entity="vacuum\.aspirateur"><img data-img="\d+" alt="">/);
  card.setConfig({ device: "saros", show_map: "never", image: "/local/robot.png" });
  card.hass = makeHass();
  assert.match(card.shadowRoot.innerHTML, /<img src="\/local\/robot\.png" alt="">/);
});

test("a re-render keeps the popup focus without scrolling the page to the card", () => {
  const hass = makeHass();
  const card = newCard(hass);
  click(card, { action: "routine", entity: "button.routine", label: "Morning" });
  const focusCalls = [];
  card.shadowRoot.querySelector = (sel) => (sel === ".modal .primary" ? { focus: (opts) => focusCalls.push(opts) } : null);
  const batt = "sensor.aspirateur_batterie";
  card.hass = { ...hass, states: { ...states, [batt]: { ...states[batt], state: "41" } } };
  assert.equal(focusCalls.length, 1);
  assert.equal(focusCalls[0]?.preventScroll, true);
});

test("the popup closes when the card leaves the page, with nothing run", () => {
  const hass = makeHass();
  const card = newCard(hass);
  card.connectedCallback();
  click(card, { action: "routine", entity: "button.routine", label: "Morning" });
  assert.match(card.shadowRoot.innerHTML, /dialog-open/);
  card.disconnectedCallback();
  card.connectedCallback();
  assert.doesNotMatch(card.shadowRoot.innerHTML, /dialog-open/, "closed on the way back");
  vc.window.fire("keydown", { key: "Escape", stopPropagation() {} });
  assert.equal(hass.calls.length, 0);
  card.disconnectedCallback();
});

const newMini = (hass, config = {}) => {
  const mini = new vc.VacuumMiniCard();
  mini.setConfig({ device: "saros", show_map: "never", ...config });
  mini.hass = hass;
  mini.connectedCallback();
  return mini;
};

test("the mini card's detail button shows the full card, and back", () => {
  const hass = makeHass();
  const mini = newMini(hass);
  const full = newCard(hass);
  assert.match(mini.shadowRoot.innerHTML, /class="zoom" data-action="zoom" title="Show the full card"/);
  assert.doesNotMatch(mini.shadowRoot.innerHTML, /class="section-title/);
  let stopped = 0;
  mini._onClick({ composedPath: () => [{ dataset: { action: "zoom" } }], stopPropagation: () => stopped++, detail: 1 });
  assert.equal(stopped, 1, "the click does not reach the header");
  assert.equal(hass.calls.length, 0);
  const zoomed = mini.shadowRoot.innerHTML;
  assert.match(zoomed, /title="Back to the compact view"/);
  // Everything the full card shows, same markup, plus the button.
  assert.equal(zoomed.replace(/<button class="zoom"[\s\S]*?<\/button>/, ""), full.shadowRoot.innerHTML);
  assert.equal(mini.getCardSize(), full.getCardSize());
  assert.deepEqual({ ...mini.getGridOptions() }, { ...full.getGridOptions(), rows: "auto" });
  click(mini, { action: "zoom" });
  assert.match(mini.shadowRoot.innerHTML, /title="Show the full card"/);
  assert.doesNotMatch(mini.shadowRoot.innerHTML, /class="section-title/);
  assert.equal(mini.getCardSize(), 3);
  assert.deepEqual({ ...mini.getGridOptions() }, { columns: 6, min_columns: 6, rows: "auto" });
});

test("the detail button pressed from the keyboard keeps the focus without scrolling the page to the card", () => {
  const mini = newMini(makeHass());
  const focusCalls = [];
  const query = mini.shadowRoot.querySelector.bind(mini.shadowRoot);
  mini.shadowRoot.querySelector = (sel) => (sel === ".zoom" ? { focus: (opts) => focusCalls.push(opts) } : query(sel));
  // Enter or Space: a click with no click count.
  mini._onClick({ composedPath: () => [{ dataset: { action: "zoom" } }], stopPropagation() {}, detail: 0 });
  assert.equal(mini._zoomed, true);
  assert.equal(focusCalls.length, 1);
  assert.equal(focusCalls[0]?.preventScroll, true);
});

test("a click outside the mini card brings the compact view back, not one inside it or in a dialog", () => {
  const mini = newMini(makeHass());
  click(mini, { action: "zoom" });
  mini._onUnzoom({ composedPath: () => [{ tagName: "BUTTON" }, mini] });
  mini._onUnzoom({ composedPath: () => [{ tagName: "DIV" }, { tagName: "HA-MORE-INFO-DIALOG" }] });
  mini._onUnzoom({ composedPath: () => [{ tagName: "DIV" }, { tagName: "HA-DIALOG" }] });
  assert.equal(mini._zoomed, true);
  assert.match(mini.shadowRoot.innerHTML, /class="section-title/);
  mini._onUnzoom({ composedPath: () => [{ tagName: "DIV" }] });
  assert.equal(mini._zoomed, false);
  assert.doesNotMatch(mini.shadowRoot.innerHTML, /class="section-title/);
});

test("from the keyboard, the focus moves to the new detail button", () => {
  const mini = newMini(makeHass());
  const focused = [];
  mini.shadowRoot.querySelector = (sel) => (sel === ".zoom" ? { focus: () => focused.push(sel) } : null);
  mini._onClick({ composedPath: () => [{ dataset: { action: "zoom" } }], stopPropagation() {}, detail: 0 });
  assert.equal(focused.length, 1);
  mini._onClick({ composedPath: () => [{ dataset: { action: "zoom" } }], stopPropagation() {}, detail: 1 });
  assert.equal(focused.length, 1, "a mouse click leaves the focus alone");
});

test("zoom: false removes the detail button", () => {
  const mini = newMini(makeHass(), { zoom: false });
  assert.doesNotMatch(mini.shadowRoot.innerHTML, /class="zoom"/);
  const full = newCard(makeHass());
  assert.doesNotMatch(full.shadowRoot.innerHTML, /class="zoom"/);
});

test("Xiaomi Miio: only the vacuum is listed, its keys read like the Roborock ones", () => {
  const model = vc.resolve(makeHass());
  assert.ok(!model.devices.some((d) => d.id === "purifier"));
  const q5 = model.devices.find((d) => d.id === "q5");
  assert.equal(q5.platform, "xiaomi_miio");
  assert.equal(q5.kind, "robot");
  assert.equal(q5.vacuum, "vacuum.dustbusters");
  assert.equal(q5.entities.main_brush_time_left, "sensor.dustbusters_main_brush_remaining");
  assert.equal(q5.entities.sensor_time_left, "sensor.dustbusters_sensor_dirty_remaining");
  assert.equal(q5.entities.cleaning_time, "sensor.dustbusters_current_clean_duration");
  assert.equal(q5.entities.total_cleaning_count, "sensor.dustbusters_total_clean_count");
  assert.equal(q5.entities.reset_air_filter_consumable, "button.dustbusters_reset_filter");
});

test("Xiaomi Miio: the card shows the Xiaomi logo of a Mi robot, maintenance and statistics, Start cleans right away", () => {
  const hass = makeHass();
  const card = new vc.VacuumCard();
  card.setConfig({ device: "q5", show_map: "always", map_entity: "camera.dustbusters_map", collapsed: [] });
  card.hass = hass;
  const html = card.shadowRoot.innerHTML;
  assert.match(html, /title="Xiaomi"/); // Mi Robot Vacuum 1S, a Xiaomi model
  assert.match(html, /data-entity="sensor\.dustbusters_main_brush_remaining"/);
  assert.match(html, /data-entity="button\.dustbusters_reset_filter"/);
  assert.match(html, /1,182/);
  assert.match(html, /data-map="camera\.dustbusters_map"/);
  assert.doesNotMatch(html, /open_rooms/);
  assert.match(html, /data-action="start"/);
});

test("the Roborock integration keeps its logo and room selector", () => {
  const html = newCard(makeHass()).shadowRoot.innerHTML;
  assert.match(html, /title="Roborock"/);
  assert.match(html, /open_rooms/);
});

// Card rendered for one extra vacuum `vacuum.x` of `platform`, with the device `model`.
const logoOf = (platform, model) => {
  const ent = { ...entities, "vacuum.x": { entity_id: "vacuum.x", device_id: "x", platform, translation_key: null } };
  const dev = { ...devices, x: { id: "x", name: "Robot", model, identifiers: [[platform, "x"]] } };
  const st = { ...states, "vacuum.x": { entity_id: "vacuum.x", state: "docked", attributes: {} } };
  const card = new vc.VacuumCard();
  card.setConfig({ device: "x" });
  card.hass = { ...makeHass(st), entities: ent, devices: dev };
  return card.shadowRoot.innerHTML.match(/title="([^"]+)"><img/)?.[1];
};

test("the logo follows the brand of the model, else the integration", () => {
  assert.equal(logoOf("xiaomi_miio", "roborock.vacuum.a72"), "Roborock");
  assert.equal(logoOf("xiaomi_miio", "roborock.vacuum.m1s"), "Xiaomi");
  assert.equal(logoOf("roborock", "rockrobo.vacuum.v1"), "Xiaomi");
  assert.equal(logoOf("xiaomi_home", "xiaomi.vacuum.b108gl"), "Xiaomi");
  assert.equal(logoOf("xiaomi_miio", "dreame.vacuum.p2009"), "Dreame");
  assert.equal(logoOf("xiaomi_miio", "viomi.vacuum.v99"), "Xiaomi Mi Home");
  assert.equal(logoOf("xiaomi_home", "viomi.vacuum.v99"), "Xiaomi");
  assert.equal(logoOf("dreame_vacuum", "mova.vacuum.x1"), "Dreame");
  assert.equal(logoOf("roborock", "roborock.vacuum.zz99"), "Roborock");
});

test("the color option paints the F25 Ultra black", () => {
  const card = new vc.VacuumCard();
  card.setConfig({ device: "Roborock F25 Ultra", color: "dark" });
  card.hass = makeHass();
  const dev = vc.resolve(card._hass).devices.find((d) => d.id === "f25");
  assert.equal(card._picture(dev, card._status(dev)), `data:image/svg+xml,${encodeURIComponent(vc.wetdrySvg({ white: false }))}`);
});

test("a model id as image option draws that model, with the color option", () => {
  const card = new vc.VacuumCard();
  card.setConfig({ device: "saros", image: "roborock.wetdryvac.a56", color: "white" });
  card.hass = makeHass();
  const dev = vc.resolve(card._hass).devices.find((d) => d.id === "saros");
  assert.equal(card._picture(dev, null), `data:image/svg+xml,${encodeURIComponent(vc.wetdrySvg({ white: true }))}`);
});

test("Dreame Vacuum: vacuum discovered, keys mapped, Dreame logo, map camera; Xiaomi-sold model keeps the Xiaomi logo", () => {
  const ent = { ...entities };
  const st = { ...states };
  const add = (entity_id, translation_key, state, attributes = {}) => {
    ent[entity_id] = { entity_id, device_id: "dr", platform: "dreame_vacuum", translation_key };
    st[entity_id] = { entity_id, state, attributes };
  };
  add("vacuum.l10", null, "docked", { fan_speed: "standard" });
  add("sensor.l10_status", "status", "charging");
  add("sensor.l10_battery_level", "battery_level", "88", { device_class: "battery", unit_of_measurement: "%" });
  add("sensor.l10_error", "error", "no_error");
  add("sensor.l10_main_brush_time_left", "main_brush_time_left", "120", { unit_of_measurement: "h" });
  add("sensor.l10_sensor_dirty_time_left", "sensor_dirty_time_left", "12", { unit_of_measurement: "h" });
  add("button.l10_reset_filter", "reset_filter", "unknown");
  add("sensor.l10_cleaning_count", "cleaning_count", "42");
  add("camera.l10_map", "map", "idle", { entity_picture: "/api/camera_proxy/camera.l10_map" });
  const devs = { ...devices, dr: { id: "dr", name: "Dreame L10", model: "dreame.vacuum.p2029", identifiers: [["dreame_vacuum", "dr"]] } };
  const hass = { ...makeHass(st), entities: ent, devices: devs };
  const dev = vc.resolve(hass).devices.find((d) => d.id === "dr");
  assert.equal(dev.vacuum, "vacuum.l10");
  assert.equal(dev.entities.sensor_time_left, "sensor.l10_sensor_dirty_time_left");
  assert.equal(dev.entities.reset_air_filter_consumable, "button.l10_reset_filter");
  assert.equal(dev.entities.total_cleaning_count, "sensor.l10_cleaning_count");
  assert.equal(dev.entities.battery, "sensor.l10_battery_level");
  const card = new vc.VacuumCard();
  card.setConfig({ device: "dr", show_map: "always" });
  card.hass = hass;
  const html = card.shadowRoot.innerHTML;
  assert.match(html, /title="Dreame"/);
  assert.match(html, /data-map="camera\.l10_map"/);
  assert.doesNotMatch(html, /class="alert-line/); // "no_error" is no error
  devs.dr = { ...devs.dr, model: "dreame.vacuum.p2114a" }; // Mi Robot Vacuum X10+
  const card2 = new vc.VacuumCard();
  card2.setConfig({ device: "dr" });
  card2.hass = { ...hass, devices: { ...devs } };
  assert.match(card2.shadowRoot.innerHTML, /title="Xiaomi"/);
});

test("Dreame Vacuum: station entities of the robot fill the Station section, its buttons are pressed", () => {
  const ent = { ...entities };
  const st = { ...states };
  const add = (entity_id, translation_key, state, attributes = {}) => {
    ent[entity_id] = { entity_id, device_id: "x50", platform: "dreame_vacuum", translation_key };
    st[entity_id] = { entity_id, state, attributes };
  };
  add("vacuum.x50", null, "docked");
  add("sensor.x50_self_wash_base_status", "self_wash_base_status", "drying");
  add("sensor.x50_drying_progress", "drying_progress", "40", { unit_of_measurement: "%" });
  add("sensor.x50_auto_empty_status", "auto_empty_status", "idle");
  add("sensor.x50_clean_water_tank_status", "clean_water_tank_status", "installed");
  add("sensor.x50_dirty_water_tank_status", "dirty_water_tank_status", "not_installed_or_full");
  add("sensor.x50_dust_bag_status", "dust_bag_status", "installed");
  add("sensor.x50_detergent_status", "detergent_status", "disabled");
  add("switch.x50_self_clean", "self_clean", "on");
  add("button.x50_self_clean", "self_clean", "unknown");
  add("button.x50_start_auto_empty", "start_auto_empty", "unknown");
  const devs = { ...devices, x50: { id: "x50", name: "Living room robot", model: "dreame.vacuum.r2532", identifiers: [["dreame_vacuum", "x50"]] } };
  const hass = { ...makeHass(st), entities: ent, devices: devs };
  const dev = vc.resolve(hass).devices.find((d) => d.id === "x50");
  assert.equal(dev.dock.self_wash_base_status, "sensor.x50_self_wash_base_status");
  assert.equal(dev.dock.self_clean_button, "button.x50_self_clean");
  assert.equal(dev.entities.self_clean, "switch.x50_self_clean"); // the switch stays a setting of the robot
  assert.equal(dev.entities.self_wash_base_status, undefined);
  const card = new vc.VacuumCard();
  card.setConfig({ device: "x50", collapsed: [], show_map: "never" });
  card.hass = hass;
  const html = card.shadowRoot.innerHTML;
  assert.match(html, /data-entity="sensor\.x50_dirty_water_tank_status"/);
  assert.match(html, /data-entity="sensor\.x50_drying_progress"[\s\S]*?40 %/);
  assert.doesNotMatch(html, /sensor\.x50_detergent_status/); // detergent disabled: no tile
  assert.equal(card._dockProblem(dev), true); // dirty water tank full
  assert.equal(card._picture(dev, { state: "docked" }), `data:image/svg+xml,${encodeURIComponent(vc.autoSvg(dev, "drying"))}`);
  click(card, { action: "dock_press", entity: "button.x50_start_auto_empty" });
  assert.equal(JSON.stringify(hass.calls.at(-1).slice(0, 3)), JSON.stringify(["button", "press", { entity_id: "button.x50_start_auto_empty" }]));
});

test("Dreame Vacuum: discovers a vacuum with the dreame_vacuum translation key", () => {
  const vacuum = "vacuum.etage";
  const hass = {
    ...makeHass(),
    entities: { ...entities, [vacuum]: { ...entities[vacuum], translation_key: "dreame_vacuum" } },
  };
  const dev = vc.resolve(hass).devices.find((d) => d.id === "l10");
  assert.ok(dev, "the Dreame device is discovered");
  assert.equal(dev.vacuum, vacuum);
  assert.equal(dev.kind, "robot");

  for (const Card of [vc.VacuumCard, vc.VacuumMiniCard]) {
    const card = new Card();
    card.setConfig({ device: "l10", show_map: "never" });
    card.hass = hass;
    assert.match(card.shadowRoot.innerHTML, /title="Dreame"/);
    assert.match(card.shadowRoot.innerHTML, /data-action="start"/);
  }
});

test("vacuum-card is the card; roborock-card and robot-vacuum-card stay as aliases", () => {
  const get = (t) => vc.window.customElements.get(t);
  assert.ok(get("vacuum-card") === vc.VacuumCard && get("vacuum-mini-card") === vc.VacuumMiniCard);
  for (const t of ["roborock-card", "robot-vacuum-card"]) {
    const card = new (get(t))();
    card.setConfig({ device: "saros", show_map: "never" });
    card.hass = makeHass();
    assert.ok(card instanceof vc.VacuumCard, t);
    assert.match(card.shadowRoot.innerHTML, /title="Roborock"/);
  }
  for (const t of ["roborock-mini-card", "robot-vacuum-mini-card"]) assert.ok(new (get(t))() instanceof vc.VacuumMiniCard, t);
  assert.equal(vc.window.customCards.map((c) => c.type).join(), "vacuum-card,vacuum-mini-card,vacuum-overview-card");
  assert.ok(get("vacuum-card-editor") && get("vacuum-mini-card-editor"));
});

test("the editor rebuilds its schema only when the language, the registries or the map size change", () => {
  const probes = [];
  vc.window.Image = class {
    constructor() {
      probes.push(this);
    }
  };
  const editor = new (vc.window.customElements.get("vacuum-card-editor"))();
  editor.setConfig({ device: "saros", map_entity: "camera.dustbusters_map" });
  let hass = makeHass();
  editor.hass = hass;
  let builds = 0;
  let schema = editor._form.schema;
  Object.defineProperty(editor._form, "schema", {
    get: () => schema,
    set(v) {
      builds++;
      schema = v;
    },
  });
  // A state change elsewhere in the instance: new hass, same registries.
  const tick = () => {
    hass = { ...hass, states: { ...hass.states } };
    editor.hass = hass;
  };
  tick();
  editor.setConfig({ device: "saros", map_entity: "camera.dustbusters_map", show_dock: false });
  assert.equal(builds, 0);
  // The map picture's size is known: one rebuild (crop help), none on the next updates.
  probes.at(-1).naturalWidth = 800;
  probes.at(-1).naturalHeight = 600;
  probes.at(-1).onload();
  assert.equal(builds, 1);
  tick();
  assert.equal(builds, 1);
  editor.setConfig({ device: "saros", map_entity: "camera.dustbusters_map", language: "fr" });
  assert.equal(builds, 2);
  hass = { ...hass, entities: { ...hass.entities } };
  editor.hass = hass;
  assert.equal(builds, 3);
});

test("the editor offers every translated language, under its own name", () => {
  for (const tag of ["vacuum-card-editor", "vacuum-mini-card-editor"]) {
    const editor = new (vc.window.customElements.get(tag))();
    editor.setConfig({ device: "saros" });
    editor._hass = makeHass();
    const field = editor._schema().find((f) => f.name === "language");
    const options = field.selector.select.options;
    // Array.from: the options come from the sandbox realm.
    assert.deepEqual(Array.from(options, (o) => o.value), ["", ...Object.keys(vc.STRINGS)], tag);
    const labels = Object.fromEntries(Array.from(options, (o) => [o.value, o.label]));
    assert.equal(labels.it, "Italiano");
    assert.equal(labels.nl, "Nederlands");
    assert.equal(labels.pt, "Português (Portugal)");
    assert.equal(labels.pl, "Polski");
    assert.equal(labels.ro, "Română");
    assert.equal(labels.da, "Dansk");
    assert.equal(labels.sv, "Svenska");
    assert.equal(labels.bg, "Български");
    assert.equal(labels.ru, "Русский");
    assert.equal(labels.uk, "Українська");
    assert.equal(labels.hu, "Magyar");
    assert.equal(labels.sk, "Slovenčina");
    assert.equal(labels.cs, "Čeština");
    assert.equal(labels.sl, "Slovenščina");
    assert.equal(labels.lv, "Latviešu");
    assert.equal(labels.el, "Ελληνικά");
  }
});

test("the accent color of the buttons follows the brand", () => {
  const accent = (device, Card = vc.VacuumCard, darkMode = false) => {
    const card = new Card();
    card.setConfig({ device });
    card.hass = { ...makeHass(), themes: { darkMode } };
    return card.shadowRoot.innerHTML.match(/:host \{ --vc-accent: (#[0-9a-f]+); \}/)?.[1];
  };
  // [light theme, dark theme]: darker shades on a light card, the logo colors on a dark one.
  assert.equal(accent("saros"), "#ea0029"); // Roborock
  assert.equal(accent("saros", vc.VacuumCard, true), "#ea0029");
  assert.equal(accent("q5"), "#c24c00"); // Mi Robot Vacuum 1S: Xiaomi
  assert.equal(accent("q5", vc.VacuumCard, true), "#ff6900");
  assert.equal(accent("l10"), "#8a6a3c"); // L10s Ultra: Dreame
  assert.equal(accent("l10", vc.VacuumMiniCard, true), "#c9a46e");
});

test("Ecovacs: keys mapped, percentage consumables with reset, error code 0 is no error, Ecovacs logo", () => {
  const hass = makeHass();
  const dev = vc.resolve(hass).devices.find((d) => d.id === "x1");
  assert.equal(dev.vacuum, "vacuum.studio");
  assert.equal(dev.entities.main_brush_life, "sensor.studio_brosse");
  assert.equal(dev.entities.reset_mop_consumable, "button.studio_reset_round_mop");
  assert.equal(dev.entities.total_cleaning_count, "sensor.studio_nombre");
  const card = new vc.VacuumCard();
  card.setConfig({ device: "x1", collapsed: [] });
  card.hass = hass;
  const html = card.shadowRoot.innerHTML;
  assert.match(html, /title="Ecovacs"/);
  assert.match(html, /data-entity="button\.studio_reset_round_mop"/);
  assert.match(html, />38 %</);
  assert.doesNotMatch(html, /class="alert-line/);
  card.hass = { ...hass, states: { ...states, "sensor.studio_erreur": { ...states["sensor.studio_erreur"], state: "102", attributes: { description: "HostHang: Robot is stuck" } } } };
  assert.match(card.shadowRoot.innerHTML, /Robot is stuck/);
});

test("Dyson: vacuum only, battery from its attribute, Dyson logo", () => {
  const card = new vc.VacuumMiniCard();
  card.setConfig({ device: "visnav" });
  card.hass = makeHass();
  const html = card.shadowRoot.innerHTML;
  assert.match(html, /title="Dyson"/);
  assert.match(html, /100 %|>100</);
  assert.equal(vc.brandOf("277"), "dyson");
  assert.equal(vc.brandOf("DEEBOT X1 OMNI"), "ecovacs");
});

test("Ecovacs: the station state animates the picture (mops washed / dried)", () => {
  const card = new vc.VacuumCard();
  card.setConfig({ device: "x1" });
  const pic = (state) => {
    card.hass = makeHass({ ...states, "sensor.studio_station": { ...states["sensor.studio_station"], state } });
    const dev = vc.resolve(card._hass).devices.find((d) => d.id === "x1");
    return decodeURIComponent(card._picture(dev, card._status(dev)));
  };
  assert.match(pic("washing_mop"), /class="bub/);
  assert.match(pic("drying_mop"), /class="heat/);
  assert.doesNotMatch(pic("idle"), /class="(bub|heat)/);
});

test("only vacuums are listed: a Roborock Zeo washing machine is skipped", () => {
  const ent = { ...entities, "sensor.zeo_etat": { entity_id: "sensor.zeo_etat", device_id: "zeo", platform: "roborock", translation_key: "zeo_state" } };
  const dev = { ...devices, zeo: { id: "zeo", name: "Roborock Zeo One", model: "roborock.wm.a102", identifiers: [["roborock", "zeo"]] } };
  const ids = vc.resolve({ ...makeHass(), entities: ent, devices: dev }).devices.map((d) => d.id);
  assert.ok(!ids.includes("zeo"));
  assert.ok(ids.includes("f25") && ids.includes("saros"));
});

test("a change of the map_entity camera (outside the device) re-renders the card", () => {
  const hass = makeHass();
  const card = new vc.VacuumCard();
  card.setConfig({ device: "saros", show_map: "always", map_entity: "camera.dustbusters_map" });
  card.hass = hass;
  let renders = 0;
  const render = card._render.bind(card);
  card._render = () => {
    renders++;
    return render();
  };
  const cam = "camera.dustbusters_map";
  const st = states[cam];
  card.hass = { ...hass, states: { ...states, [cam]: { ...st, attributes: { ...st.attributes, entity_picture: "/api/camera_proxy/camera.dustbusters_map?token=new" } } } };
  assert.equal(renders, 1);
});

// A card whose shadow root parses the map <img> of each rewrite, and pictures loaded aside (new Image()) whose decoding
// the test settles by hand.
const CAM = "camera.dustbusters_map";
const mapCard = (config = {}) => {
  const fakeImg = (attrs = {}) => ({
    dataset: { map: CAM },
    style: { cssText: attrs.style || "" },
    alt: attrs.alt,
    listeners: {},
    attrs: attrs.src ? { src: attrs.src } : {},
    getAttribute(k) {
      return this.attrs[k] ?? null;
    },
    hasAttribute(k) {
      return k in this.attrs;
    },
    setAttribute(k, v) {
      this.attrs[k] = v;
    },
    addEventListener(type, fn) {
      this.listeners[type] = fn;
    },
    replaceWith(other) {
      m.nodes = [other];
    },
  });
  const m = { nodes: [], rewrites: 0, decoding: [] };
  vc.window.Image = class {
    set src(url) {
      this.url = url;
    }
    getAttribute() {
      return this.url;
    }
    decode() {
      return new Promise((resolve, reject) => m.decoding.push({ resolve, reject }));
    }
  };
  const card = new vc.VacuumCard();
  m.card = card;
  const root = card.shadowRoot;
  Object.defineProperty(root, "innerHTML", {
    set(html) {
      m.rewrites++;
      const tag = html.match(/<img [^>]*data-map="[^>]*>/)?.[0];
      const attr = (name) => tag?.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1];
      m.nodes = tag ? [fakeImg({ src: attr("src"), alt: attr("alt"), style: attr("style") })] : [];
    },
  });
  root.querySelectorAll = (sel) => (sel === "img[data-map]" ? m.nodes : []);
  card.setConfig({ device: "saros", show_map: "always", map_entity: CAM, ...config });
  m.hass = makeHass();
  card.hass = m.hass;
  m.frame = (url, extra = {}) => {
    const st = m.hass.states[CAM];
    m.hass = { ...m.hass, ...extra, states: { ...m.hass.states, [CAM]: { ...st, attributes: { ...st.attributes, entity_picture: url } } } };
    card.hass = m.hass;
  };
  return m;
};
const settled = () => new Promise((resolve) => setTimeout(resolve));

test("a new map frame does not rewrite the card, and the <img> keeps its picture until the next one is decoded", async () => {
  const m = mapCard();
  const img = m.nodes[0];
  const first = states[CAM].attributes.entity_picture;
  assert.equal(img.getAttribute("src"), first, "the first picture goes straight to the <img>");
  m.frame("/map?v=2");
  assert.equal(m.rewrites, 1);
  assert.equal(img.getAttribute("src"), first);
  m.frame("/map?v=2");
  assert.equal(m.decoding.length, 1, "a frame already loading is not loaded twice");
  m.decoding[0].resolve();
  await settled();
  assert.equal(m.nodes[0], img);
  assert.equal(img.getAttribute("src"), "/map?v=2");
});

test("a render while a map frame is loading moves the same <img>, which still has its picture", async () => {
  const m = mapCard();
  const img = m.nodes[0];
  const first = img.getAttribute("src");
  m.frame("/map?v=2", { language: "fr" });
  assert.equal(m.rewrites, 2);
  assert.equal(m.nodes[0], img, "same node");
  assert.equal(img.alt, vc.STRINGS.fr.map, "its attributes follow the render");
  assert.equal(img.getAttribute("src"), first, "not touched while loading");
  m.decoding[0].resolve();
  await settled();
  assert.equal(img.getAttribute("src"), "/map?v=2");
});

test("slow link: a map frame still loading is shown once decoded, then only the latest one is loaded", async () => {
  const m = mapCard();
  const img = m.nodes[0];
  const first = img.getAttribute("src");
  for (const v of [2, 3, 4]) m.frame(`/map?v=${v}`);
  assert.equal(m.decoding.length, 1, "one frame loaded at a time");
  assert.equal(img.getAttribute("src"), first);
  m.decoding[0].resolve();
  await settled();
  assert.equal(img.getAttribute("src"), "/map?v=2");
  assert.equal(m.decoding.length, 2, "v=3 is skipped");
  m.decoding[1].resolve();
  await settled();
  assert.equal(img.getAttribute("src"), "/map?v=4");
  assert.equal(m.decoding.length, 2, "nothing more to load");
});

test("a failed map frame leaves the picture shown, is not asked again, and does not hold back the next one", async () => {
  const m = mapCard();
  const img = m.nodes[0];
  const first = img.getAttribute("src");
  m.frame("/map?v=2");
  m.decoding[0].reject(new Error("broken"));
  await settled();
  m.frame("/map?v=2");
  assert.equal(img.getAttribute("src"), first);
  assert.equal(m.decoding.length, 1, "v=2 is not asked again");
  m.frame("/map?v=3");
  m.frame("/map?v=4");
  m.decoding[1].reject(new Error("broken"));
  await settled();
  assert.equal(m.decoding.length, 3, "the latest frame is loaded right after the failure");
  m.decoding[2].resolve();
  await settled();
  assert.equal(img.getAttribute("src"), "/map?v=4");
});

test("a map frame that never ends loading gives way to the next one after a while", async () => {
  const { now } = vc.window.Date;
  try {
    const m = mapCard();
    const img = m.nodes[0];
    m.frame("/map?v=2");
    vc.window.Date.now = () => now() + 14000;
    m.frame("/map?v=3");
    assert.equal(m.decoding.length, 1);
    vc.window.Date.now = () => now() + 16000;
    m.frame("/map?v=4");
    assert.equal(m.decoding.length, 2);
    m.decoding[1].resolve();
    await settled();
    assert.equal(img.getAttribute("src"), "/map?v=4");
    m.decoding[0].resolve();
    await settled();
    assert.equal(img.getAttribute("src"), "/map?v=4", "the late one does not come back over it");
  } finally {
    vc.window.Date.now = now;
  }
});

test("Narwal: a new frame of the map camera is loaded in the card though its picture keeps its URL", async () => {
  const m = mapCard();
  const url = "/api/camera_proxy/camera.dustbusters_map?token=1";
  const frame = (n) => {
    const st = m.hass.states[CAM];
    m.hass = { ...m.hass, states: { ...m.hass.states, [CAM]: { ...st, attributes: { ...st.attributes, entity_picture: url, render_count: n } } } };
    m.card.hass = m.hass;
  };
  for (const n of [0, 1]) {
    frame(n);
    m.decoding[n].resolve();
    await settled();
    assert.equal(m.nodes[0].getAttribute("src"), `${url}&frame=${n}`);
  }
  frame(1);
  assert.equal(m.decoding.length, 2, "the same frame is not loaded twice");
});

test("no map frame is loaded while the card is off-screen; the latest one is once it is back in view", async () => {
  let observer;
  vc.window.IntersectionObserver = class {
    constructor(cb) {
      observer = this;
      this.cb = cb;
    }
    observe(el) {
      this.target = el;
    }
    disconnect() {
      this.target = null;
    }
  };
  try {
    const m = mapCard();
    const img = m.nodes[0];
    const first = img.getAttribute("src");
    m.card.connectedCallback();
    assert.equal(observer.target, m.card);
    observer.cb([{ isIntersecting: false }]);
    m.frame("/map?v=2");
    m.frame("/map?v=3");
    assert.equal(m.decoding.length, 0, "nothing loaded off-screen");
    assert.equal(img.getAttribute("src"), first);
    observer.cb([{ isIntersecting: true }]);
    assert.equal(m.decoding.length, 1, "only the latest frame is loaded");
    m.decoding[0].resolve();
    await settled();
    assert.equal(img.getAttribute("src"), "/map?v=3");
    m.card.disconnectedCallback();
    assert.equal(observer.target, null, "the observer is released");
  } finally {
    delete vc.window.IntersectionObserver;
  }
});

test("no map frame is loaded while the tab is hidden; the latest one is when it shows again", async () => {
  const listeners = {};
  const { addEventListener, removeEventListener } = vc.document;
  vc.document.addEventListener = (type, fn) => {
    listeners[type] = fn;
  };
  vc.document.removeEventListener = (type, fn) => {
    if (listeners[type] === fn) delete listeners[type];
  };
  try {
    const m = mapCard();
    const img = m.nodes[0];
    m.card.connectedCallback();
    vc.document.hidden = true;
    m.frame("/map?v=2");
    assert.equal(m.decoding.length, 0, "nothing loaded in a hidden tab");
    vc.document.hidden = false;
    listeners.visibilitychange();
    assert.equal(m.decoding.length, 1);
    m.decoding[0].resolve();
    await settled();
    assert.equal(img.getAttribute("src"), "/map?v=2");
    m.card.disconnectedCallback();
    assert.equal(listeners.visibilitychange, undefined, "the listener is removed");
  } finally {
    Object.assign(vc.document, { addEventListener, removeEventListener });
    delete vc.document.hidden;
  }
});

test("the crop applies to the kept map <img> once its size is known", async () => {
  const m = mapCard({ crop: { top: 10 } });
  const img = m.nodes[0];
  m.card.isConnected = true;
  assert.equal(img.style.cssText, "", "uncropped until the size is known");
  img.naturalWidth = 200;
  img.naturalHeight = 100;
  img.listeners.load({ target: img });
  await settled();
  assert.equal(m.nodes[0], img);
  assert.match(img.style.cssText, /margin-top:-5\.0000%/);
});

test("a dock section unfolded by hand stays unfolded when a dock problem appears", () => {
  const card = newCard(makeHass());
  let problem = false;
  card._dockProblem = () => problem;
  assert.equal(card._isCollapsed("dock"), true);
  click(card, { action: "toggle_section", section: "dock" });
  assert.equal(card._isCollapsed("dock"), false);
  problem = true;
  assert.equal(card._isCollapsed("dock"), false);
  problem = false;
  assert.equal(card._isCollapsed("dock"), false);
  click(card, { action: "toggle_section", section: "dock" });
  assert.equal(card._isCollapsed("dock"), true);
});

test("the mini card draws no empty room band when the room list belongs to another vacuum", () => {
  const card = new vc.VacuumMiniCard();
  card.setConfig({ device: "saros" });
  card._rooms = { entity: "vacuum.elsewhere", list: [], selected: [] };
  card.hass = makeHass();
  assert.doesNotMatch(card.shadowRoot.innerHTML, /class="rooms-wrap"/);
});

// A click on the enlarged map as the browser delivers it: the document capture listeners first (the cards' outside
// click handlers), then the overlay's own listener, which closes it.
const MAP_ID = "camera.dustbusters_map";
const clickZoomedMap = (...captureListeners) => {
  const overlay = vc.document.body.children.at(-1);
  const box = overlay.children[0];
  const ev = { composedPath: () => [box.children[0], box, overlay, vc.document.body] };
  for (const fn of captureListeners) fn(ev);
  overlay.listeners.click(ev);
};

test("closing the enlarged map by a click keeps the unfolded sections of the full card", () => {
  const card = newCard(makeHass());
  card.connectedCallback();
  click(card, { action: "toggle_section", section: "stats" });
  card._zoomMap(MAP_ID);
  assert.equal(vc.document.body.children.length, 1);
  clickZoomedMap(card._onOutside);
  assert.equal(vc.document.body.children.length, 0, "the map is closed");
  assert.equal(card._toggled.size, 1, "the section stays unfolded");
  // Once the map is closed, a click elsewhere on the page folds the sections again.
  card._onOutside({ composedPath: () => [{ tagName: "DIV" }] });
  assert.equal(card._toggled.size, 0);
  card.disconnectedCallback();
});

test("closing the enlarged map by a click leaves the mini card in its detailed view", () => {
  const mini = newMini(makeHass());
  click(mini, { action: "zoom" });
  mini._zoomMap(MAP_ID);
  clickZoomedMap(mini._onOutside, mini._onUnzoom);
  assert.equal(vc.document.body.children.length, 0);
  assert.equal(mini._zoomed, true);
  assert.match(mini.shadowRoot.innerHTML, /class="section-title/);
  mini.disconnectedCallback();
});

test("a map closed with Escape or detached with the card no longer counts as part of the card", () => {
  const mini = newMini(makeHass());
  click(mini, { action: "zoom" });
  mini._zoomMap(MAP_ID);
  // Opening it again replaces the overlay: only the new one is on the page and recognised.
  mini._zoomMap(MAP_ID);
  assert.equal(vc.document.body.children.length, 1);
  const overlay = vc.document.body.children[0];
  vc.window.fire("keydown", { key: "Escape" });
  assert.equal(vc.document.body.children.length, 0);
  assert.equal(mini._zoomOverlay ?? null, null);
  // A stale path through the removed overlay is an outside click again.
  mini._onUnzoom({ composedPath: () => [overlay, vc.document.body] });
  assert.equal(mini._zoomed, false);
  click(mini, { action: "zoom" });
  mini._zoomMap(MAP_ID);
  mini.disconnectedCallback();
  assert.equal(vc.document.body.children.length, 0);
  assert.equal(mini._zoomOverlay ?? null, null);
});

test("SwitchBot: Bluetooth and Cloud vacuums found, battery by device class, SwitchBot logo and red buttons", () => {
  const hass = makeHass();
  const { devices } = vc.resolve(hass);
  const k10 = devices.find((d) => d.id === "k10");
  assert.equal(k10.vacuum, "vacuum.bureau");
  assert.equal(k10.platform, "switchbot");
  const s10 = devices.find((d) => d.id === "s10");
  assert.equal(s10.vacuum, "vacuum.salon_s10");
  assert.equal(s10.platform, "switchbot_cloud");
  const card = new vc.VacuumCard();
  card.setConfig({ device: "Study robot", collapsed: [] });
  card.hass = { ...hass, themes: { darkMode: false } };
  const html = card.shadowRoot.innerHTML;
  assert.match(html, /title="SwitchBot"/);
  assert.match(html, /--vc-accent: #b8292b/);
  assert.match(html, />100<small>/);
  assert.doesNotMatch(html, /data-action="pause"/); // the Bluetooth integration has no pause
  card.hass = { ...hass, themes: { darkMode: true } };
  assert.match(card.shadowRoot.innerHTML, /--vc-accent: #e5484d/);
});

test("the card without a device keeps the first robot by name of the mock home: the Roborock of the default captures", () => {
  const card = new vc.VacuumCard();
  card.setConfig({});
  card.hass = makeHass();
  assert.match(card.shadowRoot.innerHTML, /title="Roborock"/);
});

test("iRobot: keys mapped, battery by device class, iRobot logo and green buttons, statistics", () => {
  const hass = makeHass();
  const dev = vc.resolve(hass).devices.find((d) => d.id === "j7");
  assert.equal(dev.vacuum, "vacuum.couloir");
  assert.equal(dev.platform, "roomba");
  assert.equal(dev.entities.total_cleaning_count, "sensor.couloir_missions");
  assert.equal(dev.entities.total_cleaning_area, "sensor.couloir_surface_totale");
  assert.equal(dev.entities.last_clean_start, "sensor.couloir_derniere_mission");
  const card = new vc.VacuumCard();
  card.setConfig({ device: "Workshop robot", collapsed: [] });
  card.hass = { ...hass, themes: { darkMode: false } };
  const html = card.shadowRoot.innerHTML;
  assert.match(html, /title="iRobot"/);
  assert.match(html, /--vc-accent: #4a8209/);
  assert.match(html, />100<small>/);
  assert.match(html, /5,310 m²/);
  assert.match(html, /Last clean 9 hours ago/);
  assert.match(html, /Charging/);
  assert.doesNotMatch(html, /class="alert-line/);
  assert.doesNotMatch(html, /data-action="open_rooms"/); // no room selector: Start cleans right away
});

test("iRobot: emptying status, current clean from the attributes, bin full and errors", () => {
  const card = new vc.VacuumCard();
  card.setConfig({ device: "j7" });
  const with_ = (vac, extra = {}) => {
    card.hass = makeHass({ ...states, "vacuum.couloir": { ...states["vacuum.couloir"], ...vac }, ...extra });
    const dev = vc.resolve(card._hass).devices.find((d) => d.id === "j7");
    return { html: card.shadowRoot.innerHTML, pic: decodeURIComponent(card._picture(dev, card._status(dev))) };
  };
  const emptying = with_({ state: "returning", attributes: { status: "Emptying Bin" } });
  assert.match(emptying.html, /Emptying the bin/);
  assert.match(emptying.pic, /class="evac/);
  const cleaning = with_({ state: "cleaning", attributes: { status: "Running", cleaning_time: 23, cleaned_area: 19 } });
  assert.match(cleaning.html, /19 m² · 23 min/);
  assert.match(cleaning.pic, /class="spin"/);
  const bin = with_({}, { "binary_sensor.couloir_bac_plein": { ...states["binary_sensor.couloir_bac_plein"], state: "on" } });
  assert.match(bin.html, /class="alert-line[^>]*>[\s\S]*Bin full/);
  const err = with_({ state: "docked", attributes: { status: "Charging", error: "Bin missing", error_code: 16 } });
  assert.match(err.html, /Bin missing/);
});

test("iRobot: the Clean Base emptying the bin as roombapy reports it (status \"Emptying Bin\")", () => {
  const card = new vc.VacuumCard();
  card.setConfig({ device: "j7" });
  const with_ = (attributes) => {
    card.hass = makeHass({ ...states, "vacuum.couloir": { ...states["vacuum.couloir"], state: "returning", attributes } });
    const dev = vc.resolve(card._hass).devices.find((d) => d.id === "j7");
    return { status: card._status(dev), html: card.shadowRoot.innerHTML, pic: decodeURIComponent(card._picture(dev, card._status(dev))) };
  };
  const evac = with_({ status: "Emptying Bin" });
  assert.equal(evac.status.state, "emptying_the_bin");
  assert.match(evac.html, /Emptying the bin/);
  assert.doesNotMatch(evac.html, /Returning to dock/);
  assert.match(evac.pic, /class="evac/);
  // The short form is still accepted; any other status while returning stays "Returning to dock".
  assert.match(with_({ status: "Emptying" }).html, /Emptying the bin/);
  const back = with_({ status: "Returning" });
  assert.match(back.html, /Returning to dock/);
  assert.doesNotMatch(back.pic, /class="evac/);
  // Unavailable vacuum: the stale status attribute is ignored.
  card.hass = makeHass({ ...states, "vacuum.couloir": { ...states["vacuum.couloir"], state: "unavailable", attributes: { status: "Emptying Bin" } } });
  const dev = vc.resolve(card._hass).devices.find((d) => d.id === "j7");
  assert.equal(card._status(dev).state, "unavailable");
});

test("iRobot: current clean area in ft² with the US customary unit system", () => {
  const card = new vc.VacuumCard();
  card.setConfig({ device: "j7" });
  const vac = { ...states["vacuum.couloir"], state: "cleaning", attributes: { status: "Running", cleaning_time: 23, cleaned_area: 205 } };
  card.hass = { ...makeHass({ ...states, "vacuum.couloir": vac }), config: { unit_system: { length: "mi", area: "ft²" } } };
  assert.match(card.shadowRoot.innerHTML, /205 ft² · 23 min/);
  assert.doesNotMatch(card.shadowRoot.innerHTML, /205 m²/);
  // Metric unit system, or no unit system known (older or minimal hass object): m².
  card.hass = { ...makeHass({ ...states, "vacuum.couloir": vac }), config: { unit_system: { length: "km", area: "m²" } } };
  assert.match(card.shadowRoot.innerHTML, /205 m² · 23 min/);
  card.hass = makeHass({ ...states, "vacuum.couloir": vac });
  assert.match(card.shadowRoot.innerHTML, /205 m² · 23 min/);
});

test("iRobot Braava: mopping picture, robot tank in percent", () => {
  const card = new vc.VacuumCard();
  card.setConfig({ device: "m6" });
  card.hass = makeHass({ ...states, "vacuum.salle_de_bain": { ...states["vacuum.salle_de_bain"], state: "cleaning", attributes: { ...states["vacuum.salle_de_bain"].attributes, status: "Running" } } });
  const dev = vc.resolve(card._hass).devices.find((d) => d.id === "m6");
  assert.match(card.shadowRoot.innerHTML, /Robot tank · 80 %/);
  assert.match(decodeURIComponent(card._picture(dev, card._status(dev))), /class="wet"/);
});

// iRobot Braava 240 set up with braava_240_ble (Bluetooth): its own translation_keys, a vacuum supporting start, stop,
// state and locate only (no pause, no dock). Kept out of the mock states so the screenshots and the default device stay.
const BRAAVA_240 = (() => {
  const st = {};
  const ent = {};
  const add = (entity_id, translation_key, state, attributes = {}) => {
    ent[entity_id] = { entity_id, device_id: "b240", platform: "braava_240_ble", translation_key };
    st[entity_id] = { entity_id, state: String(state), attributes };
  };
  add("vacuum.braava", "braava", "idle", { supported_features: 8 | 4096 | 512 | 8192, cleaning_mode: "normal", friendly_name: "Braava 240" });
  add("sensor.braava_akku", "battery", "87", { device_class: "battery", unit_of_measurement: "%" });
  add("sensor.braava_status", "robot_state", "idle", { device_class: "enum", options: ["idle", "cleaning", "error"] });
  add("select.braava_modus", "cleaning_mode", "normal", { options: ["normal", "spot"] });
  add("sensor.braava_missionen", "total_missions", "42", {});
  add("sensor.braava_reinigungszeit", "total_cleaning_time", "21", { unit_of_measurement: "h", device_class: "duration" });
  add("binary_sensor.braava_reinigt", "cleaning", "off");
  add("sensor.braava_pad", "pad_type", "wet", { device_class: "enum" });
  add("select.braava_nass", "wetness_wet", "medium", { options: ["low", "medium", "high"] });
  add("select.braava_feucht", "wetness_damp", "low", { options: ["low", "medium", "high"] });
  add("sensor.braava_erfolgreich", "successful_missions", "40", {});
  add("sensor.braava_fehlgeschlagen", "failed_missions", "2", {});
  add("sensor.braava_durchschnitt", "average_mission_time", "34", { unit_of_measurement: "min", device_class: "duration" });
  const devs = { ...devices, b240: { id: "b240", name: "Braava 240", model: "Braava 240", identifiers: [["braava_240_ble", "aa:bb"]], name_by_user: null } };
  const hass = (over = {}) => {
    const s = { ...states, ...st };
    for (const [id, o] of Object.entries(over)) s[id] = { ...s[id], ...o, attributes: { ...s[id].attributes, ...o.attributes } };
    return { calls: [], entities: { ...entities, ...ent }, devices: devs, states: s, language: "en", themes: { darkMode: false }, callService() {} };
  };
  return { hass };
})();

test("iRobot Braava 240 (braava_240_ble): found, keys mapped, iRobot logo, square white picture, statistics", () => {
  const hass = BRAAVA_240.hass();
  const dev = vc.resolve(hass).devices.find((d) => d.id === "b240");
  assert.equal(dev.vacuum, "vacuum.braava");
  assert.equal(dev.entities.battery, "sensor.braava_akku");
  assert.equal(dev.entities.cleaning_mode, "select.braava_modus");
  assert.equal(dev.entities.total_cleaning_count, "sensor.braava_missionen");
  assert.equal(dev.entities.in_cleaning, "binary_sensor.braava_reinigt");
  assert.equal(vc.deviceTypeOf(dev), "robot_mop");
  const card = new vc.VacuumCard();
  card.setConfig({ device: "Braava 240", collapsed: [] });
  card.hass = hass;
  const html = card.shadowRoot.innerHTML;
  assert.match(html, /title="iRobot"/);
  assert.match(html, /--vc-accent: #4a8209/);
  assert.match(html, />87<small>/);
  assert.match(html, /data-entity="select\.braava_modus"/);
  assert.match(html, /Cleanings[\s\S]*?>42</);
  assert.match(html, /21 h/);
  assert.equal(decodeURIComponent(card._picture(dev, card._status(dev))).includes(vc.roombaSvg({ shape: "square", white: true, small: true })), true);
  // braava_240_ble before 0.4.1: the vacuum entity has no translation key, still found.
  const old = BRAAVA_240.hass();
  old.entities["vacuum.braava"] = { ...old.entities["vacuum.braava"], translation_key: null };
  assert.equal(vc.resolve(old).devices.find((d) => d.id === "b240").vacuum, "vacuum.braava");
  // A job ended with an error: its reason (mission_status) as the error line.
  card.hass = BRAAVA_240.hass({ "vacuum.braava": { state: "error", attributes: { mission_status: "start_refused_invalid_pad" } } });
  assert.match(card.shadowRoot.innerHTML, /alert-line crit[^>]*data-entity="vacuum\.braava"[\s\S]*?Start refused invalid pad/);
});

// iRobot Roomba Combo j9+ set up with Roomba+ (roomba_plus 4.6): its entities and translation keys as Roomba+ creates
// them (entity ids from a real robot), the battery sensor without a translation key, the device model its SKU. Kept out
// of the mock states so the screenshots stay.
const ROOMBA_PLUS = (() => {
  const st = {};
  const ent = {};
  const P = "salle_deau_roomba_un";
  const add = (entity_id, translation_key, state, attributes = {}) => {
    ent[entity_id] = { entity_id, device_id: "rp1", platform: "roomba_plus", translation_key };
    st[entity_id] = { entity_id, state: String(state), attributes };
  };
  // The room map registered before the live map: the live map still comes first
  add(`image.${P}_rooms_map`, "rooms_map", "2026-12-02T10:00:00", { entity_picture: `/api/image_proxy/image.${P}_rooms_map?token=a` });
  add(`vacuum.${P}`, null, "docked", { supported_features: 4 | 8 | 16 | 512 | 8192, status: "Charging", friendly_name: "Roomba" });
  add(`sensor.${P}_battery`, null, "76", { device_class: "battery", unit_of_measurement: "%" });
  add(`sensor.${P}_battery_cycles`, "battery_cycles", "152", {});
  add(`button.${P}_reset_battery`, "reset_battery", "unknown", {});
  add(`binary_sensor.${P}_bin_full`, "bin_full", "off", { device_class: "problem" });
  add(`sensor.${P}_current_room`, "current_room", "unknown", {});
  add(`sensor.${P}_mission_progress`, "mission_progress", "unknown", { unit_of_measurement: "%" });
  add(`sensor.${P}_mission_start_time`, "mission_start_time", "unknown", { device_class: "timestamp" });
  add(`sensor.${P}_last_mission`, "last_mission", "2026-12-02T07:15:00+00:00", { device_class: "timestamp" });
  add(`sensor.${P}_last_mission_area`, "last_mission_area", "42", { unit_of_measurement: "m²" });
  add(`sensor.${P}_last_mission_duration`, "last_mission_duration", "95", { unit_of_measurement: "min", device_class: "duration" });
  add(`sensor.${P}_total_missions`, "total_missions", "311", {});
  add(`sensor.${P}_successful_missions`, "successful_missions", "290", {});
  add(`sensor.${P}_failed_missions`, "failed_missions", "9", {});
  add(`sensor.${P}_total_cleaned_area`, "total_cleaned_area", "4210", { unit_of_measurement: "m²" });
  add(`sensor.${P}_clean_mode`, "clean_mode", "two_passes", {});
  add(`sensor.${P}_error`, "error", "unknown", {});
  add(`sensor.${P}_last_error_code`, "last_error_code", "17", {});
  add(`sensor.${P}_filter_remaining_hours`, "filter_remaining_hours", "51", { unit_of_measurement: "h", device_class: "duration", max_hours: 60 });
  add(`sensor.${P}_brush_remaining_hours`, "brush_remaining_hours", "120", { unit_of_measurement: "h", device_class: "duration", max_hours: 300 });
  add(`sensor.${P}_part_edge_brush`, "part_edge_brush", "4", { unit_of_measurement: "h", device_class: "duration", max_hours: 100 });
  add(`sensor.${P}_part_dirt_bag`, "part_dirt_bag", "300", { unit_of_measurement: "h", device_class: "duration", max_hours: 900 });
  add(`button.${P}_reset_filter`, "reset_filter", "unknown", {});
  add(`button.${P}_reset_brush`, "reset_brush", "unknown", {});
  add(`button.${P}_reset_side_brush`, "reset_side_brush", "unknown", {});
  add(`button.${P}_reset_clean_base_bag`, "reset_clean_base_bag", "unknown", {});
  add(`image.${P}_map`, "map", "2026-12-02T10:00:00", { entity_picture: `/api/image_proxy/image.${P}_map?token=b` });
  add(`image.${P}_coverage_map`, "coverage_map", "2026-12-02T10:00:00", { entity_picture: `/api/image_proxy/image.${P}_coverage_map?token=c` });
  add(`image.${P}_raw_map`, "raw_map", "2026-12-02T10:00:00", { entity_picture: `/api/image_proxy/image.${P}_raw_map?token=d` });
  add(`sensor.${P}_phase`, "phase", "charge", {});
  // A favorite of the iRobot app: no translation key, a routine of the card
  add(`button.${P}_fav_kitchen_after_dinner`, null, "unknown", { friendly_name: "Roomba Kitchen after dinner" });
  const devs = { ...devices, rp1: { id: "rp1", name: "Roomba", model: "c955020", manufacturer: "iRobot", identifiers: [["roomba_plus", "blid"]], name_by_user: null } };
  const hass = (over = {}) => {
    const s = { ...states, ...st };
    for (const [id, o] of Object.entries(over)) s[id] = { ...s[id], ...o, attributes: { ...s[id].attributes, ...o.attributes } };
    return { calls: [], entities: { ...entities, ...ent }, devices: devs, states: s, language: "en", themes: { darkMode: false }, config: { unit_system: { length: "km" } }, callService() {} };
  };
  return { hass, P, ent, st, devs };
})();

test("Roomba+ (roomba_plus): found, keys mapped, iRobot logo and picture, consumables, statistics", () => {
  const { P } = ROOMBA_PLUS;
  const hass = ROOMBA_PLUS.hass();
  const dev = vc.resolve(hass).devices.find((d) => d.id === "rp1");
  const e = dev.entities;
  assert.equal(dev.vacuum, `vacuum.${P}`, "the vacuum, without a translation key");
  assert.equal(e.battery, `sensor.${P}_battery`, "the battery, by the end of its entity id");
  assert.equal(e.clean_percent, `sensor.${P}_mission_progress`);
  assert.equal(e.last_clean_start, `sensor.${P}_last_mission`, "the last mission, set outside a mission");
  assert.equal(e.cleaning_area, undefined, "the last mission's area is not the current clean");
  assert.equal(e.total_cleaning_count, `sensor.${P}_total_missions`);
  assert.equal(e.total_cleaning_area, `sensor.${P}_total_cleaned_area`);
  assert.equal(e.cleaning_mode, `sensor.${P}_clean_mode`);
  assert.equal(e.vacuum_error, `sensor.${P}_error`);
  assert.equal(e.side_brush_time_left, `sensor.${P}_part_edge_brush`);
  assert.equal(e.dust_bag_time_left, `sensor.${P}_part_dirt_bag`);
  assert.equal(e.reset_main_brush_consumable, `button.${P}_reset_brush`);
  assert.equal(e.reset_dust_bag_consumable, `button.${P}_reset_clean_base_bag`);
  // Live map first, then the room map; the coverage heatmap and the raw map are left out
  assert.deepEqual([...vc.mapIds(dev, {})], [`image.${P}_map`, `image.${P}_rooms_map`]);
  const card = new vc.VacuumCard();
  card.setConfig({ device: "Roomba", collapsed: [] });
  card.hass = hass;
  const html = card.shadowRoot.innerHTML;
  assert.match(html, /title="iRobot"/);
  assert.match(html, />76<small>/);
  assert.match(html, /Last clean/, "the last clean, docked");
  assert.match(html, new RegExp(`data-entity="sensor\\.${P}_clean_mode"`));
  assert.match(html, /Two passes/);
  for (const id of ["filter_remaining_hours", "brush_remaining_hours", "part_edge_brush", "part_dirt_bag"])
    assert.match(html, new RegExp(`data-entity="sensor\\.${P}_${id}"`), id);
  assert.match(html, /Cleanings[\s\S]*?>311</);
  assert.match(html, /42 m²/, "the last mission in the statistics");
  assert.doesNotMatch(html, /alert-line crit/, "no error while it reports none");
  // The side brush worn by its own full life (4 h of 100 h: under 10 %)
  const side = card._consumableLevels(dev).find((c) => c.s.entity_id === `sensor.${P}_part_edge_brush`);
  assert.equal(side.cls, "warn");
  assert.equal(Math.round(side.pct), 4);
  assert.equal(card._status(dev).state, "charging");
  // c955020: Roomba Combo j9+ (camera, Clean Base, mop)
  assert.equal(decodeURIComponent(card._picture(dev, card._status(dev))).includes(vc.roombaSvg({ camera: true, base: true, combo: true })), true);
  // No cleaning passes to show when Roomba+ has none
  card.hass = ROOMBA_PLUS.hass({ [`sensor.${P}_clean_mode`]: { state: "not_available" } });
  assert.doesNotMatch(card.shadowRoot.innerHTML, /Not available/);
  // An error, and the bin full
  card.hass = ROOMBA_PLUS.hass({ [`sensor.${P}_error`]: { state: "Stuck" } });
  assert.match(card.shadowRoot.innerHTML, new RegExp(`alert-line crit[^>]*data-entity="sensor\\.${P}_error"`));
  card.hass = ROOMBA_PLUS.hass({ [`binary_sensor.${P}_bin_full`]: { state: "on" } });
  assert.match(card.shadowRoot.innerHTML, new RegExp(`alert-line crit[^>]*data-entity="binary_sensor\\.${P}_bin_full"`));
  // Keys: translated, the battery by its entity id, nothing else guessed from an entity id
  assert.equal(vc.roombaPlusKey("sensor.roomba_x", "mission_progress"), "clean_percent");
  assert.equal(vc.roombaPlusKey("sensor.roomba_x", "phase"), "phase");
  assert.equal(vc.roombaPlusKey("sensor.roomba_battery", null), "battery");
  assert.equal(vc.roombaPlusKey("button.roomba_reset_battery", null), undefined);
  assert.equal(vc.roombaPlusKey("sensor.roomba_mission_progress", null), undefined);
});

test("Roomba+: its favorites are routines, the mini card, a renamed battery, a part without full life, imperial area", () => {
  const { P } = ROOMBA_PLUS;
  const card = new vc.VacuumCard();
  card.setConfig({ device: "Roomba", collapsed: [] });
  card.hass = ROOMBA_PLUS.hass();
  assert.match(card.shadowRoot.innerHTML, new RegExp(`Routines[\\s\\S]*?data-entity="button\\.${P}_fav_kitchen_after_dinner"[\\s\\S]*?Kitchen after dinner`));
  // The mini card: status, battery, last clean
  const mini = new vc.VacuumMiniCard();
  mini.setConfig({ device: "Roomba" });
  mini.hass = ROOMBA_PLUS.hass();
  const mh = mini.shadowRoot.innerHTML.replace(/<style>[\s\S]*?<\/style>/g, "");
  assert.match(mh, /76 %/);
  assert.match(mh, /title="Charging"/);
  // The battery sensor renamed (no translation key, another entity id): found by its device class
  const renamed = ROOMBA_PLUS.hass();
  const old = `sensor.${P}_battery`;
  renamed.entities["sensor.roomba_akku"] = { ...renamed.entities[old], entity_id: "sensor.roomba_akku" };
  renamed.states["sensor.roomba_akku"] = { ...renamed.states[old], entity_id: "sensor.roomba_akku", state: "64" };
  delete renamed.entities[old];
  delete renamed.states[old];
  card.hass = renamed;
  assert.match(card.shadowRoot.innerHTML, />64<small>/);
  // A part without max_hours: against the card's own life of that part (side brush: 200 h)
  card.hass = ROOMBA_PLUS.hass({ [`sensor.${P}_part_edge_brush`]: { attributes: { max_hours: undefined } } });
  const dev = vc.resolve(card._hass).devices.find((d) => d.id === "rp1");
  const side = card._consumableLevels(dev).find((c) => c.s.entity_id === `sensor.${P}_part_edge_brush`);
  assert.equal(side.pct, 2);
  assert.equal(side.cls, "warn");
  // The room map renamed: still after the live map (ranked by its translation key, not its entity id)
  const plan = ROOMBA_PLUS.hass();
  const rid = `image.${P}_rooms_map`;
  plan.entities = { "image.plan": { ...plan.entities[rid], entity_id: "image.plan" }, ...plan.entities };
  delete plan.entities[rid];
  plan.states["image.plan"] = { ...plan.states[rid], entity_id: "image.plan" };
  assert.deepEqual([...vc.mapIds(vc.resolve(plan).devices.find((d) => d.id === "rp1"), {})], [`image.${P}_map`, "image.plan"]);
  // Imperial: the last mission in ft² as Home Assistant converts it
  card.hass = ROOMBA_PLUS.hass({ [`sensor.${P}_last_mission_area`]: { state: "452", attributes: { unit_of_measurement: "ft²" } } });
  assert.match(card.shadowRoot.innerHTML, /452 ft²/);
});

test("Roomba+ Prime robot: parts in hours and in other units, no reset button, its cleaning map", () => {
  const st = {};
  const ent = {};
  const add = (entity_id, translation_key, state, attributes = {}) => {
    ent[entity_id] = { entity_id, device_id: "rp2", platform: "roomba_plus", translation_key };
    st[entity_id] = { entity_id, state: String(state), attributes };
  };
  add("vacuum.roomba_combo", null, "docked", { supported_features: 4 | 8 | 16 | 8192, status: "docked", friendly_name: "Roomba Combo" });
  add("sensor.roomba_combo_battery", null, "91", { device_class: "battery", unit_of_measurement: "%" });
  add("sensor.roomba_combo_prime_part_67", "prime_part_edge_brush", "112", { unit_of_measurement: "h" });
  add("sensor.roomba_combo_prime_part_72", "prime_part_filter", "0", { unit_of_measurement: "h" });
  add("sensor.roomba_combo_prime_part_147", "prime_part_dirt_bag", "24", { unit_of_measurement: "evacuations" });
  add("sensor.roomba_combo_prime_part_148", "prime_part_mop_pads", "8", { unit_of_measurement: "routines" });
  add("image.roomba_combo_prime_cleaning_map", "cleaning_map", "2026-12-02T10:00:00", { entity_picture: "/api/image_proxy/image.roomba_combo_prime_cleaning_map?token=a" });
  add("image.roomba_combo_raw_map", "raw_map", "2026-12-02T10:00:00", { entity_picture: "/api/image_proxy/image.roomba_combo_raw_map?token=b" });
  const devs = { ...devices, rp2: { id: "rp2", name: "Roomba Combo", model: "x085020", manufacturer: "iRobot", identifiers: [["roomba_plus", "blid2"]], name_by_user: null } };
  const hass = { calls: [], entities: { ...entities, ...ent }, devices: devs, states: { ...states, ...st }, language: "en", themes: { darkMode: false }, callService() {} };
  const dev = vc.resolve(hass).devices.find((d) => d.id === "rp2");
  assert.equal(dev.entities.side_brush_time_left, "sensor.roomba_combo_prime_part_67");
  assert.equal(dev.entities.dust_bag_time_left, "sensor.roomba_combo_prime_part_147");
  assert.deepEqual([...vc.mapIds(dev, {})], ["image.roomba_combo_prime_cleaning_map"]);
  const card = new vc.VacuumCard();
  card.setConfig({ device: "Roomba Combo", collapsed: [] });
  card.hass = hass;
  const levels = card._consumableLevels(dev);
  const by = (id) => levels.find((c) => c.s.entity_id === id);
  assert.equal(by("sensor.roomba_combo_prime_part_67").cls, "ok");
  assert.equal(by("sensor.roomba_combo_prime_part_72").cls, "crit");
  assert.equal(by("sensor.roomba_combo_prime_part_147").text, "24 evacuations");
  assert.equal(by("sensor.roomba_combo_prime_part_148").text, "8 routines");
  assert.doesNotMatch(card.shadowRoot.innerHTML, /data-action="reset/, "no reset button for Prime parts");
});

test("Roomba+ cleaning: the current clean from the vacuum's attributes, not the last mission", () => {
  const { P } = ROOMBA_PLUS;
  const card = new vc.VacuumCard();
  card.setConfig({ device: "Roomba", collapsed: [] });
  card.hass = ROOMBA_PLUS.hass({
    [`vacuum.${P}`]: { state: "cleaning", attributes: { status: "Running", cleaning_time: 12, cleaned_area: 7 } },
    [`sensor.${P}_mission_progress`]: { state: "30" },
    [`sensor.${P}_current_room`]: { state: "Kitchen" },
  });
  const html = card.shadowRoot.innerHTML;
  assert.match(html, /Progress 30 % · 7 m² · 12 min/);
  assert.doesNotMatch(html, /Progress 30 % · 42 m²/);
  assert.match(html, /Kitchen/);
});

test("iRobot Braava 240 (braava_240_ble 0.4): translated mission status, pad and wetness, mission counts, runtime", () => {
  const render = (hass) => {
    const card = new vc.VacuumCard();
    card.setConfig({ device: "Braava 240", collapsed: [] });
    card.hass = hass;
    return card.shadowRoot.innerHTML;
  };
  // The attached pad and the wetness of that pad kind as tags, the mission counters as statistics.
  let html = render(BRAAVA_240.hass());
  assert.match(html, /data-entity="sensor\.braava_pad"[\s\S]*?<span>Wet<\/span>/);
  assert.match(html, /data-entity="select\.braava_nass"[\s\S]*?<span>Medium<\/span>/);
  assert.doesNotMatch(html, /select\.braava_feucht/);
  assert.match(html, /Successful cleanings[\s\S]*?>40</);
  assert.match(html, /Failed cleanings[\s\S]*?>2</);
  assert.match(html, /Average clean[\s\S]*?>34 min</);
  // A damp pad: its own wetness; a dry pad: none.
  html = render(BRAAVA_240.hass({ "sensor.braava_pad": { state: "damp" } }));
  assert.match(html, /data-entity="select\.braava_feucht"/);
  assert.doesNotMatch(html, /select\.braava_nass/);
  html = render(BRAAVA_240.hass({ "sensor.braava_pad": { state: "dry" } }));
  assert.doesNotMatch(html, /select\.braava_(nass|feucht)/);
  // No pad: an alert (it will not start), no pad tag.
  html = render(BRAAVA_240.hass({ "sensor.braava_pad": { state: "no_pad" } }));
  assert.match(html, /alert-line crit[^>]*data-entity="sensor\.braava_pad"[\s\S]*?No pad/);
  // The mission status translated by the integration when Home Assistant can, else made readable.
  const err = BRAAVA_240.hass({ "vacuum.braava": { state: "error", attributes: { mission_status: "start_refused_invalid_pad" } } });
  err.formatEntityAttributeValue = (s, a) => (a === "mission_status" && s.attributes[a] === "start_refused_invalid_pad" ? "Did not start: pad not recognized" : s.attributes[a]);
  assert.match(render(err), /alert-line crit[^>]*data-entity="vacuum\.braava"[\s\S]*?Did not start: pad not recognized/);
  const raw = BRAAVA_240.hass({ "vacuum.braava": { state: "error", attributes: { mission_status: "stuck" } } });
  raw.formatEntityAttributeValue = (s, a) => s.attributes[a];
  assert.match(render(raw), /alert-line crit[\s\S]*?>Stuck</);
  // Cleaning: the runtime of the current job from the vacuum's runtime_minutes attribute.
  html = render(BRAAVA_240.hass({ "vacuum.braava": { state: "cleaning", attributes: { runtime_minutes: 12 } }, "binary_sensor.braava_reinigt": { state: "on" } }));
  assert.match(html, /12 min/);
});

test("commands the vacuum does not support are left out (Braava 240: no pause, no dock)", () => {
  const buttons = (hass, config = {}, Card = vc.VacuumCard) => {
    const card = new Card();
    card.setConfig({ device: "Braava 240", ...config });
    card.hass = hass;
    return [...card.shadowRoot.innerHTML.matchAll(/data-action="([a-z_]+)" data-entity="vacuum\.braava"/g)].map((m) => m[1]);
  };
  assert.deepEqual(buttons(BRAAVA_240.hass()), ["start", "stop", "locate"]);
  // Cleaning without pause: Stop takes the primary place, once.
  const cleaning = BRAAVA_240.hass({ "vacuum.braava": { state: "cleaning" }, "binary_sensor.braava_reinigt": { state: "on" } });
  assert.deepEqual(buttons(cleaning), ["stop", "locate"]);
  // Every feature reported, or no supported_features at all (older states): all the commands, as before.
  assert.deepEqual(buttons(BRAAVA_240.hass({ "vacuum.braava": { attributes: { supported_features: 4 | 8 | 16 | 512 | 8192 } } })), ["start", "stop", "return_to_base", "locate"]);
  assert.deepEqual(buttons(BRAAVA_240.hass({ "vacuum.braava": { attributes: { supported_features: undefined } } })), ["start", "stop", "return_to_base", "locate"]);
  // Mini card: Start, or Stop while cleaning; no Dock.
  assert.deepEqual(buttons(BRAAVA_240.hass(), {}, vc.VacuumMiniCard), ["start"]);
  assert.deepEqual(buttons(cleaning, {}, vc.VacuumMiniCard), ["stop"]);
  // Pause without Stop: Pause while cleaning, no Stop anywhere.
  const pauseOnly = (state) => BRAAVA_240.hass({ "vacuum.braava": { state, attributes: { supported_features: 4 | 4096 | 8192 } } });
  assert.deepEqual(buttons(pauseOnly("cleaning")), ["pause"]);
  assert.deepEqual(buttons(pauseOnly("idle")), ["start"]);
  // Neither Pause nor Stop: no Stop button that Home Assistant would reject, Start stays.
  const startOnly = BRAAVA_240.hass({ "vacuum.braava": { state: "cleaning", attributes: { supported_features: 4096 | 8192 } } });
  assert.deepEqual(buttons(startOnly), ["start"]);
  assert.deepEqual(buttons(startOnly, {}, vc.VacuumMiniCard), ["start"]);
});

test("area sensors keep their own unit (ft² set in the entity settings), m² when they have none", () => {
  const ft = (id, state) => ({ ...states[id], state, attributes: { ...states[id].attributes, unit_of_measurement: "ft²" } });
  const card = new vc.VacuumCard();
  card.setConfig({ device: "x1", collapsed: [] });
  card.hass = makeHass({ ...states, "sensor.studio_surface": ft("sensor.studio_surface", "516.7"), "sensor.studio_surface_totale": ft("sensor.studio_surface_totale", "67167") });
  let html = card.shadowRoot.innerHTML;
  assert.match(html, /516\.7 ft²/);
  assert.match(html, /67,167 ft²/);
  assert.doesNotMatch(html, /516\.7 m²|67,167 m²/);
  // Current clean, read from the area sensor while the robot cleans.
  card.hass = makeHass({
    ...states,
    "vacuum.studio": { ...states["vacuum.studio"], state: "cleaning" },
    "sensor.studio_surface": ft("sensor.studio_surface", "12.5"),
  });
  assert.match(card.shadowRoot.innerHTML, /12\.5 ft²/);
  // A sensor without a unit (or a minimal state object) still reads m².
  const bare = (id, state) => ({ ...states[id], state, attributes: {} });
  card.hass = makeHass({ ...states, "sensor.studio_surface": bare("sensor.studio_surface", "48"), "sensor.studio_surface_totale": bare("sensor.studio_surface_totale", "6240") });
  html = card.shadowRoot.innerHTML;
  assert.match(html, /48 m²/);
  assert.match(html, /6,240 m²/);
});

// Room selection beyond Roborock: Xiaomi Miio from the `rooms` option, Dreame from the vacuum's `rooms` attribute.
const openAndClean = (card, entity, rooms) => {
  click(card, { action: "open_rooms", entity });
  for (const room of rooms) click(card, { action: "toggle_room", entity, room });
  click(card, { action: "clean_rooms", entity });
};

test("Xiaomi Miio: the rooms option opens the room selector and cleans with xiaomi_miio.vacuum_clean_segment", () => {
  const hass = makeHass();
  const card = new vc.VacuumCard();
  card.setConfig({ device: "q5", rooms: [{ id: 17, name: "Kitchen" }, { id: 16, name: "Bedroom" }, { name: "no id" }] });
  card.hass = hass;
  assert.match(card.shadowRoot.innerHTML, /data-action="open_rooms"/);
  click(card, { action: "open_rooms", entity: "vacuum.dustbusters" });
  const html = card.shadowRoot.innerHTML;
  // The option's order is kept, entries without an id are left out.
  assert.ok(html.indexOf(">Kitchen<") < html.indexOf(">Bedroom<"));
  assert.doesNotMatch(html, /no id/);
  click(card, { action: "toggle_room", entity: "vacuum.dustbusters", room: "16" });
  click(card, { action: "clean_rooms", entity: "vacuum.dustbusters" });
  assert.equal(JSON.stringify(hass.calls), JSON.stringify([["xiaomi_miio", "vacuum_clean_segment", { entity_id: "vacuum.dustbusters", segments: [16] }]]));
  // room_selection: false still starts a full cleaning right away.
  card.setConfig({ device: "q5", rooms: [{ id: 17, name: "Kitchen" }], room_selection: false });
  assert.doesNotMatch(card.shadowRoot.innerHTML, /open_rooms/);
});

test("Dreame Vacuum: rooms of the selected map from the vacuum's attribute, cleaned with dreame_vacuum.vacuum_clean_segment", () => {
  const vac = states["vacuum.etage"];
  const rooms = { "Ground floor": [{ id: 9, name: "Hall" }], Upstairs: [{ id: 3, name: "Office", icon: "mdi:desk" }, { id: 2, name: "Bathroom" }] };
  const hass = makeHass({ ...states, "vacuum.etage": { ...vac, attributes: { ...vac.attributes, rooms, selected_map: "Upstairs" } } });
  const card = new vc.VacuumCard();
  card.setConfig({ device: "l10" });
  card.hass = hass;
  click(card, { action: "open_rooms", entity: "vacuum.etage" });
  const html = card.shadowRoot.innerHTML;
  assert.match(html, /data-room="3">Office</);
  assert.match(html, /data-room="2">Bathroom</);
  assert.doesNotMatch(html, /Hall/);
  openAndClean(card, "vacuum.etage", ["3", "2"]);
  assert.equal(JSON.stringify(hass.calls), JSON.stringify([["dreame_vacuum", "vacuum_clean_segment", { entity_id: "vacuum.etage", segments: [3, 2] }]]));
});

test("Dreame Vacuum without a rooms attribute and other integrations keep Start cleaning right away", () => {
  const card = new vc.VacuumCard();
  card.setConfig({ device: "l10" });
  card.hass = makeHass();
  assert.doesNotMatch(card.shadowRoot.innerHTML, /open_rooms/);
  // Ecovacs has no segment cleaning the card knows: the option does nothing there.
  card.setConfig({ device: "x1", rooms: [{ id: 1, name: "Hall" }] });
  assert.doesNotMatch(card.shadowRoot.innerHTML, /open_rooms/);
});

test("Roborock: the rooms option replaces roborock.get_maps", () => {
  const hass = { ...makeHass(), callWS: () => assert.fail("get_maps called") };
  const card = new vc.VacuumCard();
  card.setConfig({ device: "saros", show_map: "never", rooms: [{ id: "21", name: "Lounge" }] });
  card.hass = hass;
  const vacuum = vc.resolve(hass).devices.find((d) => d.id === "saros").vacuum;
  openAndClean(card, vacuum, ["21"]);
  assert.equal(JSON.stringify(hass.calls), JSON.stringify([["vacuum", "send_command", { entity_id: vacuum, command: "app_segment_clean", params: [{ segments: [21] }] }]]));
});

test("the enlarged map is a modal dialog that takes the focus and gives it back", () => {
  const card = newCard(makeHass());
  const opener = { focused: 0, focus() {
    this.focused++;
  } };
  card.shadowRoot.activeElement = opener;
  card.isConnected = true;
  card._zoomMap(MAP_ID);
  const overlay = vc.document.body.children.at(-1);
  assert.equal(overlay.getAttribute("role"), "dialog");
  assert.equal(overlay.getAttribute("aria-modal"), "true");
  assert.equal(overlay.getAttribute("aria-label"), "Map");
  assert.equal(overlay.focused, 1);
  let prevented = 0;
  vc.window.fire("keydown", { key: "Tab", preventDefault: () => prevented++ });
  assert.equal(prevented, 1, "Tab stays in the dialog");
  vc.window.fire("keydown", { key: "Escape" });
  assert.equal(vc.document.body.children.length, 0);
  assert.equal(opener.focused, 1);
});

test("the enlarged map shows the new map frames", async () => {
  // Next frame loaded aside and decoded right away.
  vc.window.Image = class {
    getAttribute(name) {
      return name === "src" ? this.src : null;
    }
    decode() {
      return Promise.resolve();
    }
  };
  const hass = makeHass();
  const card = new vc.VacuumCard();
  card.setConfig({ device: "q5", show_map: "always", map_entity: MAP_ID });
  card.hass = hass;
  card._zoomMap(MAP_ID);
  const img = vc.document.body.children.at(-1).children[0].children[0];
  assert.equal(img.getAttribute("src"), states[MAP_ID].attributes.entity_picture);
  const next = { ...states[MAP_ID], attributes: { ...states[MAP_ID].attributes, entity_picture: "/api/camera_proxy/camera.dustbusters_map?token=2" } };
  card.hass = { ...hass, states: { ...states, [MAP_ID]: next } };
  await new Promise((r) => setTimeout(r));
  assert.equal(img.getAttribute("src"), "/api/camera_proxy/camera.dustbusters_map?token=2");
  vc.window.fire("keydown", { key: "Escape" });
  // Closed: no frame is loaded for it any more.
  assert.equal(card._zoomImg, null);
  delete vc.window.Image;
});

test("Narwal: the enlarged map shows a new frame of the map camera though its picture keeps its URL", async () => {
  vc.window.Image = class {
    getAttribute(name) {
      return name === "src" ? this.src : null;
    }
    decode() {
      return Promise.resolve();
    }
  };
  const hass = makeHass();
  const url = "/api/camera_proxy/camera.dustbusters_map?token=1";
  const frame = (n) => ({ ...hass, states: { ...states, [MAP_ID]: { ...states[MAP_ID], attributes: { entity_picture: url, render_count: n } } } });
  const card = new vc.VacuumCard();
  card.setConfig({ device: "q5", show_map: "always", map_entity: MAP_ID });
  card.hass = frame(0);
  card._zoomMap(MAP_ID);
  const img = vc.document.body.children.at(-1).children[0].children[0];
  assert.equal(img.getAttribute("src"), `${url}&frame=0`);
  card.hass = frame(1);
  await new Promise((r) => setTimeout(r));
  assert.equal(img.getAttribute("src"), `${url}&frame=1`);
  vc.window.fire("keydown", { key: "Escape" });
  delete vc.window.Image;
});

test("the header icon takes the worst of the status, the water tanks and the consumables", () => {
  const icon = (st) => newCard(makeHass(st)).shadowRoot.innerHTML.match(/class="logo-link type-icon( [a-z]+)?"/)?.[1]?.trim();
  // The mock's sensors are nearly due (2.5 h of 30 h).
  assert.equal(icon(states), "warn");
  const fresh = { ...states, "sensor.aspirateur_capteurs": { ...states["sensor.aspirateur_capteurs"], state: "25" } };
  assert.equal(icon(fresh), "ok");
  const set = (id, state) => ({ ...fresh, [id]: { ...fresh[id], state } });
  assert.equal(icon(set("sensor.aspirateur_etat", "cleaning")), "active");
  assert.equal(icon(set("binary_sensor.station_eau_sale", "on")), "crit");
  assert.equal(icon(set("sensor.aspirateur_brosse_principale", "5")), "warn");
  assert.equal(icon(set("sensor.aspirateur_brosse_principale", "0")), "crit");
});

test("the mini card editor offers the full card's options its detail view uses, not vector_map_options", () => {
  const names = (tag) => {
    const editor = new (vc.window.customElements.get(tag))();
    editor.setConfig({ device: "saros" });
    editor._hass = makeHass();
    return editor._schema().flatMap((f) => (f.type === "grid" ? f.schema.map((x) => x.name) : [f.name]));
  };
  const full = names("vacuum-card-editor");
  const mini = names("vacuum-mini-card-editor");
  for (const name of full) assert.ok(mini.includes(name), name);
  for (const name of ["show_modes", "show_routines", "show_dock", "show_consumables", "show_stats", "collapsed", "vector_map", "valetudo_map", "map_entity", "crop", "show_map", "zoom"])
    assert.ok(mini.includes(name), name);
  assert.ok(!mini.includes("vector_map_options") && !full.includes("vector_map_options"));
  // Every label in every language.
  for (const [l, table] of Object.entries(vc.STRINGS)) for (const name of mini) assert.ok(table[name], `${l}: ${name}`);
});

test("show_map always_folded: a collapsible Map section, folded when idle and unfolded while cleaning", () => {
  const vacuum = "vacuum.aspirateur";
  const build = (hass) => {
    const card = new vc.VacuumCard();
    card.setConfig({ device: "saros", show_map: "always_folded" });
    card.hass = hass;
    return card.shadowRoot.innerHTML;
  };
  // Idle (docked): the Map section header is there but folded, so no map body is drawn.
  const idle = build(makeHass());
  assert.match(idle, /data-action="toggle_section" data-section="map" aria-expanded="false"/);
  assert.doesNotMatch(idle, /class="map /);
  // Cleaning: the same section, unfolded, with the map shown.
  const clean = build(makeHass({ ...states, [vacuum]: { ...states[vacuum], state: "cleaning" } }));
  assert.match(clean, /data-section="map" aria-expanded="true"/);
  assert.match(clean, /class="map /);
});

test("night picture: the dark theme alone, a light theme stays day after sunset; forced day or night wins", () => {
  const banner = (sun, darkMode, theme) => {
    const st = sun ? { ...states, "sun.sun": { entity_id: "sun.sun", state: sun, attributes: {} } } : states;
    const card = new vc.VacuumCard();
    card.setConfig({ device: "saros", show_map: "never", ...(theme ? { illustration_theme: theme } : {}) });
    card.hass = { ...makeHass(st), themes: { darkMode } };
    return card.shadowRoot.innerHTML.match(/<div class="banner[^"]*"/)[0];
  };
  assert.equal(banner("above_horizon", true), '<div class="banner night"', "dark theme, sun up: night");
  assert.equal(banner("above_horizon", false), '<div class="banner"', "light theme, sun up: day");
  assert.equal(banner("below_horizon", false), '<div class="banner"', "light theme after sunset: day");
  assert.equal(banner("unavailable", true), '<div class="banner night"', "no sun: the dark theme decides");
  assert.equal(banner("unavailable", false), '<div class="banner"');
  assert.equal(banner("below_horizon", true, "day"), '<div class="banner"', "forced day wins");
  assert.equal(banner("above_horizon", false, "night"), '<div class="banner night"', "forced night wins");
});

test("room selector: the number of passes is sent by Roborock and Dreame, and not offered by Xiaomi Miio", () => {
  const hass = { ...makeHass(), callWS: () => assert.fail("get_maps called") };
  const card = new vc.VacuumCard();
  card.setConfig({ device: "saros", show_map: "never", rooms: [{ id: "21", name: "Lounge" }] });
  card.hass = hass;
  const vacuum = vc.resolve(hass).devices.find((d) => d.id === "saros").vacuum;
  click(card, { action: "open_rooms", entity: vacuum });
  assert.match(card.shadowRoot.innerHTML, /data-action="set_passes"[^>]*data-passes="1"[^>]*aria-pressed="true"/);
  click(card, { action: "toggle_room", entity: vacuum, room: "21" });
  click(card, { action: "set_passes", entity: vacuum, passes: "2" });
  assert.match(card.shadowRoot.innerHTML, /data-passes="2" aria-pressed="true">×2</);
  click(card, { action: "clean_rooms", entity: vacuum });
  assert.equal(
    JSON.stringify(hass.calls),
    JSON.stringify([["vacuum", "send_command", { entity_id: vacuum, command: "app_segment_clean", params: [{ segments: [21], repeat: 2 }] }]])
  );

  const vac = states["vacuum.etage"];
  const dhass = makeHass({ ...states, "vacuum.etage": { ...vac, attributes: { ...vac.attributes, rooms: [{ id: 3, name: "Office" }] } } });
  const dcard = new vc.VacuumCard();
  dcard.setConfig({ device: "l10" });
  dcard.hass = dhass;
  click(dcard, { action: "open_rooms", entity: "vacuum.etage" });
  click(dcard, { action: "toggle_room", entity: "vacuum.etage", room: "3" });
  click(dcard, { action: "set_passes", entity: "vacuum.etage", passes: "3" });
  click(dcard, { action: "clean_rooms", entity: "vacuum.etage" });
  assert.equal(JSON.stringify(dhass.calls), JSON.stringify([["dreame_vacuum", "vacuum_clean_segment", { entity_id: "vacuum.etage", segments: [3], repeats: 3 }]]));

  const mcard = new vc.VacuumCard();
  mcard.setConfig({ device: "q5", rooms: [{ id: 17, name: "Kitchen" }] });
  mcard.hass = makeHass();
  click(mcard, { action: "open_rooms", entity: "vacuum.dustbusters" });
  assert.doesNotMatch(mcard.shadowRoot.innerHTML, /set_passes/);
});

test("room selector: whole home with more than one pass cleans every listed room, the passes reset on reopening", () => {
  const hass = { ...makeHass(), callWS: () => assert.fail("get_maps called") };
  const card = new vc.VacuumCard();
  card.setConfig({ device: "saros", show_map: "never", rooms: [{ id: "21", name: "Lounge" }, { id: "4", name: "Hall" }] });
  card.hass = hass;
  const vacuum = vc.resolve(hass).devices.find((d) => d.id === "saros").vacuum;
  // ×1: the robot's own full cleaning.
  click(card, { action: "open_rooms", entity: vacuum });
  click(card, { action: "clean_all", entity: vacuum });
  // ×3: every room of the list, with that number of passes.
  click(card, { action: "open_rooms", entity: vacuum });
  click(card, { action: "set_passes", entity: vacuum, passes: "3" });
  click(card, { action: "clean_all", entity: vacuum });
  assert.equal(
    JSON.stringify(hass.calls),
    JSON.stringify([
      ["vacuum", "start", { entity_id: vacuum }],
      ["vacuum", "send_command", { entity_id: vacuum, command: "app_segment_clean", params: [{ segments: [21, 4], repeat: 3 }] }],
    ])
  );
  // Reopened: back to ×1; a value outside the list is ignored.
  click(card, { action: "open_rooms", entity: vacuum });
  assert.equal(card._rooms.passes, 1);
  click(card, { action: "set_passes", entity: vacuum, passes: "7" });
  assert.equal(card._rooms.passes, 1);
});

test("room selector: no passes row for a Roborock robot on the Xiaomi Miio integration", () => {
  const card = new vc.VacuumCard();
  card.setConfig({ device: "q5", rooms: [{ id: 17, name: "Kitchen" }] });
  card.hass = makeHass();
  assert.equal(card._dev.platform, "xiaomi_miio");
  click(card, { action: "open_rooms", entity: "vacuum.dustbusters" });
  assert.match(card.shadowRoot.innerHTML, />Kitchen</);
  assert.doesNotMatch(card.shadowRoot.innerHTML, /data-passes/);
});

test("an Identify button is not listed as a routine", () => {
  const card = newCard(makeHass());
  const dev = { name: "Saros", extra: { button: ["button.routine", "button.identify"] } };
  card._hass = {
    ...card._hass,
    states: {
      "button.routine": { entity_id: "button.routine", state: "unknown", attributes: { friendly_name: "Saros Morning" } },
      "button.identify": { entity_id: "button.identify", state: "unknown", attributes: { friendly_name: "Saros Identify", device_class: "identify" } },
    },
  };
  const html = card._routines(dev);
  assert.match(html, /Morning/);
  assert.doesNotMatch(html, /Identify/);
});

// A SwitchBot K11+ Pro over Matter (Home Assistant 2026.11.3): status, error, mode and controls from its Matter entities.
const matterCard = (stateOverrides = {}) => {
  const ent = (id, translation_key) => ({ entity_id: id, platform: "matter", device_id: "rvc", ...(translation_key ? { translation_key } : {}) });
  const st = (id, state, attributes = {}) => ({ entity_id: id, state, attributes });
  const states = {
    "vacuum.k11": st("vacuum.k11", "cleaning", { friendly_name: "K11+ Pro", supported_features: 29212 }),
    "sensor.k11_state": st("sensor.k11_state", "running", { friendly_name: "K11+ Pro Operational state" }),
    "sensor.k11_error": st("sensor.k11_error", "no_error", { friendly_name: "K11+ Pro Operational error" }),
    "select.k11_mode": st("select.k11_mode", "Deep Clean", { friendly_name: "K11+ Pro Clean mode" }),
    "button.k11_identify": st("button.k11_identify", "unknown", { friendly_name: "K11+ Pro Identify", device_class: "identify" }),
    ...stateOverrides,
  };
  const hass = {
    calls: [],
    language: "en",
    states,
    devices: { rvc: { id: "rvc", name: "K11+ Pro", manufacturer: "SwitchBot", model: "K11+ pro", identifiers: [["matter", "x"]] } },
    entities: {
      "vacuum.k11": ent("vacuum.k11", "vacuum"),
      "sensor.k11_state": ent("sensor.k11_state", "operational_state"),
      "sensor.k11_error": ent("sensor.k11_error", "operational_error"),
      "select.k11_mode": ent("select.k11_mode", "clean_mode"),
      "button.k11_identify": ent("button.k11_identify"),
    },
    callService(...a) {
      this.calls.push(a);
    },
  };
  const card = new vc.VacuumCard();
  card.setConfig({ show_map: "never" });
  card.hass = hass;
  return card.shadowRoot.innerHTML;
};

test("Matter: the card reads the robot's state, mode and controls, without a false alert or an Identify routine", () => {
  const html = matterCard();
  assert.match(html, /alt="SwitchBot"/);
  assert.match(html, /data-entity="sensor\.k11_state"/);
  assert.match(html, /Deep Clean/);
  for (const action of ["pause", "stop", "return_to_base", "locate"]) assert.match(html, new RegExp(`data-action="${action}"`));
  assert.doesNotMatch(html, /data-entity="sensor\.k11_error"/);
  assert.doesNotMatch(html, /Identify/);
});

test("Matter: an operational error is an alert", () => {
  const html = matterCard({ "sensor.k11_error": { entity_id: "sensor.k11_error", state: "stuck", attributes: {} } });
  assert.match(html, /data-entity="sensor\.k11_error"/);
});

test("the editor sets its schema and labels again once the language's translations are in", () => {
  vc.window.Image = class {};
  // Until its file has loaded, a language reads the English texts (scripts/i18n-split.mjs).
  const fr = { ...vc.STRINGS.fr };
  for (const k of Object.keys(fr)) vc.STRINGS.fr[k] = vc.STRINGS.en[k];
  const editor = new (vc.window.customElements.get("vacuum-card-editor"))();
  const config = { device: "saros", language: "fr" };
  editor.setConfig(config);
  editor.hass = makeHass();
  const form = editor._form;
  const [schema, label] = [form.schema, form.computeLabel];
  assert.equal(label({ name: "title" }), vc.STRINGS.en.title);
  Object.assign(vc.STRINGS.fr, fr);
  // The redraw the translations loader asks for once the file is in.
  editor.setConfig(config);
  assert.notEqual(form.schema, schema);
  assert.notEqual(form.computeLabel, label);
  assert.equal(form.computeLabel({ name: "title" }), fr.title);
});

test("Narwal: robot and its station device merged, keys mapped, Narwal logo, attributes and station problems shown (#137)", () => {
  const ent = { ...entities };
  const st = { ...states };
  const add = (device_id, entity_id, translation_key, state, attributes = {}) => {
    ent[entity_id] = { entity_id, device_id, platform: "narwal", translation_key };
    st[entity_id] = { entity_id, state, attributes };
  };
  add("nw", "vacuum.flow", "vacuum", "cleaning", { fan_speed: "normal", progress: 42, current_room: "Kitchen" });
  add("nw", "sensor.flow_battery", undefined, "76", { device_class: "battery", unit_of_measurement: "%" });
  add("nw", "sensor.flow_cleaning_area", "cleaning_area", "12", { unit_of_measurement: "m²" });
  add("nw", "select.flow_clean_mode", "work_mode", "vacuum_and_mop");
  add("nw", "binary_sensor.flow_error", "error", "on", { codes: [1203] });
  add("nwd", "switch.flow_dock_wash_mop", "wash_mop", "off");
  add("nwd", "switch.flow_dock_empty_dustbin", "empty_dustbin", "off");
  add("nwd", "binary_sensor.flow_dock_clean_water_tank", "clean_water_tank", "on");
  add("nwd", "binary_sensor.flow_dock_station_bag", "station_bag", "off");
  add("nwd", "sensor.flow_dock_detergent_remaining", "detergent_remaining", "35", { unit_of_measurement: "%" });
  add("nwd", "sensor.flow_dock_dust_bag_health", "dust_bag_health", "80", { unit_of_measurement: "%" });
  const devs = {
    ...devices,
    nw: { id: "nw", name: "Narwal Flow", manufacturer: "Narwal", model: "Flow (AX12)", identifiers: [["narwal", "abc"]] },
    nwd: { id: "nwd", name: "Narwal Flow Dock", manufacturer: "Narwal", model: "Flow (AX12) Dock", identifiers: [["narwal", "abc_dock"]] },
  };
  const hass = { ...makeHass(st), entities: ent, devices: devs };
  const found = vc.resolve(hass).devices;
  // The station is not a device of its own, it is the robot's dock.
  assert.equal(found.some((d) => d.id === "nwd"), false);
  const dev = found.find((d) => d.id === "nw");
  assert.equal(dev.vacuum, "vacuum.flow");
  assert.equal(dev.entities.cleaning_mode, "select.flow_clean_mode");
  assert.equal(dev.entities.narwal_error, "binary_sensor.flow_error");
  assert.equal(dev.dock.mop_washing, "switch.flow_dock_wash_mop");
  assert.equal(dev.dock.dust_emptying, "switch.flow_dock_empty_dustbin");
  assert.equal(dev.dock.clean_box_empty, "binary_sensor.flow_dock_clean_water_tank");
  assert.equal(dev.dock.dust_bag_life, "sensor.flow_dock_dust_bag_health");
  const card = new vc.VacuumCard();
  card.setConfig({ device: "nw", show_map: "never", collapsed: [] });
  card.hass = hass;
  const html = card.shadowRoot.innerHTML;
  assert.match(html, /title="Narwal"/);
  assert.match(html, /Kitchen/);
  assert.match(html, /Progress 42 %/);
  assert.match(html, /Robot error \(1203\)/);
  assert.match(html, /data-entity="sensor\.flow_dock_detergent_remaining"/);
  assert.match(html, /data-action="dock_toggle" data-entity="switch\.flow_dock_wash_mop"/);
  assert.equal(card._dockProblem(dev), true);
  assert.equal(vc.platformBrand({ platform: "matter", manufacturer: "Narwal" }), "narwal");
  // The current_room / progress attributes are read on Narwal robots only, not on another integration's vacuum.
  const other = { ...dev, platform: "roborock", entities: { ...dev.entities, current_room: undefined } };
  assert.equal(card._roomLine(other), "");
});

// A Valetudo robot (a Roborock S5 over MQTT), shaped like the entities Valetudo 2026.10 sets up: no translation key, a
// device made by « Valetudo », its model as « <brand> <name> ». Another MQTT device (a Zigbee2MQTT vacuum) is not one.
const valetudoHass = (st = {}) => {
  const ent = { ...entities };
  const sts = { ...states };
  const add = (device_id, entity_id, state, attributes = {}) => {
    ent[entity_id] = { entity_id, device_id, platform: "mqtt", translation_key: null };
    sts[entity_id] = { entity_id, state, attributes, ...st[entity_id] };
  };
  add("vt", "vacuum.valetudo_robot", "docked", { fan_speed: "medium", fan_speed_list: ["low", "medium", "high", "max"], supported_features: 29372 });
  add("vt", "sensor.valetudo_robot_battery_level", "87", { device_class: "battery", unit_of_measurement: "%" });
  add("vt", "select.valetudo_robot_fan", "medium", { options: ["low", "medium", "high", "max"] });
  add("vt", "camera.valetudo_robot_map_data", "idle", {});
  add("vt", "button.valetudo_robot_play_locate_sound", "unknown", {});
  add("vt", "sensor.valetudo_robot_error", "No error", { severity: { kind: "none", level: "none" }, subsystem: "none", message: "" });
  add("vt", "sensor.valetudo_robot_map_segments", "3", { 16: "Kitchen", 17: "Hallway", 18: "Bedroom", icon: "mdi:vector-selection" });
  add("z2m", "vacuum.zigbee_robot", "docked", {});
  const devs = {
    ...devices,
    vt: { id: "vt", name: "Valetudo S5 QuietHappyOtter", manufacturer: "Valetudo", model: "Roborock S5", identifiers: [["mqtt", "QuietHappyOtter"]] },
    z2m: { id: "z2m", name: "Zigbee robot", manufacturer: "Acme", model: "Z1", identifiers: [["mqtt", "zigbee2mqtt_0x01"]] },
  };
  return { ...makeHass(sts), entities: ent, devices: devs };
};

test("Valetudo: an MQTT robot made by Valetudo is found, its model and brand read from its model name", () => {
  const hass = valetudoHass();
  const found = vc.resolve(hass).devices;
  // Only the Valetudo robot: another MQTT vacuum is not one of the cards' integrations.
  assert.equal(found.some((d) => d.id === "z2m"), false);
  const dev = found.find((d) => d.id === "vt");
  assert.equal(dev.platform, "valetudo");
  assert.equal(dev.vacuum, "vacuum.valetudo_robot");
  // « Roborock S5 » is the Roborock S5 of the model table: its picture, logo and accent.
  assert.equal(dev.model, "roborock.vacuum.s5");
  assert.equal(vc.brandFor(dev).name, "Roborock");
  // The map camera (a placeholder picture) and the buttons are left out.
  assert.equal(vc.mapIds(dev, {}).length, 0);
  assert.equal(dev.extra.button, undefined);
  const card = new vc.VacuumCard();
  card.setConfig({ device: "vt", show_map: "never", collapsed: [] });
  card.hass = hass;
  const html = card.shadowRoot.innerHTML;
  assert.match(html, /title="Roborock"/);
  assert.match(html, /data-entity="sensor\.valetudo_robot_battery_level">[\s\S]*?87<small>%/);
  assert.match(html, /data-action="locate"/);
  assert.equal(card._picture(dev, card._status(dev)), card._picture({ ...dev, platform: "roborock" }, card._status(dev)));
  // A model the table does not know keeps its name; its brand comes from its first word.
  assert.equal(vc.valetudoModel("Dreame L10S Ultra"), "dreame.vacuum.r2228o");
  assert.equal(vc.valetudoModel("Dreame X99 Hyper"), "Dreame X99 Hyper");
  assert.equal(vc.platformBrand({ platform: "valetudo", model: "Dreame X99 Hyper" }), "dreame");
  // An unknown brand: the Valetudo mark and its blue, never another brand's logo.
  assert.equal(vc.platformBrand({ platform: "valetudo", model: "Mystery M1" }), "valetudo");
  assert.equal(vc.brandFor({ platform: "valetudo", model: "Eureka J15 Ultra" }).name, "Valetudo");
});

test("Valetudo: its model names read as the model ids it detects, the Xiaomi robots it names after their maker included", () => {
  const brand = (name) => vc.brandFor({ platform: "valetudo", model: vc.valetudoModel(name) }).name;
  // Names of Valetudo's robot implementations (« <manufacturer> <model> »), whatever their case.
  assert.equal(vc.valetudoModel("Dreame X40 Ultra"), "dreame.vacuum.r2416");
  assert.equal(vc.valetudoModel("dreame l20 ultra"), "dreame.vacuum.r2394j");
  assert.equal(vc.valetudoModel("Dreame MOVA Z500"), "dreame.vacuum.p2156o");
  assert.equal(vc.valetudoModel("Dreame D9 Pro+"), "dreame.vacuum.p2187");
  assert.equal(vc.valetudoModel("Roborock S6 MaxV"), "roborock.vacuum.a10");
  // Xiaomi robots: Valetudo names them after the company that built them, the logo stays Xiaomi's.
  assert.equal(vc.valetudoModel("Dreame 1C"), "dreame.vacuum.mc1808");
  assert.equal(vc.valetudoModel("Roborock V1"), "rockrobo.vacuum.v1");
  for (const name of ["Dreame 1C", "Dreame X10+", "Roborock V1", "Viomi V8"]) assert.equal(brand(name), "Xiaomi", name);
  for (const name of ["Dreame X40 Ultra", "Dreame MOVA S20 Ultra", "Dreame W10"]) assert.equal(brand(name), "Dreame", name);
  // Brands the cards have no logo for: Valetudo's.
  for (const name of ["Viomi V6", "Eureka J15 Ultra", "MOVA V50"]) assert.equal(brand(name), "Valetudo", name);
  // The model id brings the picture: a Dreame robot is white, an Ultra has its dock.
  const svg = (name) => vc.autoSvg({ kind: "robot", platform: "valetudo", model: vc.valetudoModel(name), name: "Robot", dock: {} });
  assert.equal(svg("Dreame X40 Ultra"), vc.autoSvg({ kind: "robot", platform: "dreame_vacuum", model: "dreame.vacuum.r2416", name: "Robot", dock: {} }));
  assert.notEqual(svg("Dreame X40 Ultra"), svg("Mystery M1"));
});

test("Valetudo: its error sensor, told by its attributes, shows the robot's message only while there is an error", () => {
  const error = "sensor.valetudo_robot_error";
  const render = (st) => {
    const card = new vc.VacuumCard();
    card.setConfig({ device: "vt", show_map: "never" });
    card.hass = valetudoHass(st);
    return card;
  };
  // « No error »: nothing shown.
  const quiet = render();
  assert.equal(quiet._error(quiet._dev), null);
  // An error, under any entity id: the message as Valetudo writes it.
  const attributes = { severity: { kind: "transient", level: "error" }, subsystem: "motors", message: "Main brush jammed" };
  const card = render({ [error]: { state: "Main brush jammed", attributes } });
  assert.equal(JSON.stringify(card._error(card._dev)), JSON.stringify({ entity: error, text: "Main brush jammed" }));
  assert.match(card.shadowRoot.innerHTML, /Main brush jammed/);
  // Another integration's sensor with the same attributes is not read.
  assert.equal(card._error({ ...card._dev, platform: "roborock" }), null);
});

test("Valetudo: the rooms are the map segments, cleaned through its MQTT command with the device's identifier", () => {
  const vacuum = "vacuum.valetudo_robot";
  const topic = "valetudo/QuietHappyOtter/MapSegmentationCapability/clean/set";
  const open = (config = {}) => {
    const hass = { ...valetudoHass(), callWS: () => assert.fail("no service lists Valetudo rooms") };
    const card = new vc.VacuumCard();
    card.setConfig({ device: "vt", show_map: "never", ...config });
    card.hass = hass;
    click(card, { action: "open_rooms", entity: vacuum });
    return { card, hass };
  };
  const { card, hass } = open();
  // The segments, by name; the sensor's own attributes (icon) are no room.
  const html = card.shadowRoot.innerHTML;
  assert.deepEqual([...html.matchAll(/data-action="toggle_room"[^>]*data-room="([^"]+)"/g)].map((m) => m[1]), ["18", "17", "16"]);
  assert.match(html, /Bedroom[\s\S]*Hallway[\s\S]*Kitchen/);
  assert.doesNotMatch(html, /vector-selection/);
  // Rooms in the order picked, as strings; one pass: Valetudo's default, no iterations.
  click(card, { action: "toggle_room", entity: vacuum, room: "17" });
  click(card, { action: "toggle_room", entity: vacuum, room: "16" });
  click(card, { action: "clean_rooms", entity: vacuum });
  assert.equal(JSON.stringify(hass.calls), JSON.stringify([["mqtt", "publish", { topic, payload: '{"segment_ids":["17","16"],"customOrder":true}' }]]));
  // Two passes, and another topic prefix (set in Valetudo).
  const other = open({ valetudo_topic_prefix: "home/robots" });
  click(other.card, { action: "toggle_room", entity: vacuum, room: "18" });
  click(other.card, { action: "set_passes", entity: vacuum, passes: "2" });
  click(other.card, { action: "clean_rooms", entity: vacuum });
  assert.equal(
    JSON.stringify(other.hass.calls),
    JSON.stringify([["mqtt", "publish", { topic: "home/robots/QuietHappyOtter/MapSegmentationCapability/clean/set", payload: '{"segment_ids":["18"],"customOrder":true,"iterations":2}' }]])
  );
  // mqtt.publish is an admin action: no room selector for another user, nor for a device without an MQTT identifier.
  const user = new vc.VacuumCard();
  user.setConfig({ device: "vt", show_map: "never" });
  user.hass = { ...valetudoHass(), user: { is_admin: false } };
  assert.doesNotMatch(user.shadowRoot.innerHTML, /data-action="open_rooms"/);
  const admin = new vc.VacuumCard();
  admin.setConfig({ device: "vt", show_map: "never" });
  admin.hass = { ...valetudoHass(), user: { is_admin: true } };
  assert.match(admin.shadowRoot.innerHTML, /data-action="open_rooms"/);
  const noId = valetudoHass();
  noId.devices = { ...noId.devices, vt: { ...noId.devices.vt, identifiers: [] } };
  const bare = new vc.VacuumCard();
  bare.setConfig({ device: "vt", show_map: "never" });
  bare.hass = noId;
  assert.doesNotMatch(bare.shadowRoot.innerHTML, /data-action="open_rooms"/);
  // Only the map segments sensor is read: not the error sensor, nor a sensor whose state is not its number of segments.
  const { isValetudoSegments } = vc;
  assert.equal(isValetudoSegments({ state: "1", attributes: { severity: { kind: "none" }, subsystem: "none", message: "" } }), false);
  assert.equal(isValetudoSegments({ state: "0", attributes: { icon: "mdi:bell" } }), false);
  assert.equal(isValetudoSegments({ state: "-47", attributes: { ssid: "Home", signal: -47 } }), false);
  assert.equal(isValetudoSegments({ state: "2", attributes: { 1: "Kitchen", 2: "Hallway", friendly_name: "Robot Map segments" } }), true);
});

test("Eufy: status, station, maintenance, rooms and error read from entities with no translation key (#143)", () => {
  const calls = [];
  const setup = (over = {}, model = "T2353") => {
    const st = { ...states };
    for (const [id, o] of Object.entries(over)) st[id] = { ...st[id], ...o, attributes: { ...st[id].attributes, ...o.attributes } };
    const hass = { ...makeHass(st), entities: { ...entities }, devices: { ...devices, ef1: { ...devices.ef1, model } } };
    hass.callService = (...a) => {
      calls.push(a);
      return Promise.resolve();
    };
    const card = new vc.VacuumCard();
    card.setConfig({ device: "Sunroom robot", show_map: "never", collapsed: [], language: "en" });
    card.hass = hass;
    return card;
  };
  const card = setup();
  const html = card.shadowRoot.innerHTML;
  assert.match(html, /title="Eufy"/);
  assert.equal(card._status(card._dev).state, "charging");
  assert.match(html, /Vacuum &amp; mop/);
  assert.match(html, /Cleaning tray/);
  assert.doesNotMatch(html, /button\.veranda_start_cleaning/, "not a routine");
  for (const b of ["empty_dust_bin", "wash_mop", "dry_mop"]) assert.match(html, new RegExp(`data-action="dock_press" data-entity="button\\.veranda_${b}"`));
  assert.doesNotMatch(html, /stop_dry_mop/);
  // 214 h left of the 360 h the integration gives, not of the figure of the card.
  const filter = card._consumableLevels(card._dev).find((c) => c.label === "filter");
  assert.equal(Math.round(filter.pct), 59);
  assert.equal(filter.resetKey && card._dev.entities[filter.resetKey], "button.veranda_reset_filter");

  // The station at work; the dry button then stops it.
  const drying = setup({ "sensor.veranda_dock_status": { state: "Drying" } });
  assert.equal(drying._status(drying._dev).state, "drying");
  assert.match(drying.shadowRoot.innerHTML, /btn running"[^>]*data-action="dock_press" data-entity="button\.veranda_stop_dry_mop"/);
  assert.match(decodeURIComponent(drying._picture(drying._dev, drying._status(drying._dev))), /class="heat/);
  const dockTile = (state, language = "fr") => {
    const c = setup({ "sensor.veranda_dock_status": { state } });
    c.setConfig({ device: "Sunroom robot", show_map: "never", collapsed: [], language });
    return c.shadowRoot.innerHTML;
  };
  assert.match(dockTile("Adding clean water"), /Remplissage d&#39;eau propre/);
  assert.match(dockTile("Cutting hair"), /Découpe des cheveux/);
  assert.match(dockTile("Self checking"), /Self checking/, "a status of a later version, as is");
  const emptying = setup({ "sensor.veranda_dock_status": { state: "Emptying dust" } });
  assert.match(decodeURIComponent(emptying._picture(emptying._dev, emptying._status(emptying._dev))), /class="evac/);

  // An error and an empty clean water tank.
  const bad = setup({ "sensor.veranda_error_message": { state: "WHEEL STUCK" }, "sensor.veranda_clean_water_level": { state: "Empty" } });
  assert.match(bad.shadowRoot.innerHTML, /Wheel stuck/);
  assert.equal(bad._dockProblem(bad._dev), true);
  assert.ok(!card._dockProblem(card._dev));

  // Rooms: from the vacuum's segments, cleaned by the integration's command.
  card._roomAction("open_rooms", "vacuum.veranda");
  assert.deepEqual(JSON.parse(JSON.stringify(card._rooms.list.map((r) => r.name))), ["Hallway", "Kitchen", "Office"]);
  card._roomAction("toggle_room", "vacuum.veranda", card._rooms.list[1].id);
  card._roomAction("clean_rooms", "vacuum.veranda");
  assert.deepEqual(JSON.parse(JSON.stringify(calls.at(-1))).slice(0, 3), ["vacuum", "send_command", { entity_id: "vacuum.veranda", command: "room_clean", params: { room_ids: [1] } }]);

  // A robot with no station nor mop (L60) keeps none of the entities the integration gives it all the same.
  const l60 = setup({}, "T2267");
  assert.doesNotMatch(l60.shadowRoot.innerHTML, /wash_mop|empty_dust_bin|mopping_cloth|cleaning_tray|dock_status/);
  // An auto-empty one (L60 SES) only empties; an unknown model shows what it reports.
  assert.match(setup({}, "T2277").shadowRoot.innerHTML, /empty_dust_bin/);
  assert.doesNotMatch(setup({}, "T2277").shadowRoot.innerHTML, /wash_mop/);
  assert.match(setup({}, "T9999").shadowRoot.innerHTML, /wash_mop/);
});

test("room_type: another room behind the device, in place of the living room", () => {
  const banner = (config) => {
    const card = new vc.VacuumCard();
    card.setConfig({ device: "saros", show_map: "never", ...config });
    card.hass = makeHass(states);
    return card.shadowRoot.innerHTML;
  };
  assert.match(banner({}), /<div class="vc-ground"/);
  assert.doesNotMatch(banner({}), /<svg class="room-backdrop"/);
  assert.match(banner({ room_type: "kitchen" }), /<svg class="room-furniture"/);
  assert.match(banner({ room_type: "kitchen" }), /\.room-furniture \{ position: absolute/, "in its place");
  assert.doesNotMatch(banner({ room_type: "kitchen" }), /<div class="vc-ground"/);
  assert.doesNotMatch(banner({ room_type: "none" }), /<svg class="room-furniture"/);
});

test("a setting opens its choices in the card and sends the one chosen (#155)", () => {
  const hass = makeHass();
  const card = new vc.VacuumCard();
  card.setConfig({ device: "x1" });
  card.hass = hass;
  const html = () => card.shadowRoot.innerHTML;
  const select = "select.studio_mode";
  assert.match(html(), new RegExp(`data-action="open_setting" data-entity="${select}" aria-expanded="false"`));
  click(card, { action: "open_setting", entity: select });
  assert.match(html(), /aria-expanded="true"/);
  assert.match(html(), /class="room on" data-action="set_setting"[^>]*data-value="vacuum_and_mop" aria-pressed="true"/);
  click(card, { action: "set_setting", entity: select, value: "mop" });
  assert.doesNotMatch(html(), /set_setting/, "closed once chosen");
  // The suction power is the vacuum's own; one setting is open at a time, and a second tap closes it.
  click(card, { action: "open_setting", entity: select });
  click(card, { action: "open_setting", entity: "vacuum.studio" });
  assert.match(html(), />Suction power</);
  assert.doesNotMatch(html(), /data-value="mop"/);
  click(card, { action: "set_setting", entity: "vacuum.studio", value: "max+" });
  assert.equal(
    JSON.stringify(hass.calls),
    JSON.stringify([
      ["select", "select_option", { entity_id: select, option: "mop" }],
      ["vacuum", "set_fan_speed", { entity_id: "vacuum.studio", fan_speed: "max+" }],
    ]),
  );
  click(card, { action: "open_setting", entity: select });
  click(card, { action: "open_setting", entity: select });
  assert.doesNotMatch(html(), /set_setting/);
  // An option's text is escaped; a mode that is only read (a sensor) opens its details.
  hass.states[select] = { ...hass.states[select], attributes: { ...hass.states[select].attributes, options: ["vacuum", '<img src=x onerror="a">'] } };
  card.hass = { ...hass };
  click(card, { action: "open_setting", entity: select });
  assert.doesNotMatch(html(), /<img src=x/);
  // The choice in force is not sent again; a new configuration closes the setting.
  const sent = hass.calls.length;
  let pressed = null;
  const chosen = { dataset: { action: "set_setting", entity: select, value: "vacuum" }, getAttribute: () => pressed };
  const press = () => card._onClick({ detail: 1, composedPath: () => [chosen], stopPropagation() {} });
  pressed = "true";
  press();
  assert.equal(hass.calls.length, sent);
  pressed = "false";
  press();
  assert.equal(hass.calls.length, sent + 1);
  click(card, { action: "open_setting", entity: select });
  card.setConfig({ device: "x1" });
  assert.doesNotMatch(html(), /set_setting/);
  assert.equal(card._settingOf({ entity_id: "sensor.mode", state: "mop", attributes: { options: ["mop", "vacuum"] } }), null);
});

test("mini card: the pill tells the robot from its station, and opens what asks for a look (#176)", () => {
  const SIDE = "sensor.aspirateur_brosse_laterale";
  const DIRTY = "binary_sensor.station_eau_sale";
  const mini = (changes = {}, config = {}) => {
    const st = { ...states, "sensor.aspirateur_capteurs": { ...states["sensor.aspirateur_capteurs"], state: "25" } };
    for (const [id, state] of Object.entries(changes)) st[id] = { ...st[id], state };
    const hass = makeHass(st);
    const card = new vc.VacuumMiniCard();
    card.setConfig({ device: "saros", show_map: "never", ...config });
    card.hass = hass;
    const events = [];
    card.dispatchEvent = (ev) => events.push(ev) > 0;
    return { card, hass, events, pill: () => /<span class="chip clickable[^>]*>[\s\S]*?chip-text">([^<]*)/.exec(card.shadowRoot.innerHTML)?.[1], html: () => card.shadowRoot.innerHTML };
  };
  const calm = mini();
  const status = calm.pill();
  assert.doesNotMatch(status, /Robot ·|Dock ·|to check/);
  // One of them: which it is, its detail at a click, the status under the title.
  const robot = mini({ [SIDE]: "4" });
  assert.match(robot.pill(), /^Robot · Side brush · 4/);
  assert.match(robot.html(), new RegExp(`class="chip clickable warn"[^>]*data-entity="${SIDE}"`));
  assert.match(robot.html(), new RegExp(`class="line2"[^>]*><span class="sub">${status}`));
  assert.match(mini({ [DIRTY]: "on" }).pill(), /^Dock · Dirty water · Full/);
  assert.equal(mini({ [SIDE]: "4" }, { show_consumables: false }).pill(), status);
  // Several: their number, then the list by robot and station; a line opens its entity and calls nothing.
  const both = mini({ [SIDE]: "4", [DIRTY]: "on" });
  assert.equal(both.pill(), "2 to check");
  click(both.card, { action: "see_asks" });
  assert.match(both.html(), /class="k">Robot<[\s\S]*Side brush[\s\S]*class="k">Dock<[\s\S]*Dirty water/);
  assert.doesNotMatch(both.html(), /data-action="(confirm_cancel|reset)"|data-action="open_maintenance"/);
  click(both.card, { entity: DIRTY });
  assert.equal(both.events.at(-1).detail.entityId, DIRTY);
  assert.doesNotMatch(both.html(), /dialog-open/);
  assert.equal(both.hass.calls.length, 0);
  // A page of this Home Assistant only.
  assert.match(mini({ [SIDE]: "4" }, { maintenance_path: "/maintenance" }).html(), /class="chip clickable warn"[^>]*data-action="open_maintenance"/);
  for (const maintenance_path of ["https://example.com", "//example.com", "/\\example.com", "javascript:alert(1)", 3]) assert.doesNotMatch(mini({ [SIDE]: "4" }, { maintenance_path }).html(), /open_maintenance/, String(maintenance_path));
});
