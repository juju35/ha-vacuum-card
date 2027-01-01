// Routines started later through the Scheduler integration (#150).
import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { devices, entities, schedules, states } from "../scripts/mock-states.mjs";
import { load } from "./load.mjs";

let vc;
beforeEach(() => {
  vc = load();
});
const plain = (v) => JSON.parse(JSON.stringify(v));
const KITCHEN = "button.aspirateur_cuisine";
const mount = ({ scheduler = true, planned = false, config = {}, patch = {}, ws } = {}) => {
  const calls = [];
  const hass = {
    calls,
    devices,
    entities: { ...entities, ...(planned ? schedules.entities : {}) },
    states: { ...states, ...(planned ? schedules.states : {}), ...patch },
    language: "en",
    config: { time_zone: "Europe/Paris" },
    services: scheduler ? { scheduler: { add: {} } } : {},
    callService: (...a) => calls.push(a),
    callWS: async () => ws ?? [],
  };
  const card = new vc.VacuumCard();
  card.setConfig({ device: "saros", show_map: "never", ...config });
  card.hass = hass;
  return { card, hass, html: () => card.shadowRoot.innerHTML };
};
const click = (card, dataset) => card._onClick({ composedPath: () => [{ dataset }], stopPropagation() {} });
const run = (card) => click(card, { action: "routine", entity: KITCHEN, label: "Kitchen" });
const type = (card, key, value) => card.shadowRoot.listeners.input({ target: { dataset: { action: `when_${key}` }, value } });

test("without Scheduler, the confirmation is as before", () => {
  const { card, html } = mount({ scheduler: false });
  run(card);
  assert.doesNotMatch(html(), /when_later/);
});

test("with Scheduler, Now stays chosen: OK runs the routine at once", () => {
  const { card, hass, html } = mount();
  run(card);
  assert.match(html(), /data-action="when_now" aria-pressed="true"/);
  assert.doesNotMatch(html(), /type="date"/);
  click(card, { action: "confirm_ok" });
  assert.deepEqual(plain(hass.calls), [["button", "press", { entity_id: KITCHEN }]]);
});

test("Later: tomorrow at 10:00 proposed, a single start given to Scheduler with the card's conditions", () => {
  const { card, hass, html } = mount({ config: { schedule_conditions: [{ entity_id: "person.sam", value: "not_home" }] } });
  run(card);
  click(card, { action: "when_later" });
  assert.match(html(), /type="date"[^>]*value="2025-12-01"/);
  type(card, "date", "2025-12-05");
  type(card, "time", "14:30");
  click(card, { action: "confirm_ok" });
  assert.deepEqual(plain(hass.calls), [
    [
      "scheduler",
      "add",
      {
        weekdays: ["daily"],
        start_date: "2025-12-05",
        end_date: "2025-12-05",
        timeslots: [
          {
            start: "14:30:00",
            actions: [{ service: "button.press", entity_id: KITCHEN }],
            conditions: [{ match_type: "is", entity_id: "person.sam", value: "not_home" }],
            condition_type: "and",
          },
        ],
        repeat_type: "single",
        name: "Roborock Saros 20 Kitchen",
        tags: ["vacuum-card"],
      },
    ],
  ]);
});

test("a time gone by, on Home Assistant's clock, is refused and said", () => {
  const { card, hass, html } = mount();
  run(card);
  click(card, { action: "when_later" });
  // 12:30 in UTC is to come, but it is already 13:00 in Paris
  type(card, "date", "2025-11-30");
  type(card, "time", "12:30");
  click(card, { action: "confirm_ok" });
  assert.equal(hass.calls.length, 0);
  assert.match(html(), /role="alert">Choose a time to come\./);
  type(card, "time", "13:01");
  click(card, { action: "confirm_ok" });
  assert.equal(hass.calls.length, 1);
});

test("the planned starts: listed the soonest first, on Home Assistant's clock, folded with their title", () => {
  const { card, html } = mount({ planned: true });
  assert.match(html(), /Planned · 2[\s\S]*Kitchen<\/div><div class="muted">Tomorrow, 11:00[\s\S]*Bedrooms<\/div>/);
  click(card, { action: "toggle_section", section: "schedules" });
  assert.match(html(), /Planned · 2/);
  assert.doesNotMatch(html(), /plan_edit/);
  assert.doesNotMatch(mount().html(), /Planned/);
});

