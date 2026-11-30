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

// A fetch answering the record's map data with `answer` (a function of the call number), counting the calls.
const fetching = (vc, answer) => {
  const calls = [];
  vc.window.fetch = async (url) => {
    calls.push(url);
    return answer(calls.length);
  };
  return calls;
};
const json = (data) => ({ ok: true, json: async () => data });
const withVacuum = (hass, state) => ({ ...hass, states: { ...hass.states, "vacuum.etage": { ...hass.states["vacuum.etage"], state } } });

// The card's clock (frozen by load.mjs) moved to `ms` after its start.
const at = (vc, ms) => {
  const t0 = at.t0.get(vc) ?? at.t0.set(vc, vc.window.Date.now()).get(vc);
  vc.window.Date.now = () => t0 + ms;
};
at.t0 = new WeakMap();

test("an HTTP error is not kept: asked again after the 60 s backoff, then kept", async () => {
  const vc = load();
  at(vc, 0);
  const calls = fetching(vc, (n) => (n === 1 ? { ok: false, status: 502, json: async () => ({}) } : json({ cleaning_map_data: { size: [0] } })));
  const card = new vc.VacuumCard();
  card.setConfig({ device: "l10", show_map: "always", collapsed: [] });
  card.hass = hassWith({ cleaning_history_picture: history() });
  await settle();
  card.hass = hassWith({ cleaning_history_picture: history("b") });
  assert.equal(calls.length, 1); // not before the backoff
  assert.doesNotMatch(card.shadowRoot.innerHTML, /class="map-views"/);
  at(vc, 59999);
  card.hass = hassWith({ cleaning_history_picture: history("b") });
  assert.equal(calls.length, 1, "still within the backoff");
  at(vc, 60000); // the backoff is over
  card.hass = hassWith({ cleaning_history_picture: history("c") });
  await settle();
  assert.equal(calls.length, 2);
  assert.match(card.shadowRoot.innerHTML, /class="map-views"/);
  card.hass = hassWith({ cleaning_history_picture: history("d") });
  assert.equal(calls.length, 2); // a definitive answer is kept
});

test("unreadable map data is asked again too; cleaning_map_data: null is a definitive no", async () => {
  const vc = load();
  at(vc, 0);
  const calls = fetching(vc, (n) => (n === 1 ? { ok: true, json: async () => JSON.parse("<html>") } : json({ cleaning_map_data: null })));
  const card = new vc.VacuumCard();
  card.setConfig({ device: "l10", show_map: "always", collapsed: [] });
  card.hass = hassWith({ cleaning_history_picture: history() });
  await settle();
  at(vc, 60000);
  card.hass = hassWith({ cleaning_history_picture: history() });
  await settle();
  assert.equal(calls.length, 2);
  at(vc, 120000);
  card.hass = hassWith({ cleaning_history_picture: history() });
  assert.equal(calls.length, 2); // no wash map: known, never asked again
  assert.doesNotMatch(card.shadowRoot.innerHTML, /class="map-views"/);
});

test("a record that does not answer within 15 s is aborted, then asked again after the backoff", async () => {
  // Fake AbortController and setTimeout in the card's sandbox: the 15 s timer is fired by hand, no real wait.
  const timers = [];
  const cleared = [];
  class AbortController {
    constructor() {
      this.signal = { aborted: false, listeners: [], addEventListener: (_, fn) => this.signal.listeners.push(fn) };
    }
    abort() {
      this.signal.aborted = true;
      for (const fn of this.signal.listeners) fn();
    }
  }
  const vc = load({
    AbortController,
    setTimeout: (fn, ms) => timers.push({ fn, ms }) - 1,
    clearTimeout: (id) => cleared.push(id),
  });
  at(vc, 0);
  const calls = [];
  vc.window.fetch = (url, init) => {
    calls.push({ url, init });
    // The first request hangs until aborted; the next one answers.
    if (calls.length > 1) return Promise.resolve(json({ cleaning_map_data: { size: [0] } }));
    return new Promise((_, reject) => init.signal.addEventListener("abort", () => reject(new Error("aborted"))));
  };
  const card = new vc.VacuumCard();
  card.setConfig({ device: "l10", show_map: "always", collapsed: [] });
  card.hass = hassWith({ cleaning_history_picture: history() });
  assert.equal(calls.length, 1);
  assert.ok(calls[0].init?.signal, "the request can be aborted");
  const timeout = timers.findIndex((t) => t.ms === 15000);
  assert.ok(timeout >= 0, "a 15 s timeout is armed");
  await settle();
  assert.equal(calls[0].init.signal.aborted, false, "not aborted before the timeout");
  timers[timeout].fn(); // 15 s later
  assert.equal(calls[0].init.signal.aborted, true);
  await settle();
  assert.ok(cleared.includes(timeout), "the timer is cleared once the request is over");
  assert.doesNotMatch(card.shadowRoot.innerHTML, /class="map-views"/);
  card.hass = hassWith({ cleaning_history_picture: history() });
  assert.equal(calls.length, 1, "not asked again before the backoff");
  at(vc, 60000);
  card.hass = hassWith({ cleaning_history_picture: history() });
  assert.equal(calls.length, 2);
  await settle();
  assert.match(card.shadowRoot.innerHTML, /class="map-views"/);
});

