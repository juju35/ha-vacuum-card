// Vacuum Map: the map section of a Roborock robot shows its vacuum-map-card when that element is defined.
import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { devices, entities, states } from "../scripts/mock-states.mjs";
import { load } from "./load.mjs";

// A fresh sandbox per test: no custom element, overlay, window.Image or timer left by another test, so each test
// passes alone and in any order.
let vc;
beforeEach(() => {
  vc = load();
});
const hass = { entities, devices, states, language: "en", callService() {} };

const render = (config) => {
  const card = new vc.VacuumCard();
  card.setConfig({ device: "saros", show_map: "always", collapsed: [], ...config });
  card.hass = hass;
  return card.shadowRoot.innerHTML;
};

test("without Vacuum Map, the map picture", () => {
  assert.doesNotMatch(render({}), /data-vector-map/);
});

// Vacuum Map installed: a stand-in vacuum-map-card element, registered in this test's sandbox.
const defineVectorMap = () => {
  const configs = [];
  vc.window.customElements.define(
    "vacuum-map-card",
    class {
      setConfig(config) {
        configs.push(config);
      }
    },
  );
  return configs;
};

test("with Vacuum Map, its map instead of the picture, unless vector_map is false or map_entity is set", () => {
  defineVectorMap();
  const html = render({ vector_map_options: { view: "3d" } });
  assert.match(html, /data-action="zoom_vector"/);
  assert.match(html, /data-vector-map="vacuum\.[a-z0-9_]+"/);
  assert.doesNotMatch(render({ vector_map: false }), /data-vector-map/);
  assert.doesNotMatch(render({ map_entity: "camera.dustbusters_map" }), /data-vector-map/);
});

test("an update while the map is kept in place (no new slot) keeps it, without an error", () => {
  const card = new vc.VacuumCard();
  card.setConfig({ device: "saros", show_map: "always", collapsed: [] });
  card.hass = hass;
  const configs = [];
  const map = {
    attrs: { "data-vm-entity": "vacuum.saros" },
    getAttribute(n) {
      return this.attrs[n] ?? null;
    },
    setConfig(c) {
      configs.push(c);
    },
  };
  card._vectorMap = map;
  card.shadowRoot.querySelector = () => null;
  card.shadowRoot.contains = (n) => n === map;
  assert.doesNotThrow(() => card._placeVectorMap());
  assert.equal(configs.at(-1).entity, "vacuum.saros");
  assert.equal(map.hass, hass);
  card._placeVectorMap();
  assert.equal(configs.length, 1, "same robot: configured once");
});

