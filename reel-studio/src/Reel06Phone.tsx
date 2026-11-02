// Reel 6 (phone take, 2/11) — "ليش هالعطر بـ150 دولار… وهاد بـ25؟" with Salah's own voice (warm & smooth preset, tightened pauses), recorded on the phone teleprompter.
// No AI images yet: perfume bottles, box, camera and eye are drawn in SVG, so the test costs no credits.
// 150$ / 25$ are a hypothetical comparison for the viewer, not client data.
import React from "react";
import { AbsoluteFill, Sequence, interpolate, spring, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { B, amin, clamp } from "./brand";
import {
  BigWord,
  BrandCaptions,
  Burst,
  Floor,
  Label,
  OliveLines,
  ProgressBar,
  Span,
  Stamp,
  StoneBackground,
  StrikeX,
  Tag,
  TagWipe,
  TopTag,
  Word,
  useAbs,
  useT,
} from "./kit";
import words from "./reel06p-words.json";

const CUT = { s2: 5.44, s3: 9.7, s4: 13.97, s5: 20.28, s6: 26.03, s7: 31.44, end: 35.6 };
export const REEL06PHONE_SECONDS = CUT.end;

const useSpr = (at: number, damping = 13, mass = 0.7) => {
  const { frame, fps } = useAbs();
  return spring({ frame: frame - Math.round(at * fps), fps, config: { damping, mass } });
};

/** Pops children in at `at` (scale + rise), positioned by its centre. */
const Pop: React.FC<{ at: number; x: number; y: number; children: React.ReactNode; damping?: number }> = ({ at, x, y, children, damping = 12 }) => {
  const s = useSpr(at, damping);
  return (
    <div style={{ position: "absolute", left: x, top: y, translate: `-50% ${-50 + (1 - s) * 30}%`, scale: String(s), opacity: Math.min(1, s * 1.4) }}>
      {children}
    </div>
  );
};

// ---------- drawn props ----------
const Bottle: React.FC<{ fancy?: boolean; w?: number }> = ({ fancy, w = 300 }) =>
  fancy ? (
    <svg width={w} height={w * 1.45} viewBox="0 0 200 290">
      <defs>
        <linearGradient id="liq" x1="0" x2="1">
          <stop offset="0" stopColor="#7a1f1c" /><stop offset="0.5" stopColor={B.crimson} /><stop offset="1" stopColor="#3d0b0d" />
        </linearGradient>
        <linearGradient id="gold" x1="0" x2="1">
          <stop offset="0" stopColor="#b9851c" /><stop offset="0.45" stopColor="#f4d27a" /><stop offset="1" stopColor="#a0700f" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="280" rx="80" ry="9" fill="rgba(40,25,20,0.25)" />
      <rect x="62" y="8" width="76" height="62" rx="10" fill="url(#gold)" />
      <rect x="82" y="66" width="36" height="22" fill="url(#gold)" />
      <path d="M40 92 H160 L182 140 V250 Q182 274 158 274 H42 Q18 274 18 250 V140 Z" fill="url(#liq)" stroke="rgba(255,255,255,0.55)" strokeWidth="4" />
      <path d="M36 108 L50 250" stroke="rgba(255,255,255,0.35)" strokeWidth="10" strokeLinecap="round" />
      <rect x="62" y="160" width="76" height="56" rx="6" fill="rgba(255,240,210,0.92)" />
      <rect x="74" y="178" width="52" height="5" rx="2" fill={B.maroon} />
      <rect x="84" y="192" width="32" height="4" rx="2" fill="#b9851c" />
    </svg>
  ) : (
    <svg width={w} height={w * 1.45} viewBox="0 0 200 290">
      <ellipse cx="100" cy="280" rx="64" ry="8" fill="rgba(40,25,20,0.22)" />
      <rect x="78" y="40" width="44" height="40" rx="4" fill="#2b2b2b" />
      <rect x="86" y="78" width="28" height="16" fill="#3a3a3a" />
      <rect x="42" y="94" width="116" height="180" rx="14" fill="#c9c4b8" stroke="rgba(255,255,255,0.4)" strokeWidth="3" />
      <rect x="60" y="160" width="80" height="40" fill="#f1efe9" />
      <rect x="72" y="176" width="56" height="5" fill="#9a958b" />
    </svg>
  );

const Box: React.FC<{ open: number }> = ({ open }) => (
  <svg width={520} height={460} viewBox="0 0 260 230" style={{ overflow: "visible" }}>
    <ellipse cx="130" cy="222" rx="110" ry="9" fill="rgba(40,25,20,0.25)" />
    <rect x="30" y="90" width="200" height="130" rx="6" fill={B.maroon} />
    <rect x="118" y="90" width="24" height="130" fill="#d8a528" />
    <g style={{ transform: `translate(0px, ${-open * 70}px) rotate(${-open * 12}deg)`, transformOrigin: "40px 90px" }}>
      <rect x="22" y="62" width="216" height="34" rx="6" fill="#6d1f1d" />
      <rect x="118" y="62" width="24" height="34" fill="#f0c45a" />
      <path d="M130 62 C 100 30, 80 50, 128 62 C 160 30, 180 50, 132 62" fill="none" stroke="#f0c45a" strokeWidth="8" strokeLinecap="round" />
    </g>
    <circle cx="130" cy="96" r={30 * open} fill="rgba(255,214,120,0.55)" />
  </svg>
);

const Camera: React.FC = () => (
  <svg width={380} height={280} viewBox="0 0 190 140">
    <rect x="10" y="30" width="170" height="100" rx="18" fill={B.ink} />
    <rect x="58" y="14" width="56" height="26" rx="6" fill={B.ink} />
    <circle cx="95" cy="80" r="36" fill="#2c3340" stroke="#d8a528" strokeWidth="6" />
    <circle cx="95" cy="80" r="18" fill="#0a0d12" />
    <circle cx="86" cy="71" r="6" fill="rgba(255,255,255,0.6)" />
    <rect x="146" y="42" width="20" height="10" rx="3" fill="#d8a528" />
  </svg>
);

const Eye: React.FC<{ blink: number }> = ({ blink }) => (
  <svg width={300} height={170} viewBox="0 0 150 85">
    <path d="M6 42 Q75 -18 144 42 Q75 102 6 42 Z" fill="#fffaf2" stroke={B.ink} strokeWidth="6" />
    <circle cx="75" cy="42" r={22 * (1 - blink * 0.9)} fill={B.maroon} />
    <circle cx="75" cy="42" r={10 * (1 - blink * 0.9)} fill={B.ink} />
  </svg>
);

const Check: React.FC<{ size?: number }> = ({ size = 120 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="46" fill={B.olive} />
    <path d="M28 52 L44 68 L74 34" stroke={B.ink} strokeWidth="11" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const PriceTag: React.FC<{ text: string; color: string; textColor: string }> = ({ text, color, textColor }) => (
  <div style={{ fontFamily: amin, fontSize: 96, color: textColor, background: color, padding: "0 40px 14px", borderRadius: 26, boxShadow: "0 14px 40px rgba(40,20,20,0.25)", direction: "ltr" }}>{text}</div>
);

// ---------- scene 1: «ليش هالعطر بـ150 دولار… وهاد بـ25؟ نفس الريحة تقريباً» ----------
const Scene1: React.FC = () => {
  const { t } = useAbs();
  const scent = interpolate(t, [3.95, 5.07], [0, 1], clamp);
  return (
    <>
      <Floor top={1180} />
      <Pop at={0.47} x={330} y={830}><Bottle fancy w={330} /></Pop>
      <Pop at={1.44} x={330} y={420}><PriceTag text="150$" color={B.gold} textColor={B.ink} /></Pop>
      <Pop at={2.5} x={760} y={880}><Bottle w={260} /></Pop>
      <Pop at={2.78} x={760} y={500}><PriceTag text="25$" color={B.gray} textColor={B.white} /></Pop>
      {[330, 760].map((x) => (
        <svg key={x} width={160} height={200} viewBox="0 0 80 100" style={{ position: "absolute", left: x - 80, top: 520 + (x === 760 ? 60 : 0), opacity: scent * (1 - Math.max(0, scent - 0.8) * 2) }}>
          {[20, 40, 60].map((sx, i) => (
            <path key={sx} d={`M${sx} 100 Q${sx - 12} 75 ${sx} 50 Q${sx + 12} 25 ${sx} 0`} stroke={B.olive} strokeWidth="5" fill="none" strokeLinecap="round"
              strokeDasharray="120" strokeDashoffset={120 - scent * 120 + i * 10} />
          ))}
        </svg>
      ))}
      <Pop at={3.99} x={545} y={860}><div style={{ fontFamily: amin, fontSize: 170, color: B.maroon }}>=</div></Pop>
      <Label at={4.16} text="نفس الريحة" x={540} y={1240} color={B.maroon} size={96} />
    </>
  );
};

// ---------- scene 2: «الفرق مو بالزجاجة… الفرق باللي حوالين الزجاجة» ----------
const Scene2: React.FC = () => {
  const { t } = useAbs();
  const strike = interpolate(t, [7.1, 7.45], [0, 1], clamp);
  const ring = interpolate(t, [8.64, 9.59], [0, 1], clamp);
  return (
    <>
      <TopTag at={5.81} color={B.maroon} text="الفرق" textColor={B.maroon} width={640} />
      <div style={{ position: "relative" }}>
        <BigWord at={6.68} text="مو بالزجاجة" top={540} size={120} color={B.gray} />
        <div style={{ position: "absolute", top: 630, left: 540 - 320, width: 640 * strike, height: 14, background: B.crimson, borderRadius: 8, rotate: "-4deg" }} />
      </div>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ position: "absolute", left: 540, top: 1030, width: 360 + i * 150, height: 380 + i * 170, translate: "-50% -50%", borderRadius: "50%",
          border: `6px solid ${i === 1 ? B.gold : B.olive}`, opacity: Math.max(0, ring * 1.4 - i * 0.25) * 0.85, scale: String(0.6 + ring * 0.4) }} />
      ))}
      <Pop at={6.0} x={540} y={1030}><Bottle fancy w={260} /></Pop>
      <Label at={8.4} text="حوالين الزجاجة" x={540} y={1240} color={B.maroon} size={90} />
    </>
  );
};

