// Reel «الباب يلي ما بيفتح» (27–28/11) — first reel built in 3D: every shot is a Blender scene rendered on Salah's
// RTX (tools/blender/door_hook.py + door_shots.py → public/reel-door/*.mp4). This file only lays the voice,
// captions, the UI bits (3-2-1 ring, 53 % card, comment, end card) and SFX over the 3D shots.
import React from "react";
import { AbsoluteFill, Freeze, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { B, clamp } from "./brand";
import { Word, useT } from "./kit";
import { LightSweep } from "./cine";
import { Captions, EndCard, Grade, Progress, SHADOW, Wordmark } from "./novapro";
import { FONTS } from "./novafonts";
import { Sparks } from "./motion";
import words from "./reeldoor-words.json";

const W = words as Word[];
const F = FONTS.alexandria;
const CUT = { s2: 3.2, s3: 6.9, s4: 11.0, s5: 18.0, s6: 22.6, card: 26.95, end: 29.4 };
export const REELDOOR_SECONDS = CUT.end;
const lin = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], clamp);
const font = (size: number, color: string = B.white, extra: React.CSSProperties = {}): React.CSSProperties => ({ fontFamily: F.family, fontWeight: 900, fontSize: size * F.scale, color, ...extra });

/** one rendered 3D shot; holds its last frame if the reel runs past it */
const Shot: React.FC<{ src: string; at: number; until: number; frames: number }> = ({ src, at, until, frames }) => {
  const from = Math.round(at * 30), dur = Math.round((until - at) * 30);
  return (
    <Sequence from={from} durationInFrames={dur} layout="none">
      <Freeze frame={frames - 1} active={(f) => f >= frames - 1}>
        <AbsoluteFill><OffthreadVideo src={staticFile(`reel-door/${src}.mp4`)} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} /></AbsoluteFill>
      </Freeze>
    </Sequence>
  );
};

/** 3 → 2 → 1 on «تلات ثواني بس» : a ring that empties, like a page timing out */
const Countdown: React.FC<{ t: number }> = ({ t }) => {
  const at = [3.3, 3.64, 4.08];
  const o = lin(t, 3.22, 3.34) * (1 - lin(t, 4.55, 4.75));
  if (o <= 0) return null;
  const n = t < at[1] ? 3 : t < at[2] ? 2 : 1;
  const p = lin(t, 3.3, 4.45);
  const r = 120, C = 2 * Math.PI * r;
  const pop = 1 + 0.18 * (1 - lin(t, at[3 - n], at[3 - n] + 0.18));
  return (
    <div style={{ position: "absolute", left: 540 - 160, top: 200, width: 320, height: 320, opacity: o, scale: "0.85" }}>
      <svg width={320} height={320} viewBox="0 0 320 320" style={{ position: "absolute", inset: 0, rotate: "-90deg" }}>
        <circle cx={160} cy={160} r={r} fill="rgba(16,20,28,0.45)" stroke="rgba(255,255,255,0.18)" strokeWidth={14} />
        <circle cx={160} cy={160} r={r} fill="none" stroke={B.gold} strokeWidth={14} strokeLinecap="round" strokeDasharray={`${C * (1 - p)} ${C}`} />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", ...font(190, B.white, { textShadow: SHADOW }), scale: String(pop) }}>{n}</div>
    </div>
  );
};

/** the study card: 53 % counts up while the figurines walk away */
const Stat: React.FC<{ t: number }> = ({ t }) => {
  const o = lin(t, 12.6, 12.9) * (1 - lin(t, 17.8, 18.0));
  if (o <= 0) return null;
  const n = Math.round(53 * lin(t, 12.7, 14.6));
  return (
    <div style={{ position: "absolute", top: 250, left: 0, right: 0, textAlign: "center", opacity: o, direction: "ltr" }}>
      <div style={font(230, B.gold, { textShadow: `${SHADOW}, 0 0 40px rgba(216,165,40,0.45)`, lineHeight: 1 })}>{n}%</div>
      <div style={font(40, "rgba(255,255,255,0.85)", { textShadow: SHADOW, marginTop: 14, letterSpacing: 2 })}>Google · 2016</div>
    </div>
  );
};

