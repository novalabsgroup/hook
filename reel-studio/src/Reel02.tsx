// Reel 2 — "شايف هاد؟ مو فيلم" — Nova concept restaurant site (milano-mauve.vercel.app).
// Brand motion graphics + real screen recordings of the site (tools/recorder) inside a phone frame.
// Word timings: audio/reel-02/words.json. Scene cuts sit in the pauses between lines.
import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { B, amin, clamp } from "./brand";
import {
  BigWord,
  BrandCaptions,
  Burst,
  El,
  Label,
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
import words from "./reel02-words.json";

const CUT = { s2: 4.11, s3: 9.17, s4: 14.26, s5: 18.04, s6: 21.55, s7: 25.52, end: 31 };
export const REEL02_SECONDS = CUT.end;

// ---------- phone frame with a site recording inside ----------
// `at` = absolute second the clip starts playing, `clipFrom` = second inside the source file.
const SiteVideo: React.FC<{ src: string; at: number; clipFrom?: number; rate?: number; style?: React.CSSProperties }> = ({
  src,
  at,
  clipFrom = 0,
  rate = 1,
  style,
}) => {
  const { frame: abs, fps } = useAbs();
  const offset = abs - useCurrentFrame(); // start frame of the enclosing Span
  return (
    <Sequence from={Math.round(at * fps) - offset} layout="none">
      <OffthreadVideo
        src={staticFile(`reel-02/${src}.mp4`)}
        trimBefore={Math.round(clipFrom * fps)}
        playbackRate={rate}
        muted
        style={{ width: "100%", height: "100%", objectFit: "cover", ...style }}
      />
    </Sequence>
  );
};

const Phone: React.FC<{ at: number; x?: number; top: number; w: number; children: React.ReactNode; tilt?: number }> = ({
  at,
  x = 540,
  top,
  w,
  children,
  tilt = 0,
}) => {
  const { t } = useAbs();
  const s = interpolate(t, [at, at + 0.35], [0, 1], clamp);
  const h = (w * 16) / 9;
  return (
    <div
      style={{
        position: "absolute",
        left: x - w / 2,
        top,
        width: w,
        height: h,
        borderRadius: w * 0.11,
        border: `${Math.round(w * 0.025)}px solid ${B.ink}`,
        background: B.ink,
        overflow: "hidden",
        boxShadow: "0 40px 80px rgba(40,25,15,0.45), 0 0 0 3px rgba(184,180,65,0.55)",
        scale: String(0.6 + 0.4 * s),
        opacity: s,
        rotate: `${tilt}deg`,
      }}
    >
      {children}
      <div style={{ position: "absolute", top: w * 0.025, left: "50%", width: w * 0.28, height: w * 0.06, marginLeft: -w * 0.14, borderRadius: 99, background: B.ink }} />
    </div>
  );
};

// cinematic black bars
const Letterbox: React.FC<{ from: number; to: number; size?: number }> = ({ from, to, size = 170 }) => {
  const { t } = useAbs();
  const k = Math.min(interpolate(t, [from, from + 0.3], [0, 1], clamp), interpolate(t, [to - 0.3, to], [1, 0], clamp));
  return (
    <>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: size * k, background: "#000" }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: size * k, background: "#000" }} />
    </>
  );
};

// ---------- scene 1: «شايف هاد؟ مو فيلم… هاد موقع مطعم من تصميمنا» ----------
const Scene1: React.FC = () => (
  <>
    <TopTag at={1.15} color={B.maroon} text="هاد مو فيلم" textColor={B.maroon} width={820} />
    <Phone at={0.0} top={470} w={540}>
      <SiteVideo src="site-a" at={0} rate={0.25} />
    </Phone>
    <Letterbox from={1.15} to={2.2} size={150} />
  </>
);

// ---------- scene 2: «بتفوت… والفرن عم يولّع… والبيتزا طالعة لعندك» ----------
const Scene2: React.FC = () => {
  const { t } = useAbs();
  const push = interpolate(t, [CUT.s2, CUT.s3], [1, 1.06], clamp);
  return (
    <>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 45%, #2a1f17, ${B.ink} 70%)` }} />
      <div style={{ position: "absolute", inset: 0, scale: String(push) }}>
        <Phone at={CUT.s2} top={150} w={700}>
          <SiteVideo src="site-pizza-slow" at={CUT.s2} />
        </Phone>
      </div>
      <Letterbox from={CUT.s2} to={CUT.s3 + 0.3} size={120} />
    </>
  );
};

// ---------- scene 3: «أغلب المطاعم بتبعتلك منيو PDF… وبتنساه أوّل ما تسكّره» ----------
const Scene3: React.FC = () => {
  const { t } = useAbs();
  const forget = interpolate(t, [12.25, 13.0], [0, 1], clamp);
  return (
    <>
      <AbsoluteFill style={{ backgroundColor: "rgba(91,94,92,0.28)" }} />
      <TopTag at={9.3} color={B.gray} text="منيو PDF" textColor={B.ink} width={760} />
      <div style={{ position: "absolute", inset: 0, opacity: 1 - forget * 0.7, filter: `blur(${forget * 10}px) grayscale(${0.4 + forget * 0.6})`, translate: `0px ${-forget * 50}px` }}>
        <El src="pdf-menu" at={9.4} x={540} y={900} w={720} from="up" style={{ rotate: "-5deg" }} />
      </div>
      <Stamp at={13.08} text="بينتسى" top={1180} />
    </>
  );
};