// ---------- scene 3: «أول شي التغليف. العلبة الفخمة بتقلك أنا غالي قبل ما تفتحها» ----------
const Scene3: React.FC = () => {
  const { t } = useAbs();
  const open = interpolate(t, [13.13, 13.71], [0, 1], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 3) });
  return (
    <>
      <TopTag at={9.78} color={B.gold} badge="1" text="التغليف" textColor={B.ink} width={880} />
      <Pop at={11.02} x={540} y={900}><Box open={open} /></Pop>
      <Pop at={12.46} x={700} y={640}>
        <div style={{ fontFamily: amin, fontSize: 92, color: B.white, background: B.maroon, padding: "0 44px 16px", borderRadius: 40, borderBottomLeftRadius: 6, boxShadow: "0 16px 40px rgba(40,20,20,0.3)", direction: "rtl", whiteSpace: "nowrap" }}>أنا غالي</div>
      </Pop>
    </>
  );
};

// ---------- scene 4: «تاني شي الهوية: اسم واللوغو والألوان بتعطيك ثقة من أول نظرة» ----------
const Chip: React.FC<{ text: string; children?: React.ReactNode }> = ({ text, children }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 26, background: "rgba(255,255,255,0.82)", border: `5px solid ${B.ink}`, borderRadius: 30, padding: "18px 40px 26px", fontFamily: amin, fontSize: 84, color: B.ink, direction: "rtl", boxShadow: "0 14px 34px rgba(40,20,20,0.18)" }}>
    {text}
    {children}
  </div>
);

