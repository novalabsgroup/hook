// Contact sheet of a site: screenshots every N px, mobile or desktop.
// node shots.mjs URL OUT_DIR [mobile|desktop] [stepPx]
import puppeteer from "puppeteer-core";
import { mkdirSync } from "node:fs";
import { CHROME, VIEWPORTS } from "./common.mjs";

const [url, out, mode = "mobile", step = "800"] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const browser = await puppeteer.launch({ executablePath: CHROME, headless: "shell" });
const page = await browser.newPage();
await page.setViewport(VIEWPORTS[mode]);
await page.goto(url, { waitUntil: "networkidle0", timeout: 90000 });
await new Promise((r) => setTimeout(r, 2500));
const height = await page.evaluate(() => document.documentElement.scrollHeight);
for (let y = 0, i = 0; y < height; y += Number(step), i++) {
  await page.evaluate((y) => window.scrollTo(0, y), y);
  await new Promise((r) => setTimeout(r, 900));
  await page.screenshot({ path: `${out}/${String(i).padStart(2, "0")}_y${y}.jpg`, quality: 70 });
}
console.log(`height ${height}px`);
await browser.close();
