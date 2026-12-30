// The overview in a real page: which devices and in which order, its header, its buttons, the unfolded card, no redraw
// for nothing, a single device, and the editor. Needs Chromium (`npx playwright install chromium`).
import assert from "node:assert/strict";
import { after, test } from "node:test";
import { source } from "./source.mjs";

let browser = null;
try {
  const { chromium } = await import("playwright");
  browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
} catch {}
after(() => browser?.close());

const TAG = "vacuum-overview-card";
const state = (id, value, name, attributes = {}, min = 60) => {
  const at = new Date(Date.now() - min * 60000).toISOString();
  return [id, { entity_id: id, state: value, attributes: { friendly_name: name, ...attributes }, last_changed: at, last_updated: at }];
};
const STATES = [
  state("vacuum.down", "cleaning", "Downstairs", { supported_features: 12316 | 4 | 8 | 16 }),
  state("sensor.down_battery", "64", "Downstairs Battery", { device_class: "battery" }),
  state("sensor.down_progress", "40", "Downstairs Progress"),
  state("vacuum.up", "paused", "Upstairs", { supported_features: 12316 | 4 | 8 | 16 }),
  state("vacuum.attic", "docked", "Attic", { supported_features: 12316 | 4 | 8 | 16 }),
];
const ENTITIES = { "vacuum.down": ["living", "down"], "sensor.down_battery": ["living", "down", "battery"], "sensor.down_progress": ["living", "down", "clean_percent"], "vacuum.up": ["hall", "up"], "vacuum.attic": ["hall", "attic"] };
const home = () => ({
  states: Object.fromEntries(STATES),
  entities: Object.fromEntries(Object.entries(ENTITIES).map(([id, [area, device, key]]) => [id, { entity_id: id, area_id: area, device_id: device ?? id, platform: "roborock", translation_key: key ?? null }])),
  devices: { down: { id: "down", name: "Downstairs", model: "roborock.vacuum.a288" }, up: { id: "up", name: "Upstairs", model: "roborock.vacuum.a288" }, attic: { id: "attic", name: "Attic", model: "roborock.vacuum.a288" } },
  areas: { living: { area_id: "living", name: "Living room" }, hall: { area_id: "hall", name: "Hall" } },
  language: "en",
  locale: { language: "en" },
  themes: { darkMode: false },
  config: { unit_system: { temperature: "°C" } },
});

const live = (name, tag, config, run) =>
  test(name, { skip: !browser && "no Chromium" }, async () => {
    const page = await browser.newPage({ viewport: { width: 1000, height: 1600 } });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.setContent('<div id="root" style="width: 440px"></div>');
    await page.evaluate(() => customElements.define("ha-card", class extends HTMLElement {
      constructor() {
        super();
        this.attachShadow({ mode: "open" }).innerHTML = "<style>:host { display: block }</style><slot></slot>";
      }
    }));
    await page.addScriptTag({ content: source });
    await page.evaluate(([t, c, hass]) => {
      Object.assign(window, { calls: [], sent: [] });
      Object.assign(hass, { callService: async (...a) => void window.calls.push(a), callWS: async () => ({}), callApi: async () => [] });
      const el = document.createElement(t);
      window.el = el;
      el.addEventListener("config-changed", (ev) => window.sent.push(ev.detail.config));
      el.setConfig({ type: `custom:${t}`, ...c });
      document.querySelector("#root").append(el);
      el.hass = hass;
    }, [tag, config, home()]);
    try {
      await run(page);
      assert.deepEqual(errors, []);
    } finally {
      await page.close();
    }
  });
const ids = (page) => page.evaluate(() => window.el._items.map((x) => x.id));
const calls = (page) => page.evaluate(() => window.calls.splice(0));

live("the devices found, what is active first, an illustrated header unless told otherwise", TAG, {}, async (page) => {
  assert.deepEqual(await ids(page), ["vacuum.down", "vacuum.up", "vacuum.attic"]);
  assert.equal(await page.locator(".banner").count(), 1);
  assert.equal(await page.locator(".tile").count(), 3);
  assert.equal(await page.locator(".pill").first().innerText(), "1 working");
});

