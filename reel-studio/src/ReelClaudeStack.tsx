// «4 أدوات بتعمل كل ريل بحسابي» (17/11) — idea from the @hamada.5am reel (analytics/ref-hamada-5am.md), but
// 100 % motion (Salah: «مابدي صور بوجهي ولا صور شاشة… كلها موشن»). 0 Higgsfield credits.
// Voice = «Nova - Salah 2» clone; the hook is the truth itself: «الصوت يلي عم تسمعه هلق… مو أنا».
// The waveform is driven by the real voice envelope (src/reelclaude-env.json, 30 fps RMS of public/reel-claude-stack/voice.wav).
// Tool cards = generic icons + names (no brand logos). Calendar days = the real dates we posted in November.
import React from "react";
import { AbsoluteFill, Sequence, interpolate, random, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { B, clamp } from "./brand";
import { Word, useT } from "./kit";
import { FilmLook, Flash, LightSweep } from "./cine";
import { Captions, Grade, Progress, SHADOW, Title, Wordmark } from "./novapro";
import { FONTS } from "./novafonts";
import { GlitchBars, Hit, Pulse, Punch, Shake, Sparks, easeOut, useSpr } from "./motion";
import { Backdrop } from "./ReelToolAdLib";
import words from "./reelclaude-words.json";
import envRaw from "./reelclaude-env.json";

const env = envRaw as number[];
const CUT = { s2: 2.4, s3: 5.4, s4: 8.6, tl: 10.26, s5: 11.6, mc: 13.52, s6: 15.8, cta: 19.3, end: 22.4 };
export const REELCLAUDE_SECONDS = CUT.end;
const F = FONTS.alexandria;
const MONO = "Consolas, 'Courier New', monospace";
const lin = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], clamp);
const HITS: Hit[] = [[1.76, 38], [4.34, 10], [7.52, 22], [8.7, 10], [11.68, 10], [13.52, 10], [16.7, 14], [19.3, 26]];
const RED = "#E0263A";
const SFX_GAIN = 0.42; // measured 17/11: raw SFX were +3.5…7 dB over the voice and clipping
const envAt = (f: number) => env[Math.max(0, Math.min(env.length - 1, Math.round(f)))] ?? 0;

