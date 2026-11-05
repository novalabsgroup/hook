// Reel 1 — German version (3/11) of Reel01v2: same scenes, German text, left-to-right layout.
// Voice: Helmut Clark (ElevenLabs, eleven_v4, G4 line takes) → audio/de/reel-01/lines/voice.wav.
// Every event sits on the German word that triggers it (timings from Scribe: de-reel01-words.json).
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
  LangDir,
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
import words from "./de-reel01-words.json";

const CUT = { s2: 7.29, s3: 11.7, s4: 14.59, s5: 19.37, s6: 24.23, s7: 28.59, end: 36 };
export const REEL01DE_SECONDS = CUT.end;

// ---------- scene 1: «Ein Kunde kommt in deinen Laden… schaut sich kurz um – und geht.» ----------
const Customer: React.FC = () => {
  const { t } = useAbs();
  const walkIn = interpolate(t, [0.1, 1.6], [1300, 720], clamp);
  const walkOut = interpolate(t, [3.3, 4.1], [0, 700], clamp);
  const facingLeft = t < 3.3 && !(t > 2.2 && t < 2.8); // «schaut sich kurz um»: glances back
  const walking = (t > 0.1 && t < 1.6) || t > 3.3;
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
  const gray = t >= 6.24 ? "grayscale(1) brightness(0.9)" : undefined;
  return (
    <>
      <TopTag at={0.05} color={B.maroon} badge="!" text="Rein und raus" textColor={B.maroon} width={900} />
      <Floor top={1150} />
      <El src="old-shop" at={0} x={330} y={900} w={600} out={4.15} />
      <Customer />
      <El src="stopwatch" at={4.2} x={330} y={880} w={480} imgStyle={{ filter: gray, rotate: `${Math.sin(t * 40) * (t < 5.8 ? 3 : 0)}deg` }} />
      <Countdown start={4.3} end={5.8} />
      <Stamp at={6.24} text="Für immer weg" top={1180} />
    </>
  );
};

// ---------- scene 2: «Warum? Nicht wegen des Preises… und nicht wegen der Ware.» ----------
const Scene2: React.FC = () => (
  <>
    <BigWord at={7.44} text="Warum?" top={300} size={230} underline={B.olive} />
    <El src="price-tag" at={8.48} x={300} y={980} w={420}>
      <StrikeX at={9.2} size={300} />
    </El>
    <Label at={8.5} text="Preis" x={300} y={1200} />
    <El src="jacket" at={10.16} x={780} y={980} w={420}>
      <StrikeX at={10.8} size={300} />
    </El>
    <Label at={10.2} text="Ware" x={780} y={1200} />
  </>
);

// ---------- scene 3: «Eins: Dein Schaufenster sagt nichts.» ----------
const Scene3: React.FC = () => (
  <>
    <TopTag at={11.86} color={B.maroon} badge="1" text="Schaufenster" textColor={B.maroon} width={860} />
    <Floor top={1270} />
    <El src="old-shop" at={11.95} x={500} y={960} w={720} />
    <EmptyBubble at={13.64} x={640} y={500} />
  </>
);

// ---------- scene 4: «Zwei: Das Licht lässt selbst dein schönstes Stück billig aussehen.» ----------
const Scene4: React.FC = () => {
  const { t, frame } = useAbs();
  const on = [1, 1, 0, 1, 1, 1, 0.4, 1, 0, 1, 1, 1][Math.floor(frame / 3) % 12];
  const cheap = interpolate(t, [18.28, 18.7], [0, 1], clamp);
  return (
    <>
      <AbsoluteFill style={{ backgroundColor: B.ink, opacity: 0.32 + (1 - on) * 0.12 }} />
      <div style={{ position: "absolute", left: 540 - 260, top: 470, width: 520, height: 520, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,214,120,0.55), transparent 65%)", opacity: on * 0.9 }} />
      <TopTag at={14.8} color={B.olive} badge="2" text="Licht" textColor={B.ink} />
      <El src="bulb" at={14.9} x={540} y={640} w={400} from="up" float={false}
        style={{ transformOrigin: "50% 0%", rotate: `${Math.sin(t * 2.4) * 6}deg` }}
        imgStyle={{ filter: `brightness(${0.75 + on * 0.35})` }} />
      <El src="jacket" at={16.94} x={540} y={1110} w={470}
        imgStyle={{ filter: `brightness(${0.85 - cheap * 0.25}) saturate(${1 - cheap * 0.7}) drop-shadow(0 30px 30px rgba(40,30,20,0.35))` }} />
      <El src="price-tag" at={18.28} x={820} y={1150} w={300} from="right" style={{ rotate: "-14deg" }}>
        <div style={{ position: "absolute", left: 40, right: 60, top: 120, bottom: 70, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: amin, fontSize: 64, color: B.crimson, rotate: "-8deg" }}>
          billig
        </div>
      </El>
    </>
  );
};

