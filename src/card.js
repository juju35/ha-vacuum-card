// ---------------------------------------------------------------------------
// Full card
// ---------------------------------------------------------------------------
import { fmtStart } from "./schedule.js";
import { eufyDockKey, eufyTankClass } from "./eufy.js";
import { DEFAULT_COLLAPSED, accentStyle } from "./integrations.js";
import { ICONS } from "./icons.js";
import { CONSUMABLES, STATION_PARTS, VALETUDO_MAP, DREAME_DOCK_TILES, NARWAL_DOCK_FLAGS, TIME_UNITS, WASH_SUFFIX, areaUnitOf, dreameDockClass, esc, findDevice, fitMap, fmtHours, fmtNum, historyKey, hours, lang, lastHistoryUrl, mapIds, num, pretty, resolve, statusClass, svgIcon, tankClass, valid, embeddedMap, withQuery } from "./helpers.js";
import { BANNER_STYLE } from "./banner.js";
import { BASE_STYLE } from "./styles.js";
import { VACUUM_FEATURES, ZOOM_KEY } from "./actions.js";
import { STRINGS } from "./i18n/strings.js";
import { VacuumBase } from "./base.js";

export const FULL_STYLE = `
  .content { padding: 8px 12px 12px; display: flex; flex-direction: column; gap: 12px; }
  .hero { display: flex; gap: 12px; align-items: center; }
  .picture { width: 96px; height: 104px; }
  .picture img { filter: drop-shadow(0 4px 8px rgba(0,0,0,.18)); }
  .batt { display: flex; align-items: center; gap: 8px; }
  .batt .pct { font-size: 30px; font-weight: 400; line-height: 1; }
  .batt .pct small { font-size: 14px; margin-left: 2px; color: var(--secondary-text-color); }
  .batt .icon { color: var(--c); }
  .batt .bolt { color: var(--vc-ok); width: 20px; height: 20px; }
  .line .icon { width: 16px; height: 16px; }
  .tags { display: flex; flex-wrap: wrap; gap: 4px; }
  .tag { display: inline-flex; align-items: center; gap: 4px; font-size: 11px; padding: 2px 6px; border-radius: 8px;
         background: var(--secondary-background-color, rgba(127,127,127,.12)); color: var(--primary-text-color); white-space: nowrap;
         max-width: 100%; min-width: 0; box-sizing: border-box; }
  .tag span { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
  .tag.on { box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--vc-accent) 60%, transparent); }
  .tag .chev { margin-left: -2px; }
  .tag.on .chev { transform: rotate(180deg); }
  .tag .icon { width: 14px; height: 14px; color: var(--secondary-text-color); }
  .controls { display: flex; flex-wrap: wrap; gap: 6px; }
  .controls .btn { flex: 1 1 auto; }
  .section-title { display: flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 500; text-transform: uppercase;
                   letter-spacing: .04em; color: var(--secondary-text-color); margin-bottom: 6px; }
  .section-title .icon { width: 16px; height: 16px; }
  .section-title span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .section-title.toggle { cursor: pointer; user-select: none; }
  .section-title.toggle[aria-expanded="false"] { margin-bottom: 0; }
  .section-title .chevron { margin-left: auto; width: 16px; height: 16px; transition: transform .2s ease; }
  .section-title.toggle[aria-expanded="false"] .chevron { transform: rotate(-90deg); }
  .routines { display: flex; flex-wrap: wrap; gap: 6px; }
  .routines .btn { font-weight: 400; padding: 5px 11px 5px 7px; }
  .routines .btn .icon { color: var(--vc-accent); }
  .plans { display: flex; flex-direction: column; gap: 6px; }
  .plan { display: flex; align-items: center; gap: 6px; min-width: 0; padding: 6px 6px 6px 10px; border-radius: 10px; background: var(--secondary-background-color, rgba(127,127,127,.08)); }
  .plan-text { flex: 1; min-width: 0; font-size: 13px; }
  .plan-text > div { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .plan-text .muted { font-size: 12px; }
  .tiles { display: grid; grid-template-columns: repeat(auto-fill, minmax(124px, 1fr)); gap: 6px; }
  .tiles.two { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .tile { display: flex; flex-direction: column; gap: 2px; padding: 6px 10px; border-radius: 10px; min-width: 0;
          background: var(--secondary-background-color, rgba(127,127,127,.08)); }
  .tile .k { display: flex; align-items: center; gap: 4px; font-size: 11px; color: var(--secondary-text-color); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .tile .k span { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
  .tile .k .icon { width: 14px; height: 14px; color: var(--c, var(--secondary-text-color)); }
  .tile .v { font-size: 14px; font-weight: 500; line-height: 1.3; overflow-wrap: anywhere; }
  .tile.warn .v, .tile.crit .v { color: color-mix(in srgb, var(--c) 50%, var(--primary-text-color)); }
  .cons { display: grid; grid-template-columns: 18px minmax(0, 1fr) 90px 56px; align-items: center; gap: 2px 8px; font-size: 12px; }
  .cons .icon { color: var(--secondary-text-color); }
  .cons .lbl { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .cons .v { text-align: right; font-weight: 500; white-space: nowrap; }
  .cons .v.warn, .cons .v.crit { color: color-mix(in srgb, var(--c) 50%, var(--primary-text-color)); }
  .cons .nobar { height: 6px; }
  .cons.with-reset { grid-template-columns: 18px minmax(0, 1fr) 90px 56px 28px; }
  .reset { display: inline-flex; align-items: center; justify-content: center; width: 28px; height: 28px; border: none; border-radius: 50%;
           background: transparent; color: var(--secondary-text-color); cursor: pointer; padding: 0; }
  .reset:hover { background: color-mix(in srgb, var(--vc-accent) 8%, transparent); color: var(--vc-accent-text); }
  .reset .icon { width: 18px; height: 18px; }
  .map img { width: 100%; border-radius: 10px; display: block; background: var(--secondary-background-color, rgba(127,127,127,.08)); }
  .map .crop { overflow: hidden; border-radius: 10px; }
  .map { cursor: zoom-in; }
  .map.vector { border-radius: 10px; padding: 6px; background: var(--secondary-background-color, rgba(127,127,127,.08)); }
  /* valetudo-map-card: its own card drawn flat inside this one, zoomed to the width of the section (see fitMap). */
  .map.valetudo { overflow: hidden; --ha-card-background: transparent; --ha-card-box-shadow: none; --ha-card-border-width: 0; }
  .dock-actions { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
  .dock-actions .btn { flex: 1 1 auto; }
  .dock-actions .btn.running { border-color: color-mix(in srgb, var(--vc-active) 60%, transparent); color: color-mix(in srgb, var(--vc-active) 40%, var(--primary-text-color)); }
  .dock-actions .btn.running .icon { color: var(--vc-active); }
  .map .crop img { max-width: none; border-radius: 0; background: none; }
  /* Narrow card (9 of 12 columns in a narrow Sections view, ~240 px): the consumable bars give way to the labels
     (the value keeps its state color), then the picture shrinks and the statistics take one column. */
  @container (max-width: 360px) {
    .cons { grid-template-columns: 18px minmax(0, 1fr) auto; }
    .cons.with-reset { grid-template-columns: 18px minmax(0, 1fr) auto 28px; }
    .cons .bar, .cons .nobar { display: none; }
  }
  @container (max-width: 300px) {
    .picture { width: 72px; height: 80px; }
    .hero { gap: 10px; }
    .tiles.two { grid-template-columns: minmax(0, 1fr); }
  }
  /* Too narrow for a consumable's name beside its value and reset button (a few letters left): on its own line. */
  @container (max-width: 230px) {
    .cons .lbl { grid-column: 2 / -1; white-space: normal; overflow-wrap: anywhere; }
    .cons .v { grid-column: 2 / 4; text-align: left; }
  }
  /* Below its 9 columns (a "1fr 1fr" layout-card or grid on a phone, ~156-200 px): the battery keeps its "100 %". */
  @container (max-width: 200px) {
    .picture { width: 48px; height: 56px; }
    .hero { gap: 8px; }
    .batt { gap: 4px; }
    .batt .pct { font-size: 24px; }
  }
`;

