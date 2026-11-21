// «واخيراً… كلود صار يتفرّج على الفيديوهات» (17/11) — same idea as the @mrslickai reel (analytics/ref-mrslickai.md):
// two famous marks side by side + «واخيراً» from frame 0, the tool shown working, keyword «فيديو» → DM with the link.
// 100 % motion, 0 Higgsfield credits. Voice = «Nova - Salah 2» clone. The tool is real: github.com/bradautomates/claude-video.
// The video that gets «cut into frames» is OUR OWN reel (stills of ReelClaudeStack in public/reel-claude-watch/frames/).
import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, random, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { B, clamp } from "./brand";
import { Word, useT } from "./kit";
import { FilmLook, Flash, LightSweep } from "./cine";
import { Captions, Grade, Progress, SHADOW, Title, Wordmark } from "./novapro";
import { FONTS } from "./novafonts";
import { GlitchBars, Hit, Pulse, Punch, Shake, Sparks, easeOut } from "./motion";
import { Backdrop } from "./ReelToolAdLib";
import words from "./reelwatch-words.json";

const CUT = { s2: 2.8, s3: 6.8, s4: 10.18, s5: 13.8, cta: 14.95, end: 19.0 };
export const REELWATCH_SECONDS = CUT.end;
const F = FONTS.alexandria;
const MONO = "Consolas, 'Courier New', monospace";
const lin = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], clamp);
const win = (t: number, a: number, b: number, f = 0.25) => Math.min(lin(t, a, a + f), 1 - lin(t, b - f, b));
const HITS: Hit[] = [[1.42, 34], [4.5, 9], [5.22, 9], [5.94, 9], [7.0, 16], [11.78, 24], [13.22, 12], [15.34, 26]];
const SFX_GAIN = 0.42;
const ORANGE = "#D97757";
const RED = "#FF0033";

// ---------------- marks (drawn, simple) ----------------
const Starburst: React.FC<{ size: number; color?: string; spin?: number }> = ({ size, color = ORANGE, spin = 0 }) => (
  <svg width={size} height={size} viewBox="-50 -50 100 100" style={{ overflow: "visible" }}>
    <g rotate={spin} style={{ transform: `rotate(${spin}deg)` }}>
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2 + 0.13;
        const L = i % 3 === 0 ? 46 : i % 2 ? 40 : 43;
        return <line key={i} x1={Math.cos(a) * 9} y1={Math.sin(a) * 9} x2={Math.cos(a) * L} y2={Math.sin(a) * L} stroke={color} strokeWidth={9} strokeLinecap="round" />;
      })}
    </g>
  </svg>
);
const PlayMark: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <rect x={4} y={18} width={92} height={64} rx={20} fill={RED} />
    <path d="M41 35 L66 50 L41 65 Z" fill="#fff" />
  </svg>
);
const NoteMark: React.FC<{ size: number }> = ({ size }) => {
  const d = ["M54 18v44a13 13 0 1 1-13-13", "M54 18c2 9 9 15 18 16"];
  const layer = (dx: number, dy: number, c: string) => d.map((p, i) => <path key={c + i} d={p} transform={`translate(${dx} ${dy})`} fill="none" stroke={c} strokeWidth={9} strokeLinecap="round" />);
  return <svg width={size} height={size} viewBox="0 0 100 100"><rect x={4} y={4} width={92} height={92} rx={24} fill="#0b0b0f" />{layer(-2.5, -2, "#25F4EE")}{layer(2.5, 2, "#FE2C55")}{layer(0, 0, "#fff")}</svg>;
};
const CamMark: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <defs><linearGradient id="igg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#FEDA75" /><stop offset="0.35" stopColor="#FA7E1E" /><stop offset="0.6" stopColor="#D62976" /><stop offset="1" stopColor="#4F5BD5" /></linearGradient></defs>
    <rect x={4} y={4} width={92} height={92} rx={26} fill="url(#igg)" />
    <rect x={24} y={24} width={52} height={52} rx={16} fill="none" stroke="#fff" strokeWidth={7} />
    <circle cx={50} cy={50} r={12.5} fill="none" stroke="#fff" strokeWidth={7} />
    <circle cx={66} cy={34} r={4} fill="#fff" />
  </svg>
);