test("the cards of a page share the answer: one fetch per record", async () => {
  const vc = load();
  const calls = fetching(vc, () => json({ cleaning_map_data: { size: [0] } }));
  const cards = [new vc.VacuumCard(), new vc.VacuumCard(), new vc.VacuumMiniCard()];
  for (const card of cards) {
    card.setConfig({ device: "l10", show_map: "always", collapsed: [] });
    card.hass = hassWith({ cleaning_history_picture: history() });
  }
  await settle();
  assert.equal(calls.length, 1);
  assert.match(cards[1].shadowRoot.innerHTML, /class="map-views"/); // redrawn once known, every card waiting for it
});

test("a new job brings the live map back and hides the switch until it is over", async () => {
  const { card } = setup(true);
  const hass = hassWith({ cleaning_history_picture: history() });
  card.hass = hass;
  await settle();
  click(card, { action: "map_view", view: "wash" });
  assert.match(card.shadowRoot.innerHTML, new RegExp(`data-map="${CAMERA}#wash"`));
  card.hass = withVacuum(hass, "cleaning");
  let html = card.shadowRoot.innerHTML;
  assert.doesNotMatch(html, /class="map-views/);
  assert.match(html, new RegExp(`data-map="${CAMERA}"`));
  card.hass = withVacuum(hass, "returning");
  assert.doesNotMatch(card.shadowRoot.innerHTML, /class="map-views/);
  card.hass = withVacuum(hass, "docked");
  html = card.shadowRoot.innerHTML;
  assert.match(html, /data-view="live" aria-pressed="true"/);
  assert.match(html, new RegExp(`data-map="${CAMERA}"`));
});

test("the card left the page: back to the live map", async () => {
  const { card } = setup(true);
  card.hass = hassWith({ cleaning_history_picture: history() });
  await settle();
  click(card, { action: "map_view", view: "wash" });
  card.disconnectedCallback();
  card.connectedCallback();
  assert.match(card.shadowRoot.innerHTML, /data-view="live" aria-pressed="true"/);
});

test("while a new record is looked at, the switch row keeps its room", async () => {
  const vc = load();
  let release;
  const calls = fetching(vc, (n) => (n === 1 ? json({ cleaning_map_data: { size: [0] } }) : new Promise((r) => (release = () => r(json({}))))));
  const card = new vc.VacuumCard();
  card.setConfig({ device: "l10", show_map: "always", collapsed: [] });
  card.hass = hassWith({ cleaning_history_picture: history() });
  await settle();
  const next = { "1: 11/30 08:00 - Sweeping (Completed)": proxy("a", 1, 1764489600), ...history() };
  card.hass = hassWith({ cleaning_history_picture: next });
  assert.equal(calls.length, 2);
  assert.match(card.shadowRoot.innerHTML, /class="map-views pending" aria-hidden="true"/);
  release();
  await settle();
  await settle();
  assert.doesNotMatch(card.shadowRoot.innerHTML, /class="map-views/); // no wash map for that one
});

test("the mini card shows the switch in its expanded view", async () => {
  const vc = load();
  fetching(vc, () => json({ cleaning_map_data: { size: [0] } }));
  const card = new vc.VacuumMiniCard();
  card.setConfig({ device: "l10", show_map: "always", collapsed: [] });
  card.hass = hassWith({ cleaning_history_picture: history() });
  await settle();
  const html = card.shadowRoot.innerHTML;
  assert.match(html, /class="map-views"/);
  assert.match(html, /data-view="wash" aria-pressed="false">Wash map</);
  click(card, { action: "map_view", view: "wash" });
  assert.match(card.shadowRoot.innerHTML, new RegExp(`data-map="${CAMERA}#wash"`));
});

// keep_last_map: the live map's node, set aside while the wash map is shown, comes back with its frozen frame.
test("keep_last_map keeps the frozen frame across Live → Wash map → Live", async () => {
  const { card } = setup(true, { keep_last_map: true });
  const dom = new Map(); // map id → <img> in the card
  const fakeImg = (id) => ({
    dataset: { map: id },
    style: { cssText: "" },
    alt: "",
    attrs: {},
    isConnected: true,
    getAttribute(n) {
      return n in this.attrs ? this.attrs[n] : null;
    },
    setAttribute(n, v) {
      this.attrs[n] = String(v);
    },
    hasAttribute(n) {
      return n in this.attrs;
    },
    addEventListener() {},
    replaceWith(old) {
      this.isConnected = false;
      old.isConnected = true;
      dom.set(id, old);
    },
  });
  card.shadowRoot.querySelectorAll = (sel) => {
    if (sel !== "img[data-map]") return [];
    const ids = [...card.shadowRoot.innerHTML.matchAll(/data-map="([^"]+)"/g)].map((m) => m[1]);
    for (const [id, n] of dom)
      if (!ids.includes(id)) {
        n.isConnected = false;
        dom.delete(id);
      }
    return ids.map((id) => {
      if (!dom.has(id)) dom.set(id, fakeImg(id));
      return dom.get(id);
    });
  };
  const picture = (p) => ({ entity_picture: `/api/camera_proxy/${CAMERA}?token=${p}`, cleaning_history_picture: history() });
  card.hass = withVacuum(hassWith(picture("job")), "cleaning");
  card.hass = withVacuum(hassWith(picture("docked")), "docked"); // the job is over: frozen
  await settle();
  assert.equal(card._mapNodes.get(CAMERA).getAttribute("src"), `/api/camera_proxy/${CAMERA}?token=job`);
  click(card, { action: "map_view", view: "wash" });
  assert.equal(card._mapNodes.get(`${CAMERA}#wash`).getAttribute("src"), `${proxy("a")}&cleaning=1`);
  click(card, { action: "map_view", view: "live" });
  assert.equal(card._mapNodes.get(CAMERA).getAttribute("src"), `/api/camera_proxy/${CAMERA}?token=job`);
});
