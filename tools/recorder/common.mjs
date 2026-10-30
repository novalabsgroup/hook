import { fileURLToPath } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));

// Reuse the headless Chrome that Remotion already downloaded (npx remotion browser ensure).
export const CHROME = path.join(
  here, "..", "..", "reel-studio", "node_modules", ".remotion", "chrome-headless-shell",
  "win64", "chrome-headless-shell-win64", "chrome-headless-shell.exe",
);

export const VIEWPORTS = {
  // 9:16-ish phone, rendered at 1080 px wide
  mobile: { width: 390, height: 693, deviceScaleFactor: 1080 / 390, isMobile: true, hasTouch: true },
  desktop: { width: 1440, height: 900, deviceScaleFactor: 1.5 },
};
