import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, clamp, fontFamily } from "./brand";

export type Word = { text: string; start: number; end: number };

const PUNCT = /[…\.،,:!؟?]+$/;

// group words into short pages: break after punctuation or every 4 words
const toPages = (words: Word[]) => {
  const pages: Word[][] = [];
  let cur: Word[] = [];
  for (const w of words) {
    cur.push(w);
    if (PUNCT.test(w.text) || cur.length === 4) {
      pages.push(cur);
      cur = [];
    }
  }
  if (cur.length) pages.push(cur);
  return pages;
};

// word-by-word captions, only shown inside `ranges` (seconds)
export const Captions: React.FC<{ words: Word[]; ranges: [number, number][]; top?: number }> = ({
  words,
  ranges,
  top = 1300,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  if (!ranges.some(([a, b]) => t >= a && t < b)) return null;

  const pages = toPages(words);
  const idx = pages.findIndex((p, i) => {
    const next = pages[i + 1];
    return t >= p[0].start - 0.05 && (next ? t < next[0].start - 0.05 : t < p[p.length - 1].end + 0.6);
  });
  if (idx === -1) return null;
  const page = pages[idx];
  const pageFrame = frame - Math.round((page[0].start - 0.05) * fps);
  const enter = spring({ frame: pageFrame, fps, config: { damping: 14, mass: 0.5 } });

  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 60,
        right: 60,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "0 34px",
        direction: "rtl",
        fontFamily,
        fontWeight: 900,
        fontSize: 92,
        lineHeight: 1.25,
        scale: String(interpolate(enter, [0, 1], [0.8, 1])),
        opacity: enter,
      }}
    >
      {page.map((w, i) => {
        const active = t >= w.start - 0.03 && t < w.end + 0.08;
        const spoken = t >= w.start - 0.03;
        const pop = interpolate(t, [w.start - 0.03, w.start + 0.09], [1.12, 1], clamp);
        return (
          <span
            key={i}
            style={{
              color: active ? C.gold : spoken ? C.white : "rgba(255,255,255,0.55)",
              scale: active ? String(pop) : "1",
              WebkitTextStroke: "3px rgba(0,0,0,0.85)",
              paintOrder: "stroke fill",
              textShadow: "0 6px 0 rgba(0,0,0,0.6), 0 0 30px rgba(0,0,0,0.6)",
            }}
          >
            {w.text.replace(PUNCT, "")}
          </span>
        );
      })}
    </div>
  );
};