// Dreame wash map: whether a record of the cleaning history has a wash map, per record (historyKey) and shared by
// every card of the page, so that each record's map data is fetched once. Entry: { found, pending, retryAt, cards }.
// Only a definitive answer is kept (the record's map data, with or without `cleaning_map_data`); a failure (HTTP
// error, network, unreadable data, timeout) is asked again after WASH_RETRY_MS. Cards waiting for it are redrawn.
const WASH_PROBES = new Map();
const WASH_RETRY_MS = 60000;
const WASH_TIMEOUT_MS = 15000;
const washProbe = (key, url, card) => {
  const known = WASH_PROBES.get(key);
  if (known && (known.found !== null || known.pending || Date.now() < known.retryAt)) {
    if (known.pending) known.cards.add(card);
    return known;
  }
  const probe = { found: null, pending: true, retryAt: 0, cards: new Set([card]) };
  WASH_PROBES.set(key, probe);
  const ctrl = typeof AbortController === "function" ? new AbortController() : null;
  const timer = ctrl ? setTimeout(() => ctrl.abort(), WASH_TIMEOUT_MS) : null;
  let req;
  try {
    req = fetch(withQuery(url, "data", "1"), ctrl ? { signal: ctrl.signal } : undefined);
  } catch (err) {
    req = Promise.reject(err);
  }
  Promise.resolve(req)
    .then(async (res) => {
      if (!res?.ok) throw new Error(`HTTP ${res?.status}`);
      probe.found = !!(await res.json())?.cleaning_map_data;
    })
    .catch(() => {
      probe.found = null;
      probe.retryAt = Date.now() + WASH_RETRY_MS;
    })
    .finally(() => {
      clearTimeout(timer);
      probe.pending = false;
      const cards = [...probe.cards];
      probe.cards.clear();
      for (const c of cards) if (c.isConnected !== false) c._update();
    });
  return probe;
};

export class VacuumCard extends VacuumBase {
  static getConfigElement() {
    return document.createElement("vacuum-card-editor");
  }

  static getStubConfig(hass) {
    const m = hass && resolve(hass);
    const dev = m && (m.devices.find((d) => d.kind === "robot") || m.devices[0]);
    return dev ? { device: dev.id } : {};
  }

  getCardSize() {
    return 8;
  }

  // Below 9 of 12 columns (~240 px in the narrowest Sections view) the hero, the controls and the consumables no
  // longer fit: 9 is the narrowest width the layout holds at.
  getGridOptions() {
    return { columns: 12, min_columns: 9 };
  }

  _render() {
    const { dev, error } = findDevice(this._hass, this._config);
    if (error) return this._errorCard(error);
    this._dev = dev;
    const c = this._config;
    const status = this._status(dev);
    const parts = [this._hero(dev)];
    if (dev.vacuum && c.show_controls !== false) parts.push(`<div class="controls">${this._controls(dev)}</div>`, this._roomPanel(dev));
    if (c.show_routines !== false) parts.push(this._routines(dev), this._schedules(dev));
    if (c.show_dock !== false) parts.push(this._dock(dev));
    if (c.show_consumables !== false) parts.push(this._consumables(dev));
    if (c.show_stats !== false) parts.push(this._stats(dev));
    if (this._showMap(dev)) parts.push(this._mapSection(dev));
    return `<style>${BASE_STYLE}${FULL_STYLE}${this._illustrated() ? BANNER_STYLE : ""}${accentStyle(dev, this._hass)}</style>
      <ha-card>
        ${this._header(dev, status, this._lastClean(dev))}
        <div class="content">${parts.filter(Boolean).join("")}</div>
      </ha-card>`;
  }

