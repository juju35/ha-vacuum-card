// ---------------------------------------------------------------------------
// Routines started later (#150), through the Scheduler integration: Home Assistant starts them, the card closed or not.
// ---------------------------------------------------------------------------

// The tag of the schedules made here: the card only edits its own.
export const SCHEDULE_TAG = "vacuum-card";

export const canSchedule = (hass) => !!hass.services?.scheduler?.add;

// The entities of the Scheduler integration, looked up once per registry (Home Assistant replaces it when it changes).
const SCHEDULER_IDS = new WeakMap();
const schedulerIds = (hass) => {
  if (!hass.entities) return [];
  let ids = SCHEDULER_IDS.get(hass.entities);
  if (!ids) {
    ids = Object.keys(hass.entities).filter((id) => id.startsWith("switch.") && hass.entities[id].platform === "scheduler");
    SCHEDULER_IDS.set(hass.entities, ids);
  }
  return ids;
};

// The states of the schedules that press one of these buttons.
export const scheduleStates = (hass, buttons) =>
  schedulerIds(hass)
    .map((id) => hass.states[id])
    .filter((s) => s?.attributes.entities?.some((id) => buttons.includes(id)));

// Still what the card makes, one press on one day: changed in Scheduler since (every Monday, a second action…), it is
// Scheduler's to edit, as moving it here would lose the rest. The entity tells its days, times and entities;
// `isSingleStart` reads the schedule itself, which also tells whether it repeats.
const looksSingle = ({ weekdays, timeslots, entities }) => weekdays?.join() === "daily" && timeslots?.length === 1 && entities.length === 1;
export const isSingleStart = (s) => s?.repeat_type === "single" && s.timeslots?.length === 1 && s.timeslots[0].actions?.length === 1;

// The starts to come, the soonest first, and the ones missed (Home Assistant was off): a single start that has run is
// removed by Scheduler, a minute later.
export const plannedStarts = (hass, buttons, now = Date.now()) =>
  scheduleStates(hass, buttons)
    .map((s) => {
      const at = Date.parse(s.attributes.next_trigger);
      const own = !!s.attributes.tags?.includes(SCHEDULE_TAG) && looksSingle(s.attributes);
      return { id: s.entity_id, button: s.attributes.entities.find((id) => buttons.includes(id)), at, own, missed: own && s.state === "completed" && at < now, on: s.state === "on" && at >= now };
    })
    .filter((p) => p.on || p.missed)
    .sort((a, b) => a.at - b.at);

// A moment as Home Assistant's clock writes it, which is the one Scheduler follows: { date: "2026-12-28", time: "10:00" }.
export const homeTime = (hass, ms) => {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", { timeZone: hass.config?.time_zone, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
      .formatToParts(ms)
      .map((p) => [p.type, p.value]),
  );
  return { date: `${parts.year}-${parts.month}-${parts.day}`, time: `${parts.hour}:${parts.minute}` };
};

const dayAfter = (date) => new Date(Date.parse(`${date}T12:00:00Z`) + 864e5).toISOString().slice(0, 10);

// The start already planned for this routine at that very minute, in the card or in Scheduler; `except`: the one being
// moved. A double entry would run the routine twice (#174).
export const sameStart = (hass, button, when, except) => {
  if (!when?.date || !when.time) return undefined;
  return plannedStarts(hass, [button]).find((p) => {
    if (!p.on || p.id === except) return false;
    const at = homeTime(hass, p.at);
    return at.date === when.date && at.time === when.time.slice(0, 5);
  });
};

// Proposed first: tomorrow at 10:00.
export const firstChoice = (hass, now = Date.now()) => ({ date: dayAfter(homeTime(hass, now).date), time: "10:00" });

export const isPast = (hass, { date, time }, now = Date.now()) => {
  const at = homeTime(hass, now);
  return !date || !time || `${date} ${time}` <= `${at.date} ${at.time}`;
};

// "Tomorrow, 10:00", "Tue, Dec 29, 14:00", on Home Assistant's clock too.
export const fmtStart = (hass, locale, ms, now = Date.now()) => {
  const timeZone = hass.config?.time_zone;
  const format = hass.locale?.time_format;
  const hour12 = format === "12" ? true : format === "24" ? false : undefined;
  const time = new Intl.DateTimeFormat(locale, { timeZone, hour: "2-digit", minute: "2-digit", hour12 }).format(ms);
  const day = homeTime(hass, ms).date;
  const today = homeTime(hass, now).date;
  const near = day === today ? 0 : day === dayAfter(today) ? 1 : null;
  const word =
    near === null
      ? new Intl.DateTimeFormat(locale, { timeZone, weekday: "short", day: "numeric", month: "short" }).format(ms)
      : new Intl.RelativeTimeFormat(locale, { numeric: "auto" }).format(near, "day");
  return `${word.charAt(0).toLocaleUpperCase(locale)}${word.slice(1)}, ${time}`;
};

// What Scheduler is given: one start, that day only, then the schedule goes. `slot`: the one edited, whose conditions
// stay; a new one takes `schedule_conditions`.
export const scheduleData = (button, { date, time }, conditions, slot) => {
  const own = [].concat(conditions || []).map((c) => ({ match_type: "is", ...c }));
  const { start: _start, stop: _stop, ...kept } = slot || {};
  // Scheduler lists its empty fields as null, and refuses them back.
  const filled = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== null && !(Array.isArray(v) && !v.length)));
  const rest = filled(kept);
  if (rest.conditions) rest.conditions = rest.conditions.map(filled);
  return {
    weekdays: ["daily"],
    start_date: date,
    end_date: date,
    timeslots: [
      slot
        ? { ...rest, start: `${time}:00`, actions: [{ service: "button.press", entity_id: button }] }
        : { start: `${time}:00`, actions: [{ service: "button.press", entity_id: button }], ...(own.length ? { conditions: own, condition_type: "and" } : {}) },
    ],
    repeat_type: "single",
  };
};
