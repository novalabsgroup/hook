// Reel 6 — perfume, phase 2 (Sat 7/11): Salah's own voice (method A) + the new cinematic kit (./cine).
// Photoreal elements: public/elements/cine/*.png (Higgsfield gpt_image_2_5, 8 × 1.5 credits, 5/11).
// 150$ / 25$ is a hypothetical comparison for the viewer, not client data.
// Timings: src/reel06c-words.json (Scribe on audio/reel-06/final-v3.wav). Scene cuts sit in the pauses.
import React from "react";
import { AbsoluteFill, Sequence, interpolate, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { B, amin, clamp } from "./brand";
import { Span, Word, useAbs, useT } from "./kit";
import { Brandmark, Chapter, Chip, CineBackground, CineCaptions, FilmLook, Flash, GoldProgress, Kinetic, LightSweep, Product, Shot } from "./cine";
import words from "./reel06c-words.json";

const CUT = { s2: 2.6, s3: 4.1, s4: 7.6, s5: 12.06, s6: 17.28, s7: 22.27, s8: 26.6, end: 31 };
export const REEL06CINE_SECONDS = CUT.end;

// ---------- 1: «ليش هالعطر بـ150 دولار… وهاد بـ25؟» ----------
const Scene1: React.FC = () => {
  const { t } = useAbs();
  const push = interpolate(t, [0, 2.6], [1, 1.06], clamp);
  return (
    <AbsoluteFill style={{ scale: String(push) }}>
      <div style={{ position: "absolute", left: 0, width: 540, top: 0, bottom: 0, background: "radial-gradient(ellipse at 50% 45%, rgba(216,165,40,0.28), transparent 60%)" }} />
      <div style={{ position: "absolute", right: 0, width: 540, top: 0, bottom: 0, background: "radial-gradient(ellipse at 50% 45%, rgba(170,190,210,0.12), transparent 60%)" }} />
      <div style={{ position: "absolute", left: 539, width: 2, top: 380, height: 1000, background: "linear-gradient(180deg, transparent, rgba(255,255,255,0.25), transparent)" }} />
      <Product src="lux-bottle" at={0.05} x={290} y={1000} w={430} />
      <Product src="cheap-bottle" at={1.75} x={800} y={1020} w={360} glow="rgba(160,180,200,0.15)" imgStyle={{ filter: "saturate(0.6) brightness(0.9)" }} />
      <Chip text="150$" at={0.8} x={290} y={470} gold size={96} />
      <Chip text="25$" at={2.08} x={800} y={470} size={96} />
    </AbsoluteFill>
  );
};

// ---------- 1B: stronger hook (5/11) — Virality Predictor gave version A a hook score of 27/100 with the peak at
// 8 s: open on the hero light, both bottles already in place, the question on screen from frame 0, faster push.
const Scene1B: React.FC = () => {
  const { t } = useAbs();
  const push = interpolate(t, [0, 2.6], [1, 1.12], clamp);
  return (
    <AbsoluteFill style={{ scale: String(push) }}>
      <Shot src="hero" at={-0.5} until={2.6} zoom={[1.15, 1.25]} dim={0.35} filter="blur(18px) brightness(0.85)" />
      <div style={{ position: "absolute", left: 539, width: 2, top: 560, height: 900, background: "linear-gradient(180deg, transparent, rgba(255,255,255,0.3), transparent)" }} />
      <Product src="lux-bottle" at={-0.6} x={290} y={1080} w={430} />
      <Product src="cheap-bottle" at={-0.6} x={800} y={1100} w={360} glow="rgba(160,180,200,0.15)" imgStyle={{ filter: "saturate(0.6) brightness(0.9)" }} />
      <Kinetic text="150$ ولا 25$؟" at={0} top={250} size={128} />
      <Chip text="150$" at={0.8} x={290} y={590} gold size={88} />
      <Chip text="25$" at={2.08} x={800} y={590} size={88} />
    </AbsoluteFill>
  );
};

// ---------- 2: «نفس الريحة تقريباً» ----------
const Scene2: React.FC = () => {
  const { t } = useAbs();
  const mist = interpolate(t, [2.8, 3.9], [0, 1], clamp);
  return (
    <>
      <Product src="lux-bottle" at={2.6} x={330} y={1080} w={360} from="left" />
      <Product src="cheap-bottle" at={2.6} x={750} y={1090} w={310} from="right" glow="rgba(160,180,200,0.15)" imgStyle={{ filter: "saturate(0.6) brightness(0.9)" }} />
      <div style={{ position: "absolute", left: 340, top: 640, width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,235,200,0.35), transparent 65%)", opacity: mist, scale: String(0.6 + mist * 0.6), filter: "blur(20px)" }} />
      <Kinetic text="نفس الريحة" at={2.84} top={330} size={150} />
      <Kinetic text="تقريباً" at={3.46} top={520} size={90} color={B.gold} />
    </>
  );
};

// ---------- 3: «الفرق مو بالزجاجة… الفرق باللي حوالين الزجاجة» ----------
const Scene3: React.FC = () => {
  const { t } = useAbs();
  const ring = interpolate(t, [6.3, 7.3], [0, 1], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 3) });
  return (
    <>
      <Shot src="hero" at={4.1} until={7.6} zoom={[1.18, 1.05]} dim={0.1} />
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ position: "absolute", left: 540, top: 1000, width: 420 + i * 200, height: 420 + i * 200, translate: "-50% -50%", borderRadius: "50%",
          border: `3px solid rgba(216,165,40,${0.7 - i * 0.2})`, boxShadow: "0 0 40px rgba(216,165,40,0.35)", opacity: Math.max(0, ring * 1.3 - i * 0.25), scale: String(0.7 + ring * 0.3) }} />
      ))}
      <Kinetic text="مو بالزجاجة" at={4.26} top={300} size={130} strike={5.5} out={6.2} />
      <Kinetic text="حوالين الزجاجة" at={6.4} top={300} size={130} color={B.gold} underline />
    </>
  );
};

