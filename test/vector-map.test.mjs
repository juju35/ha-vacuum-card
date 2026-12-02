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