  _hero(dev) {
    const e = dev.entities;
    const batt = this._battery(dev);
    const { v, cls } = this._batteryLevel(batt);
    const status = this._status(dev);
    const charging = /charg/.test(status?.state || "") && !/problem|complete/.test(status?.state || "");
    const lines = [this._roomLine(dev)];

    if (statusClass(status?.state) === "active") {
      // Narwal: the progress in the vacuum's attributes.
      const pctAttr = dev.platform === "narwal" ? this._s(dev.vacuum)?.attributes?.progress : null;
      const pct = num(this._s(e.clean_percent)) ?? (Number.isFinite(pctAttr) ? pctAttr : null);
      // iRobot: the current clean is in the vacuum's attributes (minutes, and m² with the metric unit system, ft²
      // with the US customary one); the Braava 240 has runtime_minutes. Roomba+'s area and duration sensors are the
      // last mission's (statistics), not the current one.
      const va = this._s(dev.vacuum)?.attributes || {};
      const areaSensor = this._s(e.cleaning_area);
      const sensorArea = num(areaSensor);
      const attrArea = sensorArea === null && Number.isFinite(va.cleaned_area) && va.cleaned_area > 0 ? va.cleaned_area : null;
      const area = sensorArea ?? attrArea;
      const areaUnit =
        sensorArea !== null ? areaUnitOf(areaSensor) : this._hass.config?.unit_system?.length === "mi" ? "ft²" : "m²";
      const attrMin = Number.isFinite(va.cleaning_time) && va.cleaning_time > 0 ? va.cleaning_time : Number.isFinite(va.runtime_minutes) && va.runtime_minutes > 0 ? va.runtime_minutes : null;
      const time = hours(this._s(e.cleaning_time)) ?? (attrMin !== null ? attrMin / 60 : null);
      const bits = [pct ? `${this._t("progress")} ${Math.round(pct)} %` : null, area !== null ? `${fmtNum(area, 1, this._locale())} ${areaUnit}` : null, time !== null ? fmtHours(time, this._locale()) : null];
      if (bits.some(Boolean))
        lines.push(`<div class="line clickable" role="button" tabindex="0" data-entity="${esc(e.clean_percent || e.cleaning_area || dev.vacuum || "")}">${svgIcon(ICONS.clock)}<span>${esc(bits.filter(Boolean).join(" · "))}</span></div>`);
    }

    lines.push(this._errorLine(dev));
    // iRobot Braava / Combo: water tank of the robot, in percent.
    const tank = this._s(e.tank_level);
    if (valid(tank) && num(tank) !== null)
      lines.push(`<div class="line clickable" role="button" tabindex="0" data-entity="${esc(tank.entity_id)}">${svgIcon(ICONS.water)}<span>${esc(`${this._t("robot_tank")} · ${Math.round(num(tank))} %`)}</span></div>`);

    if (this._config.show_modes !== false) {
      const tags = [];
      // A setting with choices opens them in the card, the others the details of their entity.
      const tag = (id, icon, text) => {
        if (!text) return "";
        const st = this._s(id);
        if (this._offline(dev) || !this._settingOf(st)) return `<span class="tag clickable" role="button" tabindex="0" data-entity="${esc(id)}">${svgIcon(icon)}<span>${esc(text)}</span></span>`;
        const open = this._setting === id;
        return `<span class="tag clickable${open ? " on" : ""}" role="button" tabindex="0" data-action="open_setting" data-entity="${esc(id)}" aria-expanded="${open}">${svgIcon(icon)}<span>${esc(text)}</span>${svgIcon(ICONS.chevron_down, "chev")}</span>`;
      };
      const mode = this._s(e.cleaning_mode);
      if (valid(mode) && mode.state !== "not_available") tags.push(tag(mode.entity_id, ICONS.mode, this._fmt(mode, "v_", dev.platform === "robovac_mqtt" && mode.state === "Vacuum and mop" ? "vac_and_mop" : undefined)));
      const vac = this._s(dev.vacuum);
      const fan = vac?.attributes?.fan_speed;
      if (fan) tags.push(tag(vac.entity_id, ICONS.fan, this._fmt(vac, "v_", fan)));
      // Braava 240: the attached pad, and the wetness of that kind of pad (none for the dry pads); "no pad" is an alert.
      const pad = this._s(e.pad_type);
      if (valid(pad) && pad.state !== "no_pad") tags.push(tag(pad.entity_id, ICONS.pad, this._fmt(pad)));
      const wetness = valid(pad) ? this._s(e[`wetness_${pad.state}`]) : null;
      const mop = this._s(e.mop_intensity) || this._s(e.water_flow) || wetness;
      if (valid(mop)) tags.push(tag(mop.entity_id, ICONS.water, this._fmt(mop)));
      const route = this._s(e.cleaning_route) || this._s(e.mop_mode);
      if (valid(route)) tags.push(tag(route.entity_id, ICONS.route, this._fmt(route)));
      if (tags.length) lines.push(`<div class="tags">${tags.join("")}</div>`, this._settingPanel(dev));
    }

    return `<div class="hero">
      ${this._illustrated() ? "" : this._pictureBlock(dev, status)}
      <div class="info">
        ${
          batt
            ? `<div class="batt clickable ${cls}" role="button" tabindex="0" data-entity="${esc(batt.entity_id)}">
                 ${svgIcon(ICONS.battery)}<span class="pct">${v === null ? "—" : Math.round(v)}<small>%</small></span>
                 ${charging ? svgIcon(ICONS.bolt, "bolt") : ""}
               </div>
               <div class="bar ${cls}"><div style="width:${Math.max(0, Math.min(100, v ?? 0))}%"></div></div>`
            : ""
        }
        ${lines.join("")}
      </div>
    </div>`;
  }

  // The choices of a setting: the options of a select, or the suction powers of a vacuum that takes one. Null when there
  // is nothing to choose (a sensor, a single choice).
  _settingOf(st) {
    if (!valid(st)) return null;
    const domain = st.entity_id.split(".")[0];
    const a = st.attributes || {};
    if (domain === "select" && a.options?.length > 1) return { options: a.options, now: st.state };
    if (domain === "vacuum" && (a.supported_features === undefined || a.supported_features & VACUUM_FEATURES.fan_speed) && a.fan_speed_list?.length > 1) return { options: a.fan_speed_list, now: a.fan_speed, fan: true };
    return null;
  }

  // A choice, as its tag says it: the card's own words, then Home Assistant's, then the raw value made readable.
  _choiceText(dev, st, fan, option) {
    if (dev.platform === "robovac_mqtt" && option === "Vacuum and mop") return this._fmt(st, "v_", "vac_and_mop");
    const own = STRINGS[lang(this._hass, this._config)][`v_${String(option).toLowerCase()}`];
    if (own || fan || !this._hass.formatEntityState) return this._fmt(st, "v_", option);
    try {
      return this._hass.formatEntityState(st, option) || pretty(option);
    } catch (_e) {
      return pretty(option);
    }
  }

  // The open setting: its choices as those of the room selector; its title opens the details of the entity.
  _settingPanel(dev) {
    const st = this._setting ? this._s(this._setting) : null;
    const setting = st && !this._offline(dev) ? this._settingOf(st) : null;
    if (!setting) return "";
    const title = setting.fan ? this._t("suction") : this._routineName(dev, st);
    const choice = (o) => {
      const on = o === setting.now;
      return `<button class="room${on ? " on" : ""}" data-action="set_setting" data-entity="${esc(st.entity_id)}" data-value="${esc(o)}" aria-pressed="${on}">${esc(this._choiceText(dev, st, setting.fan, o))}</button>`;
    };
    return `<div class="rooms setting" role="group" aria-label="${esc(title)}">
      <div class="rooms-title clickable" role="button" tabindex="0" data-entity="${esc(st.entity_id)}">${esc(title)}</div>
      <div class="room-list">${setting.options.map(choice).join("")}</div>
    </div>`;
  }

