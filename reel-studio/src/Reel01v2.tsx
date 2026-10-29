// Reel 1 v2 — brand identity, voice G4, motion graphics + element images (no AI footage)
// Word timings: audio/reel-01/words.json (G4). Scene cuts sit in the pauses between lines.
import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, staticFile } from "remotion";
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
  MissingLogo,
  OliveLines,
  ProgressBar,
  Span,
  Stamp,
  StoneBackground,
  StrikeX,
  TagWipe,
  TopTag,
  Word,
  useAbs,
  useT,
} from "./kit";
import words from "./reel01-words.json";

const CUT = { s2: 6.0, s3: 9.3, s4: 11.95, s5: 16.95, s6: 20.85, s7: 24.6, end: 31 };
export const REEL01V2_SECONDS = CUT.end;

// ---------- scene 1: customer walks in… and out ----------
const Customer: React.FC = () => {
  const { t } = useAbs();
  const walkIn = interpolate(t, [0.1, 1.4], [1300, 720], clamp);
  const walkOut = interpolate(t, [2.5, 3.4], [0, 700], clamp);
  const facingLeft = t < 2.5 && !(t > 1.75 && t < 2.15); // "لفّ لفّة": glances back
  const walking = (t > 0.1 && t < 1.4) || t > 2.5;
  return (
    <div
      style={{
        position: "absolute",
        left: walkIn + walkOut - 165,
        top: 700,
        width: 330,
        translate: `0px ${walking ? Math.abs(Math.sin(t * 9)) * -14 : 0}px`,
        scale: facingLeft ? "-1 1" : "1 1",
      }}
    >
      <Img src={staticFile("elements/customer.png")} style={{ width: "100%", filter: "drop-shadow(0 30px 25px rgba(40,30,20,0.35))" }} />
    </div>
  );
};

const Countdown: React.FC<{ start: number; end: number }> = ({ start, end }) => {
  const { t } = useAbs();
  const n = Math.max(0, 8 - Math.floor(interpolate(t, [start, end], [0, 8], clamp)));
  const appear = interpolate(t, [start - 0.1, start + 0.1], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", left: 600, top: 600, width: 380, textAlign: "center", fontFamily: amin, fontSize: 380, lineHeight: 1, color: n <= 3 ? B.crimson : B.maroon, opacity: appear, scale: String(1 + (t < end ? ((t - start) * 8) % 1 : 0) * 0.06) }}>
      {n}
    </div>
  );
};

const Scene1: React.FC = () => {
  const { t } = useAbs();
  const gray = t >= 5.06 ? "grayscale(1) brightness(0.9)" : undefined;
  return (
    <>
      <TopTag at={0.05} color={B.maroon} badge="!" text="زبونك فات وطلع" textColor={B.maroon} width={900} />
      <Floor top={1150} />
      <El src="old-shop" at={0} x={330} y={900} w={600} out={3.45} />
      <Customer />
      <El src="stopwatch" at={3.42} x={330} y={880} w={480} imgStyle={{ filter: gray, rotate: `${Math.sin(t * 40) * (t < 4.9 ? 3 : 0)}deg` }} />
      <Countdown start={3.5} end={4.9} />
      <Stamp at={5.06} text="ما رح يرجع" top={1180} />
    </>
  );
};

// ---------- scene 2: why? not price, not goods ----------
const Scene2: React.FC = () => (
  <>
    <BigWord at={6.18} text="ليش؟" top={300} size={270} underline={B.olive} />
    <El src="price-tag" at={7.28} x={300} y={980} w={420}>
      <StrikeX at={7.6} size={300} />
    </El>
    <Label at={7.32} text="السعر" x={300} y={1200} />
    <El src="jacket" at={8.34} x={780} y={980} w={420}>
      <StrikeX at={8.7} size={300} />
    </El>
    <Label at={8.4} text="البضاعة" x={780} y={1200} />
  </>
);

// ---------- scene 3: reason 1 — facade ----------
const Scene3: React.FC = () => (
  <>
    <TopTag at={9.36} color={B.maroon} badge="1" text="الواجهة" textColor={B.maroon} />
    <Floor top={1270} />
    <El src="old-shop" at={9.45} x={500} y={960} w={720} />
    <EmptyBubble at={10.95} x={640} y={500} />
  </>
);

