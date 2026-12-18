// Runs the app in a fake browser (jsdom), clicks its buttons, and prints what the page shows.
import { JSDOM } from "jsdom";
import { createRoot } from "react-dom/client";
import App from "./src/App.jsx";
import BrokenCounter from "./mistake-let.jsx";
import StaleCounter from "./mistake-stale.jsx";

const dom = new JSDOM('<!doctype html><html><body><div id="root"></div><div id="broken"></div><div id="stale"></div></body></html>');
globalThis.window = dom.window;
globalThis.document = dom.window.document;
globalThis.navigator = dom.window.navigator;
globalThis.HTMLElement = dom.window.HTMLElement;


async function main() {
  const tick = () => new Promise((resolve) => setTimeout(resolve, 100));
  const buttons = () => document.querySelectorAll("button");
  const lines = () => [...document.querySelectorAll("li")].map((li) => li.textContent);
  
  const root = createRoot(document.getElementById("root"));
  root.render(<App />);
  await tick();
  console.log("start:", lines()[2], "|", document.querySelector("p").textContent);
  buttons()[2].click(); await tick();
  console.log("after 20 percent:", lines()[2], "|", document.querySelector("p").textContent);
  buttons()[0].click(); await tick();
  console.log("after no tip:", lines()[2], "|", document.querySelector("p").textContent);
  buttons()[3].click(); await tick(); buttons()[3].click(); await tick();
  console.log("after two served clicks:", [...document.querySelectorAll("p")].map((p) => p.textContent)[1]);
  
  console.log("page HTML:", document.getElementById("root").innerHTML);
  const broken = createRoot(document.getElementById("broken"));
  broken.render(<BrokenCounter />);
  await tick();
  document.querySelector("#broken button").click(); await tick();
  document.querySelector("#broken button").click(); await tick();
  console.log("plain variable after two clicks:", document.querySelector("#broken p").textContent);

  const stale = createRoot(document.getElementById("stale"));
  stale.render(<StaleCounter />);
  await tick();
  document.querySelector("#stale button").click(); await tick();
  console.log("two setter calls in one click:", document.querySelector("#stale p").textContent);
}

main();
