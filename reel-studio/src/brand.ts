import { loadFont } from "@remotion/google-fonts/Cairo";
import { loadFont as loadLocalFont } from "@remotion/fonts";
import { staticFile } from "remotion";

// Official Nova Labs identity (brand/BRAND.md, 29/10) — use for all new reels
export const B = {
  maroon: "#5B1817",
  crimson: "#660B15",
  ink: "#10141C",
  olive: "#B8B441",
  gold: "#D8A528",
  gray: "#5B5E5C",
  mauve: "#B7AAB1",
  white: "#FFFFFF",
  stone: "#C0B3A0",
  stoneDark: "#ABA89D",
};

export const AMIN = "Amin";
loadLocalFont({ family: AMIN, url: staticFile("fonts/Amin.otf"), weight: "400" });
// Amin has no "…", "✓", "✗" glyphs — avoid them in on-screen text
export const amin = `${AMIN}, sans-serif`;

// Old Reel01 v1 look (Cairo + red) — kept only so the first edit still renders
export const C = {
  bg: "#070b16",
  navy: "#0d1430",
  red: "#e3172d",
  gold: "#f2b84b",
  white: "#ffffff",
  glass: "rgba(7, 11, 22, 0.72)",
};

export const { fontFamily } = loadFont("normal", {
  weights: ["700", "900"],
  subsets: ["arabic", "latin"],
});

export const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

export const textShadow =
  "0 4px 0 rgba(0,0,0,0.55), 0 0 24px rgba(0,0,0,0.65)";