// ---------- 4: «أول شي: التغليف. العلبة الفخمة بتقلك أنا غالي قبل ما تفتحها» ----------
const Scene4: React.FC = () => (
  <>
    <Chapter n="01" title="التغليف" at={7.74} />
    <Product src="lux-box" at={9.1} x={540} y={1180} w={760} glow="rgba(216,165,40,0.4)" />
    <Kinetic text="أنا غالي" at={10.62} top={620} size={140} color={B.gold} />
  </>
);

// ---------- 5: «تاني شي: الهوية. اسم، لوغو وألوان… بتعطيك ثقة من أول نظرة» ----------
const Scene5: React.FC = () => {
  const items: [string, number][] = [["اسم", 13.48], ["لوغو", 14.14], ["ألوان", 14.68]];
  return (
    <>
      <Shot src="identity-flatlay" at={12.06} until={17.28} zoom={[1.25, 1.08]} panY={[-40, 30]} dim={0.3} />
      <Chapter n="02" title="الهوية" at={12.16} />
      {items.map(([w, at], i) => (
        <Kinetic key={w} text={w} at={at} top={660 + i * 150} size={110} color={B.white} />
      ))}
      <Kinetic text="ثقة" at={15.88} top={1150} size={190} color={B.gold} underline />
    </>
  );
};

// ---------- 6: «وتالت شي، وهو الأهم: التصوير. الناس بتشتري بعيونها قبل ما تشم» ----------
const Scene6: React.FC = () => (
  <>
    <Shot src="studio" at={17.28} until={20.3} zoom={[1.05, 1.22]} dim={0.2} />
    <Shot src="eye" at={20.25} until={22.27} zoom={[1.1, 1.45]} dim={0.05} fade={0.3} />
    <Chapter n="03" title="التصوير" at={17.36} />
    <Kinetic text="الأهم" at={18.7} top={640} size={150} color={B.gold} out={20.1} />
    <Kinetic text="بعيونها" at={21.08} top={330} size={170} />
  </>
);

// ---------- 7: «يعني إذا منتجك منيح بس شكله رخيص… راح تضل تبيعه رخيص» ----------
const Scene7: React.FC = () => (
  <>
    <Shot src="shelf" at={22.27} until={26.6} zoom={[1.05, 1.15]} dim={0.4} filter="saturate(0.35) brightness(0.8)" />
    <Kinetic text="منتج منيح" at={23.08} top={430} size={130} />
    <Kinetic text="شكله رخيص" at={24.34} top={620} size={130} color="#bdbdbd" strike={24.8} />
    <Kinetic text="= بيع رخيص" at={25.64} top={880} size={150} color="#ff5a6a" />
  </>
);

