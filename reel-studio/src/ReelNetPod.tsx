// Reel «مليون دولار ولا النت؟» — REAL podcast version v2 (27/11).
// Salah on v1 (Intone, backup out/ReelNetPod.intone.tsx.bak): «صوتي سيئ وكأنه مو صوتي… الكاميرا عليّ لحد ما خلّص، بعدين عالتاني».
// v2 pipeline (keeps OUR exact voice, 1080p):
//   start frames gpt_image_2_6 from Salah's 5 photos + studio (brand/elements/net/salah-a.png, guest-cu.png)
//   → Kling 3.0 Pro silent shots (6 s Salah, 3 s guest) → Sync Lipsync 3 on our own lines
//   → this edit plays OUR voice.wav; the clips are picture only, so the voice is untouched.
// Shot 1 = Salah, one continuous close-up for his whole question. Shot 2 = guest, hard cut, «سهلة! ينقطع النـ…»
// → freeze on the last synced frame, buffering spinner on his mouth, dim → handle → loop.
import React from "react";
import { AbsoluteFill, Freeze, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { B, clamp } from "./brand";
import { Word, useT } from "./kit";
import { SHADOW } from "./novapro";
import { FONTS } from "./novafonts";
import words from "./reelnet-words.json";

const W = words as Word[];
// voice.wav: Salah 0.15–5.15, guest 5.37–6.706 (cut inside «النت»). Synced clips: s-salah = voice 0–5.25,
// s-guest-b = 1.2 s of silence + voice 5.30–6.71 → its 1.2 s mark = voice 5.30.
export const POD = { cut: 5.3, guestTrim: 1.2, freeze: 6.706, out: 8.85, end: 10.306, mouth: [532, 772] as [number, number] };
export const REELNETPOD_SECONDS = POD.end;
const F = FONTS.alexandria;
const lin = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], clamp);

const Captions: React.FC<{ t: number }> = ({ t }) => {
  const pages: Word[][] = [];
  let cur: Word[] = [];
  W.forEach((w, i) => {
    cur.push(w);
    const next = W[i + 1];
    if (cur.length >= 3 || !next || /[.؟?!،…]$/.test(w.text) || next.start - w.end > 0.35) { pages.push(cur); cur = []; }
  });
  const page = pages.find((p, i) => t < Math.min(pages[i + 1] ? pages[i + 1][0].start - 0.05 : 99, p[p.length - 1].end + 0.2 + (i === pages.length - 1 ? 99 : 0)) && (i === 0 || t >= p[0].start - 0.05));
  if (!page) return null;
  return (
    <div style={{ position: "absolute", top: 1330, left: 60, right: 60, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0 22px", direction: "rtl", fontFamily: F.family, fontWeight: 900, fontSize: 84 * F.scale, lineHeight: 1.25 }}>
      {page.map((w, i) => {
        const on = i === 0 || t >= w.start - 0.03;
        const active = t >= w.start - 0.03 && t < w.end + 0.08;
        return <span key={i} style={{ color: active ? B.gold : B.white, opacity: on ? 1 : 0.4, textShadow: `${SHADOW}, 0 0 4px rgba(0,0,0,0.9)` }}>{w.text.replace(/[.،,!؟?«»…]/g, "")}</span>;
      })}
    </div>
  );
};

/** one locked-off podcast camera per person; a very slow push keeps it alive */
const Shot: React.FC<{ src: string; at: number; until: number; trim?: number; push?: number }> = ({ src, at, until, trim = 0, push = 0.03 }) => {
  const { t } = useT();
  const p = lin(t, at, until);
  return (
    <Sequence from={Math.round(at * 30)} durationInFrames={Math.round((until - at) * 30)} layout="none">
      <AbsoluteFill style={{ overflow: "hidden" }}>
        <OffthreadVideo src={staticFile(`reel-net/${src}.mp4`)} muted trimBefore={Math.round(trim * 30)}
          style={{ width: "100%", height: "100%", objectFit: "cover", scale: String(1.02 + push * p), transformOrigin: "50% 30%" }} />
      </AbsoluteFill>
    </Sequence>
  );
};

const Picture: React.FC = () => {
  const { t } = useT();
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Shot src="s-salah" at={0} until={POD.cut} />
      <Shot src="s-guest-b" at={POD.cut} until={POD.freeze + 0.1} trim={POD.guestTrim} push={0.02} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 58%, rgba(0,0,0,0.5) 80%, rgba(0,0,0,0.7) 100%)" }} />
      <Captions t={t} />
    </AbsoluteFill>
  );
};

const Spinner: React.FC<{ t: number }> = ({ t }) => {
  const r = 64;
  const o = lin(t, POD.freeze + 0.35, POD.freeze + 0.5) * (1 - lin(t, POD.out, POD.out + 0.3));
  if (o <= 0) return null;
  const [x, y] = POD.mouth;
  return (
    <svg width={180} height={180} viewBox="0 0 180 180" style={{ position: "absolute", left: x - 90, top: y - 90, opacity: o, rotate: `${(t * 400) % 360}deg`, filter: "drop-shadow(0 0 6px rgba(0,0,0,0.6))" }}>
      <circle cx={90} cy={90} r={r} fill="none" stroke="rgba(255,255,255,0.95)" strokeWidth={11} strokeLinecap="round" strokeDasharray={`${2 * Math.PI * r * 0.72} ${2 * Math.PI * r}`} />
    </svg>
  );
};

const Outro: React.FC<{ t: number }> = ({ t }) => {
  const o = lin(t, POD.out, POD.out + 0.45);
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

export const ReelNetPod: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useT();
  const t = frame / fps;
  const freezeAt = Math.round(POD.freeze * fps);
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Freeze frame={freezeAt} active={(f) => f >= freezeAt}>
        <Picture />
      </Freeze>
      <Spinner t={t} />
      <Outro t={t} />
      <Audio src={staticFile("reel-net/voice.wav")} volume={0.8} />
    </AbsoluteFill>
  );
};