// ---------- scene 5: «Drei: Du hast keine Marke… also erinnert sich niemand an dich.» ----------
const Scene5: React.FC = () => {
  const { t } = useAbs();
  const forget = interpolate(t, [22.62, 23.6], [0, 1], clamp);
  return (
    <>
      <TopTag at={19.54} color={B.ink} badge="3" text="Keine Marke" textColor={B.ink} width={860} />
      <div style={{ position: "absolute", inset: 0, opacity: 1 - forget * 0.75, filter: `blur(${forget * 8}px)`, translate: `0px ${-forget * 60}px` }}>
        <El src="plastic-bag" at={19.7} x={540} y={980} w={580} />
        <MissingLogo at={21.28} x={540} y={1010} />
      </div>
      {forget > 0
        ? [0, 1, 2, 3, 4].map((i) => (
            <div key={i} style={{ position: "absolute", left: 300 + i * 120, top: 1000 - forget * (260 + i * 60), fontFamily: amin, fontSize: 90 + (i % 2) * 40, color: B.maroon, opacity: Math.min(1, forget * 2) * (1 - forget * 0.6) }}>
              ?
            </div>
          ))
        : null}
    </>
  );
};

// ---------- scene 6: «Gleicher Laden, gleiche Ware… aber jetzt eine Marke.» ----------
const Scene6: React.FC = () => (
  <>
    <Floor top={1220} />
    <El src="old-shop" at={24.4} x={540} y={900} w={700} out={27.2} />
    <El src="brand-shop" at={27.14} x={540} y={900} w={740} float />
    <El src="jacket" at={25.5} x={850} y={1220} w={300} from="right" />
    <El src="brand-bag" at={27.3} x={230} y={1220} w={300} from="left" />
    <Burst at={27.16} x={540} y={900} />
    <BigWord at={27.68} text="Eine Marke!" top={300} size={150} underline={B.gold} />
  </>
);

// ---------- scene 7: end card «Jeden Samstag zeige ich dir ein Projekt. Soll deins das nächste sein? Folge mir!» ----------
const Pop: React.FC<{ at: number; children: React.ReactNode; top: number; style?: React.CSSProperties }> = ({ at, children, top, style }) => {
  const { t } = useAbs();
  const s = interpolate(t, [at, at + 0.25], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", top, width: "100%", display: "flex", justifyContent: "center", opacity: s, translate: `0px ${(1 - s) * 50}px`, fontFamily: amin, ...style }}>
      {children}
    </div>
  );
};

const Scene7: React.FC = () => {
  const { t } = useAbs();
  const pulse = t > 33.3 ? 1 + Math.max(0, Math.sin((t - 33.3) * 7)) * 0.05 : 1;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 30%, ${B.crimson}, ${B.maroon} 60%, #3e0f0f)` }} />
      <OliveLines />
      <Pop at={28.7} top={290} style={{ fontSize: 46, color: B.stone, letterSpacing: 16 }}>NOVA LABS GROUP</Pop>
      <Pop at={28.78} top={420}>
        <div style={{ background: B.olive, color: B.ink, fontSize: 72, padding: "0 56px 14px", borderRadius: 999 }}>Jeden Samstag</div>
      </Pop>
      <Pop at={29.66} top={570} style={{ fontSize: 112, color: B.white }}>ein Projekt</Pop>
      <Pop at={31.2} top={830} style={{ fontSize: 86, color: B.stone }}>Soll deins</Pop>
      <Pop at={31.8} top={950} style={{ fontSize: 112, color: B.gold }}>das nächste sein?</Pop>
      <Pop at={33.02} top={1230}>
        <div style={{ background: B.olive, color: B.ink, fontSize: 124, padding: "0 110px 26px", borderRadius: 999, scale: String(pulse), boxShadow: "0 20px 60px rgba(0,0,0,0.35)" }}>Folge mir</div>
      </Pop>
      <Pop at={33.2} top={1490} style={{ fontSize: 58, color: B.white }}>@salahhammal1</Pop>
    </AbsoluteFill>
  );
};

