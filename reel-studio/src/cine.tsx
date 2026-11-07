// Nova "cinematic" kit (phase 2, from 7/11): dark studio look instead of the light stone one.
// Full-bleed photoreal shots with slow camera moves, cut-out products with reflections, kinetic
// mask-reveal type, gold light sweeps between scenes, film grain + dust, minimal gold captions.
// All times are ABSOLUTE seconds (use inside <Span> from ./kit, which keeps the frame absolute).
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, spring, staticFile } from "remotion";
import { B, amin, clamp } from "./brand";
import { Word, useAbs, useDir, useT } from "./kit";

const ease = Easing.bezier(0.22, 1, 0.36, 1);
const img = (name: string) => staticFile(`elements/cine/${name}.png`);

// ---------------- atmosphere ----------------
/** Dark studio: ink → black, a slow gold glow that drifts, vignette. */
export const CineBackground: React.FC<{ glow?: string }> = ({ glow = "rgba(216,165,40,0.16)" }) => {
  const { t } = useT();
  const gx = 50 + Math.sin(t * 0.25) * 18;
  const gy = 32 + Math.cos(t * 0.2) * 8;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at ${gx}% ${gy}%, ${glow}, transparent 55%), radial-gradient(ellipse at 50% 120%, rgba(91,24,23,0.45), transparent 60%), linear-gradient(180deg, #121620, #07090d)` }} />
  );
};

/** Film grain + vignette + floating dust, on top of everything (pointer-free). */
export const FilmLook: React.FC = () => {
  const { frame, t } = useT();
  const seed = frame % 7;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {Array.from({ length: 26 }).map((_, i) => {
        const x = random(`dx${i}`) * 1080;
        const y0 = random(`dy${i}`) * 1920;
        const y = (y0 - t * (12 + random(`ds${i}`) * 30) + 1920) % 1920;
        const r = 1.5 + random(`dr${i}`) * 3;
        return <div key={i} style={{ position: "absolute", left: x + Math.sin(t * 0.6 + i) * 20, top: y, width: r, height: r, borderRadius: "50%", background: "rgba(255,226,170,0.55)", filter: "blur(0.6px)", opacity: 0.35 + random(`do${i}`) * 0.5 }} />;
      })}
      <svg width="1080" height="1920" style={{ position: "absolute", inset: 0, opacity: 0.07, mixBlendMode: "overlay" }}>
        <filter id={`grain${seed}`}><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={seed} /></filter>
        <rect width="100%" height="100%" filter={`url(#grain${seed})`} />
      </svg>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(0,0,0,0.65) 100%)" }} />
    </AbsoluteFill>
  );
};

