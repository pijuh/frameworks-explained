// Runs the app in a fake browser (jsdom), clicks the list buttons, and prints what the page shows.
import "./dom-setup.js";
import { createRoot } from "react-dom/client";
import App from "./src/App.jsx";
import NoKeyList from "./mistake-nokey.jsx";

async function main() {
  const tick = () => new Promise((resolve) => setTimeout(resolve, 100));
  const button = (text) => [...document.querySelectorAll("button")].find((b) => b.textContent.trim() === text);
  const items = () => [...document.querySelectorAll("li")].map((li) => li.textContent).join(" | ");

  createRoot(document.getElementById("root")).render(<App />);
  await tick();
  console.log("start:", items());

  button("Add Samosa").click(); await tick();
  console.log("after Add Samosa:", items());

  console.log("page HTML:", document.getElementById("root").innerHTML);
  button("Clear order").click(); await tick();
  console.log("after Clear order:", [...document.querySelectorAll("section p")].map((p) => p.textContent).find((t) => t.startsWith("Your order")));

  button("Add Samosa").click(); await tick();
  console.log("after Add Samosa again:", items());

  console.log("thank-you before serving:", document.body.textContent.includes("Thank you for ordering!"));
  button("Serve a customer").click(); await tick();
  console.log("thank-you after serving:", document.body.textContent.includes("Thank you for ordering!"));

  createRoot(document.getElementById("nokey")).render(<NoKeyList />);
  await tick();
  console.log("list rendered without keys:", document.querySelectorAll("#nokey li").length, "items");
}

main();