/** Glass tile holding a mark. */
const Tile: React.FC<{ x: number; y: number; s: number; children: React.ReactNode; glow?: number; o?: number; rot?: number }> = ({ x, y, s, children, glow = 0, o = 1, rot = 0 }) => (
  <div style={{ position: "absolute", left: x - 150, top: y - 150, width: 300, height: 300, scale: String(s), opacity: o, rotate: `${rot}deg` }}>
    <div style={{ position: "absolute", inset: 0, borderRadius: 64, background: "linear-gradient(155deg, rgba(255,255,255,0.16), rgba(255,255,255,0.04))", border: `2px solid rgba(255,230,180,${0.35 + 0.5 * glow})`, boxShadow: `0 30px 60px rgba(0,0,0,0.55), 0 0 ${30 + 60 * glow}px rgba(216,165,40,${0.2 + 0.5 * glow})`, backdropFilter: "blur(6px)" }} />
    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>{children}</div>
  </div>
);

// ---------------- the eye ----------------
const Eye: React.FC<{ x: number; y: number; s: number; open: number; look?: [number, number]; dil?: number; glow?: number }> = ({ x, y, s, open, look = [0, 0], dil = 1, glow = 0.5 }) => {
  const { t } = useT();
  const h = 235 * Math.max(0.02, open);
  const lid = `M -390 0 C -215 ${-h * 1.3} 215 ${-h * 1.3} 390 0 C 215 ${h * 1.3} -215 ${h * 1.3} -390 0 Z`;
  const [lx, ly] = [look[0] * 120, look[1] * 60 * open];
  return (
    <svg width={820 * s} height={640 * s} viewBox="-410 -320 820 640" style={{ position: "absolute", left: x - 410 * s, top: y - 320 * s, overflow: "visible", filter: `drop-shadow(0 0 ${30 + 40 * glow}px rgba(216,165,40,${0.35 + 0.4 * glow}))` }}>
      <defs>
        <clipPath id="eyeclip"><path d={lid} /></clipPath>
        <radialGradient id="sclera" cx="0.5" cy="0.45" r="0.6"><stop offset="0" stopColor="#fbf4e8" /><stop offset="0.7" stopColor="#e6d6bf" /><stop offset="1" stopColor="#8c6a48" /></radialGradient>
        <radialGradient id="iris" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#fff1c9" /><stop offset="0.35" stopColor="#f0b440" /><stop offset="0.8" stopColor="#b8731a" /><stop offset="1" stopColor="#4a2a08" /></radialGradient>
        <radialGradient id="lidshade" cx="0.5" cy="0" r="0.9"><stop offset="0" stopColor="rgba(40,10,10,0.55)" /><stop offset="0.5" stopColor="rgba(40,10,10,0)" /></radialGradient>
      </defs>
      <g clipPath="url(#eyeclip)">
        <rect x={-410} y={-320} width={820} height={640} fill="url(#sclera)" />
        <g transform={`translate(${lx} ${ly})`}>
          <circle r={158} fill="url(#iris)" />
          {Array.from({ length: 36 }).map((_, i) => {
            const a = (i / 36) * Math.PI * 2;
            return <line key={i} x1={Math.cos(a) * 62 * dil} y1={Math.sin(a) * 62 * dil} x2={Math.cos(a) * 150} y2={Math.sin(a) * 150} stroke="rgba(110,60,10,0.45)" strokeWidth={3} />;
          })}
          <circle r={158} fill="none" stroke="rgba(60,30,5,0.85)" strokeWidth={10} />
          <circle r={58 * dil} fill="#07080c" />
          <g transform={`scale(${0.62 * dil})`} opacity={0.95}><g transform={`rotate(${t * 40})`}>
            {Array.from({ length: 12 }).map((_, i) => { const a = (i / 12) * Math.PI * 2; const L = i % 3 === 0 ? 46 : 40; return <line key={i} x1={Math.cos(a) * 9} y1={Math.sin(a) * 9} x2={Math.cos(a) * L} y2={Math.sin(a) * L} stroke={ORANGE} strokeWidth={8} strokeLinecap="round" style={{ filter: "drop-shadow(0 0 8px #ff9a5a)" }} />; })}
          </g></g>
          <circle cx={-52} cy={-56} r={24} fill="rgba(255,255,255,0.9)" />
          <circle cx={46} cy={40} r={9} fill="rgba(255,255,255,0.6)" />
        </g>
        <rect x={-410} y={-320} width={820} height={640} fill="url(#lidshade)" />
      </g>
      <path d={lid} fill="none" stroke={B.gold} strokeWidth={10} strokeLinejoin="round" />
    </svg>
  );
};