  // The name of a routine: its button's, without the device's.
  _routineName(dev, s) {
    let name = s.attributes?.friendly_name || s.entity_id;
    for (const p of [dev.rawName || dev.name, dev.name]) if (p && name.startsWith(`${p} `)) name = name.slice(p.length + 1);
    return name;
  }

  // The starts planned for the routines, in this card or in Scheduler; only the card's own are moved or removed here.
  _schedules(dev) {
    const plans = this._planned(dev);
    if (!plans.length) return "";
    const rows = plans.map((p) => {
      const s = this._s(p.button);
      const name = s ? this._routineName(dev, s) : p.button;
      const at = fmtStart(this._hass, this._locale(), p.at);
      const btn = (action, icon, key) => `<button class="btn round" data-action="${action}" data-entity="${esc(p.id)}" data-label="${esc(name)}" title="${esc(this._t(key))}" aria-label="${esc(`${this._t(key)}: ${name}, ${at}`)}">${svgIcon(icon)}</button>`;
      return `<div class="plan" data-key="${esc(p.id)}"><div class="plan-text clickable" role="button" tabindex="0" data-entity="${esc(p.id)}"><div>${esc(name)}</div><div class="muted">${esc(at)}${p.missed ? ` · ${esc(this._t("missed"))}` : ""}</div></div>${p.own ? btn("plan_edit", ICONS.edit, "edit") + btn("plan_remove", ICONS.bin, "remove") : ""}</div>`;
    });
    return `<div>
      ${this._sectionTitle("schedules", ICONS.clock, `${this._t("schedules")} · ${plans.length}`)}
      ${this._isCollapsed("schedules") ? "" : `<div class="plans">${rows.join("")}</div>`}
    </div>`;
  }

  _routines(dev) {
    // An Identify button (blinks / beeps the device) is no routine, whatever the integration.
    const buttons = (dev.extra.button || []).map((id) => this._s(id)).filter((s) => s && s.state !== "unavailable" && s.attributes?.device_class !== "identify");
    if (!buttons.length) return "";
    const items = buttons.map((s) => {
      return { id: s.entity_id, name: this._routineName(dev, s) };
    });
    items.sort((a, b) => a.name.localeCompare(b.name));
    // A routine runs on the robot: none while it is unavailable.
    const off = dev.vacuum && this._offline(dev);
    return `<div>
      ${this._sectionTitle("routines", ICONS.routine, this._t("routines"))}
      ${
        this._isCollapsed("routines")
          ? ""
          : `<div class="routines">${items
              .map(
                (r) =>
                  `<button class="btn${off ? " disabled" : ""}" data-action="routine" data-entity="${esc(r.id)}" data-label="${esc(r.name)}"${off ? " disabled" : ""}>${svgIcon(
                    ICONS.routine,
                  )}<span>${esc(r.name)}</span></button>`,
              )
              .join("")}</div>`
      }
    </div>`;
  }

  // Collapsible sections: `collapsed` lists the sections folded by default (stats and dock unless
  // set); a click on a section title folds or unfolds it, and a click elsewhere on the page folds it back.
  _isCollapsed(key) {
    if (this._toggled?.has(key)) return this._toggled.get(key);
    return this._defaultCollapsed(key);
  }

  _defaultCollapsed(key) {
    // A dock reporting a problem is always shown unfolded (it can still be folded by hand).
    if (key === "dock" && this._dev && this._dockProblem(this._dev)) return false;
    // The always_folded map follows the job: unfolded while cleaning, folded otherwise (either still foldable by hand).
    if (key === "map") return this._dev ? !this._isCleaning(this._dev) : true;
    const c = this._config.collapsed ?? DEFAULT_COLLAPSED;
    return (Array.isArray(c) ? c : [c]).includes(key);
  }

  _sectionTitle(key, icon, label) {
    const closed = this._isCollapsed(key);
    return `<div class="section-title toggle" role="button" tabindex="0" data-action="toggle_section" data-section="${key}" aria-expanded="${!closed}">${svgIcon(icon)}<span>${esc(
      label
    )}</span>${svgIcon(ICONS.chevron_down, "chevron")}</div>`;
  }

  _tile(id, icon, label, value, cls = "") {
    return `<div class="tile clickable ${cls}" role="button" tabindex="0" data-entity="${esc(id || "")}"><div class="k">${svgIcon(icon)}<span>${esc(label)}</span></div><div class="v">${esc(value)}</div></div>`;
  }

