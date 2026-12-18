// Adds three to-dos, ticks the first, and prints the page HTML (scripts removed).
// The output is what the "browser" scene displays.
const { JSDOM } = require("jsdom");
const path = require("node:path");

(async () => {
  const dom = await JSDOM.fromFile(path.resolve(process.argv[2]), { runScripts: "dangerously", resources: "usable" });
  await new Promise((resolve) => dom.window.addEventListener("load", resolve));
  const doc = dom.window.document;
  for (const text of ["Buy milk", "Call mum", "Pay rent"]) {
    doc.querySelector("#new-todo").value = text;
    (doc.querySelector("#add") || doc.querySelector('[data-action="add"]')).click();
  }
  doc.querySelector("li button").click();
  doc.querySelectorAll("script").forEach((s) => s.remove());
  console.log(doc.documentElement.outerHTML);
  dom.window.close();
})();
