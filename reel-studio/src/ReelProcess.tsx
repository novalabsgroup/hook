// Thu 12/11 — «4 خطوات قبل أي لوغو»: how Nova builds an identity (research → type & colour → several concepts →
// test on everything). Nova Pro style, its OWN images (public/elements/process, 6 × gpt_image_2_6) and its OWN
// AI hook (public/reel-process/hook.mp4, Kling 3.0 from hook-start.png). Voice (9/11): Salah's clone «Nova - Salah»
// v4 + moods + tight 0.22 (audio/reel-process/clone-v5), scene times re-mapped word by word.
import React from "react";
import { AbsoluteFill, Sequence, interpolate, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { B, clamp } from "./brand";
import { Span, Word, useAbs, useT } from "./kit";
import { FilmLook, Flash, LightSweep } from "./cine";
import { Captions, Chapter, Grade, Progress, SHADOW, Still, Title, VideoShot, Wordmark } from "./novapro";
import { FONTS } from "./novafonts";
import words from "./reelprocess-words.json";

const CUT = { s2: 3.3, s3: 8.02, s4: 11.46, s5: 15.2, s6: 19.22, end: 24.9 };
export const REELPROCESS_SECONDS = CUT.end;
const F = FONTS.alexandria;
const ease = (x: number) => 1 - Math.pow(1 - x, 3);

// 1 HOOK (0–3.3): the first line on a blank sheet. «قبل ما نرسم ولا خط… منعمل هالأربع خطوات»
const Scene1: React.FC<{ hook: boolean }> = ({ hook }) => (
  <>
    {hook ? <VideoShot src="reel-process/hook.mp4" at={0} until={CUT.s2 + 0.2} zoom={[1.02, 1.08]} /> : <Still folder="process" src="hook-start" at={-0.3} until={CUT.s2} zoom={[1.0, 1.1]} dim={0.05} />}
    <Title text="قبل أي لوغو" at={0.1} top={240} size={112} />
    <Title text="4 خطوات" at={2.18} top={410} size={190} gold />
  </>
);

// 2 (3.3–8.02): research. «أول شي: مندرس مشروعك وزباينك، ومنطلّع شو عم يخرّب صورتك»
const Scene2: React.FC = () => (
  <>
    <Still folder="process" src="research" at={CUT.s2} until={CUT.s3} zoom={[1.18, 1.02]} origin="45% 55%" dim={0.25} />
    <Chapter n="01" title="الدراسة" at={3.44} />
  </>
);

// 3 (8.02–11.46): type & colour. «تاني شي: منختار خطوط وألوان بتحكي عنك»
const Scene3: React.FC = () => (
  <>
    <Still folder="process" src="type-color" at={CUT.s3} until={CUT.s4} zoom={[1.05, 1.2]} pan={[30, -30]} dim={0.25} />
    <Chapter n="02" title="خطوط وألوان" at={8.16} />
  </>
);

// 4 (11.46–15.2): several concepts, the strongest wins. «تالت شي: منرسم أكتر من فكرة… ومنختار الأقوى»
const Scene4: React.FC = () => {
  const { t } = useAbs();
  // the two side concepts fall into shadow when the strongest is picked
  const pick = ease(interpolate(t, [14.1, 14.66], [0, 1], clamp));
  return (
    <>
      <Still folder="process" src="concepts" at={CUT.s4} until={CUT.s5} zoom={[1.0, 1.0 + 0.22 * pick]} origin="50% 43%" dim={0.2} />
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 22% 16% at 50% 43%, transparent 60%, rgba(16,20,28,${0.55 * pick}) 100%)` }} />
      <Chapter n="03" title="أكتر من فكرة" at={11.6} />
    </>
  );
};

// 5 (15.2–19.22): test it on everything. «ورابع شي: منجرّبها على كل شي، من الكرت للواجهة»
const Scene5: React.FC = () => {
  const { t } = useAbs();
  // snap zooms on «الكرت» and «للواجهة»
  const z1 = ease(interpolate(t, [17.9, 18.13], [0, 1], clamp));
  const z2 = ease(interpolate(t, [18.5, 18.73], [0, 1], clamp));
  const origin = t < 18.5 ? "28% 50%" : "38% 20%";
  return (
    <>
      <div style={{ position: "absolute", inset: 0, scale: String(1 + 0.25 * z1 * (1 - z2) + 0.25 * z2), transformOrigin: origin }}>
        <Still folder="process" src="collateral" at={CUT.s5} until={CUT.s6} zoom={[1.0, 1.06]} dim={0.2} />
      </div>
      <Chapter n="04" title="التجربة" at={15.34} />
    </>
  );
};

// 6 (19.22–24.9): CTA. «بدّك هوية مدروسة لمشروعك؟ ابعتلي رسالة»
const Scene6: React.FC = () => {
  const { t } = useAbs();
  return (
    <>
      <Still folder="process" src="laptop" at={CUT.s6} until={CUT.end} zoom={[1.0, 1.1]} dim={0.6} />
      <Title text="بدّك هوية" at={19.36} top={640} size={110} />
      <Title text="مدروسة؟" at={20.08} top={800} size={170} gold />
      <Title text="ابعتلي رسالة" at={21.4} top={1060} size={110} />
      {t > 21.64 ? <div style={{ position: "absolute", top: 1330, width: "100%", textAlign: "center", fontFamily: F.family, fontWeight: F.weight, fontSize: 44, color: "rgba(255,255,255,0.85)", direction: "ltr", letterSpacing: 2, textShadow: SHADOW }}>@salahhammal1</div> : null}
    </>
  );
};

export const ReelProcess: React.FC<{ hook?: boolean }> = ({ hook = false }) => {
  const { fps } = useT();
  const s = (sec: number) => Math.round(sec * fps);
  const sfx = (name: string) => staticFile(`sfx/${name}.mp3`);
  const cuts = [CUT.s2, CUT.s3, CUT.s4, CUT.s5, CUT.s6];
  return (
    <AbsoluteFill style={{ backgroundColor: B.ink }}>
      <Span from={0} to={CUT.s2} name="1 Hook"><Scene1 hook={hook} /></Span>
      <Span from={CUT.s2} to={CUT.s3} name="2 Research"><Scene2 /></Span>
      <Span from={CUT.s3} to={CUT.s4} name="3 Type & colour"><Scene3 /></Span>
      <Span from={CUT.s4} to={CUT.s5} name="4 Concepts"><Scene4 /></Span>
      <Span from={CUT.s5} to={CUT.s6} name="5 Test"><Scene5 /></Span>
      <Span from={CUT.s6} to={CUT.end} name="6 CTA"><Scene6 /></Span>

      <Grade />
      <Captions words={words as Word[]} until={CUT.s6} top={1580} />
      {cuts.map((c) => <LightSweep key={c} at={c} />)}
      <Flash at={14.1} />
      <FilmLook />
      <Wordmark />
      <Progress end={CUT.end} />

      {/* ---------- audio ---------- */}
      <Audio src={staticFile("reel-process/voice.wav")} />
      <Audio src={sfx("music-bed")} loop
        volume={(f) => interpolate(f / fps, [0, 0.6, CUT.s6, CUT.s6 + 0.6, CUT.end - 0.8, CUT.end], [0, 0.07, 0.07, 0.14, 0.14, 0], clamp)} />
      <Sequence from={0} name="sfx boom"><Audio src={sfx("boom")} volume={0.35} /></Sequence>
      {cuts.map((c) => <Sequence key={c} from={s(c - 0.25)} name={`sfx sweep ${c}`}><Audio src={sfx("whoosh")} volume={0.36} /></Sequence>)}
      <Sequence from={s(2.18)} name="sfx four"><Audio src={sfx("impact")} volume={0.35} /></Sequence>
      {[3.44, 8.16, 11.6, 15.34].map((c) => <Sequence key={c} from={s(c)} name={`sfx ch ${c}`}><Audio src={sfx("tick")} volume={0.4} /></Sequence>)}
      <Sequence from={s(14.1)} name="sfx pick"><Audio src={sfx("pop")} volume={0.45} /></Sequence>
      <Sequence from={s(17.9)} name="sfx card"><Audio src={sfx("swipe")} volume={0.35} /></Sequence>
      <Sequence from={s(18.5)} name="sfx sign"><Audio src={sfx("swipe")} volume={0.35} /></Sequence>
      <Sequence from={s(21.4)} name="sfx cta"><Audio src={sfx("pop")} volume={0.5} /></Sequence>
    </AbsoluteFill>
  );
};
