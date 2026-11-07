// Voice test reel (2/11) with Salah's own voice, approved method «A» (pause edit + measured pro_voice chain):
// «كل يوم بحكي مع أصحاب محلات ومطاعم… ليش ما عم بيع؟… الناس ما عم تشوفك صح.»
// Reuses old-shop / brand-shop / comment-bubble / empty-cart / customer element images → 0 credits.
import React from "react";
import { AbsoluteFill, Sequence, interpolate, spring, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { B, amin, clamp } from "./brand";
import { BigWord, BrandCaptions, El, Floor, OliveLines, ProgressBar, Span, StoneBackground, StrikeX, TagWipe, TopTag, Word, useAbs, useT } from "./kit";
import words from "./voicesalah-words.json";

const CUT = { s2: 2.45, s3: 5.02, s4: 8.0, end: 12.5 };
export const REELSALAH_SECONDS = CUT.end;

const useSpr = (at: number, damping = 13, mass = 0.7) => {
  const { frame, fps } = useAbs();
  return spring({ frame: frame - Math.round(at * fps), fps, config: { damping, mass } });
};

const Pop: React.FC<{ at: number; x: number; y: number; children: React.ReactNode; damping?: number }> = ({ at, x, y, children, damping = 12 }) => {
  const s = useSpr(at, damping);
  return (
    <div style={{ position: "absolute", left: x, top: y, translate: `-50% ${-50 + (1 - s) * 30}%`, scale: String(s), opacity: Math.min(1, s * 1.4) }}>
      {children}
    </div>
  );
};

/** Small chat bubble with three typing dots (Amin has no «…» glyph). */
const ChatDots: React.FC<{ color?: string }> = ({ color = B.white }) => {
  const { t } = useAbs();
  return (
    <div style={{ display: "flex", gap: 14, padding: "26px 34px", background: color, borderRadius: 40, borderBottomRightRadius: 8, boxShadow: "0 14px 34px rgba(40,20,20,0.22)" }}>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ width: 22, height: 22, borderRadius: "50%", background: B.maroon, opacity: 0.35 + 0.65 * Math.max(0, Math.sin(t * 7 - i * 0.9)) }} />
      ))}
    </div>
  );
};

const Eye: React.FC = () => (
  <svg width={240} height={136} viewBox="0 0 150 85">
    <path d="M6 42 Q75 -18 144 42 Q75 102 6 42 Z" fill="#fffaf2" stroke={B.ink} strokeWidth="6" />
    <circle cx="75" cy="42" r="22" fill={B.maroon} />
    <circle cx="75" cy="42" r="10" fill={B.ink} />
  </svg>
);

// ---------- 1: «كل يوم بحكي مع أصحاب محلات ومطاعم» ----------
const Scene1: React.FC = () => (
  <>
    <TopTag at={0.08} color={B.olive} text="كل يوم" textColor={B.ink} width={700} />
    <Floor top={1090} />
    <El src="old-shop" at={0.8} x={310} y={850} w={430} float={false} />
    <El src="brand-shop" at={1.2} x={770} y={850} w={430} float={false} />
    <Pop at={0.42} x={330} y={560}><ChatDots /></Pop>
    <Pop at={1.8} x={790} y={560}><ChatDots color={B.gold} /></Pop>
  </>
);

// ---------- 2: «وأكتر سؤال بسمعه: ليش ما عم بيع؟» ----------
const Scene2: React.FC = () => {
  const { t } = useAbs();
  const q = [
    { w: "ليش", at: 4.1 },
    { w: "ما", at: 4.36 },
    { w: "عم", at: 4.48 },
    { w: "بيع؟", at: 4.66 },
  ];
  return (
    <>
      <TopTag at={2.55} color={B.maroon} text="أكتر سؤال" textColor={B.maroon} width={820} />
      <El src="comment-bubble" at={3.0} x={540} y={800} w={720} float={false}>
        <div style={{ position: "absolute", left: "18%", right: "8%", top: "22%", height: "38%", display: "flex", justifyContent: "center", alignItems: "center", gap: 18, direction: "rtl", whiteSpace: "nowrap", fontFamily: amin, fontSize: 82, color: B.maroon }}>
          {q.map(({ w, at }) => (
            <span key={w} style={{ opacity: interpolate(t, [at, at + 0.08], [0, 1], clamp) }}>{w}</span>
          ))}
        </div>
      </El>
      <El src="empty-cart" at={4.66} x={540} y={1230} w={300}>
        <StrikeX at={4.9} size={200} />
      </El>
    </>
  );
};

// ---------- 3: «والجواب غالباً بسيط… الناس ما عم تشوفك صح» ----------
const Scene3: React.FC = () => {
  const { t } = useAbs();
  const walk = interpolate(t, [6.6, 7.9], [-180, 1260], clamp);
  return (
    <>
      <BigWord at={6.02} text="بسيط" top={290} size={200} color={B.maroon} underline={B.gold} />
      <Floor top={1110} />
      <El src="old-shop" at={5.15} x={540} y={860} w={520} float={false} />
      <div style={{ position: "absolute", left: walk - 130, top: 760, width: 260, height: 420 }}>
        <img src={staticFile("elements/customer.png")} style={{ width: "100%", height: "100%", objectFit: "contain", filter: "drop-shadow(0 24px 24px rgba(40,30,20,0.35))" }} />
      </div>
      <Pop at={7.3} x={540} y={1250}>
        <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 24, fontFamily: amin, fontSize: 80, color: B.maroon, direction: "rtl", whiteSpace: "nowrap" }}>
          <div style={{ position: "relative" }}><Eye /><StrikeX at={7.6} size={150} /></div>
          ما عم تشوفك
        </div>
      </Pop>
    </>
  );
};

