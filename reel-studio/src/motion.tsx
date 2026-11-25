// «Nova Pro Motion» (9/11) — Salah: «ما فيه انتقالات احترافية ولا أيقونات ولا موشن جرافيك ولا ضربات على النصوص».
// Layer on top of the Nova Pro kit: scene transitions (zoom-blur punch, whip pan, glitch), text slams with screen
// shake, animated icon badges, spark bursts, stroke-drawn SVG, red marker circles / X stamps.
// All times are ABSOLUTE seconds (use inside <Span> from ./kit).
import React from "react";
import { AbsoluteFill, Img, interpolate, random, spring, staticFile } from "remotion";
import { B, clamp } from "./brand";
import { useAbs } from "./kit";
import { FONTS } from "./novafonts";
import { SHADOW } from "./novapro";

const F = FONTS.alexandria;
export const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);
export const useSpr = (at: number, damping = 12, mass = 0.6, stiffness = 140) => {
  const { frame, fps } = useAbs();
  return spring({ frame: frame - Math.round(at * fps), fps, config: { damping, mass, stiffness } });
};
const lin = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], clamp);

// ---------------- camera ----------------
export type Hit = [number, number?];
/** Screen shake from a list of hits [time, amplitude px]. */
export const useHits = (hits: Hit[], dur = 0.38) => {
  const { t } = useAbs();
  let x = 0, y = 0, r = 0;
  for (const [at, amp = 24] of hits) {
    if (t < at || t > at + dur) continue;
    const k = Math.pow(1 - (t - at) / dur, 2);
    x += Math.sin(t * 97 + at * 7) * amp * k;
    y += Math.cos(t * 79 + at * 3) * amp * 0.7 * k;
    r += Math.sin(t * 61) * 0.9 * k * (amp / 24);
  }
  return { x, y, r };
};
export const Shake: React.FC<{ hits: Hit[]; children: React.ReactNode }> = ({ hits, children }) => {
  const s = useHits(hits);
  return <AbsoluteFill style={{ translate: `${s.x}px ${s.y}px`, rotate: `${s.r}deg` }}>{children}</AbsoluteFill>;
};

// ---------------- transitions ----------------
export type Fx = "zoom" | "whipL" | "whipR" | "glitch" | "none";
/** Wraps one scene: an IN move on its first frames and an OUT move on its last ones. Cover every cut with a whoosh. */
export const SceneFx: React.FC<{ from: number; to: number; inFx?: Fx; outFx?: Fx; children: React.ReactNode }> = ({ from, to, inFx = "none", outFx = "none", children }) => {
  const { t, frame } = useAbs();
  let sc = 1, tx = 0, blur = 0, filt = "";
  const pi = lin(t, from, from + 0.24);
  const po = lin(t, to - 0.14, to);
  if (pi < 1) {
    const k = 1 - easeOut(pi);
    if (inFx === "zoom") { sc *= 1 + 0.45 * k; blur += 22 * k; }
    if (inFx === "whipL") { tx -= 1100 * k; blur += 34 * k; }
    if (inFx === "whipR") { tx += 1100 * k; blur += 34 * k; }
    if (inFx === "glitch" && pi < 0.9) { tx += (random(`g${frame}`) - 0.5) * 90 * k; filt = `hue-rotate(${random(`h${frame}`) * 90 - 45}deg) contrast(1.5) saturate(1.6)`; }
  }
  if (po > 0) {
    const k = po * po;
    if (outFx === "zoom") { sc *= 1 + 0.35 * k; blur += 18 * k; }
    if (outFx === "whipL") { tx += 1100 * k; blur += 34 * k; }
    if (outFx === "whipR") { tx -= 1100 * k; blur += 34 * k; }
    if (outFx === "glitch") { tx += (random(`go${frame}`) - 0.5) * 80 * po; filt = "contrast(1.6) saturate(1.8)"; }
  }
  const glitching = (inFx === "glitch" && pi < 0.9) || (outFx === "glitch" && po > 0);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill style={{ scale: String(sc), translate: `${tx}px 0px`, filter: `${filt} ${blur > 0.3 ? `blur(${blur}px)` : ""}` }}>{children}</AbsoluteFill>
      {glitching ? <GlitchBars seed={frame} /> : null}
    </AbsoluteFill>
  );
};

