// «مشروعك هو الجاي» before shots: a public Instagram profile at phone size, high DPR, tall page + the avatar image.
//   node ig_snap.mjs USERNAME OUT_DIR
// Writes OUT_DIR/before-profile.png (1290 px wide, ~3 screens tall) and OUT_DIR/before-avatar.jpg.
import puppeteer from "puppeteer-core";
import fs from "node:fs";
import path from "node:path";
import { CHROME } from "./common.mjs";
const [user, outDir] = process.argv.slice(2);
fs.mkdirSync(outDir, { recursive: true });
const b = await puppeteer.launch({ executablePath: CHROME, headless: "shell" });
const p = await b.newPage();
await p.setViewport({ width: 430, height: 2800, deviceScaleFactor: 3 });
await p.goto(`https://www.instagram.com/${user}/`, { waitUntil: "networkidle0" });
await new Promise((r) => setTimeout(r, 1500));
// close the sign-up sheet / cookie banner if present
await p.evaluate(() => document.querySelectorAll('[role=dialog] [aria-label="Close"], [role=dialog] svg[aria-label]').forEach((s) => (s.closest('[role=button],button') || s).dispatchEvent(new MouseEvent("click", { bubbles: true }))));
await new Promise((r) => setTimeout(r, 1200));
await p.screenshot({ path: path.join(outDir, "before-profile.png") });
const src = await p.evaluate(() => { const i = [...document.images].find((im) => /profile picture|صورة/i.test(im.alt)) || document.images[0]; return i && i.src; });
if (src) { const r = await fetch(src); fs.writeFileSync(path.join(outDir, "before-avatar.jpg"), Buffer.from(await r.arrayBuffer())); }
console.log("ok", src ? "avatar saved" : "no avatar");
await b.close();