// ---------------- glyphs (24×24, generic — not brand logos) ----------------
const GLYPHS: Record<string, string[]> = {
  wave: ["M3 12h1.5", "M7 8v8", "M11 4.5v15", "M15 8.5v7", "M19 10.5v3", "M21.5 12h-.5"],
  code: ["m8 7.5-4.5 4.5 4.5 4.5", "m16 7.5 4.5 4.5-4.5 4.5", "M13.6 5.5l-3.2 13"],
  image: ["M4 5h16v14H4z", "M10.5 9.5a1.6 1.6 0 1 1-3.2 0 1.6 1.6 0 0 1 3.2 0", "m4 17 5-5 4 4 2.5-2.5L20 17"],
  calendar: ["M4 6h16v14H4z", "M4 10.5h16", "M8.5 3.5v4.5", "M15.5 3.5v4.5", "m9 15 2 2 4-4"],
  check: ["m5 12.5 4.6 4.6L19.5 7"],
  send: ["M21.5 2.5 10.8 13.2", "m21.5 2.5-6.8 19-3.9-8.3-8.3-3.9z"],
  play: ["M9 7v10l8-5z"],
};
const Glyph: React.FC<{ name: string; size: number; color?: string; stroke?: number; draw?: number }> = ({ name, size, color = B.gold, stroke = 2, draw = 1 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" style={{ overflow: "visible" }}>
    {GLYPHS[name].map((d, i) => <path key={i} d={d} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />)}
  </svg>
);

// ---------------- the voice waveform ----------------
const Wave: React.FC<{ y: number; maxH: number; n?: number; digital?: number; reveal?: number; dim?: number }> = ({ y, maxH, n = 41, digital = 0, reveal = 1, dim = 1 }) => {
  const { frame } = useT();
  const mid = (n - 1) / 2;
  const bw = 12, gap = 8, W = n * bw + (n - 1) * gap, x0 = 540 - W / 2;
  const bars = Array.from({ length: n }).map((_, i) => {
    const d = Math.abs(i - mid);
    const win = 1 - Math.pow(d / (mid + 1), 2) * 0.65;
    let h = Math.max(10, envAt(frame - d * 0.9) * win * maxH);
    if (digital > 0.5) h = Math.max(10, Math.round(h / (maxH / 7)) * (maxH / 7));
    return { x: x0 + i * (bw + gap), h, show: (i + 0.5) / n <= reveal };
  });
  const layer = (dx: number, color: string, op: number, blend?: "screen") => (
    <div style={{ position: "absolute", inset: 0, translate: `${dx}px 0px`, opacity: op, mixBlendMode: blend }}>
      {bars.map((b, i) => b.show ? <div key={i} style={{ position: "absolute", left: b.x, top: y - b.h / 2, width: bw, height: b.h, borderRadius: digital > 0.5 ? 2 : 6, background: color }} /> : null)}
    </div>
  );
  return (
    <AbsoluteFill style={{ opacity: dim }}>
      {digital > 0 ? layer(-9 * digital, "rgba(255,40,80,0.8)", digital, "screen") : null}
      {digital > 0 ? layer(9 * digital, "rgba(0,220,255,0.75)", digital, "screen") : null}
      <div style={{ position: "absolute", inset: 0, filter: "drop-shadow(0 0 14px rgba(216,165,40,0.75))" }}>
        {layer(0, digital > 0.5 ? "linear-gradient(180deg, #fff3d6, #D8A528)" : "linear-gradient(180deg, #f6d27a, #D8A528 55%, #a8761a)", 1)}
      </div>
    </AbsoluteFill>
  );
};

const Label: React.FC<{ text: string; x: number; y: number; at: number; color?: string; size?: number; align?: "left" | "center" }> = ({ text, x, y, at, color = B.gold, size = 26, align = "left" }) => {
  const { t } = useT();
  if (t < at) return null;
  const p = easeOut(lin(t, at, at + 0.4));
  return <div style={{ position: "absolute", left: align === "center" ? 0 : x, right: align === "center" ? 0 : undefined, top: y, textAlign: align, fontFamily: F.family, fontWeight: 900, fontSize: size, letterSpacing: 6, color, direction: "ltr", opacity: p, translate: `${(1 - p) * -20}px 0px`, textShadow: SHADOW }}>{text}</div>;
};

// ---------------- tool cards: pop → dock row → network ----------------
type Tool = { n: string; name: string; glyph: string; at: number; slot: number; pop?: [number, number]; net: [number, number, number] };
const TOOLS: Tool[] = [
  { n: "01", name: "ElevenLabs", glyph: "wave", at: 4.34, slot: 0, pop: [540, 1300], net: [540, 430, 1.05] },
  { n: "02", name: "Claude", glyph: "code", at: 8.7, slot: 1, net: [540, 720, 1.35] },
  { n: "03", name: "Higgsfield", glyph: "image", at: 11.68, slot: 2, net: [255, 1000, 1.05] },
  { n: "04", name: "Metricool", glyph: "calendar", at: 13.52, slot: 3, net: [825, 1000, 1.05] },
];
const SLOT_X = [913.5, 664.5, 415.5, 166.5]; // RTL: 01 on the right
const SLOT_Y = 330, CW = 232, CH = 136;
const NET_AT = CUT.s6 + 0.05;

const Card: React.FC<{ tool: Tool }> = ({ tool }) => {
  const { t } = useT();
  const pop = useSpr(tool.at, 10, 0.55, 190);
  if (t < tool.at) return null;
  const dockAt = tool.pop ? CUT.s3 : tool.at;
  const dk = tool.pop ? easeOut(lin(t, dockAt, dockAt + 0.5)) : 1;
  const nk = easeOut(lin(t, NET_AT, NET_AT + 0.6));
  const ctaK = easeOut(lin(t, CUT.cta - 0.1, CUT.cta + 0.4));
  const px = tool.pop ? tool.pop[0] : SLOT_X[tool.slot], py = tool.pop ? tool.pop[1] : SLOT_Y;
  let x = interpolate(dk, [0, 1], [px, SLOT_X[tool.slot]]), y = interpolate(dk, [0, 1], [py, SLOT_Y]);
  let sc = (tool.pop ? interpolate(dk, [0, 1], [1.55, 1]) : 1) * interpolate(pop, [0, 1], [tool.pop ? 0.3 : 1.9, 1]);
  x = interpolate(nk, [0, 1], [x, tool.net[0]]); y = interpolate(nk, [0, 1], [y, tool.net[1]]); sc *= interpolate(nk, [0, 1], [1, tool.net[2]]);
  y -= ctaK * 150; sc *= 1 - 0.18 * ctaK;
  const glow = Math.max(0, 1 - (t - tool.at) / 0.8);
  const hub = tool.name === "Claude" && t > NET_AT + 0.9 ? 0.5 + 0.5 * Math.sin((t - NET_AT) * 6) : 0;
  return (
    <div style={{ position: "absolute", left: x - CW / 2, top: y - CH / 2, width: CW, height: CH, scale: String(sc), opacity: Math.min(1, pop * 2.5) }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 30, background: "linear-gradient(160deg, rgba(70,40,30,0.9), rgba(16,20,28,0.94))", border: `2px solid rgba(216,165,40,${0.55 + 0.45 * Math.max(glow, hub)})`, boxShadow: `0 18px 40px rgba(0,0,0,0.55), 0 0 ${18 + 50 * Math.max(glow, hub * 0.6)}px rgba(216,165,40,${0.25 + 0.5 * Math.max(glow, hub * 0.6)})` }} />
      <div style={{ position: "absolute", top: 12, left: 18, fontFamily: F.family, fontWeight: 900, fontSize: 22, letterSpacing: 4, color: B.gold, direction: "ltr" }}>{tool.n}</div>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, paddingTop: 10 }}>
        <Glyph name={tool.glyph} size={44} draw={easeOut(lin(t, tool.at + 0.05, tool.at + 0.5))} />
        <div style={{ fontFamily: F.family, fontWeight: 900, fontSize: 30, color: B.white, direction: "ltr", letterSpacing: 0.5 }}>{tool.name}</div>
      </div>
    </div>
  );
};