// ---------------- shots ----------------
/** Full-bleed photo with a slow camera move and a soft fade/blur in. */
export const Shot: React.FC<{
  src: string; at: number; until: number; zoom?: [number, number]; pan?: [number, number]; panY?: [number, number];
  dim?: number; filter?: string; fade?: number;
}> = ({ src, at, until, zoom = [1.08, 1.2], pan = [0, 0], panY = [0, 0], dim = 0.15, filter, fade = 0.45 }) => {
  const { t } = useAbs();
  const p = interpolate(t, [at, until], [0, 1], clamp);
  const inn = interpolate(t, [at, at + fade], [0, 1], { ...clamp, easing: ease });
  return (
    <AbsoluteFill style={{ opacity: inn, overflow: "hidden" }}>
      <Img src={img(src)} style={{
        position: "absolute", width: "100%", height: "100%", objectFit: "cover",
        scale: String(interpolate(p, [0, 1], zoom)), translate: `${interpolate(p, [0, 1], pan)}px ${interpolate(p, [0, 1], panY)}px`,
        filter: `${filter ?? ""} blur(${(1 - inn) * 10}px)`,
      }} />
      <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(7,9,13,${dim + 0.35}) 0%, rgba(7,9,13,${dim}) 30%, rgba(7,9,13,${dim}) 62%, rgba(7,9,13,${dim + 0.55}) 100%)` }} />
    </AbsoluteFill>
  );
};

/** Cut-out product with reflection, rim glow and a slow float. */
export const Product: React.FC<{
  src: string; at: number; x: number; y: number; w: number; out?: number; glow?: string; from?: "below" | "left" | "right";
  imgStyle?: React.CSSProperties; reflection?: boolean;
}> = ({ src, at, x, y, w, out, glow = "rgba(216,165,40,0.35)", from = "below", imgStyle, reflection = true }) => {
  const { frame, fps, t } = useAbs();
  const s = spring({ frame: frame - Math.round(at * fps), fps, config: { damping: 18, mass: 0.9 } });
  const o = out ? interpolate(t, [out, out + 0.35], [1, 0], clamp) : 1;
  const dx = from === "left" ? -500 : from === "right" ? 500 : 0;
  const dy = from === "below" ? 220 : 0;
  const float = Math.sin(t * 1.1 + x) * 10;
  if (t < at) return null;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - w * 0.75, width: w, opacity: s * o, translate: `${(1 - s) * dx}px ${(1 - s) * dy + float}px` }}>
      <div style={{ position: "absolute", left: "10%", right: "10%", top: "20%", bottom: "10%", background: `radial-gradient(ellipse, ${glow}, transparent 70%)`, filter: "blur(40px)" }} />
      <Img src={img(src)} style={{ position: "relative", width: "100%", filter: "drop-shadow(0 40px 40px rgba(0,0,0,0.6))", ...imgStyle }} />
      {reflection ? (
        <Img src={img(src)} style={{ position: "absolute", left: 0, top: "100%", width: "100%", transform: "scaleY(-1)", opacity: 0.18, maskImage: "linear-gradient(0deg, rgba(0,0,0,0.9), transparent 35%)", WebkitMaskImage: "linear-gradient(0deg, rgba(0,0,0,0.9), transparent 35%)", ...imgStyle }} />
      ) : null}
    </div>
  );
};

// ---------------- type ----------------
/** Big word(s) that rise out of a mask with a blur, optional gold underline sweep. */
export const Kinetic: React.FC<{
  text: string; at: number; top: number; size?: number; color?: string; out?: number; weightShadow?: boolean; strike?: number; underline?: boolean; align?: "center" | "start";
}> = ({ text, at, top, size = 150, color = B.white, out, strike, underline, align = "center" }) => {
  const { t } = useAbs();
  const dir = useDir();
  const p = interpolate(t, [at, at + 0.5], [0, 1], { ...clamp, easing: ease });
  const o = out ? interpolate(t, [out, out + 0.3], [1, 0], clamp) : 1;
  const st = strike !== undefined ? interpolate(t, [strike, strike + 0.3], [0, 1], { ...clamp, easing: ease }) : 0;
  const ul = underline ? interpolate(t, [at + 0.3, at + 0.8], [0, 1], { ...clamp, easing: ease }) : 0;
  if (t < at) return null;
  return (
    <div style={{ position: "absolute", top, left: 70, right: 70, display: "flex", flexDirection: "column", alignItems: align === "center" ? "center" : "flex-start", opacity: o }}>
      <div style={{ overflow: "hidden", paddingBottom: size * 0.12, position: "relative" }}>
        <div style={{ fontFamily: amin, fontSize: size, lineHeight: 1.15, color, direction: dir, translate: `0px ${(1 - p) * size * 0.9}px`, filter: `blur(${(1 - p) * 8}px)`, textShadow: "0 10px 40px rgba(0,0,0,0.55)", whiteSpace: "nowrap" }}>
          {text}
        </div>
        {strike !== undefined ? <div style={{ position: "absolute", top: "52%", left: 0, width: `${st * 100}%`, height: size * 0.07, background: B.crimson, borderRadius: 6, rotate: "-3deg" }} /> : null}
      </div>
      {underline ? <div style={{ height: 6, width: 360 * ul, background: `linear-gradient(90deg, transparent, ${B.gold}, transparent)`, borderRadius: 3 }} /> : null}
    </div>
  );
};

/** «01 — التغليف»: gold number, thin line, title. */
export const Chapter: React.FC<{ n: string; title: string; at: number; top?: number }> = ({ n, title, at, top = 250 }) => {
  const { t } = useAbs();
  const dir = useDir();
  const p = interpolate(t, [at, at + 0.6], [0, 1], { ...clamp, easing: ease });
  if (t < at) return null;
  return (
    <div style={{ position: "absolute", top, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 10, opacity: p }}>
      <div style={{ fontFamily: amin, fontSize: 64, color: B.gold, letterSpacing: 6, direction: "ltr" }}>{n}</div>
      <div style={{ height: 3, width: 220 * p, background: `linear-gradient(90deg, transparent, ${B.gold}, transparent)` }} />
      <div style={{ fontFamily: amin, fontSize: 92, color: B.white, direction: dir, translate: `0px ${(1 - p) * 30}px`, textShadow: "0 8px 30px rgba(0,0,0,0.6)" }}>{title}</div>
    </div>
  );
};

/** Price / small label chip. */
export const Chip: React.FC<{ text: string; at: number; x: number; y: number; gold?: boolean; size?: number }> = ({ text, at, x, y, gold, size = 84 }) => {
  const { frame, fps, t } = useAbs();
  const s = spring({ frame: frame - Math.round(at * fps), fps, config: { damping: 12, mass: 0.6 } });
  if (t < at) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", scale: String(0.6 + s * 0.4), opacity: s }}>
      <div style={{ fontFamily: amin, fontSize: size, padding: "4px 38px 16px", borderRadius: 20, direction: "ltr",
        color: gold ? B.ink : "#d9d9d9", background: gold ? `linear-gradient(135deg, #f3d27a, ${B.gold})` : "rgba(255,255,255,0.08)",
        border: gold ? "none" : "2px solid rgba(255,255,255,0.25)", boxShadow: gold ? "0 14px 50px rgba(216,165,40,0.45)" : "none" }}>{text}</div>
    </div>
  );
};