/** Horizontal RGB slices for glitch frames. */
export const GlitchBars: React.FC<{ seed: number }> = ({ seed }) => (
  <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "screen" }}>
    {Array.from({ length: 7 }).map((_, i) => {
      const y = random(`gy${seed}-${i}`) * 1920;
      const h = 8 + random(`gh${seed}-${i}`) * 70;
      const x = (random(`gx${seed}-${i}`) - 0.5) * 160;
      const c = i % 2 ? "rgba(255,30,80,0.45)" : "rgba(0,220,255,0.4)";
      return <div key={i} style={{ position: "absolute", top: y, left: x, width: 1080, height: h, background: c }} />;
    })}
  </AbsoluteFill>
);

/** Gold-white flash ring at a cut / hit. */
export const Pulse: React.FC<{ at: number; x?: number; y?: number; color?: string }> = ({ at, x = 540, y = 900, color = "255,214,140" }) => {
  const { t } = useAbs();
  const p = lin(t, at, at + 0.5);
  if (t < at || p >= 1) return null;
  const r = 80 + easeOut(p) * 900;
  return <div style={{ position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: "50%", border: `${10 * (1 - p)}px solid rgba(${color},${0.8 * (1 - p)})`, boxShadow: `0 0 60px rgba(${color},${0.5 * (1 - p)})` }} />;
};

// ---------------- type ----------------
/** Text SLAM: drops in from 2.2× with blur, overshoots, glows gold on impact. Pair with a hit + impact SFX. */
export const Punch: React.FC<{ text: string; at: number; top: number; size?: number; gold?: boolean; color?: string; out?: number; font?: { family: string; weight: number; scale: number } }> = ({
  text, at, top, size = 150, gold, color, out, font = F,
}) => {
  const { t } = useAbs();
  const p = useSpr(at, 11, 0.55, 170);
  if (t < at || (out !== undefined && t > out + 0.25)) return null;
  const o = Math.min(1, p * 3) * (out !== undefined ? 1 - lin(t, out, out + 0.25) : 1);
  const glow = Math.max(0, 1 - (t - at) / 0.6);
  const c = color ?? (gold ? B.gold : B.white);
  return (
    <div style={{ position: "absolute", top: top - size * 0.1, left: 40, right: 40, display: "flex", justifyContent: "center", opacity: o }}>
      <div style={{
        fontFamily: font.family, fontWeight: font.weight, fontSize: size * font.scale, lineHeight: 1.2, whiteSpace: "nowrap", direction: "rtl", color: c,
        scale: String(interpolate(p, [0, 1], [2.3, 1])), filter: `blur(${Math.max(0, 1 - p * 1.6) * 18}px)`,
        textShadow: `${SHADOW}, 0 0 ${40 * glow}px rgba(255,200,90,${0.9 * glow})`, paddingBottom: size * 0.2,
      }}>{text}</div>
    </div>
  );
};

/** Big number slam («4», «01»…) with an outline echo that keeps expanding. */
export const BigNum: React.FC<{ n: string; at: number; top: number; size?: number; out?: number }> = ({ n, at, top, size = 420, out }) => {
  const { t } = useAbs();
  const p = useSpr(at, 10, 0.6, 180);
  if (t < at || (out !== undefined && t > out + 0.25)) return null;
  const e = lin(t, at, at + 0.7);
  const o = out !== undefined ? 1 - lin(t, out, out + 0.25) : 1;
  const st = (extra: React.CSSProperties): React.CSSProperties => ({ position: "absolute", top, left: 0, right: 0, textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: size * F.scale, lineHeight: 1, direction: "ltr", ...extra });
  return (
    <div style={{ opacity: o }}>
      <div style={st({ color: "transparent", WebkitTextStroke: `4px rgba(216,165,40,${0.8 * (1 - e)})`, scale: String(1 + e * 0.8) })}>{n}</div>
      <div style={st({ color: B.gold, scale: String(interpolate(p, [0, 1], [3, 1])), filter: `blur(${Math.max(0, 1 - p * 1.5) * 20}px)`, textShadow: `${SHADOW}, 0 0 50px rgba(216,165,40,0.55)` })}>{n}</div>
    </div>
  );
};