live("the order of the list, names of their own, hidden and unknown ones left out", TAG, { illustration: false, entities: [{ entity: "vacuum.attic", name: "Mine <b>", image: "qrevo" }, "vacuum.nowhere", { entity: "vacuum.up", hidden: true }, "vacuum.down"] }, async (page) => {
  assert.deepEqual(await ids(page), ["vacuum.attic", "vacuum.down"]);
  assert.equal(await page.locator(".banner").count(), 0);
  assert.equal(await page.locator(".txt b").first().innerText(), "Mine <b>");
});

live("its buttons act without unfolding anything", TAG, { illustration: false }, async (page) => {
  const button = (id, act) => page.locator(`.tile[data-id="${id}"] [data-act="${act}"]`);
  await button("vacuum.down", "pause").click();
  assert.deepEqual(await calls(page), [["vacuum", "pause", { entity_id: "vacuum.down" }]]);
  await button("vacuum.attic", "start").click();
  assert.deepEqual(await calls(page), [["vacuum", "start", { entity_id: "vacuum.attic" }]]);
  // Docked: nothing to send home.
  assert.equal(await button("vacuum.attic", "return_to_base").count(), 0);
  await page.locator('.plain [data-act="return_to_base"]').click();
  assert.deepEqual(await calls(page), [["vacuum", "return_to_base", { entity_id: ["vacuum.down", "vacuum.up"] }]]);
  // The one at work shows its room and how far it is.
  assert.match(await page.locator('.tile[data-id="vacuum.down"]').innerText(), /40\s?%/);
  assert.equal(await page.locator(".ovpanel").count(), 0);
});

live("a tap unfolds the full card, kept through the updates; the cross, Escape or a click elsewhere folds it back", TAG, {}, async (page) => {
  const hit = page.locator(".tile .hit").nth(1);
  await hit.click();
  const kept = await page.evaluate(() => {
    const card = window.el.shadowRoot.querySelector(".ovpanel > *");
    window.el.hass = { ...window.el.hass };
    return card === window.el.shadowRoot.querySelector(".ovpanel > *") && card.localName;
  });
  assert.equal(kept, "vacuum-card");
  await page.locator(".ovclose").click();
  assert.equal(await page.locator(".ovpanel").count(), 0);
  await hit.press("Enter");
  assert.equal(await page.locator(".ovpanel").count(), 1);
  await page.keyboard.press("Escape");
  assert.equal(await page.locator(".ovpanel").count(), 0);
  await hit.click();
  await page.mouse.click(900, 1500);
  assert.equal(await page.locator(".ovpanel").count(), 0);
});

live("nothing is drawn again when nothing shown has changed", TAG, {}, async (page) => {
  const drawn = await page.evaluate(() => {
    let n = 0;
    const draw = window.el._draw;
    window.el._draw = (...a) => {
      n++;
      return draw.apply(window.el, a);
    };
    for (let i = 0; i < 5; i++) window.el.hass = { ...window.el.hass };
    return n;
  });
  assert.equal(drawn, 0);
});

live("a single device is the card itself, unfolded under its own header", TAG, { entities: ["vacuum.attic"] }, async (page) => {
  assert.equal(await page.locator(".tile").count(), 0);
  assert.equal(await page.locator(".title").first().innerText(), "Attic");
  await page.locator(".hit").click({ position: { x: 20, y: 20 } });
  assert.equal(await page.locator(".ovpanel").count(), 1);
});

live("none: says so", TAG, { area: "nowhere" }, async (page) => {
  assert.equal(await page.locator(".none").innerText(), "No robot vacuum found");
});

live("the editor: another picture, the order, hidden, then automatic again", `${TAG}-editor`, {}, async (page) => {
  const last = () => page.evaluate(() => window.sent.at(-1).entities);
  assert.equal(await page.locator(".txt b").first().innerText(), STATES.find(([id]) => id === ["vacuum.down", "vacuum.up", "vacuum.attic"][0])[1].attributes.friendly_name);
  await page.locator('[data-act="pick"]').first().click();
  await page.locator('[data-value="dreame.vacuum.p2009"]').first().click();
  assert.deepEqual((await last())[0], { entity: ["vacuum.down", "vacuum.up", "vacuum.attic"][0], image: "dreame.vacuum.p2009" });
  await page.locator(".grip").first().press("ArrowDown");
  assert.equal((await last())[1].entity, ["vacuum.down", "vacuum.up", "vacuum.attic"][0]);
  await page.locator('[data-act="eye"]').first().click();
  assert.equal((await last())[0].hidden, true);
  await page.locator(".reset").click();
  assert.equal(await last(), undefined);
});