/** a generic comment row (no platform logo): «موقع» gets typed, then a DM reply arrives */
const Comment: React.FC<{ t: number }> = ({ t }) => {
  const o = lin(t, 18.05, 18.3) * (1 - lin(t, 22.4, 22.6));
  if (o <= 0) return null;
  const word = "موقع";
  const typed = word.slice(0, Math.floor(word.length * lin(t, 18.45, 18.85)));
  const reply = lin(t, 19.8, 20.05);
  const glass: React.CSSProperties = { background: "rgba(16,20,28,0.72)", border: "1.5px solid rgba(255,255,255,0.14)", borderRadius: 34, backdropFilter: "blur(10px)", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" };
  return (
    <div style={{ position: "absolute", left: 90, right: 90, top: 470, opacity: o, direction: "rtl", scale: String(interpolate(o, [0, 1], [0.94, 1])) }}>
      <div style={{ ...glass, padding: "30px 36px", display: "flex", alignItems: "center", gap: 26 }}>
        <div style={{ width: 84, height: 84, borderRadius: 42, background: `linear-gradient(135deg, ${B.gold}, #8a5a12)`, flexShrink: 0 }} />
        <div style={{ flex: 1 }}>
          <div style={font(30, "rgba(255,255,255,0.55)")}>تعليق جديد</div>
          <div style={font(70, B.white, { marginTop: 4 })}>{typed}<span style={{ opacity: t < 18.95 ? (Math.floor(t * 4) % 2 ? 1 : 0) : 0, color: B.gold }}>|</span></div>
        </div>
      </div>
      <div style={{ ...glass, marginTop: 26, padding: "26px 34px", opacity: reply, translate: `0 ${(1 - reply) * 30}px`, borderColor: "rgba(216,165,40,0.5)" }}>
        <div style={font(44, B.gold)}>📩 بعتلك الطريقة عالخاص</div>
      </div>
    </div>
  );
};

export const ReelDoor: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useT();
  const t = frame / fps;
  const s = (sec: number) => Math.round(sec * fps);
  const sfx = (name: string) => staticFile(`sfx/${name}.mp3`);
  const S = (name: string, at: number, vol: number) => <Sequence key={`${name}${at}`} from={Math.max(0, s(at))}><Audio src={sfx(name)} volume={vol * 0.62} /></Sequence>;
  const flash = lin(t, 25.36, 25.42) * (1 - lin(t, 25.42, 25.75));
  const cardDim = lin(t, CUT.card - 0.2, CUT.card + 0.3);
  return (
    <AbsoluteFill style={{ backgroundColor: B.ink }}>
      <Shot src="hook" at={0} until={CUT.s2} frames={105} />
      <Shot src="s2" at={CUT.s2} until={CUT.s3} frames={111} />
      <Shot src="s3" at={CUT.s3} until={CUT.s4} frames={123} />
      <Shot src="s4" at={CUT.s4} until={CUT.s5} frames={210} />
      <Shot src="s5" at={CUT.s5} until={CUT.s6} frames={138} />
      <Shot src="s6" at={CUT.s6} until={CUT.end} frames={150} />

      <Grade />
      {flash > 0 ? <AbsoluteFill style={{ background: `rgba(255,214,140,${0.75 * flash})` }} /> : null}
      <Sparks at={25.4} x={560} y={900} n={26} dist={380} />
      <Countdown t={t} />
      <Stat t={t} />
      <Comment t={t} />
      {cardDim > 0 ? <AbsoluteFill style={{ background: `rgba(16,20,28,${0.72 * cardDim})` }} /> : null}
      {t >= CUT.card ? <EndCard at={CUT.card} line1="موقعك بطيء؟" line1At={CUT.card + 0.25} line2="اكتب «موقع»" line2At={CUT.card + 0.5} line2Size={120} /> : null}
      <Captions words={W} until={CUT.card - 0.1} top={1640} />
      {[CUT.s2, CUT.s3, CUT.s4, CUT.s5, CUT.s6].map((c) => <LightSweep key={c} at={c} dur={0.4} />)}
      <Wordmark />
      <Progress end={CUT.end} />

      {/* ---------- audio ---------- */}
      <Audio src={staticFile("reel-door/voice.wav")} volume={0.72} />
      <Audio src={sfx("music-bed")} volume={(f) => interpolate(f / fps, [0, 1.5, 2.0, CUT.card, CUT.card + 0.4, CUT.end - 0.6, CUT.end], [0.02, 0.02, 0.05, 0.05, 0.08, 0.08, 0], clamp)} />
      {S("riser", 0.0, 0.13)}{S("bass-hit", 2.04, 0.4)}{S("glitch", 2.06, 0.12)}
      {S("whoosh", CUT.s2 - 0.22, 0.28)}{[3.3, 3.64, 4.08].map((c) => S("tick", c, 0.32))}{S("swipe", 4.64, 0.16)}
      {S("whoosh", CUT.s3 - 0.22, 0.28)}{S("pop", 9.25, 0.16)}
      {S("whip", CUT.s4 - 0.15, 0.3)}{S("slot", 12.7, 0.16)}{S("ding", 14.6, 0.22)}{S("whoosh", 14.55, 0.2)}
      {S("whoosh", CUT.s5 - 0.22, 0.28)}{[18.45, 18.55, 18.65, 18.75].map((c) => S("tick", c, 0.2))}{S("notif", 19.8, 0.3)}
      {S("whoosh", CUT.s6 - 0.22, 0.28)}{S("riser", 24.1, 0.1)}{S("bass-hit", 25.38, 0.38)}{S("ding", 25.4, 0.26)}{S("neon", 25.42, 0.2)}
      {S("whoosh", CUT.card - 0.2, 0.3)}
    </AbsoluteFill>
  );
};