/** Empty dashed slots in the dock row: appear on «أربع», fill as the cards land. */
const Slots: React.FC = () => {
  const { t } = useT();
  const p = useSprSafe(7.52);
  if (t < 7.4 || t > NET_AT + 0.3) return null;
  const o = 1 - lin(t, NET_AT, NET_AT + 0.3);
  return (
    <>
      {SLOT_X.map((x, i) => (
        <div key={i} style={{ position: "absolute", left: x - CW / 2, top: SLOT_Y - CH / 2, width: CW, height: CH, borderRadius: 30, border: "3px dashed rgba(216,165,40,0.7)", scale: String(interpolate(p, [0, 1], [1.4, 1])), opacity: Math.min(1, p * 2) * o * (0.6 + 0.4 * Math.sin(t * 8 + i)) }} />
      ))}
    </>
  );
};
// spring helper that is safe to call before an early return (hook order stays fixed)
const useSprSafe = (at: number) => useSpr(at, 10, 0.55, 190);

// ---------------- the phone and its screens ----------------
const PX = 215, PY = 470, PW = 650, PH = 1070, SCR = 18;
const SW = PW - SCR * 2, SH = PH - SCR * 2;
const fadeWin = (t: number, a: number, b: number, f = 0.22) => Math.min(lin(t, a, a + f), 1 - lin(t, b - f, b));

const Feed: React.FC<{ t: number }> = ({ t }) => (
  <>
    <div style={{ position: "absolute", top: 60, left: 30, right: 30, display: "flex", alignItems: "center", gap: 20, direction: "ltr" }}>
      <div style={{ width: 96, height: 96, borderRadius: "50%", background: `conic-gradient(${B.gold}, ${B.maroon}, ${B.gold})`, padding: 5 }}>
        <div style={{ width: "100%", height: "100%", borderRadius: "50%", background: B.ink, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F.family, fontWeight: 900, fontSize: 40, color: B.gold }}>N</div>
      </div>
      <div>
        <div style={{ fontFamily: F.family, fontWeight: 900, fontSize: 30, color: B.white }}>salahhammal1</div>
        <div style={{ fontFamily: F.family, fontWeight: 900, fontSize: 18, letterSpacing: 6, color: "rgba(255,255,255,0.5)", marginTop: 6 }}>NOVA LABS</div>
      </div>
    </div>
    <div style={{ position: "absolute", top: 200, left: 6, right: 6, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6, direction: "ltr" }}>
      {Array.from({ length: 12 }).map((_, i) => {
        const a = 5.55 + i * 0.06;
        const p = easeOut(lin(t, a, a + 0.3));
        const hue = [B.maroon, "#3b2a1a", "#1d2a3a", "#4a1717"][i % 4];
        const shine = Math.max(0, 1 - Math.abs(t - (6.8 + (i % 3) * 0.12 + Math.floor(i / 3) * 0.1)) / 0.25);
        return (
          <div key={i} style={{ height: 300, borderRadius: 6, opacity: p, scale: String(0.8 + 0.2 * p), background: `radial-gradient(circle at ${30 + (i * 37) % 50}% ${25 + (i * 23) % 40}%, rgba(216,165,40,${0.55 + 0.3 * shine}), ${hue} 55%, #0c0f15)`, position: "relative" }}>
            <div style={{ position: "absolute", bottom: 10, left: 10 }}><Glyph name="play" size={26} color="rgba(255,255,255,0.85)" stroke={2.4} /></div>
          </div>
        );
      })}
    </div>
  </>
);