  // The tiles of the station, each what it opens, its icon, its label, its value and its class.
  _dockTiles(dev) {
    const d = dev.dock;
    const tiles = [];
    const dockErr = this._s(d.dock_error);
    if (valid(dockErr)) {
      const ok = dockErr.state === "ok";
      tiles.push(this._tileOf(dockErr.entity_id, ICONS.dock, this._t("dock_state"), ok ? this._t("ok") : this._fmt(dockErr, "e_"), ok ? "ok" : "crit"));
    }
    const flag = (key, icon, label, problemText) => {
      const s = this._s(d[key]);
      if (!s) return;
      const on = s.state === "on";
      tiles.push(this._tileOf(s.entity_id, icon, this._t(label), on ? this._t(problemText) : this._t("ok"), on ? "crit" : "ok"));
    };
    flag("clean_box_empty", ICONS.water, "clean_water", "empty");
    flag("dirty_box_full", ICONS.water_off, "dirty_water", "full");
    flag("clean_fluid_empty", ICONS.fluid, "cleaning_fluid", "empty");
    // Narwal: problem sensors of the robot's dust box and of the station's bags (on: empty, abnormal, missing or to
    // replace), in Home Assistant's words.
    for (const [key, label] of NARWAL_DOCK_FLAGS) {
      const s = this._s(d[key]);
      if (!valid(s)) continue;
      const on = s.state === "on";
      tiles.push(this._tileOf(s.entity_id, ICONS.bin, this._t(label), on ? this._fmt(s, "n_") : this._t("ok"), on ? "crit" : "ok"));
    }
    // Narwal: detergent left in the station, in percent.
    const detergent = this._s(d.detergent_level);
    const detPct = valid(detergent) ? num(detergent) : null;
    if (detPct !== null) tiles.push(this._tileOf(detergent.entity_id, ICONS.fluid, this._t("cleaning_fluid"), `${Math.round(detPct)} %`, tankClass(detPct)));
    // Dreame Vacuum: enum status sensors of the station, shown with the integration's own wording.
    const station = this._s(d.self_wash_base_status);
    if (valid(station)) {
      const cls = { idle: "ok", paused: "warn" }[station.state] ?? "active";
      tiles.push(this._tileOf(station.entity_id, ICONS.dock, this._t("dock_state"), this._fmt(station), cls));
    }
    for (const [key, icon, label] of DREAME_DOCK_TILES) {
      const s = this._s(d[key]);
      if (!valid(s)) continue;
      const cls = dreameDockClass(key, s.state);
      if (cls) tiles.push(this._tileOf(s.entity_id, icon, this._t(label), cls === "ok" ? this._t("ok") : this._fmt(s), cls));
    }
    // Eufy: what the station does, its two tanks (a level, or the clean one in percent).
    const eufyDock = this._s(d.eufy_dock_status);
    if (valid(eufyDock)) {
      const idle = /^idle$/i.test(eufyDock.state);
      const key = eufyDockKey(eufyDock.state);
      const label = this._t(key);
      tiles.push(this._tileOf(eufyDock.entity_id, ICONS.dock, this._t("dock_state"), label === key ? pretty(eufyDock.state) : label, idle ? "ok" : "active"));
    }
    const eufyTank = (s, icon, label, dirty) => {
      const text = /^empty$/i.test(s.state) ? this._t("empty") : this._fmt(s);
      tiles.push(this._tileOf(s.entity_id, icon, this._t(label), text, eufyTankClass(s.state, dirty)));
    };
    const cleanPct = this._s(d.eufy_clean_percent);
    if (valid(this._s(d.eufy_clean_level))) eufyTank(this._s(d.eufy_clean_level), ICONS.water, "clean_water", false);
    else if (valid(cleanPct) && num(cleanPct) !== null) tiles.push(this._tileOf(cleanPct.entity_id, ICONS.water, this._t("clean_water"), `${Math.round(num(cleanPct))} %`, tankClass(num(cleanPct))));
    if (valid(this._s(d.eufy_dirty_level))) eufyTank(this._s(d.eufy_dirty_level), ICONS.water_off, "dirty_water", true);
    // iRobot Combo j9+: water tank of the Clean Base, in percent.
    const dockTank = this._s(dev.entities.dock_tank_level);
    const tankPct = valid(dockTank) ? num(dockTank) : null;
    if (tankPct !== null)
      tiles.push(this._tileOf(dockTank.entity_id, ICONS.water, this._t("clean_water"), `${Math.round(tankPct)} %`, tankClass(tankPct)));
    const dust = this._s(d.dust_collection_mode);
    if (valid(dust)) tiles.push(this._tileOf(dust.entity_id, ICONS.bin, this._t("dust_mode"), this._fmt(dust)));
    // Drying: the remaining time only refreshes on the next poll of the integration (about 30 s after
    // the dryer starts), so the tile also shows while the drying switch or status is on.
    const dry = this._s(d.mop_drying_remaining_time);
    const dryH = hours(dry);
    // Dreame Vacuum: the station drying, with its progress in percent.
    const dreameDry = station?.state === "drying" ? this._s(d.drying_progress) : null;
    const dryPct = valid(dreameDry) ? num(dreameDry) : null;
    const drying = [d.mop_drying, d.mop_drying_status].some((id) => this._isOn(id)) || station?.state === "drying";
    if (dryH > 0 || drying) {
      const value = dryH > 0 ? fmtHours(dryH, this._locale()) : dryPct !== null ? `${Math.round(dryPct)} %` : this._t("running");
      tiles.push(this._tileOf(dry?.entity_id || dreameDry?.entity_id || d.mop_drying || station?.entity_id, ICONS.fan, this._t("drying"), value, "active"));
    }
    return tiles;
  }

  _tileOf(id, icon, label, value, cls = "") {
    return { id, icon, label, value, cls };
  }

  // What the robot and its station ask for, the gravest first (#176): a fault, a tank to fill or to empty, a bag or a
  // part worn out or nearly. « dock »: of the station. Only read: what is opened from it does nothing by itself.
  _attention(dev) {
    const out = [];
    const add = (part, entity, text, cls) => entity && !out.some((x) => x.entity === entity) && out.push({ part, entity, text, cls });
    const err = this._error(dev);
    if (err && err.entity !== dev.dock.dock_error) add("robot", err.entity, err.text, "crit");
    // The station pausing its wash asks for nothing.
    for (const x of this._dockTiles(dev)) {
      if (x.cls !== "crit" && (x.cls !== "warn" || x.id === dev.dock.self_wash_base_status)) continue;
      add("dock", x.id, x.id === dev.dock.dock_error ? x.value : `${x.label} · ${x.value}`, x.cls);
    }
    const tank = this._s(dev.entities.tank_level);
    const pct = valid(tank) ? num(tank) : null;
    if (pct !== null && ["crit", "warn"].includes(tankClass(pct))) add("robot", tank.entity_id, `${this._t("robot_tank")} · ${Math.round(pct)} %`, tankClass(pct));
    for (const { s, label, text, cls } of this._config.show_consumables === false ? [] : this._consumableLevels(dev)) {
      if (cls !== "crit" && cls !== "warn") continue;
      const dock = STATION_PARTS.includes(label) || Object.values(dev.dock).includes(s.entity_id);
      add(dock ? "dock" : "robot", s.entity_id, `${this._t(label)} · ${text}`, cls);
    }
    return out.sort((x, y) => (x.cls === "crit" ? 0 : 1) - (y.cls === "crit" ? 0 : 1));
  }

  _dock(dev) {
    const tiles = this._dockTiles(dev).map((x) => this._tile(x.id, x.icon, x.label, x.value, x.cls));
    const actions = this._dockActions(dev);
    if (!tiles.length && !actions) return "";
    return `<div>
      ${this._sectionTitle("dock", ICONS.dock, this._t("station"))}
      ${this._isCollapsed("dock") ? "" : `${tiles.length ? `<div class="tiles">${tiles.join("")}</div>` : ""}${actions}`}
    </div>`;
  }

  _dockProblem(dev) {
    const d = dev.dock;
    const err = this._s(d.dock_error);
    if (valid(err) && err.state !== "ok") return true;
    if (["clean_box_empty", "dirty_box_full", "clean_fluid_empty", ...NARWAL_DOCK_FLAGS.map(([k]) => k)].some((k) => this._s(d[k])?.state === "on")) return true;
    if (valid(this._s(d.eufy_clean_level)) && eufyTankClass(this._s(d.eufy_clean_level).state) === "crit") return true;
    if (DREAME_DOCK_TILES.some(([k]) => dreameDockClass(k, this._s(d[k])?.state) === "crit")) return true;
    const low = this._s(d.low_water_warning)?.state;
    return valid(this._s(d.low_water_warning)) && low !== "no_warning";
  }

