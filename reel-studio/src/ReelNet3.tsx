// Reel «مليون دولار ولا ينقطع النت عن فقير؟» v3 (29/11) — Salah's re-cut of the self-enacting net hook:
// podcast set, BOTH characters generated + animated (gpt_image_2_6 → Kling 3.0 Pro → Sync lipsync on OUR audio).
// Shot A = Nova (3D mascot, Salah 2 clone) asks in ~3.4 s → camera whip-pans to shot B = businessman in a suit
// (natural ElevenLabs voice «Ibrahim», no processing) who answers instantly «ينقطع النـ…» → the whole picture
// freezes, sound dies, buffering spinner on his mouth. The caption shows the FULL answer «ينقطع النت عن فقير».
import React from "react";
import { AbsoluteFill, Freeze, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { B, clamp } from "./brand";
import { Word, useT } from "./kit";
import { FilmLook } from "./cine";
import { Grade, SHADOW } from "./novapro";
import { FONTS } from "./novafonts";
import words from "./reelnet3-words.json";
import cut from "./reelnet3-cut.json";

const W = words as Word[];
const F = FONTS.alexandria;
const B_AT = cut.guest_start; // guest's first sample
const CUT = { whip: B_AT - 0.14, b: B_AT, freeze: cut.freeze, out: cut.freeze + 2.15, end: cut.freeze + 3.6 };
export const REELNET3_SECONDS = CUT.end;
const lin = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], clamp);
const WHIP = 0.24; // whip-pan length (s)

/** Big chest-level captions; the guest page always shows the whole answer (the cut word is completed on screen). */
const Captions: React.FC<{ t: number }> = ({ t }) => {
  const host = W.filter((w) => w.start < CUT.b);
  const guest = W.filter((w) => w.start >= CUT.b);
  const pages: Word[][] = [host.slice(0, 4), host.slice(4)];
  const page = t >= CUT.b - 0.02 ? guest : t >= host[4].start - 0.05 ? pages[1] : pages[0];
  const isGuest = page === guest;
  const pop = isGuest ? interpolate(t, [CUT.b - 0.02, CUT.b + 0.12], [0.86, 1], clamp) : 1;
  return (
    <div style={{ position: "absolute", top: 1240, left: 50, right: 50, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0 22px", direction: "rtl", fontFamily: F.family, fontWeight: 900, fontSize: 96 * F.scale, lineHeight: 1.25, scale: String(pop) }}>
      {page.map((w, i) => {
        const spoken = t >= w.start - 0.03;
        const active = spoken && t < w.end + 0.08;
        const on = isGuest || i === 0 || spoken;
        return <span key={i} style={{ color: active ? B.gold : B.white, opacity: on ? 1 : 0.4, textShadow: `${SHADOW}, 0 0 4px rgba(0,0,0,0.9)` }}>{w.text.replace(/[.،,!؟?«»…]/g, "")}</span>;
      })}
    </div>
  );
};

/** One lip-synced clip, full-bleed, with a slow push. */
const Clip: React.FC<{ src: string; t: number; t0: number; t1: number; zoom: [number, number]; origin: string }> = ({ src, t, t0, t1, zoom, origin }) => (
  <AbsoluteFill style={{ scale: String(interpolate(t, [t0, t1], zoom, clamp)), transformOrigin: origin }}>
    <OffthreadVideo src={staticFile(`reel-net3/${src}.mp4`)} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
  </AbsoluteFill>
);

/** Everything that plays — frozen as one picture from the cut on. */
const Picture: React.FC = () => {
  const { t, fps } = useT();
  // whip pan: camera swings right toward the guest → Nova slides out left, guest slides in from the right, both motion-blurred
  const p = lin(t, CUT.whip, CUT.whip + WHIP);
  const ease = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
  const blur = Math.sin(p * Math.PI) * 26;
  const bFrom = Math.round(CUT.whip * fps);
  return (
    <AbsoluteFill style={{ backgroundColor: B.ink, overflow: "hidden" }}>
      {p < 1 ? (
        <AbsoluteFill style={{ translate: `${-ease * 1080}px 0`, filter: blur > 0.5 ? `blur(${blur}px)` : undefined }}>
          <Clip src="nova" t={t} t0={0} t1={CUT.b} zoom={[1.0, 1.08]} origin="50% 30%" />
        </AbsoluteFill>
      ) : null}
      {p > 0 ? (
        <AbsoluteFill style={{ translate: `${(1 - ease) * 1080}px 0`, filter: blur > 0.5 ? `blur(${blur}px)` : undefined }}>
          {/* guest clip starts with the whip so his first word lands right after the pan */}
          <Sequence from={bFrom} layout="none">
            <Clip src="guest" t={t} t0={CUT.whip} t1={CUT.freeze} zoom={[1.04, 1.1]} origin="50% 30%" />
          </Sequence>
        </AbsoluteFill>
      ) : null}
      <Grade />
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

export const ReelNet3: React.FC<{ mouth?: [number, number] }> = ({ mouth = [555, 680] }) => {
  const frame = useCurrentFrame();
  const { fps } = useT();
  const t = frame / fps;
  const freezeAt = Math.round(CUT.freeze * fps);
  return (
    <AbsoluteFill style={{ backgroundColor: B.ink }}>
      <Freeze frame={freezeAt} active={(f) => f >= freezeAt}>
        <Picture />
      </Freeze>
      <Spinner t={t} x={mouth[0]} y={mouth[1]} />
      <Outro t={t} />
      <Audio src={staticFile("reel-net3/voice.wav")} volume={0.85} />
      <Sequence from={Math.round((CUT.whip - 0.06) * fps)} durationInFrames={Math.round(0.6 * fps)}>
        <Audio src={staticFile("sfx/whip.mp3")} volume={0.22} />
      </Sequence>
      <Audio src={staticFile("sfx/music-bed.mp3")} volume={(f) => (f / fps < CUT.freeze ? interpolate(f / fps, [0, 0.4], [0.03, 0.05], clamp) : 0)} />
    </AbsoluteFill>
  );
};
