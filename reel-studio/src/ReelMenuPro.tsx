// Style test #2 (7/11) for the fixed «Nova Pro» look on a different topic: «3 غلطات بمنيو مطعمك».
// Khaled AI voice (G4, scripts/reel-menu-test.txt, 24.9 s). Hook = Kling 3.0 Pro clip from the dish image;
// scenes = 4 photoreal images in public/elements/menu (gpt_image_2_6, 4 × 1.5 credits). Dish names are examples.
import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { B, clamp } from "./brand";
import { Span, Word, useAbs, useT } from "./kit";
import { FilmLook, LightSweep } from "./cine";
import { Captions, Chapter, EndCard, Grade, Progress, Title, VideoShot, Wordmark } from "./novapro";
import words from "./reelmenu-words.json";

const CUT = { s2: 3.85, s3: 7.85, s4: 11.85, s5: 15.95, s6: 21.05, end: 26.4 };
export const REELMENU_SECONDS = CUT.end;

/** Full-bleed still from public/elements/menu with a slow camera move and soft blur-in. */
const Still: React.FC<{ src: string; at: number; until: number; zoom?: [number, number]; pan?: [number, number]; panY?: [number, number]; dim?: number; filter?: string; origin?: string }> = ({
  src, at, until, zoom = [1.05, 1.15], pan = [0, 0], panY = [0, 0], dim = 0.15, filter = "", origin = "50% 50%",
}) => {
  const { t } = useAbs();
  if (t < at - 0.05 || t > until + 0.4) return null;
  const p = interpolate(t, [at, until], [0, 1], clamp);
  const inn = interpolate(t, [at, at + 0.4], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ opacity: inn, overflow: "hidden" }}>
      <Img src={staticFile(`elements/menu/${src}.png`)} style={{
        position: "absolute", width: "100%", height: "100%", objectFit: "cover", transformOrigin: origin,
        scale: String(interpolate(p, [0, 1], zoom)), translate: `${interpolate(p, [0, 1], pan)}px ${interpolate(p, [0, 1], panY)}px`,
        filter: `${filter} blur(${(1 - inn) * 8}px)`,
      }} />
      <AbsoluteFill style={{ background: `rgba(16,20,28,${dim})` }} />
    </AbsoluteFill>
  );
};

// 1 HOOK (0–3.85): «منيو مطعمك عم يطرّد النّاس… وإنت مو منتبه»
const Scene1: React.FC<{ hook: boolean }> = ({ hook }) => (
  <>
    {hook ? <VideoShot src="reel-menu/hook.mp4" at={0} until={CUT.s2 + 0.2} zoom={[1.02, 1.1]} /> : <Still src="dish" at={-0.5} until={CUT.s2} zoom={[1.05, 1.2]} dim={0.05} />}
    <Title text="منيو مطعمك" at={0.08} top={300} size={136} out={3.6} />
    <Title text="عم يطرّد النّاس" at={0.96} top={470} size={136} gold out={3.6} />
  </>
);

// 2 (3.85–7.85): «أوّل غلطة: ما في صور. النّاس بتطلب بعيونها»
const Scene2: React.FC = () => (
  <>
    <Still src="menu-bad" at={3.85} until={6.3} zoom={[1.1, 1.25]} dim={0.35} filter="saturate(0.6)" />
    <Still src="hands-menu" at={6.1} until={7.85} zoom={[1.05, 1.15]} pan={[0, -30]} dim={0.25} />
    <Chapter n="01" title="ما في صور" at={3.98} />
    <Title text="بتطلب بعيونها" at={6.72} top={1180} size={120} gold />
  </>
);

// 3 (7.85–11.85): «تاني غلطة: أسامي حلوة… بس ما حدا بيفهم شو هيّ»
const Scene3: React.FC = () => (
  <>
    <Still src="menu-bad" at={7.85} until={11.85} zoom={[1.6, 1.9]} origin="50% 35%" dim={0.55} filter="saturate(0.4) blur(3px)" />
    <Chapter n="02" title="الأسامي" at={7.94} />
    <Title text="تحفة الشيف" at={9.0} top={760} size={130} />
    <Title text="سيمفونية الشرق" at={9.42} top={930} size={110} dim />
    <Title text="شو هيّ؟" at={10.8} top={1150} size={150} gold />
  </>
);