const Scene4: React.FC = () => (
  <>
    <TopTag at={14.31} color={B.olive} badge="2" text="الهوية" textColor={B.ink} width={800} />
    <Pop at={16.16} x={540} y={520}><Chip text="اسم"><div style={{ width: 150, height: 14, borderRadius: 7, background: B.maroon }} /></Chip></Pop>
    <Pop at={16.64} x={540} y={740}>
      <Chip text="لوغو">
        <svg width={90} height={90} viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill={B.maroon} /><path d="M30 68 L50 28 L70 68" stroke={B.gold} strokeWidth="9" fill="none" strokeLinejoin="round" /></svg>
      </Chip>
    </Pop>
    <Pop at={17.56} x={540} y={960}>
      <Chip text="ألوان">
        <div style={{ display: "flex", gap: 10 }}>{[B.maroon, B.gold, B.olive, B.ink].map((c) => <div key={c} style={{ width: 56, height: 56, borderRadius: 14, background: c }} />)}</div>
      </Chip>
    </Pop>
    <Pop at={18.62} x={540} y={1220}>
      <div style={{ display: "flex", alignItems: "center", gap: 24, fontFamily: amin, fontSize: 110, color: B.maroon, direction: "rtl" }}><Check size={110} />ثقة</div>
    </Pop>
  </>
);