const SCRIPT = ["الصوت يلي عم تسمعه هلق… مو أنا.", "هاي نسخة من صوتي…", "وكل ريل بحسابي…", "كلود بيكتب السكريبت…", "هيغزفيلد بيولّد الصور…", "اكتب أدوات بالتعليقات!"];
const Doc: React.FC<{ t: number }> = ({ t }) => {
  const total = SCRIPT.join("").length;
  const shown = Math.floor(lin(t, 8.8, 10.05) * total);
  let left = shown;
  return (
    <>
      <div style={{ position: "absolute", top: 50, left: 34, fontFamily: MONO, fontSize: 22, color: "rgba(216,165,40,0.85)", direction: "ltr" }}>scripts/reel-claude-stack.txt</div>
      <div style={{ position: "absolute", top: 92, left: 34, right: 34, height: 2, background: "rgba(216,165,40,0.3)" }} />
      <div style={{ position: "absolute", top: 130, left: 34, right: 34, direction: "rtl", fontFamily: F.family, fontWeight: 900, fontSize: 30, lineHeight: 1.9, color: B.white }}>
        {SCRIPT.map((line, i) => {
          const n = Math.max(0, Math.min(line.length, left)); left -= line.length;
          const typing = n > 0 && n < line.length;
          return n > 0 ? <div key={i}><span style={{ color: "rgba(216,165,40,0.7)", fontFamily: MONO, fontSize: 22, marginLeft: 14 }}>{i + 1}</span>{line.slice(0, n)}{typing && Math.floor(t * 6) % 2 === 0 ? <span style={{ color: B.gold }}>|</span> : null}</div> : null;
        })}
      </div>
    </>
  );
};

const Timeline: React.FC<{ t: number }> = ({ t }) => {
  const p = lin(t, CUT.tl, CUT.tl + 0.5);
  const head = lin(t, CUT.tl + 0.3, CUT.s5);
  const tracks = [
    { name: "VOICE", y: 330 },
    { name: "SHOTS", y: 520 },
    { name: "TEXT", y: 690 },
  ];
  const tw = SW - 120;
  return (
    <>
      <div style={{ position: "absolute", top: 50, left: 34, fontFamily: MONO, fontSize: 22, color: "rgba(216,165,40,0.85)", direction: "ltr" }}>ReelClaudeStack.tsx · 30 fps</div>
      <div style={{ position: "absolute", top: 200, left: 100, width: tw, height: 30, display: "flex", justifyContent: "space-between" }}>
        {Array.from({ length: 12 }).map((_, i) => <div key={i} style={{ width: 2, height: i % 3 ? 12 : 26, background: "rgba(255,255,255,0.35)" }} />)}
      </div>
      {tracks.map((tr, k) => (
        <React.Fragment key={tr.name}>
          <div style={{ position: "absolute", top: tr.y + 30, left: 14, fontFamily: MONO, fontSize: 16, color: "rgba(255,255,255,0.55)", direction: "ltr", rotate: "-90deg", transformOrigin: "0 0", translate: "0px 60px" }}>{tr.name}</div>
          <div style={{ position: "absolute", top: tr.y, left: 100, width: tw, height: k === 0 ? 150 : 120, borderRadius: 10, background: "rgba(255,255,255,0.05)" }} />
        </React.Fragment>
      ))}
      {/* voice track = the real voice envelope of this reel */}
      <div style={{ position: "absolute", top: tracks[0].y + 75, left: 100, width: tw * easeOut(p), height: 0, overflow: "visible" }}>
        {Array.from({ length: 70 }).map((_, i) => {
          const h = 8 + envAt((i / 70) * env.length) * 120;
          return (i / 70) <= easeOut(p) ? <div key={i} style={{ position: "absolute", left: (i / 70) * tw, top: -h / 2, width: 3, height: h, background: B.gold, borderRadius: 2 }} /> : null;
        })}
      </div>
      {[0.0, 0.17, 0.34, 0.53, 0.72].map((s, i) => {
        const a = CUT.tl + 0.08 + i * 0.09;
        const q = easeOut(lin(t, a, a + 0.3));
        const w = [0.16, 0.16, 0.18, 0.18, 0.28][i];
        return <div key={i} style={{ position: "absolute", top: tracks[1].y + 10, left: 100 + tw * s, width: tw * w - 8, height: 100, borderRadius: 10, translate: `${(1 - q) * 400}px 0px`, opacity: q, background: `linear-gradient(135deg, ${[B.maroon, "#3b2a1a", "#1d2a3a", "#4a1717", "#2a2433"][i]}, rgba(216,165,40,0.55))`, border: "2px solid rgba(216,165,40,0.6)" }} />;
      })}
      {[0.02, 0.2, 0.4, 0.6, 0.8].map((s, i) => {
        const a = CUT.tl + 0.3 + i * 0.07;
        const q = easeOut(lin(t, a, a + 0.25));
        return <div key={i} style={{ position: "absolute", top: tracks[2].y + 35, left: 100 + tw * s, width: tw * 0.16, height: 50, borderRadius: 8, opacity: q, scale: String(0.6 + 0.4 * q), background: "rgba(255,255,255,0.75)" }} />;
      })}
      <div style={{ position: "absolute", top: 190, left: 100 + tw * head, width: 4, height: 670, background: RED, boxShadow: "0 0 14px rgba(224,38,58,0.9)", opacity: p }} />
    </>
  );
};