// ---------- scene 4: reason 2 — lighting ----------
const Scene4: React.FC = () => {
  const { t, frame } = useAbs();
  const on = [1, 1, 0, 1, 1, 1, 0.4, 1, 0, 1, 1, 1][Math.floor(frame / 3) % 12];
  const cheap = interpolate(t, [15.9, 16.3], [0, 1], clamp);
  return (
    <>
      <AbsoluteFill style={{ backgroundColor: B.ink, opacity: 0.32 + (1 - on) * 0.12 }} />
      <div style={{ position: "absolute", left: 540 - 260, top: 470, width: 520, height: 520, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,214,120,0.55), transparent 65%)", opacity: on * 0.9 }} />
      <TopTag at={12.0} color={B.olive} badge="2" text="الإضاءة" textColor={B.ink} />
      <El src="bulb" at={12.1} x={540} y={640} w={400} from="up" float={false}
        style={{ transformOrigin: "50% 0%", rotate: `${Math.sin(t * 2.4) * 6}deg` }}
        imgStyle={{ filter: `brightness(${0.75 + on * 0.35})` }} />
      <El src="jacket" at={14.0} x={540} y={1110} w={470}
        imgStyle={{ filter: `brightness(${0.85 - cheap * 0.25}) saturate(${1 - cheap * 0.7}) drop-shadow(0 30px 30px rgba(40,30,20,0.35))` }} />
      <El src="price-tag" at={15.9} x={820} y={1150} w={300} from="right" style={{ rotate: "-14deg" }}>
        <div style={{ position: "absolute", left: 40, right: 60, top: 120, bottom: 70, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: amin, fontSize: 64, color: B.crimson, rotate: "-8deg", direction: "rtl" }}>
          رخيصة
        </div>
      </El>
    </>
  );
};

// ---------- scene 5: reason 3 — no identity ----------
const Scene5: React.FC = () => {
  const { t } = useAbs();
  const forget = interpolate(t, [19.5, 20.3], [0, 1], clamp);
  return (
    <>
      <TopTag at={17.0} color={B.ink} badge="3" text="ما في هوية" textColor={B.ink} width={860} />
      <div style={{ position: "absolute", inset: 0, opacity: 1 - forget * 0.75, filter: `blur(${forget * 8}px)`, translate: `0px ${-forget * 60}px` }}>
        <El src="plastic-bag" at={17.2} x={540} y={980} w={580} />
        <MissingLogo at={18.55} x={540} y={1010} />
      </div>
      {forget > 0
        ? [0, 1, 2, 3, 4].map((i) => (
            <div key={i} style={{ position: "absolute", left: 300 + i * 120, top: 1000 - forget * (260 + i * 60), fontFamily: amin, fontSize: 90 + (i % 2) * 40, color: B.maroon, opacity: Math.min(1, forget * 2) * (1 - forget * 0.6) }}>
              ؟
            </div>
          ))
        : null}
    </>
  );
};

// ---------- scene 6: same shop… now a brand ----------
const Scene6: React.FC = () => (
  <>
    <Floor top={1220} />
    <El src="old-shop" at={20.95} x={540} y={900} w={700} out={23.5} />
    <El src="brand-shop" at={23.42} x={540} y={900} w={740} float />
    <El src="jacket" at={22.2} x={850} y={1220} w={300} from="right" />
    <El src="brand-bag" at={23.6} x={230} y={1220} w={300} from="left" />
    <Burst at={23.44} x={540} y={900} />
    <BigWord at={23.95} text="صار براند" top={300} size={160} underline={B.gold} />
  </>
);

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
  const pulse = t > 29.2 ? 1 + Math.max(0, Math.sin((t - 29.2) * 7)) * 0.05 : 1;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 30%, ${B.crimson}, ${B.maroon} 60%, #3e0f0f)` }} />
      <OliveLines />
      <Pop at={24.7} top={290} style={{ fontSize: 46, color: B.stone, letterSpacing: 16 }}>
        <span style={{ direction: "ltr" }}>NOVA LABS GROUP</span>
      </Pop>
      <Pop at={24.78} top={420}>
        <div style={{ background: B.olive, color: B.ink, fontSize: 72, padding: "0 56px 14px", borderRadius: 999 }}>كل سبت</div>
      </Pop>
      <Pop at={25.34} top={570} style={{ fontSize: 124, color: B.white }}>بفرجيك مشروع</Pop>
      <Pop at={26.66} top={830} style={{ fontSize: 86, color: B.stone }}>وإذا بدك مشروعك</Pop>
      <Pop at={27.74} top={950} style={{ fontSize: 150, color: B.gold }}>يكون الجاي</Pop>
      <Pop at={28.86} top={1230}>
        <div style={{ background: B.olive, color: B.ink, fontSize: 124, padding: "0 120px 26px", borderRadius: 999, scale: String(pulse), boxShadow: "0 20px 60px rgba(0,0,0,0.35)" }}>تابعني</div>
      </Pop>
      <Pop at={29.0} top={1490} style={{ fontSize: 58, color: B.white }}>
        <span style={{ direction: "ltr" }}>@salahhammal1</span>
      </Pop>
    </AbsoluteFill>
  );
};