  // Dock action switches of the integration: on while the action runs, the dock stops it on its own.
  _dockActions(dev) {
    if (this._config.show_controls === false) return "";
    const btns = [
      ["dust_emptying", ICONS.bin, "empty_bin"],
      ["mop_washing", ICONS.water, "wash_mop"],
      ["mop_drying", ICONS.fan, "dry_mop"],
    ]
      .map(([key, icon, label]) => {
        const s = this._s(dev.dock[key]);
        if (!s || s.state === "unavailable") return "";
        const on = this._isOn(s.entity_id);
        return `<button class="btn ${on ? "running" : ""}" title="${esc(this._t(on ? "stop_action" : "start_action", { name: this._t(label) }))}"
          data-action="dock_toggle" data-entity="${esc(s.entity_id)}">${svgIcon(on ? ICONS.stop : icon)}<span>${esc(this._t(label))}</span></button>`;
      })
      .filter(Boolean);
    // Dreame Vacuum: the station actions are buttons (no running state of their own).
    for (const [key, icon, label] of [
      ["start_auto_empty_button", ICONS.bin, "empty_bin"],
      ["self_clean_button", ICONS.water, "wash_mop"],
      ["manual_drying_button", ICONS.fan, "dry_mop"],
    ]) {
      const s = this._s(dev.dock[key]);
      if (!s || s.state === "unavailable") continue;
      // Eufy: a second button stops the drying.
      const stop = key === "manual_drying_button" && /^drying$/i.test(this._s(dev.dock.eufy_dock_status)?.state || "") ? this._s(dev.dock.eufy_stop_drying_button) : null;
      if (stop && stop.state !== "unavailable") {
        btns.push(`<button class="btn running" title="${esc(this._t("stop_action", { name: this._t(label) }))}"
          data-action="dock_press" data-entity="${esc(stop.entity_id)}">${svgIcon(ICONS.stop)}<span>${esc(this._t(label))}</span></button>`);
        continue;
      }
      btns.push(`<button class="btn" title="${esc(this._t("start_action", { name: this._t(label) }))}"
          data-action="dock_press" data-entity="${esc(s.entity_id)}">${svgIcon(icon)}<span>${esc(this._t(label))}</span></button>`);
    }
    return btns.length ? `<div class="dock-actions">${btns.join("")}</div>` : "";
  }

  // Consumables the device exposes, each with its remaining life: { s, label, icon, resetKey, pct, text, cls }
  // (cls: "crit" worn out, "warn" under 10 %, or 10 h without a known lifetime, "ok", "" unknown).
  _consumableLevels(dev) {
    const out = [];
    for (const [key, label, icon, life, resetKey] of CONSUMABLES) {
      const s = this._s(dev.entities[key]) || this._s(dev.dock[key]);
      if (!s) continue;
      let pct = null;
      let text;
      let cls;
      if (life === "pct") {
        pct = num(s);
        text = pct === null ? "—" : `${Math.round(pct)} %`;
        cls = pct === null ? "" : pct <= 0 ? "crit" : pct < 10 ? "warn" : "ok";
      } else if (!TIME_UNITS.has(s.attributes?.unit_of_measurement ?? "h")) {
        // Counted in another unit (Roomba+ Prime: routines, evacuations, missions): the count left as it is
        const left = num(s);
        text = left === null ? "—" : `${fmtNum(left, 0, this._locale())} ${s.attributes.unit_of_measurement}`;
        cls = left === null ? "" : left <= 0 ? "crit" : "ok";
      } else {
        const h = hours(s);
        // Roomba+ (max_hours) and Eufy (total_life_hours) give each part's full life
        const maxHours = num({ state: s.attributes?.max_hours ?? s.attributes?.total_life_hours });
        const lifetime = dev.kind === "robot" ? (maxHours > 0 ? maxHours : life) : null;
        if (lifetime && h !== null) pct = (100 * h) / lifetime;
        text = fmtHours(h, this._locale());
        cls = h === null ? "" : h <= 0 ? "crit" : (pct !== null ? pct < 10 : h < 10) ? "warn" : "ok";
      }
      out.push({ s, label, icon, resetKey, pct, text, cls });
    }
    return out;
  }

  _consumables(dev) {
    const rows = [];
    const resets = this._config.show_controls !== false && CONSUMABLES.some(([key, , , , r]) => (dev.entities[key] || dev.dock[key]) && this._resetId(dev, r));
    for (const { s, label, icon, resetKey, pct, text, cls } of this._consumableLevels(dev)) {
      rows.push(`
        ${svgIcon(icon)}<span class="lbl clickable" role="button" tabindex="0" data-entity="${esc(s.entity_id)}">${esc(this._t(label))}</span>
        ${pct !== null ? `<div class="bar ${cls}"><div style="width:${Math.max(0, Math.min(100, pct))}%"></div></div>` : `<div class="nobar"></div>`}
        <span class="v clickable ${cls}" role="button" tabindex="0" data-entity="${esc(s.entity_id)}">${esc(text)}</span>
        ${resets ? this._resetButton(dev, resetKey, label) : ""}`);
    }
    if (!rows.length) return "";
    return `<div>
      ${this._sectionTitle("consumables", ICONS.brush, this._t("consumables"))}
      ${this._isCollapsed("consumables") ? "" : `<div class="cons ${resets ? "with-reset" : ""}">${rows.join("")}</div>`}
    </div>`;
  }

  _resetId(dev, key) {
    const id = key && (dev.entities[key] || dev.dock[key]);
    const s = this._s(id);
    return s && s.state !== "unavailable" ? id : null;
  }

  // Reset button of a consumable, when the integration exposes one; an empty cell keeps the grid aligned.
  _resetButton(dev, key, label) {
    const id = this._resetId(dev, key);
    if (!id) return `<span></span>`;
    return `<button class="reset" title="${esc(this._t("reset"))}" data-action="reset" data-entity="${esc(id)}" data-label="${esc(this._t(label))}">${svgIcon(ICONS.reset)}</button>`;
  }