export const Reel01De: React.FC = () => {
  const { fps } = useT();
  const s = (sec: number) => Math.round(sec * fps);
  const sfx = (name: string) => staticFile(`sfx/${name}.mp3`);
  return (
    <LangDir dir="ltr">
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
        <Audio src={staticFile("de/reel-01/voice.wav")} />
        <Audio
          src={sfx("music-bed")}
          loop
          volume={(f) => interpolate(f / fps, [0, 0.5, CUT.s7, CUT.s7 + 0.6, CUT.end - 0.8, CUT.end], [0, 0.12, 0.12, 0.22, 0.22, 0], clamp)}
        />
        <Sequence from={0} name="sfx open"><Audio src={sfx("impact")} volume={0.4} /></Sequence>
        <Sequence from={s(0.1)} name="sfx tag in"><Audio src={sfx("whoosh")} volume={0.35} /></Sequence>
        <Sequence from={s(3.3)} name="sfx walk out"><Audio src={sfx("whoosh")} volume={0.3} /></Sequence>
        <Sequence from={s(4.2)} name="sfx stopwatch"><Audio src={sfx("pop")} volume={0.5} /></Sequence>
        <Sequence from={s(4.3)} durationInFrames={s(1.5)} name="sfx tick"><Audio src={sfx("tick")} volume={0.35} /></Sequence>
        <Sequence from={s(6.22)} name="sfx stamp"><Audio src={sfx("impact")} volume={0.6} /></Sequence>
        <Sequence from={s(6.24)} name="sfx stamp glitch"><Audio src={sfx("glitch")} volume={0.25} /></Sequence>
        {[CUT.s2, CUT.s3, CUT.s4, CUT.s5, CUT.s6, CUT.s7].map((c) => (
          <Sequence key={c} from={s(c - 0.22)} name={`sfx wipe ${c}`}><Audio src={sfx("whoosh")} volume={0.45} /></Sequence>
        ))}
        <Sequence from={s(7.44)} name="sfx why"><Audio src={sfx("pop")} volume={0.5} /></Sequence>
        <Sequence from={s(9.2)} name="sfx x price"><Audio src={sfx("glitch")} volume={0.3} /></Sequence>
        <Sequence from={s(10.8)} name="sfx x goods"><Audio src={sfx("glitch")} volume={0.3} /></Sequence>
        <Sequence from={s(11.86)} name="sfx tag 1"><Audio src={sfx("pop")} volume={0.4} /></Sequence>
        <Sequence from={s(13.64)} name="sfx bubble"><Audio src={sfx("pop")} volume={0.4} /></Sequence>
        <Sequence from={s(14.8)} name="sfx tag 2"><Audio src={sfx("pop")} volume={0.4} /></Sequence>
        <Sequence from={s(18.28)} name="sfx cheap tag"><Audio src={sfx("pop")} volume={0.5} /></Sequence>
        <Sequence from={s(19.54)} name="sfx tag 3"><Audio src={sfx("pop")} volume={0.4} /></Sequence>
        <Sequence from={s(21.28)} name="sfx logo?"><Audio src={sfx("pop")} volume={0.45} /></Sequence>
        <Sequence from={s(27.14)} name="sfx brand"><Audio src={sfx("cashing")} volume={0.55} /></Sequence>
        <Sequence from={s(33.02)} name="sfx follow"><Audio src={sfx("pop")} volume={0.6} /></Sequence>
      </AbsoluteFill>
    </LangDir>
  );
};
