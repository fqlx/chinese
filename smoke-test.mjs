import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

class ClassList {
  constructor(element) {
    this.element = element;
    this.names = new Set((element.className || "").split(/\s+/).filter(Boolean));
  }

  add(...names) {
    names.forEach((name) => this.names.add(name));
    this.sync();
  }

  remove(...names) {
    names.forEach((name) => this.names.delete(name));
    this.sync();
  }

  toggle(name, force) {
    const shouldAdd = force === undefined ? !this.names.has(name) : Boolean(force);
    if (shouldAdd) this.names.add(name);
    else this.names.delete(name);
    this.sync();
    return shouldAdd;
  }

  contains(name) {
    return this.names.has(name);
  }

  sync() {
    this.element.className = [...this.names].join(" ");
  }
}

class StyleDecl {
  constructor() {
    this.values = {};
  }

  setProperty(name, value) {
    this.values[name] = value;
  }
}

class FakeElement {
  constructor(tagName, attrs = {}) {
    this.tagName = tagName.toUpperCase();
    this.id = attrs.id || "";
    this.className = attrs.class || "";
    this.dataset = attrs.dataset || {};
    this.attributes = attrs;
    this.children = [];
    this.disabled = false;
    this.value = "";
    this._textContent = "";
    this._innerHTML = "";
    this.listeners = {};
    this.style = new StyleDecl();
    this.classList = new ClassList(this);
  }

  set innerHTML(value) {
    this._innerHTML = value;
    this.children = parseButtons(value);
  }

  get innerHTML() {
    return this._innerHTML;
  }

  set textContent(value) {
    this._textContent = String(value);
  }

  get textContent() {
    return this._textContent;
  }

  addEventListener(type, handler) {
    this.listeners[type] ||= [];
    this.listeners[type].push(handler);
  }

  click() {
    if (this.disabled) return;
    this.dispatch("click", { target: this });
  }

  dispatch(type, event = {}) {
    const payload = {
      target: this,
      preventDefault() {},
      ...event
    };
    (this.listeners[type] || []).forEach((handler) => handler(payload));
  }

  querySelector(selector) {
    return this.querySelectorAll(selector)[0] || null;
  }

  querySelectorAll(selector) {
    return queryWithin(this.children, selector);
  }

  getContext() {
    return {
      beginPath() {},
      clearRect() {},
      fillRect() {},
      fillText() {},
      lineTo() {},
      moveTo() {},
      stroke() {},
      set fillStyle(value) {},
      set font(value) {},
      set lineCap(value) {},
      set lineJoin(value) {},
      set lineWidth(value) {},
      set strokeStyle(value) {},
      set textAlign(value) {}
    };
  }

  getBoundingClientRect() {
    return { left: 0, top: 0, width: 640, height: 640 };
  }
}

function dataNameToProp(name) {
  return name.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
}

function parseAttrs(source) {
  const attrs = {};
  const dataset = {};
  for (const match of source.matchAll(/([\w-]+)="([^"]*)"/g)) {
    const [, name, value] = match;
    attrs[name] = value;
    if (name.startsWith("data-")) {
      dataset[dataNameToProp(name.slice(5))] = value;
    }
  }
  attrs.dataset = dataset;
  return attrs;
}

function parseButtons(html) {
  const buttons = [];
  for (const match of html.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/g)) {
    const element = new FakeElement("button", parseAttrs(match[1]));
    element.textContent = match[2].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    buttons.push(element);
  }
  return buttons;
}

function matches(element, selector) {
  if (selector.startsWith("#")) return element.id === selector.slice(1);
  if (selector.startsWith(".")) return element.classList.contains(selector.slice(1));

  const dataExists = selector.match(/^\[data-([\w-]+)\]$/);
  if (dataExists) return element.dataset[dataNameToProp(dataExists[1])] !== undefined;

  const dataEquals = selector.match(/^\[data-([\w-]+)="([^"]*)"\]$/);
  if (dataEquals) return element.dataset[dataNameToProp(dataEquals[1])] === dataEquals[2];

  return false;
}

function queryWithin(elements, selector) {
  const found = [];
  for (const element of elements) {
    if (matches(element, selector)) found.push(element);
    found.push(...queryWithin(element.children, selector));
  }
  return found;
}

const html = fs.readFileSync("index.html", "utf8");
const script = fs.readFileSync("app.js", "utf8");
const byId = {};
const allElements = [];

for (const match of html.matchAll(/<([a-z][\w-]*)\b([^>]*)\bid="([^"]+)"([^>]*)>/gi)) {
  const [, tagName, before, id, after] = match;
  const attrs = parseAttrs(`${before} id="${id}" ${after}`);
  const element = new FakeElement(tagName, attrs);
  byId[id] = element;
  allElements.push(element);
}

for (const match of html.matchAll(/<button\b([^>]*)class="([^"]*\bnav-item\b[^"]*)"([^>]*)>/gi)) {
  const attrs = parseAttrs(`${match[1]} class="${match[2]}" ${match[3]}`);
  allElements.push(new FakeElement("button", attrs));
}

for (const match of html.matchAll(/<section\b([^>]*)data-view-panel="([^"]+)"([^>]*)>/gi)) {
  const id = (match[1] + match[3]).match(/id="([^"]+)"/)?.[1];
  const element = id ? byId[id] : new FakeElement("section");
  element.dataset.viewPanel = match[2];
  if (!allElements.includes(element)) allElements.push(element);
}

const document = {
  querySelector(selector) {
    return this.querySelectorAll(selector)[0] || null;
  },
  querySelectorAll(selector) {
    return queryWithin(allElements, selector);
  }
};

const localStore = new Map();
const context = {
  CSS: { escape: (value) => String(value) },
  SpeechSynthesisUtterance: class {
    constructor(text) {
      this.text = text;
    }
  },
  document,
  localStorage: {
    getItem: (key) => localStore.get(key) || null,
    removeItem: (key) => localStore.delete(key),
    setItem: (key, value) => localStore.set(key, String(value))
  },
  window: {
    addEventListener() {},
    confirm: () => true,
    speechSynthesis: {
      cancel() {},
      speak() {}
    }
  },
  console
};

vm.runInNewContext(script, context, { filename: "app.js" });

assert.equal(byId.lessonTitle.textContent, "Daily Essentials");
assert.equal(byId.cardHanzi.textContent, "你好");
assert.equal(byId.termList.children.length, 5);
assert.ok(byId.answerGrid.children.length >= 4);
assert.ok(byId.toneOptions.children.length >= 3);
assert.equal(byId.writeChar.textContent.length, 1);

byId.answerGrid.children[0].click();
assert.equal(byId.attemptCount.textContent, "1");

byId.searchInput.value = "not-a-match";
byId.searchInput.dispatch("input", { target: byId.searchInput });
assert.equal(byId.prevCard.disabled, true);
assert.equal(byId.nextCard.disabled, true);
assert.equal(byId.markKnown.disabled, true);

console.log("smoke ok");
