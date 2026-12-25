// The card in parents outside the native views (layout-card, button-card, a grid or horizontal stack): it neither
// falls to its borders where it is sized by its content (inline-block, a grid "auto" column) nor refuses to shrink
// below its natural width in a "1fr 1fr" grid or a flex row, placed directly or wrapped in a <div>.
// Rendered in Chromium when Playwright and its browser are installed (`npx playwright install chromium`, or CHROMIUM_PATH
// like the other browser tests); skipped otherwise (the CI test job has no browser: the CSS rules themselves are checked in narrow.test.mjs).
import assert from "node:assert/strict";
import { test } from "node:test";
import { NOW, devices, entities, maps, states } from "../scripts/mock-states.mjs";
import { source } from "./source.mjs";

let chromium;
try {
  ({ chromium } = await import("playwright"));
} catch {}
const browser = await chromium?.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}).catch(() => null);

const HA_CARD = `customElements.define("ha-card", class extends HTMLElement { constructor() { super();
  this.attachShadow({ mode: "open" }).innerHTML = "<style>:host{display:block;border:1px solid #ddd;overflow:hidden}</style><slot></slot>"; } });`;

// [name, total width, parent style, cards in the parent, style of each card (or of its wrapper)]
const CONTEXTS = [];
for (const w of [320, 600]) {
  CONTEXTS.push([`inline-block ${w}`, w, "display:inline-block", 1, ""]);
  CONTEXTS.push([`grid auto ${w}`, w, "display:grid;grid-template-columns:auto;justify-content:start", 1, ""]);
  CONTEXTS.push([`flex 1 1 0 ${w}`, w, "display:flex", 2, "flex:1 1 0"]);
}
for (const w of [320, 360, 500]) CONTEXTS.push([`grid 1fr 1fr ${w}`, w, "display:grid;grid-template-columns:1fr 1fr;gap:8px", 2, ""]);

for (const type of ["vacuum-card", "vacuum-mini-card"]) {
  test(`${type} keeps a width and stays inside shrink-to-fit, grid and flex parents`, { skip: !browser && "no Chromium" }, async () => {
    const page = await browser.newPage({ viewport: { width: 1000, height: 800 } });
    try {
      // The mock's clock, as in the captures: "20 hours ago" does not grow with the days.
      await page.clock.setFixedTime(NOW);
      await page.setContent('<!doctype html><body style="margin:0;font-family:Arial,sans-serif"></body>');
      await page.addScriptTag({ content: HA_CARD });
      await page.addScriptTag({ content: source });
      const results = await page.evaluate(
        async ({ type, CONTEXTS, states, entities, devices, maps }) => {
          const hass = { states, entities, devices, language: "en", locale: { language: "en" }, themes: {}, callService() {}, callWS: async () => ({ response: maps }) };
          const runs = [];
          for (const [name, width, parentStyle, count, itemStyle] of CONTEXTS) {
            for (const wrapped of [false, true]) {
              const outer = document.body.appendChild(document.createElement("div"));
              outer.style.width = `${width}px`;
              const parent = outer.appendChild(document.createElement("div"));
              parent.style.cssText = parentStyle;
              const cards = [];
              for (let i = 0; i < count; i++) {
                const card = document.createElement(type);
                card.setConfig({ type: `custom:${type}`, device: "saros", show_map: "never" });
                card.hass = hass;
                const item = wrapped ? document.createElement("div") : card;
                if (wrapped) item.appendChild(card);
                item.style.cssText = itemStyle;
                parent.appendChild(item);
                cards.push(card);
              }
              runs.push({ name: `${name}${wrapped ? " (in a div)" : ""}`, outer, cards });
            }
          }
          await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
          return runs.map(({ name, outer, cards }) => {
            const box = outer.getBoundingClientRect();
            return {
              name,
              cards: cards.map((card) => {
                const haCard = card.shadowRoot.querySelector("ha-card").getBoundingClientRect();
                let inside = 0;
                for (const e of card.shadowRoot.querySelectorAll("ha-card *")) {
                  if (e.closest("svg") || e.tagName === "STYLE") continue;
                  const r = e.getBoundingClientRect();
                  // What a parent cuts (a subtitle ending with "…") is only seen up to the edge of that parent.
                  let right = r.right;
                  for (let p = e.parentElement; p && p.localName !== "ha-card"; p = p.parentElement)
                    if (getComputedStyle(p).overflowX !== "visible") right = Math.min(right, p.getBoundingClientRect().right);
                  if (r.width) inside = Math.max(inside, Math.round(right - haCard.right));
                }
                return { width: Math.round(haCard.width), overflow: Math.round(haCard.right - box.right), inside };
              }),
            };
          });
        },
        { type, CONTEXTS, states, entities, devices, maps },
      );
      const natural = type === "vacuum-card" ? 360 : 300;
      for (const { name, cards } of results) {
        for (const { width, overflow, inside } of cards) {
          assert.ok(overflow <= 0, `${name}: the card overflows its parent by ${overflow} px (width ${width})`);
          assert.ok(width >= 100, `${name}: the card falls to ${width} px`);
          assert.ok(inside <= 0, `${name}: content ${inside} px outside the card (width ${width})`);
        }
        // Shrink-to-fit parents with room to spare: the card takes its natural width, not its borders.
        if (/^(inline-block|grid auto) 600/.test(name)) assert.equal(cards[0].width, natural, name);
      }
    } finally {
      await page.close();
    }
  });
}

test("vacuum-card: the names of the consumables are readable on a very narrow card", { skip: !browser && "no Chromium" }, async () => {
  const page = await browser.newPage({ viewport: { width: 1000, height: 1600 } });
  try {
    await page.setContent('<!doctype html><body style="margin:0;font-family:Arial,sans-serif"></body>');
    await page.addScriptTag({ content: HA_CARD });
    await page.addScriptTag({ content: source });
    const cut = await page.evaluate(
      async ({ states, entities, devices }) => {
        const out = [];
        for (const language of ["en", "fr", "de"])
          for (const show_controls of [true, false])
            for (const width of [156, 180, 200, 220]) {
              const card = document.createElement("vacuum-card");
              card.style.cssText = `display:block;width:${width}px`;
              card.setConfig({ device: "saros", show_map: "never", show_controls });
              card.hass = { states, entities, devices, language, locale: { language }, themes: {}, callService() {} };
              document.body.replaceChildren(card);
              await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
              const labels = [...card.shadowRoot.querySelectorAll(".cons .lbl")];
              if (!labels.length) out.push(`${width}: no consumable`);
              for (const e of labels) if (e.scrollWidth > e.clientWidth || e.clientWidth < 60) out.push(`${language} ${width}: ${e.textContent}`);
            }
        return out;
      },
      { states, entities, devices },
    );
    assert.deepEqual(cut, []);
  } finally {
    await page.close();
  }
});

test.after(() => browser?.close());
