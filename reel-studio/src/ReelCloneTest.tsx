// TEST ONLY (9/11) — Salah's cloned voice (ElevenLabs IVC «Nova - Salah», eleven_v4 + moods) on a Nova Pro edit
// with hook / reaction / laugh / calm / CTA. Reuses library images from public/elements/open (0 credits) — this
// is a voice test, not a reel to publish (published reels get their own images + AI hook).
import React from "react";
import { AbsoluteFill, Sequence, interpolate, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { B, clamp } from "./brand";
import { Span, Word, useAbs, useT } from "./kit";
import { FilmLook, Flash, LightSweep } from "./cine";
import { Captions, EndCard, Grade, Progress, Still, Title, Wordmark } from "./novapro";
import words from "./clonetest-words.json";

const CUT = { s2: 3.56, s3: 5.46, s4: 8.9, s5: 12.9, s6: 16.45, end: 19.5 };
export const CLONETEST_SECONDS = CUT.end;
const ease = (x: number) => 1 - Math.pow(1 - x, 3);

/** Handheld shake that decays: amp px at `at`, gone after `dur` s. */
const useShake = (at: number, amp = 26, dur = 0.45) => {
  const { t } = useAbs();
  if (t < at || t > at + dur) return { x: 0, y: 0, r: 0 };
  const k = 1 - (t - at) / dur;
  return { x: Math.sin(t * 90) * amp * k, y: Math.cos(t * 73) * amp * 0.7 * k, r: Math.sin(t * 61) * 1.2 * k };
};

// 1 HOOK (0–3.56): «تخيّل محلك كان فاضي… وفجأة صار في دور عالباب!» — empty grey shopfront → FLASH → lit, open shop
const Scene1: React.FC = () => {
  const { t } = useAbs();
  const lit = t >= 1.64;
  const punch = ease(interpolate(t, [1.64, 1.9], [0, 1], clamp));
  return (
    <>
      {!lit ? <Still folder="open" src="name" at={-0.4} until={1.7} zoom={[1.12, 1.2]} dim={0.35} filter="grayscale(0.85) brightness(0.8)" />
        : <div style={{ position: "absolute", inset: 0, scale: String(1.12 - 0.08 * punch) }}>
            <Still folder="open" src="open" at={1.64} until={3.7} zoom={[1.0, 1.08]} dim={0.1} />
          </div>}
      <Title text="محلك فاضي" at={0.12} top={300} size={124} out={1.58} />
      <Title text="وفجأة…" at={1.66} top={250} size={104} />
      <Title text="دور عالباب!" at={2.7} top={400} size={160} gold />
    </>
  );
};

// 2 REACTION (3.56–5.46): «شو؟! بس من تغيير اللوغو؟» — zoom punch + shake on «شو؟!»
const Scene2: React.FC = () => {
  const { t } = useAbs();
  const sh = useShake(3.74, 30, 0.5);
  const z = interpolate(t, [3.74, 3.86, 4.3], [1.0, 1.18, 1.1], clamp);
  return (
    <>
      <div style={{ position: "absolute", inset: 0, scale: String(z), translate: `${sh.x}px ${sh.y}px`, rotate: `${sh.r}deg` }}>
        <Still folder="open" src="logo" at={3.56} until={5.5} zoom={[1.05, 1.12]} dim={0.3} />
      </div>
      <div style={{ position: "absolute", inset: 0, translate: `${sh.x * 0.6}px ${sh.y * 0.6}px` }}>
        <Title text="شو؟!" at={3.72} top={330} size={260} gold />
      </div>
      <Title text="بس من تغيير اللوغو؟" at={4.2} top={720} size={92} />
    </>
  );
};

// 3 LAUGH (5.46–8.9): «[ضحكة] إيه والله… حتى أنا ما صدّقت بالأول» — the camera bounces with the laugh
const Scene3: React.FC = () => {
  const { t } = useAbs();
  const laugh = t > 5.5 && t < 6.5 ? Math.abs(Math.sin((t - 5.5) * Math.PI * 6)) * interpolate(t, [5.5, 6.5], [1, 0], clamp) : 0;
  return (
    <>
      <div style={{ position: "absolute", inset: 0, translate: `0px ${-laugh * 22}px`, scale: String(1 + laugh * 0.025) }}>
        <Still folder="open" src="cover" at={5.46} until={8.95} zoom={[1.15, 1.02]} dim={0.25} />
      </div>
      <Title text="إيه والله" at={6.44} top={300} size={120} />
      <Title text="ما صدّقت!" at={7.78} top={470} size={170} gold />
    </>
  );
};

// 4 CALM (8.9–12.9): «بس الموضوع مو سحر… الناس بتحب الشي الواضح والمرتّب» — slow, quiet push, struck-through «سحر»
const Scene4: React.FC = () => (
  <>
    <Still folder="open" src="identity" at={8.9} until={12.95} zoom={[1.02, 1.14]} origin="60% 45%" dim={0.3} />
    <Title text="مو سحر" at={9.4} top={300} size={140} strike={10.05} />
    <Title text="واضح" at={11.5} top={560} size={150} gold />
    <Title text="ومرتّب" at={12.1} top={740} size={150} gold />
  </>
);

// 5 CTA (12.9–16.45): «بدّك نفس الشي لمشروعك؟ اكتبلي هوية بالكومنتات»
const Scene5: React.FC = () => (
  <>
    <Still folder="open" src="web" at={12.9} until={CUT.s6 + 0.3} zoom={[1.0, 1.1]} dim={0.55} />
    <Title text="بدّك نفس الشي؟" at={13.06} top={420} size={104} />
    <Title text="اكتبلي" at={14.76} top={640} size={110} />
    <Title text="هوية" at={15.16} top={800} size={230} gold />
    <Title text="بالكومنتات" at={15.5} top={1110} size={96} />
  </>
);

// 6 END CARD (16.45–19.5)
const Scene6: React.FC = () => (
  <>
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 40%, ${B.maroon} 0%, ${B.ink} 75%)` }} />
    <EndCard at={CUT.s6} line1="كل أسبوع" line1At={CUT.s6 + 0.3} line2="هوية ببلاش" line2At={CUT.s6 + 0.7} line2Size={140} />
  </>
);

export const ReelCloneTest: React.FC = () => {
  const { fps } = useT();
  const s = (sec: number) => Math.round(sec * fps);
  const sfx = (name: string) => staticFile(`sfx/${name}.mp3`);
  const cuts = [CUT.s2, CUT.s3, CUT.s4, CUT.s5, CUT.s6];
  return (
    <AbsoluteFill style={{ backgroundColor: B.ink }}>
      <Span from={0} to={CUT.s2} name="1 Hook"><Scene1 /></Span>
      <Span from={CUT.s2} to={CUT.s3} name="2 Reaction"><Scene2 /></Span>
      <Span from={CUT.s3} to={CUT.s4} name="3 Laugh"><Scene3 /></Span>
      <Span from={CUT.s4} to={CUT.s5} name="4 Calm"><Scene4 /></Span>
      <Span from={CUT.s5} to={CUT.s6} name="5 CTA"><Scene5 /></Span>
      <Span from={CUT.s6} to={CUT.end} name="6 End"><Scene6 /></Span>

      <Grade />
      <Captions words={words as Word[]} until={CUT.s5} top={1580} />
      {cuts.map((c) => <LightSweep key={c} at={c} />)}
      <Flash at={1.64} />
      <Flash at={3.74} />
      <FilmLook />
      <Wordmark />
      <Progress end={CUT.end} />

      {/* ---------- audio ---------- */}
      <Audio src={staticFile("clone-test/voice.wav")} />
      <Audio src={sfx("music-bed")} loop
        volume={(f) => interpolate(f / fps, [0, 0.6, CUT.s4, CUT.s4 + 0.4, CUT.s5, CUT.s6, CUT.s6 + 0.5, CUT.end - 0.8, CUT.end], [0, 0.08, 0.08, 0.045, 0.045, 0.08, 0.14, 0.14, 0], clamp)} />
      <Sequence from={0} name="sfx boom"><Audio src={sfx("boom")} volume={0.3} /></Sequence>
      <Sequence from={s(1.62)} name="sfx suddenly"><Audio src={sfx("impact")} volume={0.45} /></Sequence>
      <Sequence from={s(2.7)} name="sfx queue"><Audio src={sfx("pop")} volume={0.35} /></Sequence>
      {cuts.map((c) => <Sequence key={c} from={s(c - 0.25)} name={`sfx sweep ${c}`}><Audio src={sfx("whoosh")} volume={0.34} /></Sequence>)}
      <Sequence from={s(3.72)} name="sfx what"><Audio src={sfx("glitch")} volume={0.3} /></Sequence>
      <Sequence from={s(10.05)} name="sfx strike"><Audio src={sfx("swipe")} volume={0.3} /></Sequence>
      <Sequence from={s(11.5)} name="sfx clear"><Audio src={sfx("tick")} volume={0.4} /></Sequence>
      <Sequence from={s(15.16)} name="sfx cta"><Audio src={sfx("pop")} volume={0.5} /></Sequence>
    </AbsoluteFill>
  );
};
