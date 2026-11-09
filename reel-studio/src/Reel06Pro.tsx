// Reel 6 in the fixed «Nova Pro» style (7/11): AI hook clip (Higgsfield, 5 s) + photoreal element images,
// Salah's own voice (method A). Style rules live in ./novapro. 150$ / 25$ is a hypothetical comparison.
// Hook clip: public/reel-06/hook.mp4 (falls back to the hero still with a push until it exists).
import React from "react";
import { AbsoluteFill, Sequence, interpolate, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { B, clamp } from "./brand";
import { Span, Word, useAbs, useT } from "./kit";
import { FilmLook, LightSweep, Product, Shot } from "./cine";
import { Captions, Chapter, EndCard, Grade, Progress, Title, VideoShot, Wordmark } from "./novapro";
import words from "./reel06c-words.json";

const CUT = { s2: 2.6, s3: 4.1, s4: 7.6, s5: 12.06, s6: 17.28, s7: 22.27, s8: 26.6, end: 31 };
export const REEL06PRO_SECONDS = CUT.end;

// ---------- 1 HOOK (0–2.6): the AI clip, question on screen from frame 0 ----------
const Scene1: React.FC<{ hook: boolean }> = ({ hook }) => (
  <>
    {hook ? <VideoShot src="reel-06/hook.mp4" at={0} until={CUT.s2 + 0.2} zoom={[1.2, 1.28]} /> : <Shot src="hero" at={-0.5} until={CUT.s2} zoom={[1.05, 1.22]} dim={0.05} />}
    <Title text="150$" at={0.8} top={300} size={170} gold out={1.75} />
    <Title text="ولا 25$؟" at={1.8} top={300} size={170} out={2.45} />
  </>
);

// ---------- 2 (2.6–4.1): «نفس الريحة تقريباً» ----------
const Scene2: React.FC = () => {
  const { t } = useAbs();
  const mist = interpolate(t, [2.8, 3.9], [0, 1], clamp);
  return (
    <>
      <Product src="lux-bottle" at={2.6} x={320} y={1120} w={380} from="left" />
      <Product src="cheap-bottle" at={2.6} x={760} y={1130} w={330} from="right" glow="rgba(170,190,210,0.12)" imgStyle={{ filter: "saturate(0.55) brightness(0.88)" }} />
      <div style={{ position: "absolute", left: 340, top: 700, width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,235,200,0.32), transparent 65%)", opacity: mist, scale: String(0.6 + mist * 0.6), filter: "blur(22px)" }} />
      <Title text="نفس الريحة" at={2.84} top={300} size={140} />
      <Title text="تقريباً" at={3.46} top={480} size={90} gold />
    </>
  );
};

const HookTail: React.FC = () => {
  const { t } = useAbs();
  return t < 6.6 ? <VideoShot src="reel-06/hook.mp4" at={4.1} until={6.5} zoom={[1.26, 1.32]} startFrom={Math.round(2.6 * 30)} /> : null;
};

// ---------- 3 (4.1–7.6): «الفرق مو بالزجاجة… باللي حوالين الزجاجة» ----------
const Scene3: React.FC = () => {
  const { t } = useAbs();
  const ring = interpolate(t, [6.3, 7.3], [0, 1], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 3) });
  return (
    <>
      <Shot src="hero" at={4.1} until={7.6} zoom={[1.2, 1.05]} dim={0.05} />
      {/* the rest of the AI hook clip (2.6–5 s) continues the same shot, then the still takes over */}
      <HookTail />
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ position: "absolute", left: 540, top: 1010, width: 430 + i * 190, height: 430 + i * 190, translate: "-50% -50%", borderRadius: "50%",
          border: `2px solid rgba(216,165,40,${0.75 - i * 0.2})`, boxShadow: "0 0 40px rgba(216,165,40,0.35)", opacity: Math.max(0, ring * 1.3 - i * 0.25), scale: String(0.7 + ring * 0.3) }} />
      ))}
      <Title text="مو بالزجاجة" at={4.26} top={300} size={124} strike={5.5} out={6.2} dim />
      <Title text="باللي حواليها" at={6.4} top={300} size={130} gold />
    </>
  );
};

// ---------- 4 (7.6–12.06): packaging ----------
const Scene4: React.FC = () => (
  <>
    <Chapter n="01" title="التغليف" at={7.74} />
    <Product src="lux-box" at={9.1} x={540} y={1330} w={760} glow="rgba(216,165,40,0.4)" />
    <Title text="أنا غالي" at={10.62} top={560} size={130} gold />
  </>
);

// ---------- 5 (12.06–17.28): identity ----------
const Scene5: React.FC = () => {
  const items: [string, number][] = [["اسم", 13.48], ["لوغو", 14.14], ["ألوان", 14.68]];
  return (
    <>
      <Shot src="identity-flatlay" at={12.06} until={17.28} zoom={[1.25, 1.08]} panY={[-40, 30]} dim={0.3} />
      <Chapter n="02" title="الهوية" at={12.16} />
      {items.map(([w, at], i) => <Title key={w} text={w} at={at} top={680 + i * 150} size={104} />)}
      <Title text="ثقة" at={15.88} top={1160} size={190} gold />
    </>
  );
};

