// Runs the app in a fake browser (jsdom), types, submits and clicks, then prints what the page shows.
import "./dom-setup.js";
import { createRoot } from "react-dom/client";
import App from "./src/App.jsx";
import UncontrolledField from "./mistake-uncontrolled.jsx";
import NoPrevent from "./mistake-nopreventdefault.jsx";

async function main() {
  const tick = () => new Promise((resolve) => setTimeout(resolve, 100));
  const setValue = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set;
  const type = (input, text) => {
    setValue.call(input, text);
    input.dispatchEvent(new window.Event("input", { bubbles: true }));
  };
  const button = (text) => [...document.querySelectorAll("button")].find((b) => b.textContent === text);
  const texts = (sel) => [...document.querySelectorAll(sel)].map((el) => el.textContent);

  createRoot(document.getElementById("root")).render(<App />);
  await tick();
  console.log("start:", texts("h2")[0]);

  const [customerBox, requestBox] = document.querySelectorAll("input");
  type(customerBox, "Wanjiku"); await tick();
  console.log("after typing a name:", texts("h2")[0]);

  type(requestBox, "Extra ice"); await tick();
  const form = document.querySelector("form");
  form.dispatchEvent(new window.Event("submit", { bubbles: true, cancelable: true })); await tick();
  console.log("after submit:", texts("p")[0], "| box now:", JSON.stringify(requestBox.value));

  button("20 percent").click(); await tick();
  console.log("tip line:", texts("li")[2]);

  console.log("page HTML:", document.getElementById("root").innerHTML);
  const bad = createRoot(document.getElementById("bad"));
  bad.render(<UncontrolledField />);
  await tick();
  const badBox = document.querySelector("#bad input");
  type(badBox, "Amina"); await tick();
  console.log("uncontrolled box after typing Amina:", JSON.stringify(badBox.value));

  const nop = createRoot(document.getElementById("nop"));
  nop.render(<NoPrevent />);
  await tick();
  document.querySelector("#nop button").click(); await tick();
  console.log("without preventDefault after save click:", document.querySelector("#nop p").textContent);
}

main();