// ---------- scene 4: «والفكرة هون؟ الزبون يجوع قبل ما يخلّص سكرول» ----------
const Scene4: React.FC = () => (
  <>
    <TopTag at={14.4} color={B.olive} text="يجوع قبل ما يخلّص" textColor={B.ink} width={900} />
    <Phone at={CUT.s4} top={470} w={540}>
      <SiteVideo src="site-b" at={CUT.s4} rate={1.1} />
    </Phone>
  </>
);

// ---------- scene 5: «ويحجز طاولة… وهوّي لسّا عم يتفرّج» ----------
// site-a starts on the hero; its gold «Tisch reservieren» button sits at ~27.8% x, ~61.3% y of the frame.
// Zoom on it and slide it to the phone's centre.
const BTN = { x: 0.278, y: 0.613 };
const Scene5: React.FC = () => {
  const { t } = useAbs();
  const k = interpolate(t, [18.15, 18.75], [0, 1], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 3) });
  const ring = interpolate(t, [18.75, 18.95], [0, 1], clamp);
  const pulse = 1 + Math.max(0, Math.sin((t - 18.75) * 7)) * 0.06;
  const inner = 540 * 0.95; // phone content width (frame border is 2.5% each side)
  return (
    <>
      <TopTag at={18.12} color={B.maroon} text="احجز طاولة" textColor={B.maroon} width={820} />
      <Phone at={CUT.s5} top={470} w={540}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            transformOrigin: `${BTN.x * 100}% ${BTN.y * 100}%`,
            translate: `${(0.5 - BTN.x) * inner * k}px 0px`,
            scale: String(1 + 0.8 * k),
          }}
        >
          <SiteVideo src="site-a" at={CUT.s5} rate={0.2} />
        </div>
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: `${BTN.y * 100}%`,
            width: 450,
            height: 140,
            marginLeft: -225,
            marginTop: -70,
            borderRadius: 70,
            border: `8px solid ${B.olive}`,
            opacity: ring,
            scale: String(pulse * (0.8 + 0.2 * ring)),
          }}
        />
      </Phone>
      <Burst at={18.75} x={540} y={470 + 13 + ((540 * 16) / 9 - 27) * BTN.y} />
    </>
  );
};

// ---------- scene 6: «المنيو ما بيبيع… التجربة هي اللي بتبيع» ----------
const Scene6: React.FC = () => (
  <>
    <BigWord at={23.4} text="التجربة بتبيع" top={250} size={140} underline={B.gold} />
    <El src="pdf-menu" at={21.6} x={790} y={900} w={400} style={{ rotate: "6deg" }} imgStyle={{ filter: "grayscale(1) brightness(0.9)" }}>
      <StrikeX at={22.4} size={300} />
    </El>
    <Label at={21.7} text="المنيو" x={790} y={1150} color={B.gray} />
    <Phone at={23.35} x={300} top={560} w={380} tilt={-3}>
      <SiteVideo src="site-pizza-slow" at={23.35} clipFrom={2.6} />
    </Phone>
  </>
);

// ---------- scene 7: end card — comment «موقع» ----------
const Pop: React.FC<{ at: number; children: React.ReactNode; top: number; style?: React.CSSProperties }> = ({ at, children, top, style }) => {
  const { t } = useAbs();
  const s = interpolate(t, [at, at + 0.25], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", top, width: "100%", display: "flex", justifyContent: "center", opacity: s, translate: `0px ${(1 - s) * 50}px`, fontFamily: amin, direction: "rtl", ...style }}>
      {children}
    </div>
  );
};

const TypedWord: React.FC<{ at: number; text: string; perChar: number }> = ({ at, text, perChar }) => {
  const { t } = useAbs();
  const n = Math.max(0, Math.min(text.length, Math.floor((t - at) / perChar) + 1));
  const caret = t > at - 0.4 && Math.floor(t * 3) % 2 === 0;
  return (
    <span>
      {t >= at ? text.slice(0, n) : ""}
      <span style={{ opacity: caret ? 1 : 0, color: B.maroon }}>|</span>
    </span>
  );
};