test("a start missed says so; one made in Scheduler is shown without the card's buttons", () => {
  const id = "switch.schedule_kitchen";
  const s = schedules.states[id];
  const missed = mount({ planned: true, patch: { [id]: { ...s, state: "completed", attributes: { ...s.attributes, next_trigger: "2025-11-29T10:00:00+00:00" } } } });
  assert.match(missed.html(), /Missed/);
  const other = mount({ planned: true, patch: { [id]: { ...s, attributes: { ...s.attributes, tags: [] } } } });
  assert.equal(other.html().match(/data-action="plan_edit"/g).length, 1);
  assert.match(other.html(), /Planned · 2/);
  const off = mount({ planned: true, patch: { [id]: { ...s, state: "off" } } });
  assert.match(off.html(), /Planned · 1/);
});

const SLOT = { start: "10:00:00", stop: null, conditions: [], actions: [{ service: "button.press", entity_id: KITCHEN, service_data: {} }] };
const SINGLE = { entity_id: "switch.schedule_kitchen", repeat_type: "single", timeslots: [SLOT] };

test("a start is removed once confirmed", async () => {
  const { card, hass, html } = mount({ planned: true, ws: [SINGLE] });
  click(card, { action: "plan_remove", entity: "switch.schedule_kitchen", label: "Kitchen" });
  assert.match(html(), /Remove the planned start of Kitchen\?/);
  assert.equal(hass.calls.length, 0);
  click(card, { action: "confirm_ok" });
  await new Promise((r) => setTimeout(r));
  assert.deepEqual(plain(hass.calls), [["scheduler", "remove", { entity_id: "switch.schedule_kitchen" }]]);
});

test("a start is moved: its conditions, changed in Scheduler, are kept", async () => {
  const conditions = [{ entity_id: "alarm_control_panel.home", value: "armed_away", match_type: "is", attribute: null }];
  const slot = { start: "10:00:00", stop: null, conditions, condition_type: "or", track_conditions: false, actions: [{ service: "button.press", entity_id: KITCHEN, service_data: {} }] };
  const { card, hass, html } = mount({ planned: true, ws: [{ ...SINGLE, timeslots: [slot] }] });
  click(card, { action: "plan_edit", entity: "switch.schedule_kitchen", label: "Kitchen" });
  assert.match(html(), /value="2025-12-01"[\s\S]*value="11:00"/);
  assert.doesNotMatch(html(), /when_now/);
  type(card, "time", "18:00");
  click(card, { action: "confirm_ok" });
  await new Promise((r) => setTimeout(r));
  const [domain, service, data] = plain(hass.calls)[0];
  assert.deepEqual([domain, service, data.entity_id, data.start_date], ["scheduler", "edit", "switch.schedule_kitchen", "2025-12-01"]);
  assert.equal(data.timeslots[0].start, "18:00:00");
  assert.equal(data.timeslots[0].condition_type, "or");
  assert.equal("stop" in data.timeslots[0], false);
  assert.deepEqual(data.timeslots[0].conditions, [{ entity_id: "alarm_control_panel.home", value: "armed_away", match_type: "is" }]);
});

test("a start changed in Scheduler into more than a single one has no buttons", () => {
  const id = "switch.schedule_kitchen";
  const s = schedules.states[id];
  for (const more of [{ weekdays: ["mon"] }, { timeslots: ["10:00:00", "18:00:00"] }, { entities: [KITCHEN, "light.hall"] }]) {
    const { html } = mount({ planned: true, patch: { [id]: { ...s, attributes: { ...s.attributes, ...more } } } });
    assert.match(html(), /Planned · 2/);
    assert.equal(html().match(/data-action="plan_edit"/g).length, 1, JSON.stringify(more));
    assert.equal(html().match(/data-action="plan_remove"/g).length, 1, JSON.stringify(more));
  }
});