// ---------- 6 (17.28–22.27): photography ----------
const Scene6: React.FC = () => (
  <>
    <Shot src="studio" at={17.28} until={20.3} zoom={[1.05, 1.22]} dim={0.2} />
    <Shot src="eye" at={20.25} until={22.27} zoom={[1.1, 1.45]} dim={0.05} fade={0.3} />
    <Chapter n="03" title="التصوير" at={17.36} />
    <Title text="الأهم" at={18.7} top={660} size={150} gold out={20.1} />
    <Title text="بعيونها" at={21.08} top={300} size={170} />
  </>
);

// ---------- 7 (22.27–26.6): cheap look ----------
const Scene7: React.FC = () => (
  <>
    <Shot src="shelf" at={22.27} until={26.6} zoom={[1.05, 1.15]} dim={0.4} filter="saturate(0.35) brightness(0.8)" />
    <Title text="منتج منيح" at={23.08} top={430} size={128} />
    <Title text="شكله رخيص" at={24.34} top={620} size={128} strike={24.8} dim />
    <Title text="بتبيعه رخيص" at={25.64} top={860} size={140} gold />
  </>
);

// ---------- 8 (26.6–31): end card — text only, no button box ----------
const Scene8: React.FC = () => (
  <>
    <Shot src="hero" at={26.6} until={31} zoom={[1.0, 1.08]} dim={0.5} />
    <EndCard at={26.74} line1="وبفرجيك كيف تبيع" line1At={27.5} line2="أغلى" line2At={28.7} line2Size={220} />
  </>
);

export const Reel06Pro: React.FC<{ hook?: boolean }> = ({ hook = false }) => {
  const { fps } = useT();
  const s = (sec: number) => Math.round(sec * fps);
  const sfx = (name: string) => staticFile(`sfx/${name}.mp3`);
  const cuts = [CUT.s2, CUT.s3, CUT.s4, CUT.s5, CUT.s6, CUT.s7, CUT.s8];
  return (
    <AbsoluteFill style={{ backgroundColor: B.ink }}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, rgba(91,24,23,0.35), transparent 60%), linear-gradient(180deg, #121620, #07090d)" }} />

      <Span from={0} to={CUT.s2} name="1 Hook"><Scene1 hook={hook} /></Span>
      <Span from={CUT.s2} to={CUT.s3} name="2 Same scent"><Scene2 /></Span>
      <Span from={CUT.s3} to={CUT.s4} name="3 Around the bottle"><Scene3 /></Span>
      <Span from={CUT.s4} to={CUT.s5} name="4 Packaging"><Scene4 /></Span>
      <Span from={CUT.s5} to={CUT.s6} name="5 Identity"><Scene5 /></Span>
      <Span from={CUT.s6} to={CUT.s7} name="6 Photography"><Scene6 /></Span>
      <Span from={CUT.s7} to={CUT.s8} name="7 Cheap look"><Scene7 /></Span>
      <Span from={CUT.s8} to={CUT.end} name="8 End card"><Scene8 /></Span>

      <Grade />
      <Captions words={words as Word[]} until={CUT.s8} />
      {cuts.map((c) => <LightSweep key={c} at={c} />)}
      <FilmLook />
      <Wordmark />
      <Progress end={CUT.end} />

      {/* ---------- audio ---------- */}
      <Audio src={staticFile("reel-06/voice-v3.wav")} />
      <Audio src={sfx("music-bed")} loop
        volume={(f) => interpolate(f / fps, [0, 0.6, CUT.s8, CUT.s8 + 0.6, CUT.end - 0.8, CUT.end], [0, 0.07, 0.07, 0.15, 0.15, 0], clamp)} />
      <Sequence from={0} name="sfx boom"><Audio src={sfx("boom")} volume={0.4} /></Sequence>
      <Sequence from={s(0.8)} name="sfx 150"><Audio src={sfx("cashing")} volume={0.3} /></Sequence>
      <Sequence from={s(1.8)} name="sfx 25"><Audio src={sfx("pop")} volume={0.3} /></Sequence>
      {cuts.map((c) => <Sequence key={c} from={s(c - 0.25)} name={`sfx sweep ${c}`}><Audio src={sfx("whoosh")} volume={0.38} /></Sequence>)}
      <Sequence from={s(5.5)} name="sfx strike"><Audio src={sfx("glitch")} volume={0.2} /></Sequence>
      <Sequence from={s(7.74)} name="sfx ch1"><Audio src={sfx("impact")} volume={0.3} /></Sequence>
      <Sequence from={s(12.16)} name="sfx ch2"><Audio src={sfx("impact")} volume={0.3} /></Sequence>
      <Sequence from={s(17.36)} name="sfx ch3"><Audio src={sfx("impact")} volume={0.3} /></Sequence>
      <Sequence from={s(24.8)} name="sfx cheap"><Audio src={sfx("glitch")} volume={0.22} /></Sequence>
      <Sequence from={s(25.64)} name="sfx verdict"><Audio src={sfx("impact")} volume={0.4} /></Sequence>
      <Sequence from={s(26.74)} name="sfx follow"><Audio src={sfx("pop")} volume={0.5} /></Sequence>
    </AbsoluteFill>
  );
};