/** Where the eye sits / how open it is over time. */
const eyeState = (t: number) => {
  const oOpen = easeOut(lin(t, 1.42, 1.75));
  // blinks
  const blink = (at: number) => 1 - Math.sin(Math.PI * lin(t, at, at + 0.16));
  const open = oOpen * blink(4.15) * blink(9.95) * blink(13.85) * blink(17.6);
  const k2 = easeOut(lin(t, CUT.s2 - 0.1, CUT.s2 + 0.35));
  const k3 = easeOut(lin(t, CUT.s3 - 0.1, CUT.s3 + 0.35));
  const k5 = easeOut(lin(t, CUT.s5, CUT.s5 + 0.45));
  let x = 540, y = 880, s = 1.0;
  y = interpolate(k2, [0, 1], [y, 640]); s = interpolate(k2, [0, 1], [s, 0.78]);
  y = interpolate(k3, [0, 1], [y, 300]); s = interpolate(k3, [0, 1], [s, 0.36]);
  y = interpolate(k5, [0, 1], [y, 700]); s = interpolate(k5, [0, 1], [s, 0.9]);
  // where it looks
  let look: [number, number] = [Math.sin(t * 1.3) * 0.15, 0];
  if (t > CUT.s2 && t < CUT.s3) look = [0, 0.9];
  if (t > CUT.s3 && t < CUT.s4) look = [Math.sin(t * 2.2) * 0.7, 0.9];
  if (t > CUT.s4 && t < CUT.s5) look = [t < 12.3 ? -0.5 : 0.55, 0.9];
  // pupil reacts to things it swallows
  const gulp = (at: number) => Math.max(0, 1 - Math.abs(t - at) / 0.25);
  const dil = 1 + 0.45 * Math.max(gulp(4.35), gulp(4.9), gulp(5.6), gulp(6.3), gulp(11.9)) - 0.2 * gulp(1.6);
  return { x, y, s, open, look, dil };
};

// ---------------- scene 1: «واخيراً…» two marks → the eye opens ----------------
const Hook: React.FC = () => {
  const { t, frame } = useT();
  // already landing at frame 0 (the first frame IS the hook)
  const pa = Math.min(1.08, useSprAt(t, -0.32)), pb = Math.min(1.08, useSprAt(t, -0.2));
  if (t > CUT.s2 + 0.3) return null;
  const apart = easeOut(lin(t, 1.38, 1.7));
  const o = 1 - lin(t, CUT.s2 - 0.05, CUT.s2 + 0.25);
  const plus = useSprAt(t, -0.1);
  const bob = (k: number) => Math.sin(t * 2.4 + k) * 10;
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <Title text="واخيراً…" at={-0.45} top={300} size={150} gold />
      <Tile x={interpolate(pa, [0, 1], [-200, 300]) - apart * 120} y={900 + bob(0) - apart * 520} s={interpolate(apart, [0, 1], [1, 0.55])} glow={1 - lin(t, 0.2, 0.9)} rot={(1 - pa) * -18}>
        <Starburst size={190} spin={t * 30} />
      </Tile>
      <Tile x={interpolate(pb, [0, 1], [1280, 780]) + apart * 120} y={900 + bob(1.6) - apart * 520} s={interpolate(apart, [0, 1], [1, 0.55])} glow={1 - lin(t, 0.35, 1.0)} rot={(1 - pb) * 18}>
        <PlayMark size={200} />
      </Tile>
      <div style={{ position: "absolute", left: 540 - 60, top: 900 - 60, width: 120, height: 120, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F.family, fontWeight: 900, fontSize: 120, color: B.gold, opacity: plus * (1 - apart), scale: String(0.6 + 0.4 * plus + 0.08 * Math.sin(t * 9)), textShadow: "0 0 30px rgba(216,165,40,0.9)" }}>+</div>
      {t > 1.4 && t < 1.62 ? <GlitchBars seed={frame} /> : null}
      <Punch text="صار يتفرّج" at={1.42} top={1330} size={150} gold />
    </AbsoluteFill>
  );
};
// spring by value (safe anywhere, no hook)
const useSprAt = (t: number, at: number) => (t < at ? 0 : Math.min(1, 1 - Math.exp(-(t - at) * 9) * Math.cos((t - at) * 14)));