const Gen: React.FC<{ t: number }> = ({ t }) => (
  <>
    <div style={{ position: "absolute", top: 50, left: 34, fontFamily: MONO, fontSize: 22, color: "rgba(216,165,40,0.85)", direction: "ltr" }}>generating · 9:16 · high</div>
    <div style={{ position: "absolute", top: 110, left: 16, right: 16, display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 14, direction: "ltr" }}>
      {Array.from({ length: 6 }).map((_, i) => {
        const a = 11.8 + i * 0.12;
        const dn = easeOut(lin(t, a, a + 0.9));             // noise → image
        const scan = lin(t, a, a + 0.9);
        return (
          <div key={i} style={{ height: 270, borderRadius: 14, overflow: "hidden", position: "relative", background: "#0c0f15", opacity: lin(t, a - 0.15, a) }}>
            <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at ${35 + (i * 29) % 40}% ${30 + (i * 17) % 45}%, #ffe2a0 0%, ${B.gold} 14%, ${[B.maroon, "#3b2a1a", "#1d2a3a"][i % 3]} 52%, #0a0c10 100%)`, opacity: dn, filter: `blur(${(1 - dn) * 24}px)` }} />
            <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, opacity: 1 - dn }}>
              <filter id={`nz${i}`}><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={i * 7 + Math.floor(t * 20)} /><feColorMatrix type="saturate" values="0" /></filter>
              <rect width="100%" height="100%" filter={`url(#nz${i})`} />
            </svg>
            {scan < 1 ? <div style={{ position: "absolute", left: 0, right: 0, top: `${scan * 100}%`, height: 4, background: "#fff3d6", boxShadow: "0 0 18px #D8A528" }} /> : null}
          </div>
        );
      })}
    </div>
  </>
);