// ---------------- transitions ----------------
/** Gold light sweep across the frame at `at` (cover a cut with it). */
export const LightSweep: React.FC<{ at: number; dur?: number }> = ({ at, dur = 0.55 }) => {
  const { t } = useT();
  if (t < at - dur / 2 || t > at + dur / 2) return null;
  const p = interpolate(t, [at - dur / 2, at + dur / 2], [0, 1], { easing: Easing.inOut(Easing.cubic) });
  const flash = interpolate(p, [0.35, 0.5, 0.7], [0, 0.55, 0], clamp);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", top: -400, bottom: -400, width: 520, left: -700 + p * 2500, rotate: "18deg",
        background: "linear-gradient(90deg, transparent, rgba(255,214,140,0.0) 10%, rgba(255,220,150,0.75) 50%, rgba(255,214,140,0) 90%, transparent)", filter: "blur(30px)", mixBlendMode: "screen" }} />
      <AbsoluteFill style={{ background: "#fff3d6", opacity: flash }} />
    </AbsoluteFill>
  );
};

/** Camera-flash pop. */
export const Flash: React.FC<{ at: number }> = ({ at }) => {
  const { t } = useT();
  const o = interpolate(t, [at, at + 0.04, at + 0.35], [0, 0.9, 0], clamp);
  return o > 0 ? <AbsoluteFill style={{ background: "#ffffff", opacity: o }} /> : null;
};

// ---------------- captions / progress ----------------
const PUNCT = /[.,،؛:!?؟…"«»]/g;
/** Minimal captions: max 4 words a page, white, spoken word gold. */
export const CineCaptions: React.FC<{ words: Word[]; until: number; top?: number }> = ({ words, until, top = 1560 }) => {
  const { t } = useT();
  const dir = useDir();
  if (t >= until) return null;
  const pages: Word[][] = [];
  let cur: Word[] = [];
  words.forEach((w, i) => {
    cur.push(w);
    const next = words[i + 1];
    if (cur.length >= 4 || !next || next.start - w.end > 0.25 || /[.؟?!]$/.test(w.text)) { pages.push(cur); cur = []; }
  });
  const page = pages.find((p, i) => t >= p[0].start - 0.05 && t < (pages[i + 1] ? pages[i + 1][0].start - 0.05 : p[p.length - 1].end + 0.5));
  if (!page) return null;
  return (
    <div style={{ position: "absolute", top, left: 60, right: 60, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "6px 18px", direction: dir, fontFamily: amin, fontSize: 70, lineHeight: 1.25 }}>
      {page.map((w, i) => {
        const on = t >= w.start - 0.03;
        const active = on && t < w.end + 0.08;
        return (
          <span key={i} style={{ color: active ? B.gold : on ? B.white : "rgba(255,255,255,0.35)", textShadow: "0 4px 18px rgba(0,0,0,0.8)", scale: active ? "1.06" : "1" }}>
            {w.text.replace(PUNCT, "")}
          </span>
        );
      })}
    </div>
  );
};

export const GoldProgress: React.FC<{ end: number }> = ({ end }) => {
  const { t } = useT();
  return <div style={{ position: "absolute", top: 0, left: 0, height: 6, width: `${Math.min(1, t / end) * 100}%`, background: `linear-gradient(90deg, ${B.maroon}, ${B.gold})` }} />;
};

export const Brandmark: React.FC = () => (
  <div style={{ position: "absolute", top: 92, left: 0, right: 0, textAlign: "center", fontFamily: amin, fontSize: 30, letterSpacing: 14, color: "rgba(255,255,255,0.55)", direction: "ltr" }}>NOVA LABS</div>
);