live("a tile near the end of the page unfolds under its row: the page never goes up, nor when it is folded back", TAG, {}, async (page) => {
  await page.setViewportSize({ width: 1000, height: 420 });
  await page.evaluate(() => {
    // As in Safari, nothing keeps in place what is on screen.
    document.documentElement.style.overflowAnchor = "none";
    for (const where of ["afterbegin", "beforeend"]) document.body.insertAdjacentHTML(where, '<div style="height: 900px"></div>');
  });
  const id = await page.locator(".tile").last().getAttribute("data-id");
  const tile = page.locator(`.tile[data-id="${id}"]`);
  const at = () => page.evaluate((id) => {
    const root = window.el.shadowRoot;
    const of = (n) => n?.getBoundingClientRect();
    return { y: Math.round(window.scrollY), tile: of(root.querySelector(`.tile[data-id="${id}"]`)).bottom, panel: of(root.querySelector(".ovpanel"))?.top };
  }, id);
  await page.evaluate((id) => {
    const box = window.el.shadowRoot.querySelector(`.tile[data-id="${id}"]`).getBoundingClientRect();
    window.scrollTo(0, window.scrollY + box.bottom - 300);
  }, id);
  const before = await at();
  await tile.locator(".hit").click({ position: { x: 90, y: 6 } });
  await page.waitForTimeout(700);
  const open = await at();
  assert.ok(open.y >= before.y, `${before.y} -> ${open.y}`);
  assert.ok(open.panel >= open.tile && open.panel - open.tile < 40, JSON.stringify(open));
  await tile.locator(".hit").click({ position: { x: 90, y: 6 } });
  await page.waitForTimeout(100);
  const folded = await at();
  assert.equal(folded.panel, undefined);
  assert.equal(folded.y, open.y);
  assert.ok(Math.abs(folded.tile - open.tile) < 1);
});

live("a device that changes keeps its place under the finger, then takes its own", TAG, {}, async (page) => {
  const places = await page.evaluate(() => {
    const order = () => window.el._items.map((x) => x.id).join();
    const change = (patch) => {
      const { hass } = window.el;
      window.el.hass = { ...hass, states: { ...hass.states, "vacuum.attic": { ...hass.states["vacuum.attic"], ...patch } } };
    };
    const before = order();
    window.el.shadowRoot.querySelector("ha-card").dispatchEvent(new Event("pointermove", { bubbles: true, composed: true }));
    change({ state: "cleaning" });
    const held = order();
    window.el._settled = 0;
    window.el.hass = { ...window.el.hass };
    return { before, held, after: order() };
  });
  assert.equal(places.held, places.before);
  assert.notEqual(places.after, places.before);
});

live("the editor configures the card it draws with once, not at each update", `${TAG}-editor`, {}, async (page) => {
  const times = await page.evaluate(() => {
    let n = 0;
    const probe = window.el._card;
    const set = probe.setConfig;
    probe.setConfig = (...a) => {
      n++;
      return set.apply(probe, a);
    };
    for (let i = 0; i < 5; i++) window.el.hass = { ...window.el._hass };
    return n;
  });
  assert.equal(times, 0);
});

live("a new alert takes its place ten seconds after the card was touched, by itself", TAG, {}, async (page) => {
  const places = await page.evaluate(async () => {
    const { el } = window;
    const at = () => el._items.findIndex((x) => x.id === "vacuum.attic");
    const before = at();
    el.shadowRoot.querySelector("ha-card").dispatchEvent(new Event("pointermove", { bubbles: true, composed: true }));
    el._settled = Date.now() - 9700;
    const { hass } = el;
    el.hass = { ...hass, states: { ...hass.states, "vacuum.attic": { ...hass.states["vacuum.attic"], ...{ state: "error" } } } };
    const held = at();
    await new Promise((r) => setTimeout(r, 600));
    return { before, held, after: at() };
  });
  assert.ok(places.before > 0);
  assert.equal(places.held, places.before);
  // After the robot at work.
  assert.equal(places.after, 1);
  assert.ok(places.before > 1);
});