const Scene7: React.FC = () => {
  const { t } = useAbs();
  const pulse = t > 28.3 ? 1 + Math.max(0, Math.sin((t - 28.3) * 7)) * 0.04 : 1;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 30%, ${B.crimson}, ${B.maroon} 60%, #3e0f0f)` }} />
      <OliveLines />
      <Pop at={25.6} top={250} style={{ fontSize: 46, color: B.stone, letterSpacing: 16 }}>
        <span style={{ direction: "ltr" }}>NOVA LABS GROUP</span>
      </Pop>
      <Pop at={25.62} top={370}>
        <div style={{ background: B.olive, color: B.ink, fontSize: 66, padding: "0 50px 12px", borderRadius: 999 }}>من شغل نوفا</div>
      </Pop>
      <Pop at={25.68} top={520} style={{ fontSize: 130, color: B.white }}>بدّك متله</Pop>
      <Pop at={26.32} top={690} style={{ fontSize: 130, color: B.gold }}>لمطعمك؟</Pop>
      <div style={{ position: "absolute", left: 540 - 330, top: 900, width: 660, height: 660, scale: String(pulse) }}>
        <El src="comment-bubble" at={27.2} x={330} y={330} w={660} float={false}>
          <div style={{ position: "absolute", left: 90, right: 70, top: 200, bottom: 290, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: amin, fontSize: 150, color: B.ink, direction: "rtl" }}>
            <TypedWord at={27.72} text="موقع" perChar={0.09} />
          </div>
        </El>
      </div>
      <Pop at={28.02} top={1520} style={{ fontSize: 72, color: B.white }}>اكتبلي بالتعليقات</Pop>
      <Pop at={28.6} top={1660} style={{ fontSize: 56, color: B.stone }}>
        <span style={{ direction: "ltr" }}>@salahhammal1</span>
      </Pop>
    </AbsoluteFill>
  );
};

export const Reel02: React.FC = () => {
  const { fps } = useT();
  const s = (sec: number) => Math.round(sec * fps);
  const sfx = (name: string) => staticFile(`sfx/${name}.mp3`);
  return (
    <AbsoluteFill style={{ backgroundColor: B.stone }}>
      <StoneBackground />
      <OliveLines />

      <Span from={0} to={CUT.s2} name="1 Hook"><Scene1 /></Span>
      <Span from={CUT.s2} to={CUT.s3} name="2 Film"><Scene2 /></Span>
      <Span from={CUT.s3} to={CUT.s4} name="3 PDF menu"><Scene3 /></Span>
      <Span from={CUT.s4} to={CUT.s5} name="4 Hungry"><Scene4 /></Span>
      <Span from={CUT.s5} to={CUT.s6} name="5 Book"><Scene5 /></Span>
      <Span from={CUT.s6} to={CUT.s7} name="6 Experience sells"><Scene6 /></Span>
      <Span from={CUT.s7} to={CUT.end} name="7 End card"><Scene7 /></Span>

      <BrandCaptions words={words as Word[]} until={CUT.s7} />

      <TagWipe at={CUT.s2} color={B.ink} />
      <TagWipe at={CUT.s3} color={B.gray} />
      <TagWipe at={CUT.s4} color={B.olive} />
      <TagWipe at={CUT.s5} color={B.maroon} />
      <TagWipe at={CUT.s6} color={B.olive} />
      <TagWipe at={CUT.s7} color={B.maroon} />
      <ProgressBar />

      {/* ---------- audio ---------- */}
      <Audio src={staticFile("reel-02/voice.mp3")} />
      <Audio
        src={sfx("music-bed")}
        loop
        volume={(f) => interpolate(f / fps, [0, 0.5, CUT.s7, CUT.s7 + 0.6, CUT.end - 0.8, CUT.end], [0, 0.12, 0.12, 0.22, 0.22, 0], clamp)}
      />
      <Sequence from={0} name="sfx open"><Audio src={sfx("pop")} volume={0.45} /></Sequence>
      <Sequence from={s(1.1)} name="sfx not a film"><Audio src={sfx("impact")} volume={0.5} /></Sequence>
      {[CUT.s2, CUT.s3, CUT.s4, CUT.s5, CUT.s6, CUT.s7].map((c) => (
        <Sequence key={c} from={s(c - 0.22)} name={`sfx wipe ${c}`}><Audio src={sfx("whoosh")} volume={0.45} /></Sequence>
      ))}
      <Sequence from={s(9.4)} name="sfx menu"><Audio src={sfx("pop")} volume={0.4} /></Sequence>
      <Sequence from={s(13.06)} name="sfx stamp"><Audio src={sfx("impact")} volume={0.55} /></Sequence>
      <Sequence from={s(13.08)} name="sfx stamp glitch"><Audio src={sfx("glitch")} volume={0.25} /></Sequence>
      <Sequence from={s(14.4)} name="sfx tag hungry"><Audio src={sfx("pop")} volume={0.4} /></Sequence>
      <Sequence from={s(18.75)} name="sfx book"><Audio src={sfx("cashing")} volume={0.5} /></Sequence>
      <Sequence from={s(22.4)} name="sfx x menu"><Audio src={sfx("glitch")} volume={0.3} /></Sequence>
      <Sequence from={s(23.4)} name="sfx experience"><Audio src={sfx("pop")} volume={0.5} /></Sequence>
      <Sequence from={s(27.2)} name="sfx bubble"><Audio src={sfx("pop")} volume={0.55} /></Sequence>
    </AbsoluteFill>
  );
};
