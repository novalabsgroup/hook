// Style test #3 (7/11) for the fixed «Nova Pro» look: «كيف تعمل إعلان بيبيع» (3 steps + A/B test).
// Khaled AI voice (G4, scripts/reel-ad-test.txt, 22.8 s). Hook = Kling 3.0 Pro clip from the phone image;
// scenes = 5 photoreal images in public/elements/ad (gpt_image_2_6, 5 × 1.5 credits). The watch is a generic product.
import React from "react";
import { AbsoluteFill, Sequence, interpolate, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { B, clamp } from "./brand";
import { Span, Word, useAbs, useT } from "./kit";
import { Flash, FilmLook, LightSweep } from "./cine";
import { Captions, Chapter, EndCard, Grade, Progress, Still, Title, VideoShot, Wordmark } from "./novapro";
import { FontCtx } from "./novapro";
import { FONTS } from "./novafonts";
import words from "./reelad-words.json";

const CUT = { s2: 3.0, s3: 6.95, s4: 12.0, s5: 15.4, s6: 19.0, end: 24.3 };
export const REELAD_SECONDS = CUT.end;

// 1 HOOK (0–3.0): «بدّك إعلان بيبيع… مو بس بيجيب لايكات؟»
const Scene1: React.FC<{ hook: boolean }> = ({ hook }) => (
  <>
    {hook ? <VideoShot src="reel-ad/hook.mp4" at={0} until={CUT.s2 + 0.2} zoom={[1.02, 1.1]} /> : <Still folder="ad" src="phone-ad" at={-0.5} until={CUT.s2} zoom={[1.05, 1.2]} dim={0.05} />}
    <Title text="بدّك إعلان" at={0.08} top={300} size={136} out={2.85} />
    <Title text="بيبيع؟" at={0.84} top={470} size={170} gold out={2.85} />
    <Title text="مو بس لايكات" at={1.74} top={690} size={92} dim out={2.85} />
  </>
);

// 2 (3.0–6.95): «أوّل شي: أوّل تلات ثواني… لازم توقّف السكرول»
const Scene2: React.FC = () => {
  const { t } = useAbs();
  // the feed «stops» on the word: the shot freezes its push and snaps a little closer
  const snap = interpolate(t, [5.94, 6.1], [0, 1], clamp);
  return (
    <>
      <div style={{ position: "absolute", inset: 0, scale: String(1 + snap * 0.06) }}>
        <Still folder="ad" src="scroll" at={3.0} until={6.95} zoom={[1.05, 1.2]} panY={[40, -40]} dim={0.3} />
      </div>
      <Chapter n="01" title="أوّل 3 ثواني" at={3.16} />
      <Title text="توقّف السكرول" at={5.94} top={1160} size={128} gold />
    </>
  );
};

// 3 (6.95–12.0): «تاني شي: عرض واضح… شو بتاخد، وبكم، وليش هلّأ»
const Scene3: React.FC = () => (
  <>
    <Still folder="ad" src="offer" at={6.95} until={12.0} zoom={[1.15, 1.02]} dim={0.15} />
    {/* readability: the gold questions sit on the gold watch — darken the lower half (gradient, not a box) */}
    <AbsoluteFill style={{ background: "linear-gradient(180deg, transparent 50%, rgba(16,20,28,0.7) 64%, rgba(16,20,28,0.8) 100%)" }} />
    <Chapter n="02" title="عرض واضح" at={7.04} />
    <Title text="شو بتاخد؟" at={9.2} top={1230} size={112} out={9.75} />
    <Title text="بكم؟" at={10.08} top={1230} size={130} out={10.55} />
    <Title text="ليش هلّأ؟" at={10.86} top={1230} size={130} gold />
  </>
);

// 4 (12.0–15.4): «تالت شي: زر واحد بس… اطلب هلّأ»
const Scene4: React.FC = () => {
  const { t } = useAbs();
  const pulse = t > 14.56 ? 0.5 + 0.5 * Math.sin((t - 14.56) * 9) : 0;
  return (
    <>
      <Still folder="ad" src="button" at={12.0} until={15.4} zoom={[1.0, 1.12]} origin="50% 80%" dim={0.15} />
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 52% 78%, rgba(216,165,40,${0.35 * pulse}), transparent 35%)`, mixBlendMode: "screen" }} />
      <Chapter n="03" title="زر واحد بس" at={12.18} />
      <Title text="اطلب هلّأ" at={14.56} top={1180} size={140} gold />
    </>
  );
};

// 5 (15.4–19.0): «وبعدين جرّب نسختين… واصرف على اللي عم تبيع»
const Scene5: React.FC = () => (
  <>
    <Still folder="ad" src="ab-test" at={15.4} until={19.0} zoom={[1.0, 1.15]} pan={[0, -40]} origin="65% 50%" dim={0.15} />
    <Title text="جرّب نسختين" at={15.58} top={300} size={128} />
    <Title text="واصرف على الرابح" at={17.4} top={470} size={104} gold />
  </>
);

// 6 (19.0–24.3): end card
const Scene6: React.FC = () => (
  <>
    <Still folder="ad" src="phone-ad" at={19.0} until={24.3} zoom={[1.0, 1.08]} dim={0.55} />
    <EndCard at={19.14} line1="كل أسبوع بفرجيك" line1At={19.96} line2="كيف تبيع أكتر" line2At={21.48} />
  </>
);

export const ReelAdPro: React.FC<{ hook?: boolean; font?: string }> = ({ hook = false, font = "alexandria" }) => {
  const { fps } = useT();
  const s = (sec: number) => Math.round(sec * fps);
  const sfx = (name: string) => staticFile(`sfx/${name}.mp3`);
  const cuts = [CUT.s2, CUT.s3, CUT.s4, CUT.s5, CUT.s6];
  return (
    <FontCtx.Provider value={FONTS[font] ?? FONTS.alexandria}>
    <AbsoluteFill style={{ backgroundColor: B.ink }}>
      <Span from={0} to={CUT.s2} name="1 Hook"><Scene1 hook={hook} /></Span>
      <Span from={CUT.s2} to={CUT.s3} name="2 Stop the scroll"><Scene2 /></Span>
      <Span from={CUT.s3} to={CUT.s4} name="3 Clear offer"><Scene3 /></Span>
      <Span from={CUT.s4} to={CUT.s5} name="4 One button"><Scene4 /></Span>
      <Span from={CUT.s5} to={CUT.s6} name="5 A/B"><Scene5 /></Span>
      <Span from={CUT.s6} to={CUT.end} name="6 End card"><Scene6 /></Span>

      <Grade />
      <Captions words={words as Word[]} until={CUT.s6} />
      {cuts.map((c) => <LightSweep key={c} at={c} />)}
      <Flash at={5.94} />
      <FilmLook />
      <Wordmark />
      <Progress end={CUT.end} />

      {/* ---------- audio ---------- */}
      <Audio src={staticFile("reel-ad/voice.wav")} />
      <Audio src={sfx("music-bed")} loop
        volume={(f) => interpolate(f / fps, [0, 0.6, CUT.s6, CUT.s6 + 0.6, CUT.end - 0.8, CUT.end], [0, 0.07, 0.07, 0.15, 0.15, 0], clamp)} />
      <Sequence from={0} name="sfx boom"><Audio src={sfx("boom")} volume={0.4} /></Sequence>
      {cuts.map((c) => <Sequence key={c} from={s(c - 0.25)} name={`sfx sweep ${c}`}><Audio src={sfx("whoosh")} volume={0.38} /></Sequence>)}
      <Sequence from={s(3.16)} name="sfx ch1"><Audio src={sfx("impact")} volume={0.3} /></Sequence>
      <Sequence from={s(5.94)} name="sfx stop"><Audio src={sfx("tick")} volume={0.55} /></Sequence>
      <Sequence from={s(7.04)} name="sfx ch2"><Audio src={sfx("impact")} volume={0.3} /></Sequence>
      <Sequence from={s(10.08)} name="sfx price"><Audio src={sfx("cashing")} volume={0.28} /></Sequence>
      <Sequence from={s(12.18)} name="sfx ch3"><Audio src={sfx("impact")} volume={0.3} /></Sequence>
      <Sequence from={s(14.56)} name="sfx tap"><Audio src={sfx("pop")} volume={0.45} /></Sequence>
      <Sequence from={s(17.4)} name="sfx win"><Audio src={sfx("cashing")} volume={0.3} /></Sequence>
      <Sequence from={s(19.14)} name="sfx follow"><Audio src={sfx("pop")} volume={0.5} /></Sequence>
    </AbsoluteFill>
    </FontCtx.Provider>
  );
};