live("the button of a tile is round and its icon in its middle, on a phone too", TAG, {}, async (page) => {
  const seen = await page.evaluate(async () => {
    const out = [];
    for (const width of [800, 440, 360]) {
      document.querySelector("#root").style.width = document.body.style.width = `${width}px`;
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      for (const b of window.el.shadowRoot.querySelectorAll(".tile .act")) {
        const [box, icon] = [b, b.querySelector("svg, ha-icon")].map((n) => n.getBoundingClientRect());
        out.push([box.width, box.height, Math.abs(icon.x + icon.width / 2 - box.x - box.width / 2) < 1, Math.abs(icon.y + icon.height / 2 - box.y - box.height / 2) < 1].join());
      }
    }
    return out;
  });
  assert.ok(seen.length >= 3);
  assert.deepEqual([...new Set(seen)], ["40,40,true,true"]);
});

live("the card folds on its header, by itself when nothing is on in it", TAG, { illustration: false, fold: "auto" }, async (page) => {
  const now = () => page.evaluate(() => [window.el.hasAttribute("folded"), window.el.shadowRoot.querySelector(".ovfold")?.getAttribute("aria-expanded"), !!window.el.shadowRoot.querySelector(".tile")?.getBoundingClientRect().height]);
  // Something is on, open or running there
  assert.deepEqual(await now(), [false, "true", true]);
  // A press anywhere on the header, which nothing else takes
  await page.locator(".ovfold").click({ position: { x: 4, y: 4 } });
  assert.deepEqual(await now(), [true, "false", false]);
  await page.evaluate(() => {
    window.el.hass = { ...window.el.hass ?? window.el._hass, themes: { darkMode: true } };
  });
  assert.deepEqual(await now(), [true, "false", false], "as it was left");
  assert.equal(await page.evaluate(() => window.el._awake([{}, {}])), false);
  const set = (fold) => page.evaluate((f) => window.el.setConfig({ ...window.el._config, fold: f }), fold);
  await set(true);
  assert.deepEqual(await now(), [true, "false", false]);
  await set(false);
  assert.deepEqual(await now(), [false, "true", true]);
  await set(undefined);
  assert.deepEqual(await now(), [false, undefined, true], "nothing to fold unless asked");
});

live("a list of one keeps the header of the lists with `fold`, and its own without", TAG, { illustration: false }, async (page) => {
  const read = (fold) => page.evaluate(([tag, more]) => {
    const { hass, _items } = window.el;
    const one = document.createElement(tag);
    one.setConfig({ type: `custom:${tag}`, title: "The list", illustration: false, entities: [_items[0].id], ...more });
    document.body.append(one);
    one.hass = hass;
    const $ = (s) => one.shadowRoot.querySelector(s);
    const seen = [!!$(".lone"), !!$(".ovfold"), $(".head .title")?.textContent ?? null, one.shadowRoot.querySelectorAll(".tile.wide").length, $(".head .sub")?.textContent === one._items[0].name];
    one.remove();
    return seen;
  }, [TAG, fold == null ? {} : { fold }]);
  assert.deepEqual(await read(false), [false, true, "The list", 1, true]);
  assert.deepEqual((await read()).slice(0, 2), [true, false]);
});

live("the drawings of a device, for a page that lets them be chosen: those of the editor, whatever is set", TAG, {}, async (page) => {
  const r = await page.evaluate((entity) => {
    const el = document.querySelector("#root").firstElementChild;
    const read = (more) => el.constructor.pictures({ hass: el._hass, entry: { entity, name: "Here", ...more }, language: "en" });
    const { options, auto, list } = read();
    return { options, auto, list, same: read({ image: list.at(-1).value }).auto };
  }, "vacuum.down");
  assert.deepEqual(r.options, ["image", "color"]);
  assert.ok(r.auto);
  assert.equal(r.same, r.auto, "the one it has by itself, whatever is set");
  assert.ok(r.list.length > 5 && r.list.every((x) => r.options.includes(x.option) && x.value && x.label && /<(svg|img)/.test(x.art)));
});