  _stats(dev) {
    const e = dev.entities;
    const tiles = [];
    // Counters still at 0 (device never used, or not reporting them) are left out, and the whole
    // section when nothing is left.
    const area = this._s(e.cleaning_area) || this._s(e.last_mission_area);
    const time = this._s(e.cleaning_time) || this._s(e.last_mission_duration);
    if ((valid(area) && num(area)) || (valid(time) && num(time))) {
      const bits = [valid(area) ? `${fmtNum(num(area), 1, this._locale())} ${areaUnitOf(area)}` : null, valid(time) ? fmtHours(hours(time), this._locale()) : null].filter(Boolean);
      tiles.push(this._tile((area || time).entity_id, ICONS.clock, this._t("last_clean"), bits.join(" · ")));
    }
    const count = this._s(e.total_cleaning_count);
    if (valid(count) && num(count)) tiles.push(this._tile(count.entity_id, ICONS.count, this._t("total_count"), fmtNum(num(count), 0, this._locale())));
    // Braava 240: successful / failed missions and the average mission time.
    const ok = this._s(e.successful_missions);
    if (valid(ok) && num(ok)) tiles.push(this._tile(ok.entity_id, ICONS.count, this._t("successful_count"), fmtNum(num(ok), 0, this._locale())));
    const ko = this._s(e.failed_missions);
    if (valid(ko) && num(ko)) tiles.push(this._tile(ko.entity_id, ICONS.alert, this._t("failed_count"), fmtNum(num(ko), 0, this._locale())));
    const avg = this._s(e.average_mission_time);
    if (valid(avg) && num(avg)) tiles.push(this._tile(avg.entity_id, ICONS.clock, this._t("average_clean"), fmtHours(hours(avg), this._locale())));
    const tArea = this._s(e.total_cleaning_area);
    if (valid(tArea) && num(tArea)) tiles.push(this._tile(tArea.entity_id, ICONS.area, this._t("total_area"), `${fmtNum(num(tArea), 0, this._locale())} ${areaUnitOf(tArea)}`));
    const tTime = this._s(e.total_cleaning_time);
    if (valid(tTime) && num(tTime)) tiles.push(this._tile(tTime.entity_id, ICONS.clock, this._t("total_time"), fmtHours(hours(tTime), this._locale())));
    if (!tiles.length) return "";
    return `<div>
      ${this._sectionTitle("stats", ICONS.stats, this._t("statistics"))}
      ${this._isCollapsed("stats") ? "" : `<div class="tiles two">${tiles.join("")}</div>`}
    </div>`;
  }

  // The robot is out on a cleaning job (used for the map and its folded state).
  _isCleaning(dev) {
    return this._s(dev.vacuum)?.state === "cleaning" || this._s(dev.entities.in_cleaning)?.state === "on";
  }

  // show_map: true / "always", false / "never", "always_folded" (shown as a collapsible section, folded while
  // the robot is not cleaning), or "cleaning" (default) to show it only during a cleaning job.
  _showMap(dev) {
    const m = this._config.show_map ?? "cleaning";
    if (m === true || m === "always" || m === "always_folded") return true;
    if (m !== "cleaning") return false;
    // keep_last_map: the map stays on screen after the job, with its last frame (see _trackJob).
    return this._isCleaning(dev) || (!!this._config.keep_last_map && (this._inJob || this._mapFrozen));
  }

  // "always_folded": the map is wrapped in a collapsible "Map" section (default folded when idle, unfolded while
  // cleaning); the other modes draw it plain, with no header.
  _mapFoldable() {
    return this._config.show_map === "always_folded";
  }

  // A map is available to draw (vector map, or at least one camera/image with a picture).
  _hasMap(dev) {
    if (embeddedMap(dev, this._config, this._hass?.states)) return true;
    return mapIds(dev, this._config).some((id) => this._s(id)?.attributes?.entity_picture);
  }

  _mapSection(dev) {
    if (!this._mapFoldable()) return this._map(dev);
    // No dangling header when there is no map, and no vector map mounted while the section is folded.
    if (!this._hasMap(dev)) return "";
    return `<div>
      ${this._sectionTitle("map", ICONS.map, this._t("map"))}
      ${this._isCollapsed("map") ? "" : this._map(dev)}
    </div>`;
  }

  _map(dev) {
    const card = embeddedMap(dev, this._config, this._hass?.states);
    if (card) {
      const slot = `<div data-vector-map="${esc(dev.vacuum)}" data-map-card="${card}"></div>`;
      const attrs = `class="map vector${card === VALETUDO_MAP ? " valetudo" : ""} clickable" role="button" tabindex="0" data-action="zoom_vector" data-entity="${esc(dev.vacuum)}" title="${esc(this._t("map"))}"`;
      return `<div ${attrs}>${slot}</div>`;
    }
    const maps = mapIds(dev, this._config).map((id) => this._s(id)).filter((s) => s?.attributes?.entity_picture);
    if (!maps.length) return "";
    const selected = this._s(dev.entities.selected_map)?.state;
    const map = (selected && maps.find((s) => (s.attributes.friendly_name || "").endsWith(selected))) || maps[0];
    // Dreame Vacuum: the live map or the wash map of the last job, when it has one (see _washInfo). Not while the
    // robot is out on a job: the latest record of the history is still the previous job's.
    const info = this._isCleaning(dev) || this._inJob ? null : this._washInfo(map);
    // While a new record is being looked at, the switch row keeps the room it had: no height jump when the answer comes.
    const views = info?.found ? "on" : info?.pending && this._washShown ? "pending" : null;
    this._washShown = !!views;
    const wash = views === "on" && this._mapView === "wash";
    const key = wash ? `${map.entity_id}${WASH_SUFFIX}` : map.entity_id;
    const label = this._t(wash ? "map_wash" : "map");
    const img = `<img alt="${esc(label)}" data-map="${esc(key)}"`;
    const crop = this._mapCrop(key);
    const attrs = `class="map clickable" role="button" tabindex="0" data-action="zoom_map" data-entity="${esc(key)}" title="${esc(label)}"`;
    const html = crop ? `<div ${attrs}><div class="crop" style="aspect-ratio:${crop.ratio}">${img} style="${crop.img}"></div></div>` : `<div ${attrs}>${img}></div>`;
    return views ? `<div class="map-box">${this._mapViews(wash, views === "pending")}${html}</div>` : html;
  }

  // Live map / wash map switch, above the map; `pending`: an invisible stand-in of the same height (see _map).
  _mapViews(wash, pending) {
    if (pending) return `<div class="map-views pending" aria-hidden="true"><button class="room" tabindex="-1" disabled>${esc(this._t("map_live"))}</button></div>`;
    return `<div class="map-views" role="group" aria-label="${esc(this._t("map"))}">${[
      ["live", "map_live", !wash],
      ["wash", "map_wash", wash],
    ]
      .map(([view, label, on]) => `<button class="room${on ? " on" : ""}" data-action="map_view" data-view="${view}" aria-pressed="${on}">${esc(this._t(label))}</button>`)
      .join("")}</div>`;
  }