// ---------------- scene 2: paste a link + the platforms fly into the eye ----------------
const URL_TXT = "/watch  youtu.be/…";
const Platforms: { at: number; el: (s: number) => React.ReactNode; from: [number, number] }[] = [
  { at: 4.5, el: (s) => <PlayMark size={s} />, from: [820, 1260] },
  { at: 5.22, el: (s) => <NoteMark size={s} />, from: [540, 1300] },
  { at: 5.94, el: (s) => <CamMark size={s} />, from: [260, 1260] },
];
const LinkScene: React.FC = () => {
  const { t } = useT();
  const o = win(t, CUT.s2, CUT.s3 + 0.1);
  if (o <= 0) return null;
  const bar = easeOut(lin(t, 2.85, 3.15));
  const typed = Math.floor(lin(t, 3.0, 4.1) * URL_TXT.length + 0.001);
  const sendK = easeOut(lin(t, 4.18, 4.4));
  const { y: ey, s: es } = eyeState(t);
  return (
    <AbsoluteFill style={{ opacity: o }}>
      {/* chat bar */}
      <div style={{ position: "absolute", left: 110, right: 110, top: 1040, height: 120, borderRadius: 60, background: "rgba(16,20,28,0.85)", border: "2px solid rgba(216,165,40,0.6)", boxShadow: "0 20px 50px rgba(0,0,0,0.5), 0 0 40px rgba(216,165,40,0.2)", display: "flex", alignItems: "center", padding: "0 40px", gap: 18, direction: "ltr", translate: `0px ${(1 - bar) * 200}px`, opacity: bar * (1 - lin(t, 4.4, 4.7)) }}>
        <div style={{ fontFamily: MONO, fontSize: 46, color: B.white, flex: 1, whiteSpace: "pre" }}>
          <span style={{ color: B.gold, fontWeight: 700 }}>{URL_TXT.slice(0, Math.min(typed, 6))}</span>{URL_TXT.slice(6, Math.max(6, typed))}
          {t < 4.15 && Math.floor(t * 6) % 2 === 0 ? <span style={{ color: B.gold }}>|</span> : null}
        </div>
        <div style={{ width: 70, height: 70, borderRadius: 35, background: B.gold, display: "flex", alignItems: "center", justifyContent: "center", scale: String(1 + 0.25 * Math.max(0, 1 - Math.abs(t - 4.18) / 0.12)) }}>
          <svg width={36} height={36} viewBox="0 0 24 24" fill="none" stroke="#10141C" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5" /><path d="m5 12 7-7 7 7" /></svg>
        </div>
      </div>
      {/* the link chip flies up into the eye */}
      {sendK > 0 && sendK < 1 ? (
        <div style={{ position: "absolute", left: 540 - 170, top: interpolate(sendK, [0, 1], [1060, ey - 40]), width: 340, height: 80, borderRadius: 40, background: B.gold, color: B.ink, fontFamily: MONO, fontWeight: 700, fontSize: 34, display: "flex", alignItems: "center", justifyContent: "center", scale: String(1 - 0.85 * sendK), opacity: 1 - sendK * 0.6, direction: "ltr" }}>🔗 youtu.be/…</div>
      ) : null}
      {Platforms.map((p, i) => {
        if (t < p.at) return null;
        const pop = useSprAt(t, p.at);
        const fly = easeOut(lin(t, p.at + 0.38, p.at + 0.7));
        const x = interpolate(fly, [0, 1], [p.from[0], 540]), y = interpolate(fly, [0, 1], [p.from[1], ey]);
        const sc = interpolate(pop, [0, 1], [0.2, 1]) * (1 - 0.9 * fly) * es;
        if (fly >= 1) return null;
        return (
          <React.Fragment key={i}>
            <Tile x={x} y={y} s={sc * 1.25} glow={1 - fly} rot={(1 - pop) * (i - 1) * 25}>{p.el(190)}</Tile>
          </React.Fragment>
        );
      })}
      {Platforms.map((p, i) => <Sparks key={`sp${i}`} at={p.at + 0.62} x={540} y={ey} n={14} dist={260} />)}
    </AbsoluteFill>
  );
};

