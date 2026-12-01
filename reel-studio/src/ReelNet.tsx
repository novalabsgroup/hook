// Reel «مليون دولار ولا النت؟» (27/11) — self-enacting hook test after the @rabah.hameid podcast clip
// (analytics/ref-rabah-hameid.md). Nova asks a dilemma, the owner starts answering «…وخلّي النت ينقـ» and the
// VIDEO ITSELF loses the internet on that word: picture freezes, sound drops, a buffering spinner — then it loops.
// No progress bar, no grain, no music after the cut: anything that keeps moving would give the trick away.
import React from "react";
import { AbsoluteFill, Freeze, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { B, clamp } from "./brand";
import { Word, useT } from "./kit";
import { FilmLook } from "./cine";
import { Grade, SHADOW } from "./novapro";
import { FONTS } from "./novafonts";
import { Host } from "./host";
import words from "./reelnet-words.json";

const W = words as Word[];
const CUT = { b: 5.3, freeze: 6.706, out: 8.85, end: 10.306 };
export const REELNET_SECONDS = CUT.end;
const F = FONTS.alexandria;
const lin = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], clamp);
const HOST_W = W.filter((w) => w.start < CUT.b);
const OWN_W = W.filter((w) => w.start >= CUT.b);

/** Podcast-like dark studio: soft blurred practical lights, one colour per shot (like the reference's red / teal sets). */
const Studio: React.FC<{ hue: "maroon" | "gold"; t: number }> = ({ hue, t }) => {
  const base = hue === "maroon" ? "radial-gradient(ellipse at 50% 38%, #5a1a1c 0%, #2a1418 45%, #10141C 85%)" : "radial-gradient(ellipse at 50% 38%, #3b3418 0%, #1f1d17 45%, #10141C 85%)";
  const dots: [number, number, number, string][] = hue === "maroon"
    ? [[140, 380, 260, "rgba(224,38,58,0.35)"], [930, 300, 220, "rgba(216,165,40,0.28)"], [820, 820, 300, "rgba(224,38,58,0.22)"], [210, 980, 200, "rgba(216,165,40,0.18)"]]
    : [[180, 320, 240, "rgba(216,165,40,0.32)"], [900, 420, 280, "rgba(184,180,65,0.26)"], [260, 860, 260, "rgba(216,165,40,0.2)"], [950, 1000, 200, "rgba(183,170,177,0.16)"]];
  return (
    <AbsoluteFill style={{ background: base, overflow: "hidden" }}>
      {dots.map(([x, y, r, c], i) => (
        <div key={i} style={{ position: "absolute", left: x - r + Math.sin(t * 0.4 + i) * 12, top: y - r, width: r * 2, height: r * 2, borderRadius: "50%", background: `radial-gradient(circle, ${c}, transparent 65%)`, filter: "blur(18px)" }} />
      ))}
      {/* desk edge at the bottom, like the podcast table */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1560, bottom: 0, background: "linear-gradient(180deg, #6b4a2e 0%, #4a3220 30%, #2a1d14 100%)", boxShadow: "0 -8px 30px rgba(0,0,0,0.6)" }} />
    </AbsoluteFill>
  );
};

type OPose = "o1-phone-happy" | "o4-wonder" | "o6-excited";
/** The shop owner in a close-up (waist up), bobbing while he speaks. */
const OwnerCU: React.FC<{ poses: [number, OPose][]; t: number }> = ({ poses, t }) => {
  let cur = poses[0];
  for (const p of poses) if (t >= p[0]) cur = p;
  const sw = lin(t, cur[0], cur[0] + 0.2);
  const squash = cur === poses[0] ? 0 : Math.sin(sw * Math.PI) * 0.035;
  const talking = OWN_W.some((w) => t >= w.start - 0.04 && t <= w.end + 0.04);
  const bob = talking ? Math.sin(t * 15) * 4 : 0;
  const breathe = 1 + Math.sin(t * 2.4 + 1) * 0.006;
  const w = 1320, h = w * (1024 / 688);
  return (
    <div style={{ position: "absolute", left: 540 - w / 2, top: 170 + bob, width: w, height: h, transformOrigin: "50% 100%", scale: `${1 + squash} ${breathe - squash}` }}>
      <Img src={staticFile(`elements/account/${cur[1]}.png`)} style={{ width: w, height: h, filter: "drop-shadow(0 30px 40px rgba(0,0,0,0.6))" }} />
    </div>
  );
};

