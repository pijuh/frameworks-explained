// A tiny static host, like the ones that serve dist/ on the internet.
// It only sends files that exist. With --spa, unknown paths get index.html.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join } from "node:path";

const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml" };
const spa = process.argv.includes("--spa");

createServer(async (req, res) => {
  const path = new URL(req.url, "http://localhost").pathname;
  const file = join("dist", path === "/" ? "index.html" : path);
  try {
    const body = await readFile(file);
    res.writeHead(200, { "Content-Type": types[extname(file)] ?? "application/octet-stream" });
    res.end(body);
  } catch {
    if (spa && !extname(path)) {
      res.writeHead(200, { "Content-Type": "text/html" });
      return res.end(await readFile("dist/index.html"));
    }
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("404: no file at " + path);
  }
}).listen(8080, () => console.log(`Static host on http://localhost:8080${spa ? " (SPA fallback on)" : ""}`));
