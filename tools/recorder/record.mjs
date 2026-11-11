// Record a perfectly smooth scroll through a site as an mp4.
// Frame by frame: scroll to the exact position for each frame, screenshot, encode at 30 fps.
// A warm-up pass first triggers lazy images and reveal animations so they are settled on camera.
//
// node record.mjs URL OUT.mp4 --from 0 --to 6000 --seconds 16 [--hold 1] [--mode mobile|desktop] [--settle 0] [--click "Reject"]
import puppeteer from "puppeteer-core";
import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { CHROME, VIEWPORTS } from "./common.mjs";

const args = process.argv.slice(2);
const [url, out] = args;
const opt = (name, def) => {
  const i = args.indexOf(`--${name}`);
  return i > -1 ? args[i + 1] : def;
};
const from = Number(opt("from", 0));
const to = Number(opt("to", 6000));
const seconds = Number(opt("seconds", 16));
const hold = Number(opt("hold", 1));
const mode = opt("mode", "mobile");
const settle = Number(opt("settle", 0)); // extra ms per frame for scrubbed (lagging) scroll animations
const FPS = 30;
const ffmpeg = execFileSync("python", ["-c", "import imageio_ffmpeg;print(imageio_ffmpeg.get_ffmpeg_exe())"]).toString().trim();

const browser = await puppeteer.launch({ executablePath: CHROME, headless: "shell", args: ["--hide-scrollbars"] });
const page = await browser.newPage();
await page.setViewport(VIEWPORTS[mode]);
await page.goto(url, { waitUntil: "networkidle0", timeout: 90000 });
// optional: --click "text" presses the first button whose label contains the text (e.g. a cookie banner's «Reject»)
const clickText = opt("click", "");
if (clickText) {
  await page.evaluate((txt) => {
    const b = [...document.querySelectorAll("button, a[role=button]")].find((e) => e.textContent.trim().toLowerCase().includes(txt.toLowerCase()));
    if (b) b.click();
  }, clickText);
  await new Promise((r) => setTimeout(r, 800));
}

for (let y = from; y <= to + 800; y += 300) {
  await page.evaluate((y) => window.scrollTo(0, y), y);
  await new Promise((r) => setTimeout(r, 200));
}
// Time-based CSS loops (marquees, pulses) would jump between captured frames: freeze them.
await page.addStyleTag({ content: "*,*::before,*::after{animation-play-state:paused!important}" });
await page.evaluate((y) => window.scrollTo(0, y), from);
await new Promise((r) => setTimeout(r, 3000));

const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const holdFrames = Math.round(hold * FPS);
const moveFrames = Math.round(seconds * FPS);
const positions = [
  ...Array(holdFrames).fill(from),
  ...Array.from({ length: moveFrames }, (_, i) => from + (to - from) * ease(i / (moveFrames - 1))),
  ...Array(holdFrames).fill(to),
];

const frames = path.join(path.dirname(out), `.frames-${path.basename(out, ".mp4")}`);
rmSync(frames, { recursive: true, force: true });
mkdirSync(frames, { recursive: true });
for (const [i, y] of positions.entries()) {
  await page.evaluate(
    (y) => new Promise((r) => { window.scrollTo(0, Math.round(y)); requestAnimationFrame(() => requestAnimationFrame(r)); }),
    y,
  );
  if (settle) await new Promise((r) => setTimeout(r, settle));
  writeFileSync(path.join(frames, `${String(i).padStart(5, "0")}.jpg`), await page.screenshot({ type: "jpeg", quality: 92 }));
  if (i % 60 === 0) process.stdout.write(`frame ${i}/${positions.length}\r`);
}
await browser.close();

execFileSync(ffmpeg, ["-y", "-loglevel", "error", "-framerate", String(FPS), "-i", path.join(frames, "%05d.jpg"),
  "-vf", "scale=1080:-2:flags=lanczos", "-c:v", "libx264", "-crf", "16", "-preset", "slow", "-pix_fmt", "yuv420p", out]);
rmSync(frames, { recursive: true, force: true });
console.log(`saved ${out} (${(positions.length / FPS).toFixed(1)}s)`);
