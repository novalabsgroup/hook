// Voice test (2/11) — Salah's own DJI voice, "punchy" style, on a short brand motion-graphics edit.
// Voice: audio/voice-test/salah-3/test-punchy-cut.mp3 (second, cleaner reading). Word timings from STT.
import React from "react";
import { AbsoluteFill, Sequence, interpolate, spring, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { B, amin, clamp } from "./brand";
import {
  BrandCaptions,
  Burst,
  El,
  Floor,
  Label,
  OliveLines,
  ProgressBar,
  Span,
  StoneBackground,
  StrikeX,
  Tag,
  TagWipe,
  TopTag,
  Word,
  useAbs,
  useT,
} from "./kit";
import words from "./voicetest-words.json";

const CUT = { s2: 3.16, s3: 7.38, s4: 11.16, end: 15.6 };
export const VOICETEST_SECONDS = CUT.end;

// ---------- scene 1: «شايف هالمحل؟ بضاعته حلوة، بس ما حدا عم يشتري» ----------
const Scene1: React.FC = () => (
  <>
    <TopTag at={0.08} color={B.maroon} text="بضاعة حلوة" textColor={B.maroon} width={920} />
    <Floor top={1240} />
    <El src="old-shop" at={0.3} x={540} y={900} w={640} />
    <El src="empty-cart" at={2.46} x={820} y={1180} w={300} from="right" />
    <Label at={2.58} text="ما حدا عم يشتري" x={400} y={1260} color={B.crimson} />
  </>
);

// ---------- scene 2: «سبب بسيط، صورة سيئة وسعر مو واضح، ما في سبب يشتري هلأ» ----------
const Weak: React.FC<{ at: number; text: string; top: number }> = ({ at, text, top }) => {
  const { frame, fps } = useAbs();
  const s = spring({ frame: frame - Math.round(at * fps), fps, config: { damping: 14, mass: 0.7 } });
  return (
    <div style={{ position: "absolute", top, width: "100%", display: "flex", justifyContent: "center", translate: `${(1 - s) * 1100}px 0px`, opacity: s }}>
      <div style={{ position: "relative" }}>
        <Tag color={B.gray} text={text} textColor={B.ink} width={800} />
        <div style={{ position: "absolute", left: 800 - 225, top: -30, width: 230, height: 230 }}>
          <StrikeX at={at + 0.35} size={170} />
        </div>
      </div>
    </div>
  );
};

const Scene2: React.FC = () => (
  <>
    <AbsoluteFill style={{ backgroundColor: "rgba(91,94,92,0.22)" }} />
    <Weak at={4.48} text="صورة سيئة" top={330} />
    <Weak at={5.14} text="سعر مو واضح" top={620} />
    <Weak at={6.14} text="ما في سبب" top={910} />
  </>
);

// ---------- scene 3: «بثلاث خطوات بس، بنحوّل مشروعك لبراند بيبيع» ----------
const Scene3: React.FC = () => {
  const { t } = useAbs();
  const swap = interpolate(t, [9.28, 9.6], [0, 1], clamp);
  return (
    <>
      <TopTag at={7.5} color={B.olive} text="3 خطوات" textColor={B.ink} width={800} />
      <Floor top={1260} />
      <div style={{ position: "absolute", inset: 0, opacity: 1 - swap, scale: String(1 - swap * 0.2) }}>
        <El src="old-shop" at={7.6} x={540} y={930} w={560} />
      </div>
      {t >= 9.28 ? <El src="brand-shop" at={9.28} x={540} y={930} w={620} /> : null}
      <Burst at={10.3} x={540} y={930} />
      <Label at={10.3} text="براند بيبيع" x={540} y={1300} color={B.maroon} />
    </>
  );
};

// ---------- scene 4: end card «تابعني، كل أسبوع بفرجيك كيف» ----------
const Pop: React.FC<{ at: number; children: React.ReactNode; top: number; style?: React.CSSProperties }> = ({ at, children, top, style }) => {
  const { t } = useAbs();
  const s = interpolate(t, [at, at + 0.25], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", top, width: "100%", display: "flex", justifyContent: "center", opacity: s, translate: `0px ${(1 - s) * 50}px`, fontFamily: amin, direction: "rtl", ...style }}>
      {children}
    </div>
  );
};

const Scene4: React.FC = () => {
  const { t } = useAbs();
  const pulse = t > 11.4 ? 1 + Math.max(0, Math.sin((t - 11.4) * 7)) * 0.05 : 1;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 30%, ${B.crimson}, ${B.maroon} 60%, #3e0f0f)` }} />
      <OliveLines />
      <Pop at={11.2} top={290} style={{ fontSize: 46, color: B.stone, letterSpacing: 16 }}>
        <span style={{ direction: "ltr" }}>NOVA LABS GROUP</span>
      </Pop>
      <Pop at={11.3} top={600}>
        <div style={{ background: B.olive, color: B.ink, fontSize: 124, padding: "0 120px 26px", borderRadius: 999, scale: String(pulse), boxShadow: "0 20px 60px rgba(0,0,0,0.35)" }}>تابعني</div>
      </Pop>
      <Pop at={12.1} top={880} style={{ fontSize: 110, color: B.white }}>كل أسبوع</Pop>
      <Pop at={12.66} top={1060} style={{ fontSize: 130, color: B.gold }}>بفرجيك كيف</Pop>
      <Pop at={13.3} top={1380} style={{ fontSize: 58, color: B.white }}>
        <span style={{ direction: "ltr" }}>@salahhammal1</span>
      </Pop>
    </AbsoluteFill>
  );
};

