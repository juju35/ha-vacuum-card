// ---------------------------------------------------------------------------
// Overview: the robot vacuums of a room, of a list or of the home
// ---------------------------------------------------------------------------
import { VACUUM_FEATURES } from "./actions.js";
import { ICONS } from "./icons.js";
import { IMAGES } from "./illustrations.js";
import { MODEL_PRESETS, autoSvg, deviceTypeOf, presetDevice, svgUri } from "./models.js";
import { esc, num, resolve, statusClass, svgIcon, t, valid } from "./helpers.js";
import { BANNER_STYLE, fitScene } from "./banner.js";
import { ROOM_TYPES } from "./room-scene.js";
import { OvCard } from "./overview-base.js";
import { ovEditor } from "./overview-editor.js";

const TONES = { active: "var(--info-color, #039be5)", warn: "var(--warning-color, #ffa600)", crit: "var(--error-color, #db4437)" };
const REST = "var(--secondary-text-color, #9e9e9e)";
const RANKS = { active: 3, crit: 2, warn: 1 };
const HOME = /dock|charg/;

// The robot an entity belongs to: its vacuum, or any of its entities (a wet-dry vacuum has no vacuum entity).
const robotOf = (hass, id) => {
  const devices = resolve(hass)?.devices || [];
  return devices.find((d) => d.vacuum === id) || devices.find((d) => Object.values(d.entities).includes(id));
};

export class VacuumOverviewCard extends OvCard {
  static tag = "vacuum-overview-card";
  static full = "vacuum-card";
  static defaults = { illustration: true, animations: true, illustration_theme: "auto", room_type: "default", columns: 2 };
  static styles = `${BANNER_STYLE}
    .banner .ground { display: none; }
    .pic img { width: 100%; height: 100%; object-fit: contain; }
    .icon { fill: currentColor; }`;

  // The drawings a device of `entities` can have, for a page that lets them be chosen (see the editor).
  static pictures(asked) {
    return VacuumOverviewCardEditor.pictures(asked);
  }

  _t(key, vars) {
    return t(this._hass, this._config, key, vars);
  }

  _found() {
    const { area } = this._config;
    return (resolve(this._hass)?.devices || [])
      .map((d) => d.vacuum || d.entities.status || d.entities.a01_status || Object.values(d.entities)[0])
      .filter((id) => id && (!area || this._areaOf(id)?.area_id === area));
  }

  // A vacuum of an integration the cards do not read is left out.
  _entries() {
    return super._entries().filter((e) => robotOf(this._hass, e.entity));
  }

  // The full card reads the robot, with its own options.
  _reader(conf, dev) {
    const { hidden, name, entity, ...rest } = conf;
    const { language, room_type, illustration_theme, animations } = this._config;
    const config = { type: "custom:vacuum-card", language, room_type, illustration_theme, animations, vector_map: false, valetudo_map: false, ...rest, device: dev.id };
    const key = JSON.stringify(config);
    const readers = (this._readers ||= new Map());
    let card = readers.get(entity);
    if (card?._ovKey !== key) {
      card = document.createElement("vacuum-card");
      card.setConfig(config);
      card._ovKey = key;
      readers.set(entity, card);
    }
    card._hass = this._hass;
    return card;
  }

  // What needs a hand: the robot's or its dock's error, else a part to change.
  _trouble(card, dev) {
    const error = card._error(dev);
    if (error) return { cls: "crit", text: error.text };
    if (card._dockProblem(dev)) return { cls: "crit", text: `${this._t("dock_state")} · ${this._t("ov_check")}` };
    const worn = card._consumableLevels(dev).find((c) => c.cls === "crit");
    return worn ? { cls: "warn", text: `${this._t(worn.label)} · ${this._t("ov_check")}` } : null;
  }

  _item(conf) {
    const dev = robotOf(this._hass, conf.entity);
    if (!dev) return { id: conf.entity, conf, fullName: conf.entity, pic: "", tone: REST };
    const card = this._reader(conf, dev);
    const vac = card._s(dev.vacuum);
    const status = card._status(dev);
    const na = dev.vacuum ? card._offline(dev) : !status || status.state === "unavailable";
    const what = status ? statusClass(status.state) : "idle";
    const works = !na && what === "active";
    const trouble = na ? null : this._trouble(card, dev);
    const cls = trouble?.cls === "crit" ? "crit" : works || what === "crit" || what === "warn" ? what : trouble?.cls || "rest";
    const battery = num(card._battery(dev));
    const room = works && valid(card._s(dev.entities.current_room)) ? card._s(dev.entities.current_room).state : "";
    const done = works && vac?.state === "cleaning" ? num(card._s(dev.entities.clean_percent)) ?? (dev.platform === "narwal" ? num({ state: vac.attributes?.progress }) : null) : null;
    const percent = (v) => new Intl.NumberFormat(card._locale(), { style: "percent" }).format(v / 100);
    const level = battery === null ? "" : percent(battery);
    const label = status?.text || this._t("s_unavailable");
    const can = (feature) => typeof vac?.attributes?.supported_features !== "number" || (vac.attributes.supported_features & feature) !== 0;
    const button = (k, icon, key, more = {}) => ({ k, icon: svgIcon(ICONS[icon]), label: this._t(key), ...more });
    const actions = [];
    if (vac && !na) {
      const cleaning = vac.state === "cleaning";
      if (cleaning && can(VACUUM_FEATURES.pause)) actions.push(button("pause", "pause", "pause", { on: true }));
      else if (cleaning && can(VACUUM_FEATURES.stop)) actions.push(button("stop", "stop", "stop", { on: true }));
      else actions.push(button("start", "play", "start"));
      if (can(VACUUM_FEATURES.return_home) && !HOME.test(vac.state) && vac.state !== "returning") actions.push(button("return_to_base", "home", "dock"));
    }
    const pic = card._picture(dev, status);
    return {
      id: conf.entity,
      conf,
      card,
      dev,
      status,
      works,
      cls,
      area: this._areaOf(conf.entity),
      fullName: dev.name,
      // At work, what needs a hand comes with where it is and how far; else on its own.
      state: (trouble ? [trouble.text, room, done ? percent(done) : ""] : [label, room, done ? percent(done) : level]).filter(Boolean).join(" · "),
      label,
      sub: [trouble?.text || room, level, this._areaOf(conf.entity)?.name].filter(Boolean).join(" · "),
      tone: TONES[cls] || REST,
      on: cls !== "rest",
      na,
      urgent: !na && cls === "crit",
      rank: na ? 0 : RANKS[cls] || 0,
      whole: works,
      kindName: MODEL_PRESETS.find((m) => m.value === (conf.image && conf.image !== "auto" ? conf.image : dev.model))?.label || dev.model || "",
      pic: pic ? `<img src="${esc(pic)}" alt="">` : svgIcon(ICONS[deviceTypeOf(dev)] || ICONS.home),
      actions,
      bar: done ? { level: Math.min(100, Math.round(done)) / 100 } : null,
    };
  }

