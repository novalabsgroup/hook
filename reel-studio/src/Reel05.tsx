// Reel 5 — "صرفت ألف دولار ع الإعلانات… وما بعت ولا قطعة؟" (Thu 5/11).
// Brand motion graphics + element images. 1000$ / reach are a hypothetical scenario for the viewer, not client data.
// Word timings: audio/reel-05/words.json. Scene cuts sit in the pauses between lines.
import React from "react";
import { AbsoluteFill, Sequence, interpolate, spring, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { B, amin, clamp } from "./brand";
import {
  BigWord,
  BrandCaptions,
  Burst,
  El,
  EmptyBubble,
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
import words from "./reel05-words.json";

const CUT = { s2: 3.67, s3: 9.37, s4: 16.49, s5: 20.18, s6: 26.17, s7: 30.64, end: 36 };
export const REEL05_SECONDS = CUT.end;

// ---------- scene 1: «صرفت ألف دولار ع الإعلانات… وما بعت ولا قطعة؟» ----------
const Scene1: React.FC = () => {
  const { t } = useAbs();
  const fly = interpolate(t, [1.3, 2.1], [0, 1], { ...clamp, easing: (x) => x * x });
  return (
    <>
      <TopTag at={0.08} color={B.maroon} text="1000$ ولا مبيعة" textColor={B.maroon} width={860} />
      <El src="megaphone" at={1.05} x={800} y={760} w={420} from="right" />
      <div style={{ position: "absolute", inset: 0, translate: `${fly * 260}px ${-fly * 60}px`, scale: String(1 - fly * 0.6), opacity: 1 - fly }}>
        <El src="money-stack" at={0.1} x={400} y={800} w={480} />
      </div>
      <Label at={2.6} text="المبيعات" x={540} y={1000} color={B.gray} />
      <BigWord at={3.0} text="0" top={1090} size={210} color={B.crimson} />
    </>
  );
};

// ---------- scene 2: «إنستغرام ما سرقك. الإعلان وصل لآلاف الناس… بس ما حدا اشترى» ----------
const Bar: React.FC<{ label: string; fill: number; color: string; top: number; value: string; valueColor: string }> = ({ label, fill, color, top, value, valueColor }) => (
  <div style={{ position: "absolute", top, left: 110, right: 110, direction: "rtl", fontFamily: amin }}>
    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 62, color: B.ink, marginBottom: 14 }}>
      <span>{label}</span>
      <span style={{ color: valueColor }}>{value}</span>
    </div>
    <div style={{ height: 64, borderRadius: 32, background: "rgba(255,255,255,0.55)", border: `5px solid ${B.ink}`, overflow: "hidden" }}>
      <div style={{ height: "100%", width: `${fill * 100}%`, background: color, borderRadius: 32 }} />
    </div>
  </div>
);

const Scene2: React.FC = () => {
  const { t } = useAbs();
  const reach = interpolate(t, [5.84, 7.6], [0, 1], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 3) });
  const appear = interpolate(t, [3.75, 4.1], [0, 1], clamp);
  return (
    <>
      <TopTag at={3.8} color={B.olive} text="الإعلان وصل" textColor={B.ink} width={820} />
      <div style={{ position: "absolute", inset: 0, opacity: appear }}>
        <Bar label="الوصول" fill={reach} color={B.olive} top={520} value={reach > 0.98 ? "آلاف" : ""} valueColor={B.ink} />
        <Bar label="المبيعات" fill={0} color={B.crimson} top={760} value="0" valueColor={B.crimson} />
      </div>
      <El src="empty-cart" at={8.4} x={540} y={1180} w={420} />
    </>
  );
};

// ---------- scene 3: «لأنّه الإعلان بس بيوصّل الرّسالة… وإذا الرّسالة ضعيفة، عم تدفع لتوصّل شي ما بيقنع» ----------
const Scene3: React.FC = () => {
  const { t } = useAbs();
  const pay = interpolate(t, [14.3, 15.3], [0, 1], { ...clamp, easing: (x) => x * x });
  return (
    <>
      <TopTag at={9.5} color={B.maroon} text="بس بيوصّل" textColor={B.maroon} width={820} />
      <Floor top={1240} />
      <El src="megaphone" at={9.6} x={330} y={960} w={460} />
      <EmptyBubble at={11.1} x={560} y={600} />
      <div style={{ position: "absolute", left: 560, top: 600, width: 300, height: 220 }}>
        <StrikeX at={13.25} size={200} />
      </div>
      <Label at={13.2} text="ضعيفة" x={710} y={880} color={B.crimson} />
      {t >= 14.2 ? (
        <div style={{ position: "absolute", inset: 0, translate: `${-pay * 380}px ${-pay * 120}px`, scale: String(1 - pay * 0.5), opacity: 1 - pay * 0.9 }}>
          <El src="money-stack" at={14.2} x={820} y={1080} w={300} />
        </div>
      ) : null}
    </>
  );
};