export const Reel01v2: React.FC = () => {
  const { fps } = useT();
  const s = (sec: number) => Math.round(sec * fps);
  const sfx = (name: string) => staticFile(`sfx/${name}.mp3`);
  return (
    <AbsoluteFill style={{ backgroundColor: B.stone }}>
      <StoneBackground />
      <OliveLines />

      <Span from={0} to={CUT.s2} name="1 Hook"><Scene1 /></Span>
      <Span from={CUT.s2} to={CUT.s3} name="2 Why"><Scene2 /></Span>
      <Span from={CUT.s3} to={CUT.s4} name="3 Facade"><Scene3 /></Span>
      <Span from={CUT.s4} to={CUT.s5} name="4 Lighting"><Scene4 /></Span>
      <Span from={CUT.s5} to={CUT.s6} name="5 Identity"><Scene5 /></Span>
      <Span from={CUT.s6} to={CUT.s7} name="6 Brand"><Scene6 /></Span>
      <Span from={CUT.s7} to={CUT.end} name="7 End card"><Scene7 /></Span>

      <BrandCaptions words={words as Word[]} until={CUT.s7} />

      <TagWipe at={CUT.s2} color={B.maroon} />
      <TagWipe at={CUT.s3} color={B.olive} />
      <TagWipe at={CUT.s4} color={B.ink} />
      <TagWipe at={CUT.s5} color={B.maroon} />
      <TagWipe at={CUT.s6} color={B.olive} />
      <TagWipe at={CUT.s7} color={B.maroon} />
      <ProgressBar />

      {/* ---------- audio ---------- */}
      <Audio src={staticFile("reel-01/voice.mp3")} />
      <Audio
        src={sfx("music-bed")}
        loop
        volume={(f) => interpolate(f / fps, [0, 0.5, CUT.s7, CUT.s7 + 0.6, CUT.end - 0.8, CUT.end], [0, 0.12, 0.12, 0.22, 0.22, 0], clamp)}
      />
      <Sequence from={0} name="sfx open"><Audio src={sfx("impact")} volume={0.4} /></Sequence>
      <Sequence from={s(0.1)} name="sfx tag in"><Audio src={sfx("whoosh")} volume={0.35} /></Sequence>
      <Sequence from={s(2.5)} name="sfx walk out"><Audio src={sfx("whoosh")} volume={0.3} /></Sequence>
      <Sequence from={s(3.42)} name="sfx stopwatch"><Audio src={sfx("pop")} volume={0.5} /></Sequence>
      <Sequence from={s(3.5)} durationInFrames={s(1.45)} name="sfx tick"><Audio src={sfx("tick")} volume={0.35} /></Sequence>
      <Sequence from={s(5.04)} name="sfx stamp"><Audio src={sfx("impact")} volume={0.6} /></Sequence>
      <Sequence from={s(5.06)} name="sfx stamp glitch"><Audio src={sfx("glitch")} volume={0.25} /></Sequence>
      {[CUT.s2, CUT.s3, CUT.s4, CUT.s5, CUT.s6, CUT.s7].map((c) => (
        <Sequence key={c} from={s(c - 0.22)} name={`sfx wipe ${c}`}><Audio src={sfx("whoosh")} volume={0.45} /></Sequence>
      ))}
      <Sequence from={s(6.18)} name="sfx why"><Audio src={sfx("pop")} volume={0.5} /></Sequence>
      <Sequence from={s(7.6)} name="sfx x price"><Audio src={sfx("glitch")} volume={0.3} /></Sequence>
      <Sequence from={s(8.7)} name="sfx x goods"><Audio src={sfx("glitch")} volume={0.3} /></Sequence>
      <Sequence from={s(9.36)} name="sfx tag 1"><Audio src={sfx("pop")} volume={0.4} /></Sequence>
      <Sequence from={s(10.95)} name="sfx bubble"><Audio src={sfx("pop")} volume={0.4} /></Sequence>
      <Sequence from={s(12.0)} name="sfx tag 2"><Audio src={sfx("pop")} volume={0.4} /></Sequence>
      <Sequence from={s(15.9)} name="sfx cheap tag"><Audio src={sfx("pop")} volume={0.5} /></Sequence>
      <Sequence from={s(17.0)} name="sfx tag 3"><Audio src={sfx("pop")} volume={0.4} /></Sequence>
      <Sequence from={s(18.55)} name="sfx logo?"><Audio src={sfx("pop")} volume={0.45} /></Sequence>
      <Sequence from={s(23.42)} name="sfx brand"><Audio src={sfx("cashing")} volume={0.55} /></Sequence>
      <Sequence from={s(28.86)} name="sfx follow"><Audio src={sfx("pop")} volume={0.6} /></Sequence>
    </AbsoluteFill>
  );
};
