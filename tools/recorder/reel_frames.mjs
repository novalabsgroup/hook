// Watch a public Instagram reel logged-out and save a frame every STEP seconds (to study a reference reel).
//   node reel_frames.mjs URL OUT_DIR [STEP=1.5] [MAX=70]
import puppeteer from "puppeteer-core";
import fs from "node:fs";
import path from "node:path";
import { CHROME } from "./common.mjs";
const [url, outDir, step = "1.5", max = "70"] = process.argv.slice(2);
fs.mkdirSync(outDir, { recursive: true });
const b = await puppeteer.launch({ executablePath: CHROME, headless: "shell", args: ["--autoplay-policy=no-user-gesture-required"] });
const p = await b.newPage();
await p.setViewport({ width: 430, height: 932, deviceScaleFactor: 2 });
await p.goto(url, { waitUntil: "networkidle0", timeout: 90000 });
await new Promise((r) => setTimeout(r, 1500));
await p.evaluate(() => document.querySelectorAll('[role=dialog] [aria-label="Close"], [role=dialog] svg[aria-label]').forEach((s) => (s.closest('[role=button],button') || s).dispatchEvent(new MouseEvent("click", { bubbles: true }))));
await p.evaluate(() => { const v = document.querySelector("video"); if (v) { v.muted = true; v.loop = false; v.currentTime = 0; v.play(); } });
let dur = 0;
for (let i = 0; i * +step <= +max; i++) {
  const st = await p.evaluate(() => { const v = document.querySelector("video"); return v ? { t: v.currentTime, d: v.duration, e: v.ended } : null; });
  if (!st) { console.log("no video"); break; }
  dur = st.d;
  const v = await p.$("video");
  await v.screenshot({ path: path.join(outDir, `f${String(i).padStart(3, "0")}-${st.t.toFixed(1)}s.png`) });
  if (st.e) break;
  await new Promise((r) => setTimeout(r, +step * 1000));
}
console.log("duration", dur);
await b.close();