// ---------- 4: end card «تابعني، وكل أسبوع بحكيلك شغلة بتفرق معك» ----------
const EndPop: React.FC<{ at: number; children: React.ReactNode; top: number; style?: React.CSSProperties }> = ({ at, children, top, style }) => {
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
  const pulse = t > 8.4 ? 1 + Math.max(0, Math.sin((t - 8.4) * 7)) * 0.05 : 1;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 30%, ${B.crimson}, ${B.maroon} 60%, #3e0f0f)` }} />
      <OliveLines />
      <EndPop at={8.05} top={290} style={{ fontSize: 46, color: B.stone, letterSpacing: 16 }}>
        <span style={{ direction: "ltr" }}>NOVA LABS GROUP</span>
      </EndPop>
      <EndPop at={8.16} top={560}>
        <div style={{ background: B.olive, color: B.ink, fontSize: 124, padding: "0 120px 26px", borderRadius: 999, scale: String(pulse), boxShadow: "0 20px 60px rgba(0,0,0,0.35)" }}>تابعني</div>
      </EndPop>
      <EndPop at={8.9} top={860}>
        <div style={{ background: "rgba(255,255,255,0.12)", border: `5px solid ${B.gold}`, color: B.white, fontSize: 84, padding: "4px 56px 20px", borderRadius: 999 }}>كل أسبوع</div>
      </EndPop>
      <EndPop at={9.86} top={1060} style={{ fontSize: 110, color: B.gold }}>شغلة بتفرق معك</EndPop>
      <EndPop at={10.7} top={1400} style={{ fontSize: 58, color: B.white }}>
        <span style={{ direction: "ltr" }}>@salahhammal1</span>
      </EndPop>
    </AbsoluteFill>
  );
};

export const ReelSalahTest: React.FC = () => {
  const { fps } = useT();
  const s = (sec: number) => Math.round(sec * fps);
  const sfx = (name: string) => staticFile(`sfx/${name}.mp3`);
  return (
    <AbsoluteFill style={{ backgroundColor: B.stone }}>
      <StoneBackground />
      <OliveLines />

      <Span from={0} to={CUT.s2} name="1 Every day"><Scene1 /></Span>
      <Span from={CUT.s2} to={CUT.s3} name="2 The question"><Scene2 /></Span>
      <Span from={CUT.s3} to={CUT.s4} name="3 Not seen"><Scene3 /></Span>
      <Span from={CUT.s4} to={CUT.end} name="4 End card"><Scene4 /></Span>

      <BrandCaptions words={words as Word[]} until={CUT.s4} />

      <TagWipe at={CUT.s2} color={B.maroon} />
      <TagWipe at={CUT.s3} color={B.gold} />
      <TagWipe at={CUT.s4} color={B.maroon} />
      <ProgressBar />

      {/* ---------- audio ---------- */}
      <Audio src={staticFile("voice-salah/voice.wav")} />
      <Audio
        src={sfx("music-bed")}
        loop
        volume={(f) => interpolate(f / fps, [0, 0.5, CUT.s4, CUT.s4 + 0.6, CUT.end - 0.8, CUT.end], [0, 0.07, 0.07, 0.16, 0.16, 0], clamp)}
      />
      <Sequence from={s(0.42)} name="sfx chat1"><Audio src={sfx("pop")} volume={0.3} /></Sequence>
      <Sequence from={s(1.8)} name="sfx chat2"><Audio src={sfx("pop")} volume={0.3} /></Sequence>
      {[CUT.s2, CUT.s3, CUT.s4].map((c) => (
        <Sequence key={c} from={s(c - 0.22)} name={`sfx wipe ${c}`}><Audio src={sfx("whoosh")} volume={0.35} /></Sequence>
      ))}
      <Sequence from={s(3.0)} name="sfx bubble"><Audio src={sfx("pop")} volume={0.35} /></Sequence>
      <Sequence from={s(4.9)} name="sfx cart"><Audio src={sfx("glitch")} volume={0.22} /></Sequence>
      <Sequence from={s(6.02)} name="sfx simple"><Audio src={sfx("tick")} volume={0.4} /></Sequence>
      <Sequence from={s(6.6)} name="sfx walk"><Audio src={sfx("whoosh")} volume={0.2} /></Sequence>
      <Sequence from={s(7.6)} name="sfx eye"><Audio src={sfx("glitch")} volume={0.2} /></Sequence>
      <Sequence from={s(8.16)} name="sfx follow"><Audio src={sfx("pop")} volume={0.55} /></Sequence>
    </AbsoluteFill>
  );
};