/** Chapter slam: «01» + title punch in, gold hairline grows. */
export const ChapterHit: React.FC<{ n: string; title: string; at: number; top?: number }> = ({ n, title, at, top = 250 }) => {
  const { t } = useAbs();
  const p = useSpr(at, 12, 0.5, 200);
  if (t < at) return null;
  const line = easeOut(lin(t, at + 0.1, at + 0.6));
  return (
    <div style={{ position: "absolute", top, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
      <div style={{ fontFamily: F.family, fontWeight: 900, fontSize: 64 * F.scale, color: B.gold, letterSpacing: 10, direction: "ltr", scale: String(interpolate(p, [0, 1], [0.2, 1])), opacity: Math.min(1, p * 2) }}>{n}</div>
      <div style={{ height: 3, width: 260 * line, background: `linear-gradient(90deg, transparent, ${B.gold}, transparent)` }} />
      <div style={{ fontFamily: F.family, fontWeight: 900, fontSize: 104 * F.scale, color: B.white, direction: "rtl", textShadow: SHADOW, scale: String(interpolate(p, [0, 1], [1.8, 1])), opacity: Math.min(1, p * 2.5), filter: `blur(${Math.max(0, 1 - p * 1.6) * 12}px)`, paddingBottom: 20 }}>{title}</div>
    </div>
  );
};

// ---------------- icons ----------------
// each icon = list of SVG path d's; "c:cx,cy,r" = circle (24×24 viewBox, lucide-like strokes)
const ICONS: Record<string, string[]> = {
  store: ["M3 9.5 4.6 4h14.8L21 9.5", "M3 9.5a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0", "M5 12.5V20h14v-7.5", "M10 20v-4.5h4V20"],
  users: ["c:9,7.5,3.6", "M2.5 20.5v-1a5.5 5.5 0 0 1 5.5-5.5h2a5.5 5.5 0 0 1 5.5 5.5v1", "c:17.2,8.3,2.7", "M21.5 20.5v-.8a4 4 0 0 0-3.2-3.9"],
  search: ["c:10.5,10.5,6.5", "m20.5 20.5-5.2-5.2"],
  send: ["M21.5 2.5 10.8 13.2", "m21.5 2.5-6.8 19-3.9-8.3-8.3-3.9z"],
  check: ["m5 12.5 4.6 4.6L19.5 7"],
  x: ["M6 6l12 12", "M18 6 6 18"],
  type: ["M4 7V4.5h16V7", "M12 4.5v15", "M8.5 19.5h7"],
  palette: ["c:12,12,9", "c:7.8,10,1.3", "c:11,6.8,1.3", "c:15.6,8.4,1.3", "M12 21a2.2 2.2 0 0 1 0-4.4h1.6a3 3 0 0 0 3-3"],
  pen: ["M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4z"],
  heart: ["M12 20.5s-8-4.8-8-10.4A4.4 4.4 0 0 1 12 7.6a4.4 4.4 0 0 1 8 2.5c0 5.6-8 10.4-8 10.4z"],
  arrowUp: ["M12 20V4", "m5 11 7-7 7 7"],
  arrowDown: ["M12 4v16", "m5 13 7 7 7-7"],
  star: ["m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"],
};
export const Icon: React.FC<{ name: string; size: number; color?: string; stroke?: number; draw?: number }> = ({ name, size, color = B.gold, stroke = 1.9, draw = 1 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" style={{ overflow: "visible" }}>
    {ICONS[name].map((d, i) => {
      const dash = { pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - draw };
      if (d.startsWith("c:")) { const [cx, cy, r] = d.slice(2).split(",").map(Number); return <circle key={i} cx={cx} cy={cy} r={r} {...dash} />; }
      return <path key={i} d={d} {...dash} />;
    })}
  </svg>
);

/** Round glass badge with a gold ring that draws itself and an icon that pops + draws, label under it. */
export const IconBadge: React.FC<{ icon: string; at: number; x: number; y: number; size?: number; label?: string; color?: string; out?: number }> = ({ icon, at, x, y, size = 180, label, color = B.gold, out }) => {
  const { t } = useAbs();
  const p = useSpr(at, 10, 0.5, 190);
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const ring = easeOut(lin(t, at, at + 0.45));
  const draw = easeOut(lin(t, at + 0.08, at + 0.55));
  const o = out !== undefined ? 1 - lin(t, out, out + 0.3) : 1;
  const R = size / 2;
  return (
    <div style={{ position: "absolute", left: x - R, top: y - R, width: size, opacity: o, display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
      <div style={{ position: "relative", width: size, height: size, scale: String(p), }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, rgba(60,40,30,0.85), rgba(16,20,28,0.9))", boxShadow: `0 18px 40px rgba(0,0,0,0.55), 0 0 ${30 * (1 - ring) + 10}px rgba(216,165,40,0.35)` }} />
        <svg width={size} height={size} style={{ position: "absolute", inset: 0, rotate: "-90deg" }}>
          <circle cx={R} cy={R} r={R - 5} fill="none" stroke={color} strokeWidth={5} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ring} />
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name={icon} size={size * 0.5} color={color} draw={draw} /></div>
      </div>
      {label ? <div style={{ fontFamily: F.family, fontWeight: 900, fontSize: 58 * F.scale, color: B.white, direction: "rtl", whiteSpace: "nowrap", textShadow: SHADOW, opacity: lin(t, at + 0.12, at + 0.35), translate: `0px ${(1 - easeOut(lin(t, at + 0.12, at + 0.45))) * 24}px` }}>{label}</div> : null}
    </div>
  );
};

// ---------------- particles ----------------
/** Gold spark burst from (x, y). */
export const Sparks: React.FC<{ at: number; x: number; y: number; n?: number; dist?: number; color?: string }> = ({ at, x, y, n = 16, dist = 260, color = "255,210,120" }) => {
  const { t } = useAbs();
  const p = lin(t, at, at + 0.7);
  if (t < at || p >= 1) return null;
  return (
    <>
      {Array.from({ length: n }).map((_, i) => {
        const a = (i / n) * Math.PI * 2 + random(`sa${at}${i}`) * 0.5;
        const d = dist * (0.6 + random(`sd${at}${i}`) * 0.6) * easeOut(p);
        const len = 30 * (1 - p) + 6;
        return <div key={i} style={{ position: "absolute", left: x + Math.cos(a) * d, top: y + Math.sin(a) * d, width: len, height: 5, borderRadius: 3, background: `rgba(${color},${1 - p})`, rotate: `${a}rad`, boxShadow: `0 0 12px rgba(${color},${0.8 * (1 - p)})` }} />;
      })}
    </>
  );
};

// ---------------- drawing ----------------
/** Hand-drawn red marker circle around a box (x, y, w, h), drawn over `dur`. */
export const MarkerCircle: React.FC<{ at: number; x: number; y: number; w: number; h: number; dur?: number; color?: string }> = ({ at, x, y, w, h, dur = 0.45, color = "#E0263A" }) => {
  const { t } = useAbs();
  if (t < at) return null;
  const p = easeOut(lin(t, at, at + dur));
  const cx = w / 2, cy = h / 2, rx = w / 2, ry = h / 2;
  const d = `M ${cx + rx * 0.2} ${cy - ry * 1.02} C ${cx + rx * 1.15} ${cy - ry * 1.05}, ${cx + rx * 1.12} ${cy + ry * 1.05}, ${cx} ${cy + ry * 1.04} C ${cx - rx * 1.15} ${cy + ry * 1.0}, ${cx - rx * 1.1} ${cy - ry * 1.08}, ${cx + rx * 0.35} ${cy - ry * 0.95}`;
  return (
    <svg width={w} height={h} style={{ position: "absolute", left: x, top: y, overflow: "visible" }}>
      <path d={d} fill="none" stroke={color} strokeWidth={12} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} style={{ filter: "drop-shadow(0 0 10px rgba(224,38,58,0.6))" }} />
    </svg>
  );
};

/** Red X stamp that slams in (scale 2 → 1). */
export const XStamp: React.FC<{ at: number; x: number; y: number; size?: number; color?: string }> = ({ at, x, y, size = 260, color = "#E0263A" }) => {
  const { t } = useAbs();
  const p = useSpr(at, 9, 0.5, 220);
  if (t < at) return null;
  return (
    <div style={{ position: "absolute", left: x - size / 2, top: y - size / 2, width: size, height: size, scale: String(interpolate(p, [0, 1], [2.2, 1])), opacity: Math.min(1, p * 3), filter: "drop-shadow(0 0 16px rgba(224,38,58,0.7))" }}>
      <Icon name="x" size={size} color={color} stroke={3.6} />
    </div>
  );
};

/** Gold check badge pop. */
export const CheckBadge: React.FC<{ at: number; x: number; y: number; size?: number }> = ({ at, x, y, size = 120 }) => {
  const { t } = useAbs();
  const p = useSpr(at, 9, 0.5, 220);
  if (t < at) return null;
  return (
    <div style={{ position: "absolute", left: x - size / 2, top: y - size / 2, width: size, height: size, borderRadius: "50%", background: B.gold, display: "flex", alignItems: "center", justifyContent: "center", scale: String(p), boxShadow: "0 10px 30px rgba(0,0,0,0.5), 0 0 40px rgba(216,165,40,0.6)" }}>
      <Icon name="check" size={size * 0.62} color={B.ink} stroke={3.2} draw={easeOut(lin(t, at + 0.1, at + 0.4))} />
    </div>
  );
};

/** Straight gold line drawn across (pen stroke). */
export const DrawLine: React.FC<{ at: number; dur?: number; y: number; x1?: number; x2?: number; color?: string; width?: number }> = ({ at, dur = 0.5, y, x1 = 140, x2 = 940, color = B.gold, width = 7 }) => {
  const { t } = useAbs();
  if (t < at) return null;
  const p = easeOut(lin(t, at, at + dur));
  return (
    <svg width={1080} height={60} style={{ position: "absolute", left: 0, top: y - 30, overflow: "visible" }}>
      <path d={`M ${x2} 30 C ${x2 - 250} 18, ${x1 + 260} 44, ${x1} 28`} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} style={{ filter: "drop-shadow(0 0 12px rgba(216,165,40,0.7))" }} />
    </svg>
  );
};

/** Photoreal cut-out element (public/elements/...) that pops in with a spring, floats gently, gold glow under it,
 * optional label. The «real icon» version of IconBadge (Salah 9/11). */
export const ElemPop: React.FC<{ src: string; at: number; x: number; y: number; w: number; label?: string; rot?: number; flip?: boolean; out?: number }> = ({ src, at, x, y, w, label, rot = 0, flip, out }) => {
  const { t } = useAbs();
  const p = useSpr(at, 10, 0.55, 170);
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const o = out !== undefined ? 1 - lin(t, out, out + 0.3) : 1;
  const fl = Math.sin((t - at) * 2.2) * 8;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - w / 2, width: w, opacity: o * Math.min(1, p * 2), display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
      <div style={{ position: "absolute", top: w * 0.55, left: w * 0.1, width: w * 0.8, height: w * 0.4, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(216,165,40,0.45), transparent 70%)", filter: "blur(20px)", scale: String(p) }} />
      <Img src={staticFile(src)} style={{ width: w, height: w, objectFit: "contain", scale: `${(flip ? -1 : 1) * p} ${p}`, rotate: `${(1 - p) * -25 + rot}deg`, translate: `0px ${fl}px`, filter: "drop-shadow(0 24px 30px rgba(0,0,0,0.6))" }} />
      {label ? <div style={{ fontFamily: F.family, fontWeight: 900, fontSize: 60 * F.scale, color: B.white, direction: "rtl", whiteSpace: "nowrap", textShadow: SHADOW, opacity: lin(t, at + 0.12, at + 0.35), translate: `0px ${(1 - easeOut(lin(t, at + 0.12, at + 0.45))) * 24}px` }}>{label}</div> : null}
    </div>
  );
};