/** Big chest-level captions (2–4 words a page), white with the active word gold — the reference's caption spot. */
const Captions: React.FC<{ t: number }> = ({ t }) => {
  const pages: Word[][] = [];
  let cur: Word[] = [];
  W.forEach((w, i) => {
    cur.push(w);
    const next = W[i + 1];
    if (cur.length >= 3 || !next || /[.؟?!،…]$/.test(w.text) || (w.start < CUT.b) !== (next.start < CUT.b)) { pages.push(cur); cur = []; }
  });
  const page = pages.find((p, i) => t < (pages[i + 1] ? pages[i + 1][0].start - 0.05 : 99) && (i === 0 || t >= p[0].start - 0.05));
  if (!page) return null;
  return (
    <div style={{ position: "absolute", top: 1180, left: 60, right: 60, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0 22px", direction: "rtl", fontFamily: F.family, fontWeight: 900, fontSize: 92 * F.scale, lineHeight: 1.25 }}>
      {page.map((w, i) => {
        const on = i === 0 || t >= w.start - 0.03;
        const active = t >= w.start - 0.03 && t < w.end + 0.08;
        return <span key={i} style={{ color: active ? B.gold : B.white, opacity: on ? 1 : 0.4, textShadow: `${SHADOW}, 0 0 4px rgba(0,0,0,0.9)` }}>{w.text.replace(/[.،,!؟?«»…]/g, "")}</span>;
      })}
    </div>
  );
};

/** Everything that plays — frozen as one picture from the cut on. */
const Picture: React.FC<{ remix: boolean }> = ({ remix }) => {
  const { t } = useT();
  const shotB = t >= CUT.b;
  // remix (re-post test 29/11): mirrored set + slightly tighter framing and a warmer grade, so the upload is not a byte/frame copy
  const push = remix
    ? (shotB ? interpolate(t, [CUT.b, CUT.freeze], [1.07, 1.12], clamp) : interpolate(t, [0, CUT.b], [1.04, 1.1], clamp))
    : (shotB ? interpolate(t, [CUT.b, CUT.freeze], [1.04, 1.1], clamp) : interpolate(t, [0, CUT.b], [1.0, 1.07], clamp));
  return (
    <AbsoluteFill style={{ backgroundColor: B.ink }}>
      <AbsoluteFill style={{ scale: remix ? `${-push} ${push}` : String(push), transformOrigin: remix ? "50% 40%" : "50% 35%" }}>
        {!shotB ? (
          <>
            <Studio hue="maroon" t={t} />
            <Host poses={[[0, "m5-think"]]} x={560} top={110} w={1640} inAt={-2} words={HOST_W} />
          </>
        ) : (
          <>
            <Studio hue="gold" t={t} />
            <OwnerCU poses={[[0, "o4-wonder"], [5.44, "o6-excited"], [6.05, "o1-phone-happy"]]} t={t} />
          </>
        )}
      </AbsoluteFill>
      <Grade />
      {remix ? <AbsoluteFill style={{ background: "rgba(216,165,40,0.05)", mixBlendMode: "soft-light" }} /> : null}
      <Captions t={t} />
      <FilmLook />
    </AbsoluteFill>
  );
};

/** The white buffering arc, like a stalled video player. */
const Spinner: React.FC<{ t: number; x: number; y: number }> = ({ t, x, y }) => {
  const r = 64;
  const o = lin(t, CUT.freeze + 0.35, CUT.freeze + 0.5) * (1 - lin(t, CUT.out, CUT.out + 0.3));
  if (o <= 0) return null;
  return (
    <svg width={180} height={180} viewBox="0 0 180 180" style={{ position: "absolute", left: x - 90, top: y - 90, opacity: o, rotate: `${(t * 400) % 360}deg`, filter: "drop-shadow(0 0 6px rgba(0,0,0,0.6))" }}>
      <circle cx={90} cy={90} r={r} fill="none" stroke="rgba(255,255,255,0.95)" strokeWidth={11} strokeLinecap="round" strokeDasharray={`${2 * Math.PI * r * 0.72} ${2 * Math.PI * r}`} />
    </svg>
  );
};

/** The outro: picture dims, Nova handle in the middle (where the reference shows its Instagram handle). */
const Outro: React.FC<{ t: number }> = ({ t }) => {
  const o = lin(t, CUT.out, CUT.out + 0.45);
  if (o <= 0) return null;
  return (
    <AbsoluteFill style={{ background: `rgba(16,20,28,${0.82 * o})`, alignItems: "center", justifyContent: "center", direction: "ltr" }}>
      <div style={{ opacity: o, scale: String(interpolate(o, [0, 1], [0.92, 1])), textAlign: "center" }}>
        <div style={{ fontFamily: F.family, fontWeight: 900, fontSize: 34, letterSpacing: 18, color: B.gold }}>NOVA LABS</div>
        <div style={{ fontFamily: F.family, fontWeight: 900, fontSize: 46, color: B.white, marginTop: 18 }}>@salahhammal1</div>
      </div>
    </AbsoluteFill>
  );
};

export const ReelNet: React.FC<{ remix?: boolean }> = ({ remix = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useT();
  const t = frame / fps;
  const freezeAt = Math.round(CUT.freeze * fps);
  return (
    <AbsoluteFill style={{ backgroundColor: B.ink }}>
      <Freeze frame={freezeAt} active={(f) => f >= freezeAt}>
        <Picture remix={remix} />
      </Freeze>
      <Spinner t={t} x={540} y={430} />
      <Outro t={t} />
      {/* sound: voices + a quiet bed that dies with the connection; nothing after the cut */}
      <Audio src={staticFile("reel-net/voice.wav")} volume={0.8} />
      <Audio src={staticFile("sfx/music-bed.mp3")} trimBefore={remix ? 6 * fps : 0} volume={(f) => (f / fps < CUT.freeze ? interpolate(f / fps, [0, 0.4], [0.03, 0.05], clamp) : 0)} />
    </AbsoluteFill>
  );
};