// ---------- scene 4: «صورة عاديّة، كلام عام، وما في سبب يشتري هلّأ» ----------
const Weak: React.FC<{ at: number; text: string; top: number }> = ({ at, text, top }) => {
  // inside a Span the frame is relative, so build the spring from absolute time
  const { frame, fps } = useAbs();
  const s = spring({ frame: frame - Math.round(at * fps), fps, config: { damping: 14, mass: 0.7 } });
  return (
    <div style={{ position: "absolute", top, width: "100%", display: "flex", justifyContent: "center", translate: `${(1 - s) * 1100}px 0px`, opacity: s }}>
      <div style={{ position: "relative" }}>
        <Tag color={B.gray} text={text} textColor={B.ink} width={800} />
        {/* X sits on the tag's solid head (right side), clear of the text */}
        <div style={{ position: "absolute", left: 800 - 225, top: -30, width: 230, height: 230 }}>
          <StrikeX at={at + 0.35} size={170} />
        </div>
      </div>
    </div>
  );
};

const Scene4: React.FC = () => (
  <>
    <AbsoluteFill style={{ backgroundColor: "rgba(91,94,92,0.22)" }} />
    <Weak at={16.66} text="صورة عادية" top={330} />
    <Weak at={17.7} text="كلام عام" top={620} />
    <Weak at={18.6} text="ما في سبب يشتري" top={910} />
  </>
);

// ---------- scene 5: «الإعلان النّاجح بيبلش بمحتوى بيوقّف السكرول… وبعدين منصرف عليه» ----------
const Scene5: React.FC = () => {
  const { t } = useAbs();
  const glow = interpolate(t, [20.9, 21.6], [0, 1], clamp);
  return (
    <>
      <TopTag at={20.4} color={B.olive} text="بيوقّف السكرول" textColor={B.ink} width={900} />
      <div style={{ position: "absolute", left: 540 - 380, top: 560, width: 760, height: 760, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,214,120,0.6), transparent 65%)", opacity: glow }} />
      <Floor top={1260} />
      <El src="jacket" at={20.9} x={540} y={930} w={560} />
      <Burst at={23.4} x={540} y={930} />
      <El src="money-stack" at={24.35} x={850} y={1200} w={300} from="right" />
      <Label at={25.3} text="وبعدين إعلان" x={330} y={1250} color={B.maroon} />
    </>
  );
};

// ---------- scene 6: «يعني المشكلة مو بالإعلان… المشكلة باللي جوّا الإعلان» ----------
const Scene6: React.FC = () => {
  const { t } = useAbs();
  const strike = interpolate(t, [27.6, 27.95], [0, 1], clamp);
  return (
    <>
      <div style={{ position: "relative" }}>
        <BigWord at={26.95} text="مو بالإعلان" top={430} size={150} color={B.gray} />
        <div style={{ position: "absolute", top: 530, left: 540 - 340, width: 680 * strike, height: 16, background: B.crimson, borderRadius: 8, rotate: "-4deg" }} />
      </div>
      <BigWord at={29.1} text="باللي جوّاه" top={800} size={180} color={B.maroon} underline={B.gold} />
    </>
  );
};

// ---------- scene 7: end card ----------
const Pop: React.FC<{ at: number; children: React.ReactNode; top: number; style?: React.CSSProperties }> = ({ at, children, top, style }) => {
  const { t } = useAbs();
  const s = interpolate(t, [at, at + 0.25], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", top, width: "100%", display: "flex", justifyContent: "center", opacity: s, translate: `0px ${(1 - s) * 50}px`, fontFamily: amin, direction: "rtl", ...style }}>
      {children}
    </div>
  );
};

const Scene7: React.FC = () => {
  const { t } = useAbs();
  const pulse = t > 33.1 ? 1 + Math.max(0, Math.sin((t - 33.1) * 7)) * 0.05 : 1;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 30%, ${B.crimson}, ${B.maroon} 60%, #3e0f0f)` }} />
      <OliveLines />
      <Pop at={30.7} top={290} style={{ fontSize: 46, color: B.stone, letterSpacing: 16 }}>
        <span style={{ direction: "ltr" }}>NOVA LABS GROUP</span>
      </Pop>
      <Pop at={30.72} top={420}>
        <div style={{ background: B.olive, color: B.ink, fontSize: 68, padding: "0 52px 12px", borderRadius: 999 }}>نصيحة الأسبوع</div>
      </Pop>
      <Pop at={30.78} top={600} style={{ fontSize: 124, color: B.white }}>قبل ما تصرف</Pop>
      <Pop at={31.9} top={790} style={{ fontSize: 160, color: B.gold }}>ولا دولار</Pop>
      <Pop at={32.96} top={1110}>
        <div style={{ background: B.olive, color: B.ink, fontSize: 124, padding: "0 120px 26px", borderRadius: 999, scale: String(pulse), boxShadow: "0 20px 60px rgba(0,0,0,0.35)" }}>تابعني</div>
      </Pop>
      <Pop at={33.2} top={1380} style={{ fontSize: 58, color: B.white }}>
        <span style={{ direction: "ltr" }}>@salahhammal1</span>
      </Pop>
    </AbsoluteFill>
  );
};

