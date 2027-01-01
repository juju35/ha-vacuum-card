// Evaluates the card source (src/ bundled into one classic script, see source.mjs) in a sandbox with
// minimal DOM stand-ins and returns the names the tests need. No dependency, no browser.
import vm from "node:vm";
import { NOW } from "../scripts/mock-states.mjs";
import { source } from "./source.mjs";

// Shadow root stand-in: keeps the HTML it is given and the listeners it gets.
const fakeRoot = () => ({
  innerHTML: "",
  listeners: {},
  addEventListener(type, fn) {
    this.listeners[type] = fn;
  },
  querySelector() {
    return null;
  },
  querySelectorAll() {
    return [];
  },
});

// Plain element stand-in (the enlarged map overlay): children, listeners and remove() from its parent.
const fakeNode = (tag) => ({
  tagName: String(tag).toUpperCase(),
  style: {},
  dataset: {},
  attributes: {},
  children: [],
  setAttribute(name, value) {
    this.attributes[name] = String(value);
  },
  getAttribute(name) {
    return name in this.attributes ? this.attributes[name] : null;
  },
  hasAttribute(name) {
    return name in this.attributes;
  },
  focus() {
    (this.focused ||= 0);
    this.focused++;
  },
  listeners: {},
  parentNode: null,
  appendChild(child) {
    child.parentNode = this;
    this.children.push(child);
    return child;
  },
  addEventListener(type, fn) {
    this.listeners[type] = fn;
  },
  remove() {
    if (!this.parentNode) return;
    this.parentNode.children = this.parentNode.children.filter((c) => c !== this);
    this.parentNode = null;
  },
});

// `globals` add to or replace the sandbox's globals (e.g. a fake AbortController or setTimeout).
export const load = (globals = {}) => {
  const registry = new Map();
  class HTMLElement {
    attachShadow() {
      this.shadowRoot = fakeRoot();
      return this.shadowRoot;
    }
    dispatchEvent(ev) {
      (this.events ||= []).push(ev);
    }
    appendChild() {}
  }
  class CustomEvent {
    constructor(type, init = {}) {
      this.type = type;
      this.detail = init.detail;
    }
  }
  const sandbox = {
    HTMLElement,
    CustomEvent,
    Intl,
    console: { info() {}, warn() {} },
    customElements: { get: (t) => registry.get(t), define: (t, c) => registry.set(t, c) },
    document: {
      createElement: (t) => (registry.has(t) ? new (registry.get(t))() : fakeNode(t)),
      addEventListener() {},
      removeEventListener() {},
      body: fakeNode("body"),
    },
    setTimeout,
    clearTimeout,
    // Intervals are not run: kept in `intervals` (id → callback) for the tests to fire by hand.
    intervals: new Map(),
    setInterval(fn) {
      const id = Symbol("interval");
      sandbox.intervals.set(id, fn);
      return id;
    },
    clearInterval(id) {
      sandbox.intervals.delete(id);
    },
  };
  // window-level listeners, fired by hand with fire(type, ev).
  const winListeners = {};
  sandbox.addEventListener = (type, fn) => (winListeners[type] ||= new Set()).add(fn);
  sandbox.removeEventListener = (type, fn) => winListeners[type]?.delete(fn);
  sandbox.fire = (type, ev) => {
    for (const fn of [...(winListeners[type] || [])]) fn(ev);
  };
  Object.assign(sandbox, globals);
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  // The card's clock is frozen at the mock "now" (scripts/mock-states.mjs): relative times and time-based guards
  // read the same whatever the machine's clock or speed. A test moves it by replacing window.Date.now.
  vm.runInContext("Date", sandbox).now = () => NOW;
  return vm.runInContext(
    `${source}
    ({ fmtHours, hours, statusClass, esc, resolve, ago, lang, intlLocale, RTF, autoSvg, robotSvg, wetdrySvg, dysonSvg, roombaSvg, irobotName, switchbotSvg, switchbotPicture, narwalSvg, narwalPicture, NARWAL_MODELS, EUFY_MODELS, eufyModel, eufyLook, eufyPicture, eufySvg, eufyKey, IMAGES, activityOf, deviceTypeOf, brandOf, modelBrand, brandFor, platformBrand, BRAND_LABELS, MODEL_NAMES, MODEL_PRESETS, STRINGS, WASH_PROBES, roombaPlusKey, valetudoModel, isValetudoSegments, fitMap, vectorMapOn, mapIds, sameStart, VacuumCard: customElements.get("vacuum-card"),
       VacuumMiniCard: customElements.get("vacuum-mini-card"), window, document })`,
    sandbox,
  );
};
