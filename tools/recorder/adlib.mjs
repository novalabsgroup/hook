// Capture the Meta Ad Library for a «free tool» reel: landing still + smooth results scroll + a close-up still.
// Third-party advertisers are blurred (name, text, creative, link); the info block (status, start date, platforms) stays sharp.
// node adlib.mjs OUT_DIR [--q "عطور"] [--country SA] [--to 2600] [--seconds 8] [--card 1 | -1 = longest-running]
import puppeteer from "puppeteer-core";
import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { CHROME } from "./common.mjs";

const args = process.argv.slice(2);
const outDir = args[0];
const opt = (n, d) => { const i = args.indexOf(`--${n}`); return i > -1 ? args[i + 1] : d; };
const q = opt("q", "عطور"), country = opt("country", "SA");
const to = Number(opt("to", 2600)), seconds = Number(opt("seconds", 8)), cardNo = Number(opt("card", 1));
const FPS = 30, VP = { width: 432, height: 768, deviceScaleFactor: 2.5 };
const ffmpeg = execFileSync("python", ["-c", "import imageio_ffmpeg;print(imageio_ffmpeg.get_ffmpeg_exe())"]).toString().trim();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
mkdirSync(outDir, { recursive: true });
const base = `https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=${country}&media_type=all&locale=ar_AR`;

const browser = await puppeteer.launch({ executablePath: CHROME, headless: "shell", args: ["--hide-scrollbars"] });
const page = await browser.newPage();
await page.setViewport(VP);
const info = {};

// 1) landing page: title + search box in one frame
await page.goto(base, { waitUntil: "networkidle0", timeout: 90000 });
await sleep(1200);
info.landing = await page.evaluate(() => {
  const R = (e) => { const b = e.getBoundingClientRect(); return [b.x, b.y, b.width, b.height].map(Math.round); };
  const h = [...document.querySelectorAll("div,span,h1,h2")].find((e) => e.children.length === 0 && e.textContent.trim() === "البحث عن الإعلانات");
  if (h) window.scrollTo(0, h.getBoundingClientRect().top + scrollY - 250);
  const input = document.querySelector("input[type=search], input[placeholder]");
  return { scrollY, input: input ? R(input) : null, heading: h ? R(h) : null };
});
await sleep(500);
info.landing = { ...info.landing, ...(await page.evaluate(() => {
  const R = (e) => { const b = e.getBoundingClientRect(); return [b.x, b.y, b.width, b.height].map(Math.round); };
  const input = document.querySelector("input[type=search], input[placeholder]");
  const h = [...document.querySelectorAll("div,span,h1,h2")].find((e) => e.children.length === 0 && e.textContent.trim() === "البحث عن الإعلانات");
  return { input: input ? R(input) : null, heading: h ? R(h) : null };
})) };
await page.screenshot({ path: path.join(outDir, "landing.png") });

// 2) results
await page.goto(`${base}&search_type=keyword_unordered&q=${encodeURIComponent(q)}`, { waitUntil: "networkidle0", timeout: 90000 });
await sleep(1500);
const blur = () => page.evaluate(() => {
  const dates = [...document.querySelectorAll("span")].filter((e) => e.children.length === 0 && /^بدأ التشغيل/.test(e.textContent.trim()));
  for (const d of dates) {
    let c = d;
    for (let i = 0; i < 9 && c; i++) { if (c.querySelector(":scope > hr")) break; c = c.parentElement; }
    if (!c || c.dataset.nv) continue;
    c.dataset.nv = "1";
    let after = false;
    for (const k of c.children) { if (k.tagName === "HR") { after = true; continue; } if (after) { k.style.filter = "blur(11px)"; k.style.pointerEvents = "none"; } }
    const id = [...c.querySelectorAll("span")].find((e) => e.children.length === 0 && /^معرف المكتبة/.test(e.textContent.trim()));
    if (id) id.style.filter = "blur(5px)";
  }
  document.querySelectorAll("video").forEach((v) => { try { v.pause(); } catch {} });
  return dates.length;
});
for (let y = 0; y <= to + 1600; y += 300) { await page.evaluate((y) => window.scrollTo(0, y), y); await sleep(250); await blur(); }
await page.addStyleTag({ content: "*,*::before,*::after{animation-play-state:paused!important}" });
await page.evaluate(() => window.scrollTo(0, 0));
await sleep(2500);
info.cards = await blur();

const ease = (x) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
const frames = path.join(outDir, ".frames");
rmSync(frames, { recursive: true, force: true });
mkdirSync(frames);
const n = Math.round(seconds * FPS), holdN = 15;
const pos = [...Array(holdN).fill(0), ...Array.from({ length: n }, (_, i) => to * ease(i / (n - 1))), ...Array(holdN).fill(to)];
for (let i = 0; i < pos.length; i++) {
  await page.evaluate((y) => window.scrollTo(0, y), pos[i]);
  await sleep(30);
  await page.screenshot({ path: path.join(frames, `f${String(i).padStart(5, "0")}.jpg`), type: "jpeg", quality: 92 });
}
execFileSync(ffmpeg, ["-y", "-framerate", String(FPS), "-i", path.join(frames, "f%05d.jpg"), "-c:v", "libx264", "-crf", "17", "-pix_fmt", "yuv420p", "-movflags", "+faststart", path.join(outDir, "results.mp4")]);
rmSync(frames, { recursive: true, force: true });

// 3) close-up still: card N's info block near the top third, with the date line's box
info.card = await page.evaluate((cardNo) => {
  const R = (e) => { const b = e.getBoundingClientRect(); return [b.x, b.y, b.width, b.height].map(Math.round); };
  const dates = [...document.querySelectorAll("span")].filter((e) => e.children.length === 0 && /^بدأ التشغيل/.test(e.textContent.trim()));
  // cardNo < 0 → the longest-running ad among the first 12 cards (oldest start date)
  const key = (e) => { const m = e.textContent.replace(/[^0-9/]/g, "").split("/"); return m.length === 3 ? `${m[2]}${m[1]}${m[0]}` : "99999999"; };
  const d = cardNo < 0 ? dates.slice(0, 12).sort((a, b) => key(a).localeCompare(key(b)))[0] : dates[cardNo]; if (!d) return null;
  window.scrollTo(0, d.getBoundingClientRect().top + scrollY - 300);
  let c = d; for (let i = 0; i < 9 && c; i++) { if (c.querySelector(":scope > hr")) break; c = c.parentElement; }
  const st = [...c.querySelectorAll("span")].find((e) => e.children.length === 0 && e.textContent.trim() === "نشط");
  return { text: d.textContent, date: R(d), card: R(c), active: st ? R(st) : null, all: dates.slice(0, 12).map((e) => e.textContent.replace(/[^0-9/]/g, "")) };
}, cardNo);
await sleep(600);
await page.screenshot({ path: path.join(outDir, "card.png") });
info.viewport = VP;
writeFileSync(path.join(outDir, "info.json"), JSON.stringify(info, null, 1));
console.log(JSON.stringify(info));
await browser.close();