// 4 (11.85–15.95): «تالت غلطة: كل شي بنفس الحجم… ولا طبق بيشدّ العين»
const Scene4: React.FC = () => {
  const { t } = useAbs();
  // identical grey lines = every dish the same size
  const rows = interpolate(t, [12.98, 13.8], [0, 1], clamp);
  return (
    <>
      <Still src="menu-bad" at={11.85} until={15.95} zoom={[1.2, 1.05]} dim={0.55} filter="saturate(0.3)" />
      <Chapter n="03" title="نفس الحجم" at={11.94} />
      <div style={{ position: "absolute", top: 720, left: 200, right: 200, display: "flex", flexDirection: "column", gap: 34, opacity: rows }}>
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} style={{ height: 22, borderRadius: 11, background: "rgba(255,255,255,0.55)", width: `${interpolate(rows, [0, 1], [0, 100])}%`, alignSelf: "flex-end" }} />
        ))}
      </div>
      <Title text="ولا طبق بيشدّ العين" at={14.5} top={1180} size={104} gold />
    </>
  );
};

// 5 (15.95–21.05): «صوّر أكلك صح، واكتبه واضح، وبرّز أطيب طبق عندك»
const Scene5: React.FC = () => (
  <>
    <Still src="menu-good" at={15.95} until={21.05} zoom={[1.0, 1.35]} origin="50% 22%" dim={0.15} />
    {/* readability: the lower half darkens under the three lines (gradient, not a box) */}
    <AbsoluteFill style={{ background: "linear-gradient(180deg, transparent 42%, rgba(16,20,28,0.82) 60%, rgba(16,20,28,0.9) 100%)" }} />
    <Title text="صوّر صح" at={16.12} top={1040} size={120} />
    <Title text="اكتب واضح" at={17.58} top={1190} size={120} />
    <Title text="برّز أطيب طبق" at={18.98} top={1340} size={124} gold />
  </>
);

// 6 (21.05–26.4): end card
const Scene6: React.FC = () => (
  <>
    <Still src="dish" at={21.05} until={26.4} zoom={[1.0, 1.08]} dim={0.55} />
    <EndCard at={21.24} line1="كل أسبوع بفرجيك" line1At={22.06} line2="كيف تبيع أكتر" line2At={23.64} />
  </>
);

export const ReelMenuPro: React.FC<{ hook?: boolean }> = ({ hook = false }) => {
  const { fps } = useT();
  const s = (sec: number) => Math.round(sec * fps);
  const sfx = (name: string) => staticFile(`sfx/${name}.mp3`);
  const cuts = [CUT.s2, CUT.s3, CUT.s4, CUT.s5, CUT.s6];
  return (
    <AbsoluteFill style={{ backgroundColor: B.ink }}>
      <Span from={0} to={CUT.s2} name="1 Hook"><Scene1 hook={hook} /></Span>
      <Span from={CUT.s2} to={CUT.s3} name="2 No photos"><Scene2 /></Span>
      <Span from={CUT.s3} to={CUT.s4} name="3 Names"><Scene3 /></Span>
      <Span from={CUT.s4} to={CUT.s5} name="4 Same size"><Scene4 /></Span>
      <Span from={CUT.s5} to={CUT.s6} name="5 Fix"><Scene5 /></Span>
      <Span from={CUT.s6} to={CUT.end} name="6 End card"><Scene6 /></Span>

      <Grade />
      <Captions words={words as Word[]} until={CUT.s6} />
      {cuts.map((c) => <LightSweep key={c} at={c} />)}
      <FilmLook />
      <Wordmark />
      <Progress end={CUT.end} />

      {/* ---------- audio ---------- */}
      <Audio src={staticFile("reel-menu/voice.wav")} />
      <Audio src={sfx("music-bed")} loop
        volume={(f) => interpolate(f / fps, [0, 0.6, CUT.s6, CUT.s6 + 0.6, CUT.end - 0.8, CUT.end], [0, 0.07, 0.07, 0.15, 0.15, 0], clamp)} />
      <Sequence from={0} name="sfx boom"><Audio src={sfx("boom")} volume={0.4} /></Sequence>
      {cuts.map((c) => <Sequence key={c} from={s(c - 0.25)} name={`sfx sweep ${c}`}><Audio src={sfx("whoosh")} volume={0.38} /></Sequence>)}
      <Sequence from={s(3.98)} name="sfx ch1"><Audio src={sfx("impact")} volume={0.3} /></Sequence>
      <Sequence from={s(7.94)} name="sfx ch2"><Audio src={sfx("impact")} volume={0.3} /></Sequence>
      <Sequence from={s(10.8)} name="sfx what"><Audio src={sfx("tick")} volume={0.45} /></Sequence>
      <Sequence from={s(11.94)} name="sfx ch3"><Audio src={sfx("impact")} volume={0.3} /></Sequence>
      <Sequence from={s(18.98)} name="sfx best"><Audio src={sfx("cashing")} volume={0.3} /></Sequence>
      <Sequence from={s(21.24)} name="sfx follow"><Audio src={sfx("pop")} volume={0.5} /></Sequence>
    </AbsoluteFill>
  );
};
