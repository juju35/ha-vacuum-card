// Dreame Vacuum: the wash map of the last job, from the map camera's cleaning history (#125).
import assert from "node:assert/strict";
import { test } from "node:test";
import { devices, entities, states } from "../scripts/mock-states.mjs";
import { load } from "./load.mjs";

const CAMERA = "camera.etage_carte";
const proxy = (token, index = 1, v = 1764400000) => `/api/camera_history_map_proxy/${CAMERA}?token=${token}&index=${index}&v=${v}`;
const history = (token = "a") => ({
  [`1: 11/29 10:12 - Cleaning (Completed)`]: proxy(token),
  [`2: 11/28 09:40 - Sweeping (Completed)`]: proxy(token, 2, 1764318000),
});
const hassWith = (attrs) => ({
  entities,
  devices,
  language: "en",
  callService() {},
  states: { ...states, [CAMERA]: { ...states[CAMERA], attributes: { ...states[CAMERA].attributes, ...attrs } } },
});

// A card with fetch answering the record's map data: `cleaning_map_data` when `wash` is true.
const setup = (wash, config = {}) => {
  const vc = load();
  const calls = [];
  vc.window.fetch = async (url) => {
    calls.push(url);
    return { ok: true, json: async () => (wash ? { cleaning_map_data: { size: [0] } } : { size: [0] }) };
  };
  const card = new vc.VacuumCard();
  card.setConfig({ device: "l10", show_map: "always", collapsed: [], ...config });
  return { vc, card, calls };
};
const settle = () => new Promise((r) => setTimeout(r, 0));
const click = (card, dataset) => card._onClick({ composedPath: () => [{ dataset }], stopPropagation() {}, detail: 1 });

test("the live / wash switch shows up once the last job is known to have a wash map", async () => {
  const { card, calls } = setup(true);
  card.hass = hassWith({ cleaning_history_picture: history() });
  assert.doesNotMatch(card.shadowRoot.innerHTML, /class="map-views"/); // not known yet
  assert.deepEqual(calls, [`${proxy("a")}&data=1`]); // the latest record ("1: …"), once
  await settle(); // redrawn as soon as it is known
  const html = card.shadowRoot.innerHTML;
  assert.match(html, /class="map-views"/);
  assert.match(html, /data-view="live" aria-pressed="true">Live</);
  assert.match(html, /data-view="wash" aria-pressed="false">Wash map</);
  assert.match(html, new RegExp(`data-map="${CAMERA}"`));
  // A rotated access token is the same record: no new fetch.
  card.hass = hassWith({ cleaning_history_picture: history("b") });
  assert.equal(calls.length, 1);
});

test("the wash view shows the record drawn with cleaning=1, enlarged the same way", async () => {
  const { card, vc } = setup(true);
  card.hass = hassWith({ cleaning_history_picture: history() });
  await settle();
  click(card, { action: "map_view", view: "wash" });
  const html = card.shadowRoot.innerHTML;
  assert.match(html, new RegExp(`data-map="${CAMERA}#wash"`));
  assert.match(html, /data-view="wash" aria-pressed="true"/);
  assert.match(html, /alt="Wash map"/);
  assert.equal(card._mapUrl(`${CAMERA}#wash`), `${proxy("a")}&cleaning=1`);
  card._zoomMap(`${CAMERA}#wash`);
  const overlay = vc.document.body.children.at(-1);
  assert.equal(overlay.children[0].children[0].getAttribute("src"), `${proxy("a")}&cleaning=1`);
  card._closeZoom();
  click(card, { action: "map_view", view: "live" });
  assert.match(card.shadowRoot.innerHTML, new RegExp(`data-map="${CAMERA}"`));
});

test("no switch for a job without a wash map, without history or with wash_map: false", async () => {
  const none = setup(false);
  none.card.hass = hassWith({ cleaning_history_picture: history() });
  await settle();
  none.card.hass = hassWith({ cleaning_history_picture: history() });
  assert.doesNotMatch(none.card.shadowRoot.innerHTML, /class="map-views"/);

  const empty = setup(true);
  empty.card.hass = hassWith({});
  assert.deepEqual(empty.calls, []);
  assert.doesNotMatch(empty.card.shadowRoot.innerHTML, /class="map-views"/);

  const off = setup(true, { wash_map: false });
  off.card.hass = hassWith({ cleaning_history_picture: history() });
  await settle();
  off.card.hass = hassWith({ cleaning_history_picture: history() });
  assert.deepEqual(off.calls, []);
  assert.doesNotMatch(off.card.shadowRoot.innerHTML, /class="map-views"/);
});

test("a failed fetch of the record leaves the live map alone", async () => {
  const { card, vc } = setup(true);
  vc.window.fetch = async () => {
    throw new Error("offline");
  };
  card.hass = hassWith({ cleaning_history_picture: history() });
  await settle();
  card.hass = hassWith({ cleaning_history_picture: history() });
  assert.doesNotMatch(card.shadowRoot.innerHTML, /class="map-views"/);
});

test("crop is not applied to the wash map", () => {
  const { card } = setup(true, { crop: { top: 10 } });
  card._mapSizes = { [`${CAMERA}#wash`]: { w: 400, h: 220 }, [CAMERA]: { w: 400, h: 220 } };
  assert.equal(card._mapCrop(`${CAMERA}#wash`), null);
  assert.ok(card._mapCrop(CAMERA));
});
