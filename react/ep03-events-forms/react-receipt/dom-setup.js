// Sets up a fake browser (jsdom) as globals. Import this file FIRST, before React, so react-dom sees a DOM.
import { JSDOM } from "jsdom";

const dom = new JSDOM('<!doctype html><html><body><div id="root"></div><div id="bad"></div><div id="nop"></div></body></html>');
globalThis.window = dom.window;
globalThis.document = dom.window.document;
globalThis.navigator = dom.window.navigator;
globalThis.HTMLElement = dom.window.HTMLElement;
