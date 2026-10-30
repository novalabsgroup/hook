// Screenshot a local page: node snap.mjs URL OUT.png [width] [height] [jsToRunFirst]
import puppeteer from "puppeteer-core";
import { CHROME } from "./common.mjs";
const [url, out, w = "1440", h = "900", js] = process.argv.slice(2);
const b = await puppeteer.launch({ executablePath: CHROME, headless: "shell" });
const p = await b.newPage();
await p.setViewport({ width: Number(w), height: Number(h), deviceScaleFactor: 1 });
await p.goto(url, { waitUntil: "networkidle0" });
await new Promise((r) => setTimeout(r, 800));
if (js) { await p.evaluate(js); await new Promise((r) => setTimeout(r, 900)); }
await p.screenshot({ path: out });
await b.close();