export const Reel05: React.FC = () => {
  const { fps } = useT();
  const s = (sec: number) => Math.round(sec * fps);
  const sfx = (name: string) => staticFile(`sfx/${name}.mp3`);
  return (
    <AbsoluteFill style={{ backgroundColor: B.stone }}>
      <StoneBackground />
      <OliveLines />

      <Span from={0} to={CUT.s2} name="1 Hook"><Scene1 /></Span>
      <Span from={CUT.s2} to={CUT.s3} name="2 Reach no sales"><Scene2 /></Span>
      <Span from={CUT.s3} to={CUT.s4} name="3 Weak message"><Scene3 /></Span>
      <Span from={CUT.s4} to={CUT.s5} name="4 Three mistakes"><Scene4 /></Span>
      <Span from={CUT.s5} to={CUT.s6} name="5 Content first"><Scene5 /></Span>
      <Span from={CUT.s6} to={CUT.s7} name="6 The real problem"><Scene6 /></Span>
      <Span from={CUT.s7} to={CUT.end} name="7 End card"><Scene7 /></Span>

      <BrandCaptions words={words as Word[]} until={CUT.s7} />

      <TagWipe at={CUT.s2} color={B.olive} />
      <TagWipe at={CUT.s3} color={B.maroon} />
      <TagWipe at={CUT.s4} color={B.gray} />
      <TagWipe at={CUT.s5} color={B.olive} />
      <TagWipe at={CUT.s6} color={B.ink} />
      <TagWipe at={CUT.s7} color={B.maroon} />
      <ProgressBar />

      {/* ---------- audio ---------- */}
      <Audio src={staticFile("reel-05/voice.mp3")} />
      <Audio
        src={sfx("music-bed")}
        loop
        volume={(f) => interpolate(f / fps, [0, 0.5, CUT.s7, CUT.s7 + 0.6, CUT.end - 0.8, CUT.end], [0, 0.12, 0.12, 0.22, 0.22, 0], clamp)}
      />
      <Sequence from={s(0.1)} name="sfx money"><Audio src={sfx("cashing")} volume={0.45} /></Sequence>
      <Sequence from={s(1.3)} name="sfx fly"><Audio src={sfx("whoosh")} volume={0.35} /></Sequence>
      <Sequence from={s(3.0)} name="sfx zero"><Audio src={sfx("impact")} volume={0.5} /></Sequence>
      {[CUT.s2, CUT.s3, CUT.s4, CUT.s5, CUT.s6, CUT.s7].map((c) => (
        <Sequence key={c} from={s(c - 0.22)} name={`sfx wipe ${c}`}><Audio src={sfx("whoosh")} volume={0.45} /></Sequence>
      ))}
      <Sequence from={s(8.4)} name="sfx cart"><Audio src={sfx("pop")} volume={0.45} /></Sequence>
      <Sequence from={s(11.1)} name="sfx bubble"><Audio src={sfx("pop")} volume={0.4} /></Sequence>
      <Sequence from={s(13.25)} name="sfx weak"><Audio src={sfx("glitch")} volume={0.3} /></Sequence>
      <Sequence from={s(14.3)} name="sfx pay"><Audio src={sfx("whoosh")} volume={0.3} /></Sequence>
      <Sequence from={s(17.01)} name="sfx x1"><Audio src={sfx("glitch")} volume={0.25} /></Sequence>
      <Sequence from={s(18.05)} name="sfx x2"><Audio src={sfx("glitch")} volume={0.25} /></Sequence>
      <Sequence from={s(18.95)} name="sfx x3"><Audio src={sfx("glitch")} volume={0.25} /></Sequence>
      <Sequence from={s(23.4)} name="sfx stop scroll"><Audio src={sfx("impact")} volume={0.45} /></Sequence>
      <Sequence from={s(24.35)} name="sfx then ads"><Audio src={sfx("cashing")} volume={0.4} /></Sequence>
      <Sequence from={s(27.6)} name="sfx strike"><Audio src={sfx("glitch")} volume={0.3} /></Sequence>
      <Sequence from={s(29.1)} name="sfx inside"><Audio src={sfx("pop")} volume={0.5} /></Sequence>
      <Sequence from={s(32.96)} name="sfx follow"><Audio src={sfx("pop")} volume={0.6} /></Sequence>
    </AbsoluteFill>
  );
};
