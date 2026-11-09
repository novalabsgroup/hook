// Font candidates for the «Nova Pro» style (7/11 — Salah: Amin should be replaced by a font that pops more).
// Each entry: family + weight + size scale (so every font fills about the same width as Amin at the same size).
import { loadFont as alexandria } from "@remotion/google-fonts/Alexandria";
import { loadFont as readex } from "@remotion/google-fonts/ReadexPro";
import { loadFont as notoKufi } from "@remotion/google-fonts/NotoKufiArabic";
import { loadFont as lalezar } from "@remotion/google-fonts/Lalezar";
import { loadFont as rubik } from "@remotion/google-fonts/Rubik";
import { loadFont as tajawal } from "@remotion/google-fonts/Tajawal";
import { loadFont as changa } from "@remotion/google-fonts/Changa";
import { loadFont as almarai } from "@remotion/google-fonts/Almarai";
import { amin } from "./brand";

export type NovaFont = { name: string; family: string; weight: number; scale: number };

const sub = { subsets: ["arabic", "latin"] as ("arabic" | "latin")[] };

export const FONTS: Record<string, NovaFont> = {
  amin: { name: "Amin (الحالي)", family: amin, weight: 400, scale: 1 },
  alexandria: { name: "Alexandria Black", family: alexandria("normal", { weights: ["900"], ...sub }).fontFamily, weight: 900, scale: 0.8 },
  readex: { name: "Readex Pro Bold", family: readex("normal", { weights: ["700"], ...sub }).fontFamily, weight: 700, scale: 0.82 },
  notokufi: { name: "Noto Kufi Arabic Black", family: notoKufi("normal", { weights: ["900"], ...sub }).fontFamily, weight: 900, scale: 0.74 },
  lalezar: { name: "Lalezar", family: lalezar("normal", { weights: ["400"], ...sub }).fontFamily, weight: 400, scale: 0.95 },
  rubik: { name: "Rubik Black", family: rubik("normal", { weights: ["900"], ...sub }).fontFamily, weight: 900, scale: 0.86 },
  tajawal: { name: "Tajawal Black", family: tajawal("normal", { weights: ["900"], ...sub }).fontFamily, weight: 900, scale: 0.95 },
  changa: { name: "Changa ExtraBold", family: changa("normal", { weights: ["800"], ...sub }).fontFamily, weight: 800, scale: 0.88 },
  almarai: { name: "Almarai ExtraBold", family: almarai("normal", { weights: ["800"], ...sub }).fontFamily, weight: 800, scale: 0.85 },
};