test("a start that repeats, or is gone, is left as it is, and the card says so", async () => {
  const two = { ...SLOT, actions: [...SLOT.actions, ...SLOT.actions] };
  for (const ws of [[], [{ ...SINGLE, repeat_type: "repeat" }], [{ ...SINGLE, timeslots: [two] }]])
    for (const action of ["plan_edit", "plan_remove"]) {
      const { card, hass } = mount({ planned: true, ws });
      const said = [];
      card.dispatchEvent = (ev) => said.push(ev);
      click(card, { action, entity: SINGLE.entity_id, label: "Kitchen" });
      click(card, { action: "confirm_ok" });
      await new Promise((r) => setTimeout(r));
      assert.equal(hass.calls.length, 0);
      assert.equal(said.filter((ev) => ev.type === "hass-notification").length, 1);
    }
});

test("a new planned start redraws the card, another schedule of the house does not", () => {
  const { card, hass } = mount({ planned: true });
  let renders = 0;
  const render = card._render.bind(card);
  card._render = () => {
    renders++;
    return render();
  };
  card.hass = { ...hass, states: { ...hass.states, "switch.other": { entity_id: "switch.other", state: "on", attributes: {} } } };
  assert.equal(renders, 0);
  const id = "switch.schedule_kitchen";
  card.hass = { ...hass, states: { ...hass.states, [id]: { ...hass.states[id], state: "off" } } };
  assert.equal(renders, 1);
});

test("a routine already planned at that time is said, and not planned twice (#174)", () => {
  const { card, hass, html } = mount({ planned: true });
  const events = [];
  card.dispatchEvent = (e) => events.push([e.type, e.detail]);
  run(card);
  click(card, { action: "when_later" });
  assert.doesNotMatch(html(), /Already planned/);
  // The kitchen starts tomorrow at 10:00 UTC, 11:00 in Paris.
  type(card, "time", "11:00");
  click(card, { action: "confirm_ok" });
  assert.equal(hass.calls.length, 0);
  assert.match(html(), /Already planned: Tomorrow, 11:00[\s\S]*data-action="see_plan" data-entity="switch\.schedule_kitchen"/);
  assert.match(html(), /class="btn primary disabled" data-action="confirm_ok" aria-disabled="true"/);
  click(card, { action: "see_plan", entity: "switch.schedule_kitchen" });
  assert.deepEqual(plain(events), [["hass-more-info", { entityId: "switch.schedule_kitchen" }]]);
  assert.doesNotMatch(html(), /class="modal"/);
});

test("another routine, another minute, a schedule turned off or the start being moved are no double", () => {
  const { card, hass } = mount({ planned: true });
  const at = { date: "2025-12-01", time: "11:00" };
  assert.equal(vc.sameStart(hass, KITCHEN, at)?.id, "switch.schedule_kitchen");
  assert.equal(vc.sameStart(hass, KITCHEN, { ...at, time: "11:01" }), undefined);
  assert.equal(vc.sameStart(hass, KITCHEN, { ...at, time: "" }), undefined);
  assert.equal(vc.sameStart(hass, "button.aspirateur_chambres", at), undefined);
  assert.equal(vc.sameStart(hass, KITCHEN, at, "switch.schedule_kitchen"), undefined);
  const off = { ...hass.states["switch.schedule_kitchen"], state: "off" };
  assert.equal(vc.sameStart({ ...hass, states: { ...hass.states, "switch.schedule_kitchen": off } }, KITCHEN, at), undefined);
  click(card, { action: "plan_edit", entity: "switch.schedule_kitchen", label: "Kitchen" });
  assert.doesNotMatch(card.shadowRoot.innerHTML, /Already planned/);
});

test("a past time is no longer said once another one is typed, and said again if it is pressed", () => {
  const { card, html } = mount();
  run(card);
  click(card, { action: "when_later" });
  type(card, "date", "2020-01-01");
  click(card, { action: "confirm_ok" });
  assert.match(html(), /Choose a time to come/);
  type(card, "date", "2020-01-02");
  card._update();
  assert.doesNotMatch(html(), /Choose a time to come/);
  type(card, "date", "2020-01-01");
  click(card, { action: "confirm_ok" });
  assert.match(html(), /Choose a time to come/);
});