const POSTED = [1, 3, 4, 5, 8, 10, 11, 12, 14, 16]; // real November posts on @salahhammal1
const Cal: React.FC<{ t: number }> = ({ t }) => {
  const ban = easeOut(lin(t, 15.05, 15.35));
  return (
    <>
      <div style={{ position: "absolute", top: 50, left: 34, right: 34, display: "flex", justifyContent: "space-between", direction: "ltr", fontFamily: F.family, fontWeight: 900 }}>
        <div style={{ fontSize: 40, color: B.white, letterSpacing: 4 }}>NOV 2026</div>
        <div style={{ fontSize: 34, color: B.gold, opacity: lin(t, 14.6, 14.9) }}>10:00</div>
      </div>
      <div style={{ position: "absolute", top: 150, left: 14, right: 14, display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 8, direction: "ltr" }}>
        {Array.from({ length: 30 }).map((_, i) => {
          const day = i + 1;
          const k = POSTED.indexOf(day);
          const a = 13.75 + k * 0.08;
          const on = k >= 0 ? sprAt(t, a) : 0;
          return (
            <div key={i} style={{ height: 96, borderRadius: 12, background: k >= 0 && t >= a ? `rgba(216,165,40,${0.85 * Math.min(1, on)})` : "rgba(255,255,255,0.06)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 2, scale: String(k >= 0 && t >= a ? 0.8 + 0.2 * Math.min(1, on) : 1), opacity: lin(t, 13.55 + i * 0.008, 13.75 + i * 0.008) }}>
              <div style={{ fontFamily: F.family, fontWeight: 900, fontSize: 26, color: k >= 0 && t >= a ? B.ink : "rgba(255,255,255,0.6)" }}>{day}</div>
              {k >= 0 && t >= a ? <Glyph name="check" size={24} color={B.ink} stroke={3.2} draw={easeOut(lin(t, a + 0.05, a + 0.3))} /> : null}
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", top: 760 + (1 - ban) * -400, left: 24, right: 24, height: 130, borderRadius: 26, background: "rgba(30,26,30,0.95)", border: "2px solid rgba(216,165,40,0.7)", boxShadow: "0 20px 40px rgba(0,0,0,0.6)", display: "flex", alignItems: "center", gap: 22, padding: "0 28px", opacity: ban, direction: "rtl" }}>
        <div style={{ width: 70, height: 70, borderRadius: "50%", background: B.gold, display: "flex", alignItems: "center", justifyContent: "center" }}><Glyph name="check" size={42} color={B.ink} stroke={3.2} /></div>
        <div style={{ fontFamily: F.family, fontWeight: 900, fontSize: 40, color: B.white }}>تم النشر</div>
      </div>
    </>
  );
};
// pure spring-like ease for loops (no hooks inside map)
const sprAt = (t: number, at: number) => {
  const x = Math.max(0, t - at) / 0.35;
  return x >= 1 ? 1 : 1 + Math.sin(x * Math.PI * 1.5) * (1 - x) * 0.25 - Math.pow(1 - x, 3);
};

const Phone: React.FC = () => {
  const { t } = useT();
  const inn = easeOut(lin(t, CUT.s3, CUT.s3 + 0.55));
  const out = easeOut(lin(t, CUT.s6 - 0.05, CUT.s6 + 0.45));
  if (t < CUT.s3 || t > CUT.s6 + 0.5) return null;
  const screens: [number, number, React.FC<{ t: number }>][] = [
    [CUT.s3, CUT.s4, Feed], [CUT.s4, CUT.tl, Doc], [CUT.tl, CUT.s5, Timeline], [CUT.s5, CUT.mc, Gen], [CUT.mc, CUT.s6 + 0.5, Cal],
  ];
  return (
    <div style={{ position: "absolute", left: PX, top: PY, width: PW, height: PH, translate: `0px ${(1 - inn) * 500 + out * 120}px`, scale: String((0.9 + 0.1 * inn) * (1 - 0.4 * out)), opacity: inn * (1 - out) }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 76, background: "linear-gradient(145deg, #3a3236, #121418)", boxShadow: "0 40px 80px rgba(0,0,0,0.65), 0 0 0 2px rgba(216,165,40,0.35), 0 0 60px rgba(216,165,40,0.15)" }} />
      <div style={{ position: "absolute", left: SCR, top: SCR, width: SW, height: SH, borderRadius: 60, overflow: "hidden", background: "#0c0f15" }}>
        {screens.map(([a, b, S], i) => {
          const o = fadeWin(t, a, b);
          return o > 0 ? <AbsoluteFill key={i} style={{ opacity: o }}><S t={t} /></AbsoluteFill> : null;
        })}
        <div style={{ position: "absolute", top: 18, left: SW / 2 - 70, width: 140, height: 34, borderRadius: 20, background: "#000" }} />
      </div>
    </div>
  );
};

// ---------------- network (CTA): Claude in the middle, lines to the other three ----------------
const Links: React.FC = () => {
  const { t } = useT();
  if (t < 16.6) return null;
  const hub = TOOLS[1].net;
  const ctaK = easeOut(lin(t, CUT.cta - 0.1, CUT.cta + 0.4));
  const lift = (y: number) => y - ctaK * 150;
  const sc = (v: number, c: number) => c + (v - c) * (1 - 0.18 * ctaK);
  return (
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      {[TOOLS[0], TOOLS[2], TOOLS[3]].map((tl, i) => {
        const a = 16.7 + i * 0.12;
        const d = easeOut(lin(t, a, a + 0.4));
        const x1 = hub[0], y1 = lift(hub[1]), x2 = sc(tl.net[0], 540), y2 = lift(tl.net[1]);
        const dot = ((t - a) * 0.9) % 1;
        return (
          <g key={i}>
            <line x1={x1} y1={y1} x2={x1 + (x2 - x1) * d} y2={y1 + (y2 - y1) * d} stroke={B.gold} strokeWidth={5} strokeLinecap="round" style={{ filter: "drop-shadow(0 0 10px rgba(216,165,40,0.9))" }} />
            {d >= 1 ? <circle cx={x1 + (x2 - x1) * dot} cy={y1 + (y2 - y1) * dot} r={11} fill="#fff3d6" style={{ filter: "drop-shadow(0 0 12px #D8A528)" }} /> : null}
          </g>
        );
      })}
    </svg>
  );
};

const CTA: React.FC = () => {
  const { t } = useT();
  if (t < CUT.cta) return null;
  const KEY = "أدوات";
  const typed = Math.floor(lin(t, 20.0, 20.5) * KEY.length + 0.001);
  const bub = easeOut(lin(t, 19.85, 20.15));
  const sent = easeOut(lin(t, 20.75, 21.15));
  return (
    <>
      <Punch text="اكتب" at={CUT.cta} top={1120} size={110} />
      <Punch text="أدوات" at={CUT.cta + 0.22} top={1250} size={230} gold />
      <Sparks at={CUT.cta + 0.22} x={540} y={1380} n={24} dist={460} />
      <Pulse at={CUT.cta + 0.22} x={540} y={1380} />
      <div style={{ position: "absolute", top: 1590, left: 130, right: 130, height: 110, borderRadius: 55, background: "rgba(255,255,255,0.1)", border: "2px solid rgba(255,255,255,0.25)", display: "flex", alignItems: "center", padding: "0 34px", gap: 20, direction: "rtl", opacity: bub, translate: `0px ${(1 - bub) * 60}px` }}>
        <div style={{ fontFamily: F.family, fontWeight: 900, fontSize: 44, color: B.white, flex: 1 }}>{KEY.slice(0, typed)}{t < 20.6 && Math.floor(t * 6) % 2 === 0 ? <span style={{ color: B.gold }}>|</span> : null}</div>
        <div style={{ translate: `${-sent * 500}px ${-sent * 300}px`, opacity: 1 - sent, rotate: "-90deg" }}><Glyph name="send" size={46} /></div>
      </div>
      <div style={{ position: "absolute", top: 1760, width: "100%", textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 40, color: "rgba(255,255,255,0.85)", direction: "ltr", letterSpacing: 2, textShadow: SHADOW, opacity: lin(t, 21.0, 21.4) }}>@salahhammal1</div>
    </>
  );
};

// ---------------- scenes 1–2: the voice ----------------
const VoiceScenes: React.FC = () => {
  const { t, frame } = useT();
  if (t > CUT.s3 + 0.3) return null;
  const dig = lin(t, 1.74, 1.86);
  const s1o = 1 - lin(t, CUT.s2 - 0.1, CUT.s2 + 0.2);
  const s2 = lin(t, CUT.s2, CUT.s2 + 0.3) * (1 - lin(t, CUT.s3 - 0.1, CUT.s3 + 0.25));
  const scan = lin(t, 2.6, 3.7);
  return (
    <>
      {s1o > 0 ? (
        <AbsoluteFill style={{ opacity: s1o }}>
          <Title text="الصوت يلي عم تسمعه" at={0} top={420} size={92} />
          <Wave y={900} maxH={520} digital={dig} />
          {t > 1.74 && t < 2.0 ? <GlitchBars seed={frame} /> : null}
          <Punch text="مو أنا" at={1.76} top={1270} size={220} gold />
          <Pulse at={1.76} x={540} y={900} color="255,60,90" />
        </AbsoluteFill>
      ) : null}
      {s2 > 0 ? (
        <AbsoluteFill style={{ opacity: s2 }}>
          <Label text="REAL VOICE" x={130} y={520} at={2.45} />
          <Wave y={720} maxH={230} dim={0.95} />
          <Label text="AI CLONE" x={130} y={900} at={2.6} color="#7fe6ff" />
          <Wave y={1100} maxH={230} digital={1} reveal={scan} />
          {scan > 0 && scan < 1 ? <div style={{ position: "absolute", left: 130 + scan * 820, top: 960, width: 4, height: 280, background: "#fff3d6", boxShadow: "0 0 24px #D8A528" }} /> : null}
          <Sparks at={4.34} x={540} y={1300} n={18} dist={300} />
        </AbsoluteFill>
      ) : null}
    </>
  );
};

/** «أربع» — big gold 4 behind the phone. */
const Four: React.FC = () => {
  const { t } = useT();
  const p = useSpr(7.52, 10, 0.6, 180);
  if (t < 7.52 || t > 8.7) return null;
  const o = 1 - lin(t, 8.3, 8.7);
  return <div style={{ position: "absolute", top: 520, left: 0, right: 0, textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 900, lineHeight: 1, color: "transparent", WebkitTextStroke: "6px rgba(216,165,40,0.85)", opacity: o * Math.min(1, p * 2), scale: String(interpolate(p, [0, 1], [2.4, 1])), filter: "drop-shadow(0 0 30px rgba(216,165,40,0.6))" }}>4</div>;
};

/** soft gold dust floating */
const Dust: React.FC = () => {
  const { t } = useT();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {Array.from({ length: 26 }).map((_, i) => {
        const x = random(`dx${i}`) * 1080, y0 = random(`dy${i}`) * 1920, sp = 20 + random(`ds${i}`) * 40;
        const y = (y0 - t * sp + 1920) % 1920;
        const r = 2 + random(`dr${i}`) * 4;
        return <div key={i} style={{ position: "absolute", left: x + Math.sin(t + i) * 12, top: y, width: r, height: r, borderRadius: "50%", background: `rgba(255,214,140,${0.25 + random(`do${i}`) * 0.35})`, boxShadow: "0 0 8px rgba(255,214,140,0.5)" }} />;
      })}
    </AbsoluteFill>
  );
};

export const ReelClaudeStack: React.FC = () => {
  const { fps } = useT();
  const s = (sec: number) => Math.round(sec * fps);
  const sfx = (name: string) => staticFile(`sfx/${name}.mp3`);
  const S = (name: string, at: number, vol: number) => <Sequence key={`${name}${at}`} from={Math.max(0, s(at))} name={`sfx ${name} ${at}`}><Audio src={sfx(name)} volume={vol * SFX_GAIN} /></Sequence>;
  const cuts = [CUT.s2, CUT.s3, CUT.s4, CUT.s5, CUT.s6];
  return (
    <AbsoluteFill style={{ backgroundColor: B.ink }}>
      <Backdrop />
      <Dust />
      <Shake hits={HITS}>
        <VoiceScenes />
        <Phone />
        <Four />
        <Slots />
        <Links />
        {TOOLS.map((tl) => <Card key={tl.n} tool={tl} />)}
        <Sparks at={8.7} x={SLOT_X[1]} y={SLOT_Y} n={16} dist={220} />
        <Sparks at={11.68} x={SLOT_X[2]} y={SLOT_Y} n={16} dist={220} />
        <Sparks at={13.52} x={SLOT_X[3]} y={SLOT_Y} n={16} dist={220} />
        <Pulse at={16.7} x={540} y={720} />
        <CTA />
      </Shake>

      <Grade />
      <Captions words={words as Word[]} until={CUT.cta - 0.1} top={1600} hide={[[0, CUT.s2]]} />
      {cuts.map((c) => <LightSweep key={c} at={c} dur={0.4} />)}
      <Flash at={1.76} />
      <FilmLook />
      <Wordmark />
      <Progress end={CUT.end} />

      {/* ---------- audio ---------- */}
      <Audio src={staticFile("reel-claude-stack/voice.wav")} volume={0.8} />
      <Audio src={sfx("music-bed")} volume={(f) => interpolate(f / fps, [0, 1.7, 1.9, CUT.cta, CUT.cta + 0.4, CUT.end - 0.8, CUT.end], [0.02, 0.02, 0.055, 0.055, 0.09, 0.09, 0], clamp)} />
      {/* sound hook: riser → bass hit + glitch on «مو أنا» */}
      {S("riser", 0, 0.3)}{S("bass-hit", 1.72, 0.65)}{S("glitch", 1.74, 0.35)}
      {/* transitions */}
      {S("whoosh", CUT.s2 - 0.22, 0.4)}{S("whoosh", CUT.s3 - 0.22, 0.4)}{S("whoosh", CUT.s4 - 0.22, 0.35)}{S("whoosh", CUT.s5 - 0.22, 0.35)}{S("whoosh", CUT.s6 - 0.22, 0.4)}
      {/* voice clone scan + card 01 */}
      {S("scribble", 2.6, 0.3)}{S("pop", 4.34, 0.4)}{S("ding", 4.4, 0.25)}
      {/* feed + four */}
      {S("pop", 5.6, 0.25)}{S("impact", 7.5, 0.4)}{S("bass-hit", 7.52, 0.35)}
      {/* claude: typing → timeline */}
      {S("pop", 8.7, 0.4)}{S("tick", 9.0, 0.25)}{S("tick", 9.4, 0.25)}{S("tick", 9.8, 0.25)}{S("swipe", CUT.tl, 0.35)}{S("slot", CUT.tl + 0.1, 0.2)}
      {/* higgsfield */}
      {S("pop", 11.68, 0.4)}{S("glitch", 11.85, 0.12)}{S("neon", 12.3, 0.2)}
      {/* metricool */}
      {S("pop", CUT.mc, 0.4)}{S("card-flip", 13.75, 0.3)}{S("notif", 15.05, 0.45)}{S("ding", 15.2, 0.3)}
      {/* network + CTA */}
      {S("whip", 16.66, 0.35)}{S("neon", 16.75, 0.25)}{S("bass-hit", CUT.cta + 0.2, 0.55)}{S("tick", 20.05, 0.2)}{S("tick", 20.3, 0.2)}{S("swipe", 20.75, 0.35)}{S("ding", 21.0, 0.4)}
    </AbsoluteFill>
  );
};