// ---------------- scene 3: our reel → frames grid + transcript ----------------
const FRAMES = ["f40", "f100", "f170", "f330", "f380", "f470", "f520", "f620"];
const FW = 188, FH = 334, GAP = 18, GX = 540 - (4 * FW + 3 * GAP) / 2, GY = 470;
const TRANSCRIPT = [
  ["00:00", "الصوت يلي عم تسمعه هلق… مو أنا"],
  ["00:02", "هاي نسخة من صوتي…"],
  ["00:05", "وكل ريل بحسابي…"],
  ["00:08", "كلود بيكتب السكريبت…"],
];
const FramesScene: React.FC = () => {
  const { t } = useT();
  const o = win(t, CUT.s3, CUT.s4 + 0.1);
  if (o <= 0) return null;
  const stripIn = easeOut(lin(t, 6.8, 7.05));
  const scan = lin(t, 7.0, 7.45);
  const tr = easeOut(lin(t, 8.05, 8.35));
  return (
    <AbsoluteFill style={{ opacity: o }}>
      {/* the strip slides in, then the scanner cuts it into a grid */}
      {FRAMES.map((f, i) => {
        const col = i % 4, row = Math.floor(i / 4);
        const sx = 60 + i * (FW * 0.62 + 10) - (1 - stripIn) * 900 - lin(t, 6.8, 7.4) * 60, sy = 760;
        const cutAt = 7.05 + i * 0.05;
        const k = easeOut(lin(t, cutAt, cutAt + 0.32));
        const gx = GX + col * (FW + GAP), gy = GY + row * (FH + GAP + 30);
        const x = interpolate(k, [0, 1], [sx, gx]), y = interpolate(k, [0, 1], [sy, gy]);
        const w = interpolate(k, [0, 1], [FW * 0.62, FW]), h = interpolate(k, [0, 1], [FH * 0.62, FH]);
        const flash = Math.max(0, 1 - Math.abs(t - (cutAt + 0.3)) / 0.15);
        return (
          <div key={f} style={{ position: "absolute", left: x, top: y, width: w, height: h, rotate: `${(1 - k) * (i % 2 ? 4 : -4)}deg` }}>
            <div style={{ position: "absolute", inset: 0, borderRadius: 14, overflow: "hidden", border: `3px solid rgba(216,165,40,${0.5 + 0.5 * flash})`, boxShadow: `0 14px 30px rgba(0,0,0,0.5), 0 0 ${30 * flash}px rgba(255,220,150,0.9)` }}>
              <Img src={staticFile(`reel-claude-watch/frames/${f}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <div style={{ position: "absolute", top: h + 4, width: "100%", textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: 24, color: B.gold, opacity: k, direction: "ltr" }}>{`00:${String(Math.round((FRAMES.length > 0 ? [1, 3, 6, 11, 13, 16, 17, 21][i] : 0))).padStart(2, "0")}`}</div>
          </div>
        );
      })}
      {/* film sprockets on the strip before the cut */}
      {stripIn > 0 && t < 7.4 ? <div style={{ position: "absolute", left: 0, right: 0, top: 740, height: FH * 0.62 + 40, borderTop: "6px dashed rgba(216,165,40,0.5)", borderBottom: "6px dashed rgba(216,165,40,0.5)", opacity: 1 - lin(t, 7.1, 7.4) }} /> : null}
      {scan > 0 && scan < 1 ? <div style={{ position: "absolute", left: scan * 1080 - 4, top: 700, width: 8, height: 340, background: "#fff3d6", boxShadow: "0 0 40px 10px rgba(216,165,40,0.85)" }} /> : null}
      {/* transcript */}
      <div style={{ position: "absolute", left: 90, right: 90, top: 1230, height: 330, borderRadius: 36, background: "rgba(16,20,28,0.88)", border: "2px solid rgba(216,165,40,0.55)", boxShadow: "0 20px 50px rgba(0,0,0,0.5)", padding: "26px 34px", opacity: tr, translate: `0px ${(1 - tr) * 120}px`, overflow: "hidden" }}>
        <div style={{ fontFamily: F.family, fontWeight: 900, fontSize: 22, letterSpacing: 6, color: B.gold, direction: "ltr", marginBottom: 10 }}>TRANSCRIPT</div>
        {TRANSCRIPT.map(([ts, line], i) => {
          const a = 8.2 + i * 0.42;
          const n = Math.floor(lin(t, a, a + 0.38) * line.length + 0.001);
          if (t < a) return null;
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 18, direction: "rtl", height: 62 }}>
              <span style={{ fontFamily: MONO, fontSize: 28, color: B.gold, direction: "ltr", minWidth: 100 }}>{ts}</span>
              <span style={{ fontFamily: F.family, fontWeight: 700, fontSize: 36, color: B.white }}>{line.slice(0, n)}</span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ---------------- scene 4: a reel that blew up → the report ----------------
const ROWS = [
  { k: "HOOK", v: "0–2s", at: 12.55 },
  { k: "LENGTH", v: "17s", at: 12.8 },
  { k: "CTA", v: "KEYWORD", at: 13.05 },
  { k: "COMMENTS", v: "> LIKES", at: 13.3 },
];
const fmt = (n: number) => (n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : n >= 1000 ? `${Math.round(n / 1000)}K` : `${Math.round(n)}`);
const CompetitorScene: React.FC = () => {
  const { t } = useT();
  const o = win(t, CUT.s4, CUT.s5 + 0.1);
  if (o <= 0) return null;
  const inn = useSprAt(t, 10.3);
  const side = easeOut(lin(t, 12.3, 12.65));
  const boom = lin(t, 11.78, 12.3);
  const views = 12000 + Math.pow(easeOut(boom), 1.4) * 1188000;
  const px = interpolate(side, [0, 1], [540, 290]), sc = interpolate(side, [0, 1], [1, 0.78]);
  const rep = easeOut(lin(t, 12.35, 12.7));
  return (
    <AbsoluteFill style={{ opacity: o }}>
      {/* the reel (generic, «مثال») */}
      <div style={{ position: "absolute", left: px - 210, top: 520, width: 420, height: 760, scale: String(sc * interpolate(inn, [0, 1], [0.3, 1])), opacity: Math.min(1, inn * 2), rotate: `${(1 - Math.min(1, inn)) * -12}deg` }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: 54, background: "linear-gradient(145deg, #3a3236, #121418)", boxShadow: "0 30px 70px rgba(0,0,0,0.6), 0 0 0 2px rgba(216,165,40,0.35)" }} />
        <div style={{ position: "absolute", inset: 14, borderRadius: 42, overflow: "hidden", background: "linear-gradient(170deg, #6b1d22 0%, #2a1416 55%, #0e1016 100%)" }}>
          <div style={{ position: "absolute", top: 30, right: 26, padding: "6px 16px", borderRadius: 14, background: "rgba(0,0,0,0.45)", fontFamily: F.family, fontWeight: 900, fontSize: 22, color: "rgba(255,255,255,0.85)" }}>مثال</div>
          <div style={{ position: "absolute", left: 30, right: 30, top: 170, display: "flex", flexDirection: "column", gap: 16, alignItems: "flex-end" }}>
            <div style={{ height: 34, width: "85%", borderRadius: 10, background: "rgba(255,255,255,0.88)" }} />
            <div style={{ height: 34, width: "62%", borderRadius: 10, background: B.gold }} />
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 330, display: "flex", justifyContent: "center" }}>
            <svg width={130} height={130} viewBox="0 0 24 24"><circle cx={12} cy={12} r={11} fill="rgba(0,0,0,0.35)" /><path d="M10 8v8l6-4z" fill="#fff" /></svg>
          </div>
          {/* right rail */}
          <div style={{ position: "absolute", right: 18, bottom: 120, display: "flex", flexDirection: "column", gap: 22, alignItems: "center" }}>
            {["M12 21s-7-4.4-9.3-8.6C1.2 9.4 3 6 6.4 6c2 0 3.3 1.1 4 2.3h3.2C14.3 7.1 15.6 6 17.6 6 21 6 22.8 9.4 21.3 12.4 19 16.6 12 21 12 21z", "M4 5h16v11H8l-4 4z", "m21.5 2.5-19 8.4 7.3 2.6 2.6 7.3z"].map((d, i) => (
              <svg key={i} width={46} height={46} viewBox="0 0 24 24" fill={i === 0 ? "#FE2C55" : "none"} stroke="#fff" strokeWidth={i === 0 ? 0 : 2} strokeLinejoin="round"><path d={d} /></svg>
            ))}
          </div>
          {/* views counter */}
          <div style={{ position: "absolute", left: 22, bottom: 34, display: "flex", alignItems: "center", gap: 10, padding: "10px 18px", borderRadius: 18, background: boom > 0 ? "rgba(216,165,40,0.95)" : "rgba(0,0,0,0.5)", scale: String(1 + 0.3 * Math.max(0, 1 - Math.abs(t - 12.3) / 0.2)) }}>
            <svg width={30} height={30} viewBox="0 0 24 24" fill="none" stroke={boom > 0 ? B.ink : "#fff"} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx={12} cy={12} r={3} /></svg>
            <span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 34, color: boom > 0 ? B.ink : "#fff", direction: "ltr" }}>{fmt(views)}</span>
          </div>
        </div>
      </div>
      {/* fire burst when it blows up */}
      <Sparks at={11.78} x={px} y={1130} n={26} dist={420} color="255,140,60" />
      <Pulse at={11.78} x={px} y={900} color="255,120,60" />
      {/* eye beam onto the reel */}
      {side > 0 ? <div style={{ position: "absolute", left: 540 - 6, top: 360, width: 12, height: 300, background: "linear-gradient(180deg, rgba(255,230,170,0.9), rgba(216,165,40,0))", rotate: "18deg", transformOrigin: "top", opacity: side * (0.6 + 0.4 * Math.sin(t * 20)) }} /> : null}
      {/* report */}
      <div style={{ position: "absolute", left: 470, right: 50, top: 600, height: 560, borderRadius: 36, background: "rgba(16,20,28,0.9)", border: "2px solid rgba(216,165,40,0.6)", boxShadow: "0 24px 60px rgba(0,0,0,0.55), 0 0 40px rgba(216,165,40,0.15)", padding: "30px 30px", opacity: rep, translate: `${(1 - rep) * 300}px 0px`, direction: "ltr" }}>
        <div style={{ fontFamily: F.family, fontWeight: 900, fontSize: 26, letterSpacing: 7, color: B.gold, marginBottom: 22 }}>ANALYSIS</div>
        {ROWS.map((r) => {
          const k = easeOut(lin(t, r.at, r.at + 0.2));
          const stamp = useSprAt(t, r.at + 0.08);
          return (
            <div key={r.k} style={{ display: "flex", alignItems: "center", gap: 14, height: 104, opacity: k, translate: `${(1 - k) * 40}px 0px`, borderTop: "1px solid rgba(255,255,255,0.1)" }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: F.family, fontWeight: 900, fontSize: 22, letterSpacing: 4, color: "rgba(255,255,255,0.55)" }}>{r.k}</div>
                <div style={{ fontFamily: F.family, fontWeight: 900, fontSize: 38, color: B.white }}>{r.v}</div>
              </div>
              {t > r.at + 0.08 ? (
                <div style={{ width: 62, height: 62, borderRadius: 31, background: B.gold, display: "flex", alignItems: "center", justifyContent: "center", scale: String(interpolate(Math.min(1.2, stamp), [0, 1], [2.2, 1])), boxShadow: "0 0 24px rgba(216,165,40,0.8)" }}>
                  <svg width={36} height={36} viewBox="0 0 24 24" fill="none" stroke={B.ink} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.5 4.6 4.6L19.5 7" /></svg>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ---------------- CTA ----------------
const CTA: React.FC = () => {
  const { t } = useT();
  if (t < CUT.cta) return null;
  const KEY = "فيديو";
  const typed = Math.floor(lin(t, 15.9, 16.4) * KEY.length + 0.001);
  const bub = easeOut(lin(t, 15.75, 16.05));
  const sent = easeOut(lin(t, 16.6, 16.95));
  const dm = useSprAt(t, 17.05);
  return (
    <>
      <Punch text="اكتب" at={CUT.cta} top={1080} size={110} />
      <Punch text="فيديو" at={15.34} top={1210} size={240} gold />
      <Sparks at={15.34} x={540} y={1340} n={26} dist={480} />
      <Pulse at={15.34} x={540} y={1340} />
      <div style={{ position: "absolute", top: 1560, left: 130, right: 130, height: 110, borderRadius: 55, background: "rgba(255,255,255,0.1)", border: "2px solid rgba(255,255,255,0.25)", display: "flex", alignItems: "center", padding: "0 34px", gap: 20, direction: "rtl", opacity: bub * (1 - lin(t, 16.95, 17.2)), translate: `0px ${(1 - bub) * 60}px` }}>
        <div style={{ fontFamily: F.family, fontWeight: 900, fontSize: 44, color: B.white, flex: 1 }}>{KEY.slice(0, typed)}{t < 16.5 && Math.floor(t * 6) % 2 === 0 ? <span style={{ color: B.gold }}>|</span> : null}</div>
        <div style={{ translate: `${-sent * 500}px ${-sent * 300}px`, opacity: 1 - sent, rotate: "-90deg" }}>
          <svg width={46} height={46} viewBox="0 0 24 24" fill="none" stroke={B.gold} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"><path d="M21.5 2.5 10.8 13.2" /><path d="m21.5 2.5-6.8 19-3.9-8.3-8.3-3.9z" /></svg>
        </div>
      </div>
      {/* the DM arrives with the link (masked) */}
      {t > 17.05 ? (
        <div style={{ position: "absolute", top: 1550, left: 150, right: 150, height: 130, borderRadius: 34, background: "linear-gradient(135deg, rgba(216,165,40,0.95), rgba(168,118,26,0.95))", display: "flex", alignItems: "center", gap: 20, padding: "0 30px", direction: "ltr", scale: String(interpolate(Math.min(1.15, dm), [0, 1], [0.4, 1])), opacity: Math.min(1, dm * 2), boxShadow: "0 20px 50px rgba(0,0,0,0.5)" }}>
          <svg width={54} height={54} viewBox="0 0 24 24" fill="none" stroke={B.ink} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></svg>
          <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 36, color: B.ink }}>github.com/<span style={{ filter: "blur(7px)" }}>bradautomat</span></div>
        </div>
      ) : null}
      <div style={{ position: "absolute", top: 1730, width: "100%", textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 40, color: "rgba(255,255,255,0.85)", direction: "ltr", letterSpacing: 2, textShadow: SHADOW, opacity: lin(t, 17.4, 17.8) }}>@salahhammal1</div>
    </>
  );
};

const EyeLayer: React.FC = () => {
  const { t } = useT();
  if (t < 1.38) return null;
  const st = eyeState(t);
  const glow = Math.max(0.4, 1 - lin(t, 1.42, 2.4));
  return <Eye x={st.x} y={st.y} s={st.s} open={st.open} look={st.look} dil={st.dil} glow={glow} />;
};

const Dust: React.FC = () => {
  const { t } = useT();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {Array.from({ length: 26 }).map((_, i) => {
        const x = random(`wx${i}`) * 1080, y0 = random(`wy${i}`) * 1920, sp = 20 + random(`ws${i}`) * 40;
        const y = (y0 - t * sp + 1920) % 1920;
        const r = 2 + random(`wr${i}`) * 4;
        return <div key={i} style={{ position: "absolute", left: x + Math.sin(t + i) * 12, top: y, width: r, height: r, borderRadius: "50%", background: `rgba(255,214,140,${0.25 + random(`wo${i}`) * 0.35})`, boxShadow: "0 0 8px rgba(255,214,140,0.5)" }} />;
      })}
    </AbsoluteFill>
  );
};

export const ReelClaudeWatch: React.FC = () => {
  const { fps } = useT();
  const s = (sec: number) => Math.round(sec * fps);
  const sfx = (name: string) => staticFile(`sfx/${name}.mp3`);
  const S = (name: string, at: number, vol: number) => <Sequence key={`${name}${at}`} from={Math.max(0, s(at))} name={`sfx ${name} ${at}`}><Audio src={sfx(name)} volume={vol * SFX_GAIN} /></Sequence>;
  const cuts = [CUT.s2, CUT.s3, CUT.s4, CUT.s5];
  return (
    <AbsoluteFill style={{ backgroundColor: B.ink }}>
      <Backdrop />
      <Dust />
      <Shake hits={HITS}>
        <Hook />
        <EyeLayer />
        <LinkScene />
        <FramesScene />
        <CompetitorScene />
        <CTA />
      </Shake>
      <Grade />
      <Captions words={words as Word[]} until={CUT.cta - 0.05} top={1640} hide={[[0, CUT.s2]]} />
      {cuts.map((c) => <LightSweep key={c} at={c} dur={0.4} />)}
      <Flash at={1.42} />
      <FilmLook />
      <Wordmark />
      <Progress end={CUT.end} />

      {/* ---------- audio ---------- */}
      <Audio src={staticFile("reel-claude-watch/voice.wav")} volume={0.8} />
      <Audio src={sfx("music-bed")} volume={(f) => interpolate(f / fps, [0, 1.3, 1.5, CUT.cta, CUT.cta + 0.4, CUT.end - 0.8, CUT.end], [0.02, 0.02, 0.055, 0.055, 0.09, 0.09, 0], clamp)} />
      {/* sound hook: two marks slam in, riser → bass hit when the eye opens */}
      {S("riser", 0, 0.3)}{S("impact", 0.02, 0.35)}{S("impact", 0.14, 0.3)}{S("bass-hit", 1.38, 0.65)}{S("glitch", 1.4, 0.3)}
      {/* cuts */}
      {cuts.map((c) => S("whoosh", c - 0.22, 0.38))}
      {/* link: typing + send, platforms swallowed */}
      {S("tick", 3.1, 0.2)}{S("tick", 3.45, 0.2)}{S("tick", 3.8, 0.2)}{S("swipe", 4.18, 0.35)}
      {S("pop", 4.5, 0.4)}{S("pop", 5.22, 0.4)}{S("pop", 5.94, 0.4)}{S("whip", 4.85, 0.22)}{S("whip", 5.57, 0.22)}{S("whip", 6.29, 0.22)}
      {/* frames cut + transcript */}
      {S("scribble", 7.0, 0.3)}{S("slot", 7.1, 0.22)}{S("card-flip", 7.3, 0.25)}{S("tick", 8.2, 0.18)}{S("tick", 8.62, 0.18)}{S("tick", 9.04, 0.18)}{S("tick", 9.46, 0.18)}
      {/* competitor reel blows up → report */}
      {S("pop", 10.3, 0.35)}{S("boom", 11.78, 0.45)}{S("cashing", 11.85, 0.2)}{S("swipe", 12.35, 0.3)}
      {ROWS.map((r) => S("stamp", r.at + 0.08, 0.28))}
      {/* CTA */}
      {S("impact", CUT.cta, 0.35)}{S("bass-hit", 15.34, 0.55)}{S("tick", 15.95, 0.2)}{S("tick", 16.2, 0.2)}{S("swipe", 16.6, 0.35)}{S("notif", 17.05, 0.45)}{S("ding", 17.2, 0.3)}
    </AbsoluteFill>
  );
};