  // Dreame Vacuum: the last job of the cleaning history and whether it has a wash map ({ url, found, pending }), or
  // null (no history, wash_map: false). Whether it has one is only in the record's map data, looked up in the
  // background (see washProbe), as the integration draws the plain history map for `cleaning=1` when there is none.
  _washInfo(state) {
    if (this._config.wash_map === false) return null;
    const url = lastHistoryUrl(state);
    if (!url) return null;
    const probe = washProbe(historyKey(url), url, this);
    return { url, found: probe.found === true, pending: probe.pending };
  }

  // Picture URL of a map key: the entity's picture, or the wash map of its last job (`<entity>#wash`).
  _mapUrl(key) {
    if (!key?.endsWith(WASH_SUFFIX)) {
      // Narwal: the camera keeps its URL from one frame to the next and counts them in `render_count`.
      const { entity_picture: url, render_count: frame } = this._s(key)?.attributes || {};
      return url && frame != null ? withQuery(url, "frame", frame) : url;
    }
    const info = this._washInfo(this._s(key.slice(0, -WASH_SUFFIX.length)));
    return info?.found ? withQuery(info.url, "cleaning", "1") : undefined;
  }

  // crop: { top, bottom, left, right } in pixels of the map image. The image size is only known once
  // it has loaded (see _onLoad), so until then the map is shown uncropped.
  _mapCrop(id) {
    // The wash map is drawn by the integration at its own size: crop (pixels of the live map) is not applied.
    if (id?.endsWith(WASH_SUFFIX)) return null;
    const crop = this._config.crop || {};
    const [t, b, l, r] = ["top", "bottom", "left", "right"].map((k) => Math.max(0, Number(crop[k]) || 0));
    const size = this._mapSizes?.[id];
    if (!size || !(t || b || l || r)) return null;
    if (size.w - l - r <= 0 || size.h - t - b <= 0) {
      if (!this._cropWarned) console.warn(`vacuum-card: crop is larger than the map image (${size.w} × ${size.h} px)`);
      this._cropWarned = true;
      return null;
    }
    const w = size.w - l - r;
    const h = size.h - t - b;
    const pct = (v) => `${((100 * v) / w).toFixed(4)}%`;
    return { ratio: `${w} / ${h}`, w, h, img: `width:${pct(size.w)};max-width:none;margin-left:-${pct(l)};margin-top:-${pct(t)};display:block` };
  }

  // Enlarged map: the camera / image picture, sized to its frame (and crop). Its picture gets the new map frames like the
  // card's (see _syncMaps).
  _zoomMap(id) {
    // A frozen map (keep_last_map) is enlarged as shown in the card, not with the integration's current picture.
    const url = (this._mapFrozen && this._mapNodes?.get(id)?.getAttribute("src")) || this._mapUrl(id);
    if (!url) return;
    const size = this._mapSizes?.[id];
    const crop = this._mapCrop(id);
    const ratio = crop ? crop.w / crop.h : size ? size.w / size.h : 16 / 9;
    const label = this._t(id.endsWith(WASH_SUFFIX) ? "map_wash" : "map");
    const box = document.createElement("div");
    box.style.cssText = `width:min(96vw, calc(92vh * ${ratio}));aspect-ratio:${ratio};overflow:hidden;border-radius:12px;box-shadow:0 8px 32px rgba(0,0,0,.5)`;
    const img = document.createElement("img");
    img.setAttribute("src", url);
    img.dataset.map = id;
    img.alt = label;
    img.style.cssText = crop ? crop.img : "width:100%;height:100%;object-fit:contain;display:block";
    box.appendChild(img);
    this._openZoom(label, box, () => {
      this._zoomImg = null;
      this._mapNext?.delete(ZOOM_KEY);
    });
    this._zoomImg = img;
  }

  // Enlarged valetudo-map-card: a copy of the card's, zoomed to fit the screen, that gets every hass update (set hass).
  _zoomMapCard(entity) {
    const card = document.createElement(VALETUDO_MAP);
    card.style.display = "block";
    card.setConfig(this._vectorMapConfig(entity || this._vectorEntity, VALETUDO_MAP));
    card.hass = this._hass;
    const box = document.createElement("div");
    box.style.cssText =
      "max-width:96vw;max-height:92vh;overflow:hidden;box-sizing:border-box;padding:8px;border-radius:12px;box-shadow:0 8px 32px rgba(0,0,0,.5);" +
      "background:var(--card-background-color,#fff);--ha-card-background:transparent;--ha-card-box-shadow:none;--ha-card-border-width:0";
    box.appendChild(card);
    const fit = () => fitMap(card, window.innerWidth * 0.96 - 16, window.innerHeight * 0.92 - 16, true);
    const watch = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(fit);
    this._openZoom(this._t("map"), box, () => {
      watch?.disconnect();
      this._zoomCard = null;
    });
    this._zoomCard = card;
    watch?.observe(card);
    fit();
  }

  // Full-screen dialog holding `box`, appended to the document body so that it is not clipped or offset by the card
  // (themes with blur or transforms). Closes on click or Escape (then `onClose`). A modal dialog for screen readers: it
  // takes the focus and gives it back on close. One at a time: a new one closes the previous one.
  _openZoom(label, box, onClose) {
    const overlay = document.createElement("div");
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", label);
    overlay.tabIndex = -1;
    overlay.style.cssText =
      "position:fixed;inset:0;z-index:10000;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.82);cursor:zoom-out;padding:16px;box-sizing:border-box";
    overlay.appendChild(box);
    // The element that had the focus (the map button, in the card's shadow root), focused again on close.
    const opener = this._closeZoom ? this._zoomOpener : this.shadowRoot.activeElement || document.activeElement;
    this._closeZoom?.();
    const close = () => {
      overlay.remove();
      window.removeEventListener("keydown", onKey);
      if (this._closeZoom === close) {
        this._closeZoom = null;
        this._zoomOverlay = null;
        onClose();
        if (this.isConnected) opener?.focus?.({ preventScroll: true });
      }
    };
    this._closeZoom = close;
    this._zoomOverlay = overlay;
    this._zoomOpener = opener;
    // Tab stays on the dialog (nothing in it to move to); Escape closes it.
    const onKey = (ev) => {
      if (ev.key === "Escape") close();
      else if (ev.key === "Tab") ev.preventDefault?.();
    };
    overlay.addEventListener("click", close);
    window.addEventListener("keydown", onKey);
    document.body.appendChild(overlay);
    overlay.focus?.({ preventScroll: true });
  }
}