// ---------- scene 5: «تالت شي، هو الأهم: التصوير. الناس بتشتري بعيونها قبل ما تشم» ----------
const Scene5: React.FC = () => {
  const { t } = useAbs();
  const flash = interpolate(t, [22.92, 22.98, 23.34], [0, 0.85, 0], clamp);
  const blink = interpolate(t, [24.98, 25.04, 25.1], [0, 1, 0], clamp);
  return (
    <>
      <TopTag at={20.6} color={B.maroon} badge="3" text="التصوير" textColor={B.maroon} width={880} />
      <Pop at={21.99} x={820} y={500}>
        <div style={{ fontFamily: amin, fontSize: 70, color: B.ink, background: B.gold, padding: "0 34px 12px", borderRadius: 999, rotate: "6deg" }}>الأهم</div>
      </Pop>
      <Pop at={20.83} x={300} y={760}><Camera /></Pop>
      <Pop at={22.88} x={720} y={860} damping={10}>
        <div style={{ background: "#fffdf8", padding: "22px 22px 70px", borderRadius: 8, boxShadow: "0 24px 60px rgba(40,20,20,0.35)", rotate: "-5deg" }}>
          <div style={{ width: 300, height: 340, background: `radial-gradient(circle at 50% 40%, #f6dfb0, #c99f63 70%)`, display: "grid", placeItems: "center", overflow: "hidden" }}>
            <Bottle fancy w={180} />
          </div>
        </div>
      </Pop>
      <Burst at={22.92} x={720} y={860} />
      <Pop at={24.56} x={540} y={1240}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontFamily: amin, fontSize: 100, color: B.maroon, direction: "rtl" }}><Eye blink={blink} />بعيونها</div>
      </Pop>
      <AbsoluteFill style={{ background: "#fff", opacity: flash }} />
    </>
  );
};

// ---------- scene 6: «يعني إذا منتجك منيح بس شكله رخيص… رح تضل تبيعه رخيص» ----------
const Scene6: React.FC = () => (
  <>
    <Pop at={27.08} x={540} y={430}>
      <div style={{ position: "relative" }}><Tag color={B.olive} text="منتج منيح" textColor={B.ink} width={800} /></div>
    </Pop>
    <Pop at={28.15} x={540} y={700}>
      <div style={{ position: "relative" }}>
        <Tag color={B.gray} text="شكله رخيص" textColor={B.ink} width={800} />
        <div style={{ position: "absolute", left: 800 - 225, top: -30, width: 230, height: 230 }}><StrikeX at={28.87} size={170} /></div>
      </div>
    </Pop>
    <Stamp at={30.68} text="بيع رخيص" top={930} />
  </>
);

// ---------- scene 7: end card ----------
const EndPop: React.FC<{ at: number; children: React.ReactNode; top: number; style?: React.CSSProperties }> = ({ at, children, top, style }) => {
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
  const pulse = t > 31.58 ? 1 + Math.max(0, Math.sin((t - 31.58) * 7)) * 0.05 : 1;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 30%, ${B.crimson}, ${B.maroon} 60%, #3e0f0f)` }} />
      <OliveLines />
      <EndPop at={31.49} top={290} style={{ fontSize: 46, color: B.stone, letterSpacing: 16 }}>
        <span style={{ direction: "ltr" }}>NOVA LABS GROUP</span>
      </EndPop>
      <EndPop at={31.53} top={560}>
        <div style={{ background: B.olive, color: B.ink, fontSize: 124, padding: "0 120px 26px", borderRadius: 999, scale: String(pulse), boxShadow: "0 20px 60px rgba(0,0,0,0.35)" }}>تابعني</div>
      </EndPop>
      <EndPop at={32.46} top={850} style={{ fontSize: 110, color: B.white }}>وبفرجيك كيف</EndPop>
      <EndPop at={33.13} top={1030} style={{ fontSize: 150, color: B.gold }}>تبيع أغلى</EndPop>
      <EndPop at={33.7} top={1380} style={{ fontSize: 58, color: B.white }}>
        <span style={{ direction: "ltr" }}>@salahhammal1</span>
      </EndPop>
    </AbsoluteFill>
  );
};