export const VoiceTest: React.FC = () => {
  const { fps } = useT();
  const s = (sec: number) => Math.round(sec * fps);
  const sfx = (name: string) => staticFile(`sfx/${name}.mp3`);
  return (
    <AbsoluteFill style={{ backgroundColor: B.stone }}>
      <StoneBackground />
      <OliveLines />

      <Span from={0} to={CUT.s2} name="1 Hook"><Scene1 /></Span>
      <Span from={CUT.s2} to={CUT.s3} name="2 Reasons"><Scene2 /></Span>
      <Span from={CUT.s3} to={CUT.s4} name="3 Brand"><Scene3 /></Span>
      <Span from={CUT.s4} to={CUT.end} name="4 End card"><Scene4 /></Span>

      <BrandCaptions words={words as Word[]} until={CUT.s4} />

      <TagWipe at={CUT.s2} color={B.gray} />
      <TagWipe at={CUT.s3} color={B.olive} />
      <TagWipe at={CUT.s4} color={B.maroon} />
      <ProgressBar />

      {/* ---------- audio ---------- */}
      <Audio src={staticFile("voice-test/voice.mp3")} />
      <Audio
        src={sfx("music-bed")}
        loop
        volume={(f) => interpolate(f / fps, [0, 0.5, CUT.s4, CUT.s4 + 0.6, CUT.end - 0.8, CUT.end], [0, 0.12, 0.12, 0.22, 0.22, 0], clamp)}
      />
      <Sequence from={s(0.3)} name="sfx shop"><Audio src={sfx("pop")} volume={0.4} /></Sequence>
      <Sequence from={s(2.46)} name="sfx cart"><Audio src={sfx("pop")} volume={0.45} /></Sequence>
      {[CUT.s2, CUT.s3, CUT.s4].map((c) => (
        <Sequence key={c} from={s(c - 0.22)} name={`sfx wipe ${c}`}><Audio src={sfx("whoosh")} volume={0.45} /></Sequence>
      ))}
      <Sequence from={s(4.83)} name="sfx x1"><Audio src={sfx("glitch")} volume={0.25} /></Sequence>
      <Sequence from={s(5.49)} name="sfx x2"><Audio src={sfx("glitch")} volume={0.25} /></Sequence>
      <Sequence from={s(6.49)} name="sfx x3"><Audio src={sfx("glitch")} volume={0.25} /></Sequence>
      <Sequence from={s(9.28)} name="sfx swap"><Audio src={sfx("whoosh")} volume={0.35} /></Sequence>
      <Sequence from={s(10.3)} name="sfx brand"><Audio src={sfx("impact")} volume={0.45} /></Sequence>
      <Sequence from={s(11.3)} name="sfx follow"><Audio src={sfx("pop")} volume={0.6} /></Sequence>
    </AbsoluteFill>
  );
};