test("the mini card shows the map under the robot as the full card does (show_map, while cleaning by default)", () => {
  defineVectorMap();
  const mini = (config) => {
    const card = new vc.VacuumMiniCard();
    card.setConfig({ device: "saros", ...config });
    card.hass = hass;
    return card.shadowRoot.innerHTML;
  };
  assert.match(mini({ show_map: "always" }), /<div class="map-wrap"><div class="map vector/);
  assert.doesNotMatch(mini({ show_map: "never" }), /<div class="map-wrap">/);
});

test("a Roomba+ robot gets the Vacuum Map only when Vacuum Map lists Roomba+ (1.8.0), the core iRobot one never", () => {
  // An older Vacuum Map (no platforms): Roborock only, the Roomba+ map picture stays
  defineVectorMap();
  assert.equal(vc.vectorMapOn({ platform: "roborock" }, {}), true);
  assert.equal(vc.vectorMapOn({ platform: "roomba_plus" }, {}), false);
  vc.window.customElements.get("vacuum-map-card").platforms = ["roborock", "roomba_plus"];
  assert.equal(vc.vectorMapOn({ platform: "roomba_plus" }, {}), true);
  assert.equal(vc.vectorMapOn({ platform: "roomba" }, {}), false);
  assert.equal(vc.vectorMapOn({ platform: "roomba_plus" }, { vector_map: false }), false);
});

test("a Eufy robot gets the Vacuum Map only when its integration has a map camera", () => {
  defineVectorMap();
  vc.window.customElements.get("vacuum-map-card").platforms = ["roborock", "robovac_mqtt"];
  const eufy = (...ids) => {
    const entities = Object.fromEntries(ids.map(([id, name]) => [id, { entity_id: id, name, device_id: "e", platform: "robovac_mqtt" }]));
    return vc.resolve({ states: {}, entities, devices: { e: { name: "Eufy", model: "T2080A", identifiers: [["robovac_mqtt", "e"]] } } }).devices[0];
  };
  const vacuum = ["vacuum.eufy", null];
  assert.equal(vc.vectorMapOn(eufy(vacuum, ["camera.eufy_map", "Map"]), {}), true);
  // An older RoboVac, or a robot followed through Tuya's cloud; its live camera is no map
  assert.equal(vc.vectorMapOn(eufy(vacuum), {}), false);
  assert.equal(vc.vectorMapOn(eufy(vacuum, ["camera.eufy_camera", "Camera"]), {}), false);
});

test("an Ecovacs robot gets the Vacuum Map only with a map image", () => {
  defineVectorMap();
  vc.window.customElements.get("vacuum-map-card").platforms = ["ecovacs", "narwal"];
  assert.equal(vc.vectorMapOn({ platform: "ecovacs", extra: { image: ["image.deebot_map"] } }, {}), true);
  assert.equal(vc.vectorMapOn({ platform: "ecovacs", extra: {} }, {}), false);
  assert.equal(vc.vectorMapOn({ platform: "narwal", extra: {} }, {}), true);
});

// valetudo-map-card: the map section of a Valetudo robot. It reads the map of camera.<object id>_map_data.
const valetudoHass = {
  ...hass,
  states: { ...states, "camera.buanderie_map_data": { entity_id: "camera.buanderie_map_data", state: "idle", attributes: {} } },
};
const renderValetudo = (config, h = valetudoHass) => {
  const card = new vc.VacuumCard();
  card.setConfig({ device: "vt1", show_map: "always", collapsed: [], ...config });
  card.hass = h;
  return card.shadowRoot.innerHTML;
};
const defineValetudoMap = () => vc.window.customElements.define("valetudo-map-card", class {});

test("a Valetudo robot gets valetudo-map-card when it is installed and its map camera exists", () => {
  assert.doesNotMatch(renderValetudo({}), /data-map-card/);
  defineValetudoMap();
  const html = renderValetudo({});
  assert.match(html, /data-vector-map="vacuum\.buanderie" data-map-card="valetudo-map-card"/);
  // Enlarged on click, as Vacuum Map is (a full-screen copy, see _zoomMapCard).
  assert.match(html, /class="map vector valetudo clickable"[^>]*data-action="zoom_vector"/);
  assert.doesNotMatch(renderValetudo({}, hass), /data-map-card/, "no camera with the name it reads");
  assert.doesNotMatch(renderValetudo({ valetudo_map: false }), /data-map-card/);
  assert.doesNotMatch(renderValetudo({ map_entity: "camera.buanderie_carte" }), /data-map-card/);
  // Vacuum Map does not take a Valetudo robot.
  vc.window.customElements.define("vacuum-map-card", class {});
  assert.doesNotMatch(renderValetudo({}), /data-map-card="vacuum-map-card"/);
});

test("valetudo-map-card is zoomed to the width it gets, enlarged only in full screen", () => {
  // An element whose natural size is 560 × 300 (its width at max-content), as valetudo-map-card draws its map.
  const el = { style: {}, get offsetWidth() { return this.style.width === "max-content" ? 560 : 400; }, offsetHeight: 300 };
  vc.fitMap(el, 420);
  assert.equal(el.style.zoom, "0.75");
  assert.equal(el.style.width, "");
  vc.fitMap(el, 800);
  assert.equal(el.style.zoom, "", "never enlarged in the card");
  vc.fitMap(el, 1120, 900, true);
  assert.equal(el.style.zoom, "2", "full screen: as large as the screen allows");
  vc.fitMap(el, 1120, 450, true);
  assert.equal(el.style.zoom, "1.5", "and as high");
  vc.fitMap(el, 0);
  assert.equal(el.style.zoom, "1.5", "no box yet: left as it is");
});

test("valetudo-map-card shows only its map, with the object id of the vacuum and valetudo_map_options", () => {
  const card = new vc.VacuumCard();
  card.setConfig({ device: "vt1", valetudo_map_options: { map_scale: 0.8, show_path: false } });
  const config = card._vectorMapConfig("vacuum.buanderie", "valetudo-map-card");
  assert.equal(config.vacuum, "buanderie");
  assert.equal(config.title, "");
  assert.equal(config.map_scale, 0.8);
  assert.equal(config.show_path, false);
  for (const key of ["show_status", "show_battery_level", "show_start_button", "show_pause_button", "show_stop_button", "show_home_button", "show_locate_button"])
    assert.equal(config[key], false, key);
  // Vacuum Map keeps its own configuration.
  assert.equal(card._vectorMapConfig("vacuum.saros", "vacuum-map-card").entity, "vacuum.saros");
});

test("valetudo-map-card gets every hass update, to load its new map frames", () => {
  const card = new vc.VacuumCard();
  card.setConfig({ device: "vt1" });
  card._vectorMap = { localName: "valetudo-map-card" };
  card.shadowRoot.contains = () => false;
  card.hass = valetudoHass;
  const next = { ...valetudoHass };
  card.hass = next;
  assert.equal(card._vectorMap.hass, next);
});

test("map cards defined later: waited for once per page, and only the cards still on it are drawn again", async () => {
  const waits = {};
  const asked = [];
  vc.window.customElements.whenDefined = (tag) => {
    asked.push(tag);
    return new Promise((resolve) => {
      waits[tag] = resolve;
    });
  };
  const make = () => {
    const card = new vc.VacuumCard();
    card.setConfig({ device: "saros" });
    card.connectedCallback();
    card.updates = 0;
    card._update = () => card.updates++;
    return card;
  };
  const gone = make();
  const shown = make();
  assert.deepEqual(asked, ["vacuum-map-card", "valetudo-map-card"]);
  gone.disconnectedCallback();
  waits["vacuum-map-card"]();
  await new Promise((r) => setTimeout(r, 0));
  assert.equal(gone.updates, 0);
  assert.equal(shown.updates, 1);
  shown.disconnectedCallback();
});