export const Reel06Phone: React.FC = () => {
  const { fps } = useT();
  const s = (sec: number) => Math.round(sec * fps);
  const sfx = (name: string) => staticFile(`sfx/${name}.mp3`);
  return (
    <AbsoluteFill style={{ backgroundColor: B.stone }}>
      <StoneBackground />
      <OliveLines />

      <Span from={0} to={CUT.s2} name="1 Price gap"><Scene1 /></Span>
      <Span from={CUT.s2} to={CUT.s3} name="2 Around the bottle"><Scene2 /></Span>
      <Span from={CUT.s3} to={CUT.s4} name="3 Packaging"><Scene3 /></Span>
      <Span from={CUT.s4} to={CUT.s5} name="4 Identity"><Scene4 /></Span>
      <Span from={CUT.s5} to={CUT.s6} name="5 Photography"><Scene5 /></Span>
      <Span from={CUT.s6} to={CUT.s7} name="6 Cheap look"><Scene6 /></Span>
      <Span from={CUT.s7} to={CUT.end} name="7 End card"><Scene7 /></Span>

      <BrandCaptions words={words as Word[]} until={CUT.s7} />

      <TagWipe at={CUT.s2} color={B.maroon} />
      <TagWipe at={CUT.s3} color={B.gold} />
      <TagWipe at={CUT.s4} color={B.olive} />
      <TagWipe at={CUT.s5} color={B.maroon} />
      <TagWipe at={CUT.s6} color={B.gray} />
      <TagWipe at={CUT.s7} color={B.maroon} />
      <ProgressBar />

      {/* ---------- audio ---------- */}
      <Audio src={staticFile("reel-06/voice-phone.wav")} />
      <Audio
        src={sfx("music-bed")}
        loop
        volume={(f) => interpolate(f / fps, [0, 0.5, CUT.s7, CUT.s7 + 0.6, CUT.end - 0.8, CUT.end], [0, 0.07, 0.07, 0.16, 0.16, 0], clamp)}
      />
      <Sequence from={s(1.44)} name="sfx 150"><Audio src={sfx("cashing")} volume={0.35} /></Sequence>
      <Sequence from={s(2.78)} name="sfx 25"><Audio src={sfx("pop")} volume={0.35} /></Sequence>
      <Sequence from={s(3.99)} name="sfx equal"><Audio src={sfx("tick")} volume={0.4} /></Sequence>
      {[CUT.s2, CUT.s3, CUT.s4, CUT.s5, CUT.s6, CUT.s7].map((c) => (
        <Sequence key={c} from={s(c - 0.22)} name={`sfx wipe ${c}`}><Audio src={sfx("whoosh")} volume={0.4} /></Sequence>
      ))}
      <Sequence from={s(7.1)} name="sfx strike"><Audio src={sfx("glitch")} volume={0.25} /></Sequence>
      <Sequence from={s(12.46)} name="sfx bubble"><Audio src={sfx("pop")} volume={0.4} /></Sequence>
      <Sequence from={s(16.16)} name="sfx chip1"><Audio src={sfx("pop")} volume={0.3} /></Sequence>
      <Sequence from={s(16.64)} name="sfx chip2"><Audio src={sfx("pop")} volume={0.3} /></Sequence>
      <Sequence from={s(17.56)} name="sfx chip3"><Audio src={sfx("pop")} volume={0.3} /></Sequence>
      <Sequence from={s(22.88)} name="sfx flash"><Audio src={sfx("impact")} volume={0.4} /></Sequence>
      <Sequence from={s(28.87)} name="sfx cheap"><Audio src={sfx("glitch")} volume={0.25} /></Sequence>
      <Sequence from={s(30.68)} name="sfx stamp"><Audio src={sfx("impact")} volume={0.45} /></Sequence>
      <Sequence from={s(31.53)} name="sfx follow"><Audio src={sfx("pop")} volume={0.55} /></Sequence>
    </AbsoluteFill>
  );
};
