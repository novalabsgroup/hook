// Reel 6 — "bold" re-edit (5/11): same voice and the same 8 photoreal images as Reel06Cine, but a radically
// faster editing language — a cut on almost every phrase, giant full-screen words on switching colour blocks,
// zoom punches, shake, RGB glitch on «رخيص», a slot-machine price counter, whip cuts and a beat.
// Built to test whether Higgsfield's Virality Predictor reacts to a big change in pacing (A/B scored 43/26–27).
import React from "react";
import { AbsoluteFill, Easing, Img, Sequence, interpolate, random, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { B, amin, clamp } from "./brand";
import { Span, useAbs, useT } from "./kit";
import { FilmLook } from "./cine";

export const REEL06BOLD_SECONDS = 30.6;
const GOLD = `linear-gradient(135deg, #f6d985, ${B.gold} 60%, #b8860b)`;
const img = (n: string) => staticFile(`elements/cine/${n}.png`);
const ease = Easing.bezier(0.16, 1, 0.3, 1);

type Fx = "shake" | "glitch" | "whip" | "flash" | "strike";
type Seg = {
  at: number; to: number; bg?: string; image?: string; zoom?: [number, number]; focus?: string; dim?: number; imgFilter?: string;
  product?: string; productW?: number; productY?: number;
  text?: string; size?: number; color?: string; top?: number; sub?: string; subColor?: string; fx?: Fx[]; count?: [number, number];
};

const SEGS: Seg[] = [
  { at: 0, to: 0.8, bg: B.ink, text: "ليش؟", size: 320, color: B.gold, fx: ["flash"] },
  { at: 0.8, to: 1.8, image: "hero", zoom: [1.5, 1.35], dim: 0.35, count: [25, 150], size: 330, color: B.gold, sub: "دولار", fx: ["shake"] },
  { at: 1.8, to: 2.7, bg: "#3a3d40", product: "cheap-bottle", productW: 520, productY: 1250, text: "25$", size: 330, color: "#e6e6e6", top: 300, fx: ["whip"] },
  { at: 2.7, to: 4.15, bg: B.ink, text: "نفس الريحة", size: 190, color: B.white, top: 330, sub: "تقريباً", subColor: B.gold, fx: ["whip"] },
  { at: 4.15, to: 5.65, bg: B.maroon, text: "مو بالزجاجة", size: 190, color: B.white, fx: ["strike"] },
  { at: 5.65, to: 7.6, image: "hero", zoom: [1.0, 1.2], dim: 0.25, text: "حوالين الزجاجة", size: 150, color: B.gold, top: 260, fx: ["flash"] },
  { at: 7.6, to: 9.1, bg: GOLD, text: "1", size: 600, color: B.ink, top: 220, sub: "التغليف", subColor: B.ink, fx: ["shake"] },
  { at: 9.1, to: 10.55, bg: B.ink, product: "lux-box", productW: 980, productY: 1250, text: "العلبة الفخمة", size: 140, color: B.white, top: 330, fx: ["whip"] },
  { at: 10.55, to: 12.08, bg: B.maroon, text: "أنا غالي", size: 260, color: B.gold, fx: ["shake", "flash"] },
  { at: 12.08, to: 13.42, bg: GOLD, text: "2", size: 600, color: B.ink, top: 220, sub: "الهوية", subColor: B.ink, fx: ["shake"] },
  { at: 13.42, to: 14.08, image: "identity-flatlay", zoom: [1.9, 1.8], focus: "30% 25%", dim: 0.35, text: "اسم", size: 300, color: B.white },
  { at: 14.08, to: 14.62, image: "identity-flatlay", zoom: [1.9, 1.8], focus: "50% 45%", dim: 0.35, text: "لوغو", size: 300, color: B.white },
  { at: 14.62, to: 15.8, image: "identity-flatlay", zoom: [1.9, 1.75], focus: "70% 20%", dim: 0.35, text: "ألوان", size: 300, color: B.white },
  { at: 15.8, to: 17.3, bg: B.ink, text: "ثقة", size: 420, color: B.gold, sub: "من أول نظرة", subColor: B.white, fx: ["flash"] },
  { at: 17.3, to: 18.65, bg: GOLD, text: "3", size: 600, color: B.ink, top: 220, fx: ["shake"] },
  { at: 18.65, to: 19.4, bg: B.crimson, text: "الأهم", size: 300, color: B.white, fx: ["shake"] },
  { at: 19.4, to: 20.28, image: "studio", zoom: [1.35, 1.15], dim: 0.2, text: "التصوير", size: 210, color: B.white, top: 1180, fx: ["flash"] },
  { at: 20.28, to: 22.3, image: "eye", zoom: [1.2, 2.0], dim: 0.1, text: "بعيونها", size: 220, color: B.white, top: 260 },
  { at: 22.3, to: 24.12, image: "shelf", zoom: [1.1, 1.25], dim: 0.35, imgFilter: "saturate(0.4)", text: "منتج منيح", size: 190, color: B.white, top: 330 },
  { at: 24.12, to: 25.15, image: "shelf", zoom: [1.4, 1.5], dim: 0.4, imgFilter: "saturate(0.2) contrast(1.2)", text: "شكله رخيص", size: 170, color: "#ff5a6a", fx: ["glitch", "shake"] },
  { at: 25.15, to: 26.62, bg: B.crimson, text: "بيع رخيص", size: 190, color: B.white, sub: "رح تضل تبيعه", subColor: "rgba(255,255,255,0.75)", fx: ["shake", "glitch"] },
];

const Counter: React.FC<{ from: number; to: number; at: number; size: number; color: string }> = ({ from, to, at, size, color }) => {
  const { t } = useAbs();
  const p = interpolate(t, [at, at + 0.55], [0, 1], { ...clamp, easing: ease });
  const n = Math.round(from + (to - from) * p);
  const blur = (1 - p) * 6;
  return <div style={{ fontFamily: amin, fontSize: size, color, lineHeight: 1, filter: `blur(${blur}px)`, direction: "ltr", textShadow: "0 18px 60px rgba(0,0,0,0.6)" }}>{n}$</div>;
};

const SegView: React.FC<{ s: Seg }> = ({ s }) => {
  const { t, frame } = useAbs();
  const local = t - s.at;
  const punch = interpolate(local, [0, 0.22], [1.16, 1], { ...clamp, easing: ease });
  const whip = s.fx?.includes("whip") ? interpolate(local, [0, 0.18], [700, 0], { ...clamp, easing: ease }) : 0;
  const shakeOn = s.fx?.includes("shake") && local < 0.35;
  const sx = shakeOn ? (random(`x${frame}`) - 0.5) * 34 : 0;
  const sy = shakeOn ? (random(`y${frame}`) - 0.5) * 34 : 0;
  const glitch = s.fx?.includes("glitch") && (local < 0.3 || Math.floor(frame / 3) % 5 === 0);
  const z = s.zoom ? interpolate(t, [s.at, s.to], s.zoom) : 1;
  const textIn = interpolate(local, [0.02, 0.2], [0, 1], { ...clamp, easing: ease });
  const strike = s.fx?.includes("strike") ? interpolate(local, [0.75, 1.0], [0, 1], { ...clamp, easing: ease }) : 0;
  const top = s.top ?? 700 - (s.size ?? 200) * 0.3;
  const text = (dx = 0, color = s.color, opacity = 1) => (
    <div style={{ position: "absolute", top, left: 40, right: 40, textAlign: "center", translate: `${dx}px 0px`, opacity }}>
      {s.count ? <div style={{ display: "flex", justifyContent: "center" }}><Counter from={s.count[0]} to={s.count[1]} at={s.at + 0.05} size={s.size ?? 300} color={color ?? B.gold} /></div> : (
        <div style={{ fontFamily: amin, fontSize: s.size, lineHeight: 1.05, color, whiteSpace: "nowrap", scale: String(0.85 + textIn * 0.15), opacity: textIn, textShadow: "0 18px 60px rgba(0,0,0,0.55)", position: "relative", display: "inline-block" }}>
          {s.text}
          {s.fx?.includes("strike") ? <div style={{ position: "absolute", left: 0, top: "50%", height: (s.size ?? 200) * 0.09, width: `${strike * 100}%`, background: B.gold, rotate: "-4deg", borderRadius: 8 }} /> : null}
        </div>
      )}
      {s.sub ? <div style={{ fontFamily: amin, fontSize: Math.min(130, (s.size ?? 200) * 0.42), color: s.subColor ?? B.white, marginTop: 10, opacity: interpolate(local, [0.15, 0.35], [0, 1], clamp) }}>{s.sub}</div> : null}
    </div>
  );
  return (
    <AbsoluteFill style={{ background: s.bg ?? B.ink, translate: `${whip + sx}px ${sy}px`, scale: String(punch), overflow: "hidden" }}>
      {s.image ? (
        <>
          <Img src={img(s.image)} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", objectPosition: s.focus ?? "50% 50%", scale: String(z), filter: s.imgFilter }} />
          <AbsoluteFill style={{ background: `rgba(7,9,13,${s.dim ?? 0.3})` }} />
        </>
      ) : null}
      {s.product ? (
        <Img src={img(s.product)} style={{ position: "absolute", width: s.productW, left: 540 - (s.productW ?? 600) / 2, top: (s.productY ?? 1200) - (s.productW ?? 600) * 0.6, translate: `0px ${(1 - textIn) * 120}px`, filter: "drop-shadow(0 50px 50px rgba(0,0,0,0.6))" }} />
      ) : null}
      {glitch ? (
        <>
          {text(-14, "rgba(255,0,60,0.85)", 0.8)}
          {text(14, "rgba(0,220,255,0.75)", 0.8)}
        </>
      ) : null}
      {text()}
    </AbsoluteFill>
  );
};

const FlashFx: React.FC = () => {
  const { t } = useT();
  const f = SEGS.filter((s) => s.fx?.includes("flash")).map((s) => interpolate(t, [s.at, s.at + 0.03, s.at + 0.25], [0, 0.85, 0], clamp));
  const o = Math.max(0, ...f);
  return o > 0 ? <AbsoluteFill style={{ background: "#fff6e0", opacity: o }} /> : null;
};

const EndCard: React.FC = () => {
  const { t } = useAbs();
  const at = 26.62;
  const a = interpolate(t, [at, at + 0.25], [0, 1], { ...clamp, easing: ease });
  const b = interpolate(t, [27.5, 27.75], [0, 1], { ...clamp, easing: ease });
  const c = interpolate(t, [28.7, 28.95], [0, 1], { ...clamp, easing: ease });
  const pulse = t > 29 ? 1 + Math.max(0, Math.sin((t - 29) * 6)) * 0.05 : 1;
  return (
    <AbsoluteFill style={{ background: GOLD }}>
      <div style={{ position: "absolute", top: 230, width: "100%", textAlign: "center", fontFamily: amin, fontSize: 40, letterSpacing: 14, color: B.ink, direction: "ltr", opacity: a }}>NOVA LABS</div>
      <div style={{ position: "absolute", top: 420, width: "100%", textAlign: "center", fontFamily: amin, fontSize: 170, color: B.ink, opacity: b, scale: String(0.8 + b * 0.2) }}>كيف تبيع</div>
      <div style={{ position: "absolute", top: 620, width: "100%", textAlign: "center", fontFamily: amin, fontSize: 340, color: B.maroon, opacity: c, scale: String(0.7 + c * 0.3) }}>أغلى</div>
      <div style={{ position: "absolute", top: 1180, width: "100%", display: "flex", justifyContent: "center", opacity: a, scale: String(pulse) }}>
        <div style={{ fontFamily: amin, fontSize: 120, color: B.gold, background: B.ink, padding: "0 120px 26px", borderRadius: 999, boxShadow: "0 24px 70px rgba(0,0,0,0.35)" }}>تابعني</div>
      </div>
      <div style={{ position: "absolute", top: 1430, width: "100%", textAlign: "center", fontFamily: amin, fontSize: 56, color: B.ink, direction: "ltr", opacity: a }}>@salahhammal1</div>
    </AbsoluteFill>
  );
};

export const Reel06Bold: React.FC = () => {
  const { fps } = useT();
  const s = (sec: number) => Math.round(sec * fps);
  const sfx = (name: string) => staticFile(`sfx/${name}.mp3`);
  return (
    <AbsoluteFill style={{ backgroundColor: B.ink }}>
      {SEGS.map((seg) => (
        <Span key={seg.at} from={seg.at} to={seg.to} name={seg.text ?? seg.image ?? "seg"}><SegView s={seg} /></Span>
      ))}
      <Span from={26.62} to={REEL06BOLD_SECONDS} name="End card"><EndCard /></Span>
      <FlashFx />
      <FilmLook />

      <Audio src={staticFile("reel-06/voice-v3.wav")} />
      <Audio src={sfx("beat-bold")} loop
        volume={(f) => interpolate(f / fps, [0, 0.15, 26.4, 26.7, REEL06BOLD_SECONDS - 0.8, REEL06BOLD_SECONDS], [0.16, 0.16, 0.16, 0.24, 0.24, 0], clamp)} />
      {SEGS.slice(1).map((seg) => (
        <Sequence key={seg.at} from={s(Math.max(0, seg.at - 0.12))} name={`cut ${seg.at}`}>
          <Audio src={sfx(seg.fx?.includes("shake") ? "boom" : "swipe")} volume={seg.fx?.includes("shake") ? 0.35 : 0.3} />
        </Sequence>
      ))}
      <Sequence from={0} name="open boom"><Audio src={sfx("boom")} volume={0.45} /></Sequence>
      <Sequence from={s(0.85)} name="counter"><Audio src={sfx("cashing")} volume={0.35} /></Sequence>
      <Sequence from={s(24.15)} name="glitch"><Audio src={sfx("glitch")} volume={0.3} /></Sequence>
      <Sequence from={s(26.62)} name="end"><Audio src={sfx("boom")} volume={0.4} /></Sequence>
    </AbsoluteFill>
  );
};
