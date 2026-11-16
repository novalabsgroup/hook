// Run a JS expression in a page and print its JSON result: node eval.mjs URL "js" [mobile|desktop|WxH]
import puppeteer from "puppeteer-core";
import { CHROME, VIEWPORTS } from "./common.mjs";
const [url, js, mode = "mobile"] = process.argv.slice(2);
const b = await puppeteer.launch({ executablePath: CHROME, headless: "shell" });
const p = await b.newPage();
const m = /^(\d+)x(\d+)$/.exec(mode);
await p.setViewport(m ? { width: +m[1], height: +m[2], deviceScaleFactor: 1 } : VIEWPORTS[mode]);
await p.goto(url, { waitUntil: "networkidle0", timeout: 90000 });
await new Promise((r) => setTimeout(r, 1500));
console.log(JSON.stringify(await p.evaluate(js), null, 1));
await b.close();