  // The robots away from their dock, that can go back by themselves.
  _away(items) {
    return items.filter((x) => x.actions.some((a) => a.k === "return_to_base"));
  }

  _summary(items) {
    const n = (cls) => items.filter((x) => x.cls === cls).length;
    const works = items.filter((x) => x.works).length;
    const alerts = n("crit");
    const cls = alerts ? "crit" : works ? "active" : n("warn") ? "warn" : "rest";
    return {
      icon: svgIcon(ICONS[deviceTypeOf(items[0].dev)] || ICONS.home),
      status: alerts ? this._t("ov_n_check", { n: alerts }) : works ? this._t("ov_n_work", { n: works }) : this._t("ov_rest"),
      tone: TONES[cls] || REST,
      sub: this._t("ov_n_robots", { n: items.length }),
      all: this._away(items).length > 1 ? [{ k: "return_to_base", bare: true, icon: svgIcon(ICONS.home), label: this._t("ov_all_home") }] : [],
    };
  }

  // The robot that needs a hand, else the one that works, else the first one.
  _scene(items) {
    if (!items.length) return "";
    const x = [...items].sort((a, b) => (b.cls === "crit") - (a.cls === "crit") || b.rank - a.rank)[0];
    return x.card._sceneOf(x.dev, x.status, (pic) => `<div class="picture"><img src="${esc(pic)}" alt=""></div>`);
  }

  _draw(items, sum) {
    super._draw(items, sum);
    fitScene(this.shadowRoot, ".banner :is(.title, .sub, .pill)", 0.55);
  }

  _act(x, k) {
    this._call("vacuum", k, { entity_id: x.dev.vacuum });
  }

  _all(k) {
    this._call("vacuum", k, { entity_id: this._away(this._items).map((x) => x.dev.vacuum) });
  }

  _full({ conf, dev }) {
    const { entity, name, ...rest } = conf;
    return { ...rest, device: dev.id, ...(name ? { title: name } : {}) };
  }
}

const choice = (values, label) => ({ select: { mode: "dropdown", options: values.map((value) => ({ value, label: label(value) })) } });

// One model per drawing, named after the first one that looks like it.
let looks = null;
const lookList = () => {
  if (looks) return looks;
  const seen = new Map();
  for (const { value, label } of MODEL_PRESETS) {
    const svg = Object.hasOwn(IMAGES, value) ? IMAGES[value](null) : autoSvg(presetDevice(value));
    if (svg && !seen.has(svg)) seen.set(svg, { value, label });
  }
  looks = [...seen].map(([svg, look]) => ({ ...look, svg }));
  return looks;
};

export const VacuumOverviewCardEditor = ovEditor({
  card: VacuumOverviewCard,
  domains: ["vacuum"],
  options: ["image", "color"],
  choices: (card, x, tr) => {
    const art = (src) => `<img src="${esc(src)}" alt="">`;
    const colors = ["white", "dark"].map((color) => ({ option: "color", value: color, label: tr(`color_${color}`), src: card._reader({ ...x.conf, color }, x.dev)._picture(x.dev, x.status) }));
    return [
      ...(colors[0].src === colors[1].src ? [] : colors.map(({ src, ...c }) => ({ ...c, art: art(src) }))),
      ...lookList().map(({ value, label, svg }) => ({ option: "image", value, label, art: art(svgUri(svg)) })),
    ];
  },
  fields: (tr) => [
    { name: "title", selector: { text: {} } },
    { name: "area", selector: { area: {} } },
    { name: "sort", selector: choice(["config", "state", "name"], (v) => tr(`ov_sort_${v}`)) },
    { name: "columns", selector: { number: { min: 1, max: 4, mode: "slider" } } },
    { name: "illustration", selector: { boolean: {} } },
    { name: "animations", selector: { boolean: {} } },
    { name: "illustration_theme", selector: choice(["auto", "day", "night"], (v) => tr(`theme_${v}`)) },
    { name: "room_type", selector: choice(["default", ...ROOM_TYPES], (v) => tr(`room_${v}`)) },
  ],
});
