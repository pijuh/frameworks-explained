// Opens a page in jsdom (a browser-like DOM for Node), clicks around, prints the result.
// Usage: node simulate.js <page.html>
const { JSDOM } = require("jsdom");
const path = require("node:path");

async function main() {
  const file = path.resolve(process.argv[2]);
  const dom = await JSDOM.fromFile(file, { runScripts: "dangerously", resources: "usable" });
  await new Promise((resolve) => dom.window.addEventListener("load", resolve));
  const doc = dom.window.document;

  const addButton = () => doc.querySelector("#add") || doc.querySelector('[data-action="add"]');
  function add(text) {
    doc.querySelector("#new-todo").value = text;
    addButton().click();
  }
  function clickIn(itemIndex, label) {
    const li = doc.querySelectorAll("li")[itemIndex];
    [...li.querySelectorAll("button")].find((b) => b.textContent === label).click();
  }
  function show(step) {
    const items = [...doc.querySelectorAll("li")].map(
      (li) => (li.classList.contains("done") ? "[x] " : "[ ] ") + li.querySelector("span").textContent
    );
    console.log(`${step.padEnd(15)}: ${items.join(" | ") || "(empty)"}  ->  ${doc.querySelector("#count").textContent}`);
  }

  console.log("Page:", path.basename(file));
  add("Buy milk");
  add("Call mum");
  add("Pay rent");
  show("after 3 adds");
  clickIn(0, "Done");
  show("after Done #1");
  clickIn(1, "Delete");
  show("after Delete #2");
  add('<img src=x onerror="alert(1)">');
  show("after odd text");
  console.log("img tags in list:", doc.querySelectorAll("li img").length);
  dom.window.close();
}

main();