// ---------- 8: end card «تابعني، وبفرجيك كيف تبيع أغلى» ----------
const Scene8: React.FC = () => {
  const { t } = useAbs();
  const pulse = t > 27 ? 1 + Math.max(0, Math.sin((t - 27) * 6)) * 0.04 : 1;
  const inn = interpolate(t, [26.74, 27.1], [0, 1], clamp);
  return (
    <>
      <Shot src="hero" at={26.6} until={31} zoom={[1.0, 1.08]} dim={0.45} />
      <Kinetic text="كيف تبيع" at={27.5} top={560} size={120} />
      <Kinetic text="أغلى" at={28.7} top={720} size={230} color={B.gold} underline />
      <div style={{ position: "absolute", top: 1180, width: "100%", display: "flex", justifyContent: "center", opacity: inn, translate: `0px ${(1 - inn) * 40}px` }}>
        <div style={{ fontFamily: amin, fontSize: 104, color: B.ink, background: `linear-gradient(135deg, #f3d27a, ${B.gold})`, padding: "0 110px 24px", borderRadius: 999, scale: String(pulse), boxShadow: "0 20px 70px rgba(216,165,40,0.45)" }}>تابعني</div>
      </div>
      <div style={{ position: "absolute", top: 1420, width: "100%", textAlign: "center", fontFamily: amin, fontSize: 52, color: "rgba(255,255,255,0.85)", opacity: inn, direction: "ltr" }}>@salahhammal1</div>
    </>
  );
};

export const Reel06Cine: React.FC<{ hook?: "a" | "b" }> = ({ hook = "a" }) => {
  const { fps } = useT();
  const s = (sec: number) => Math.round(sec * fps);
  const sfx = (name: string) => staticFile(`sfx/${name}.mp3`);
  const cuts = [CUT.s2, CUT.s3, CUT.s4, CUT.s5, CUT.s6, CUT.s7, CUT.s8];
  return (
    <AbsoluteFill style={{ backgroundColor: B.ink }}>
      <CineBackground />

      <Span from={0} to={CUT.s2} name="1 Price gap">{hook === "b" ? <Scene1B /> : <Scene1 />}</Span>
      <Span from={CUT.s2} to={CUT.s3} name="2 Same scent"><Scene2 /></Span>
      <Span from={CUT.s3} to={CUT.s4} name="3 Around the bottle"><Scene3 /></Span>
      <Span from={CUT.s4} to={CUT.s5} name="4 Packaging"><Scene4 /></Span>
      <Span from={CUT.s5} to={CUT.s6} name="5 Identity"><Scene5 /></Span>
      <Span from={CUT.s6} to={CUT.s7} name="6 Photography"><Scene6 /></Span>
      <Span from={CUT.s7} to={CUT.s8} name="7 Cheap look"><Scene7 /></Span>
      <Span from={CUT.s8} to={CUT.end} name="8 End card"><Scene8 /></Span>

      <CineCaptions words={words as Word[]} until={CUT.s8} />
      {cuts.map((c) => <LightSweep key={c} at={c} />)}
      <Flash at={19.44} />
      <FilmLook />
      <Brandmark />
      <GoldProgress end={CUT.end} />

      {/* ---------- audio ---------- */}
      <Audio src={staticFile("reel-06/voice-v3.wav")} />
      <Audio src={sfx("music-bed")} loop
        volume={(f) => interpolate(f / fps, [0, 0.6, CUT.s8, CUT.s8 + 0.6, CUT.end - 0.8, CUT.end], [0, 0.07, 0.07, 0.15, 0.15, 0], clamp)} />
      <Sequence from={s(0.8)} name="sfx 150"><Audio src={sfx("cashing")} volume={0.3} /></Sequence>
      <Sequence from={s(2.08)} name="sfx 25"><Audio src={sfx("pop")} volume={0.3} /></Sequence>
      {cuts.map((c) => <Sequence key={c} from={s(c - 0.25)} name={`sfx sweep ${c}`}><Audio src={sfx("whoosh")} volume={0.38} /></Sequence>)}
      <Sequence from={s(5.5)} name="sfx strike"><Audio src={sfx("glitch")} volume={0.2} /></Sequence>
      <Sequence from={s(7.74)} name="sfx ch1"><Audio src={sfx("impact")} volume={0.3} /></Sequence>
      <Sequence from={s(12.16)} name="sfx ch2"><Audio src={sfx("impact")} volume={0.3} /></Sequence>
      <Sequence from={s(17.36)} name="sfx ch3"><Audio src={sfx("impact")} volume={0.3} /></Sequence>
      <Sequence from={s(19.44)} name="sfx flash"><Audio src={sfx("tick")} volume={0.5} /></Sequence>
      <Sequence from={s(24.8)} name="sfx cheap"><Audio src={sfx("glitch")} volume={0.22} /></Sequence>
      <Sequence from={s(25.64)} name="sfx verdict"><Audio src={sfx("impact")} volume={0.4} /></Sequence>
      <Sequence from={s(26.74)} name="sfx follow"><Audio src={sfx("pop")} volume={0.5} /></Sequence>
    </AbsoluteFill>
  );
};
