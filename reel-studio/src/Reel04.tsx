// Reel 4 — series launch «مشروعك هو الجاي» (Wed 4/11). Promise approved by Salah 30/10:
// one real project from the comments every week gets a full identity for free, before/after every Wednesday, ep. 1 on 11/11.
// Reuses reel 1 elements (old-shop, brand-shop, brand-bag) + comment-bubble. Word timings: audio/reel-04/words.json.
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
  MissingLogo,
  OliveLines,
  OliveSprig,
  ProgressBar,
  Span,
  Stamp,
  StoneBackground,
  TagWipe,
  TopTag,
  Word,
  useAbs,
  useT,
} from "./kit";
import words from "./reel04-words.json";

const CUT = { s2: 3.98, s3: 9.1, s4: 14.25, s5: 20.04, s6: 24.01, end: 31 };
export const REEL04_SECONDS = CUT.end;

const useAbsSpring = (at: number, damping = 13) => {
  const { frame, fps } = useAbs();
  return spring({ frame: frame - Math.round(at * fps), fps, config: { damping, mass: 0.7 } });
};

const Check: React.FC<{ size?: number }> = ({ size = 70 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" style={{ flexShrink: 0 }}>
    <circle cx="32" cy="32" r="30" fill={B.olive} />
    <path d="M18 33 L28 43 L47 22" stroke={B.white} strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// ---------- scene 1: «شو رأيك نعمل لمشروعك هويّة كاملة… ببلاش؟» ----------
const Scene1: React.FC<{ free: number }> = ({ free }) => (
  <>
    <TopTag at={0.08} color={B.maroon} text="هوية ببلاش" textColor={B.maroon} width={900} />
    <Floor top={1180} />
    <El src="old-shop" at={0.1} x={540} y={900} w={640} imgStyle={{ filter: "grayscale(0.6) drop-shadow(0 30px 30px rgba(40,30,20,0.35))" }} />
    <MissingLogo at={0.9} x={540} y={620} size={200} />
    <Stamp at={free} text="مجاناً" top={1150} />
  </>
);

// ---------- scene 2: «كل أسبوع بختار مشروع واحد من التعليقات… ومنعمله هويّة من الصّفر» ----------
const Comment: React.FC<{ at: number; x: number; y: number; text: string; pick?: number }> = ({ at, x, y, text, pick }) => {
  const s = useAbsSpring(at, 12);
  const picked = useAbsSpring(pick ?? 9999, 10);
  const ring = pick ? picked : 0;
  return (
    <div style={{ position: "absolute", left: x - 180, top: y - 180, width: 360, height: 360, scale: String(s * (1 + ring * 0.08)), opacity: Math.min(1, s * 1.5) }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${staticFile("elements/comment-bubble.png")})`, backgroundSize: "contain", backgroundRepeat: "no-repeat", backgroundPosition: "center", filter: "drop-shadow(0 20px 25px rgba(40,30,20,0.3))" }} />
      <div style={{ position: "absolute", left: "13%", right: "11%", top: "20%", bottom: "32%", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: amin, fontSize: 50, whiteSpace: "nowrap", color: B.ink, direction: "rtl" }}>{text}</div>
      {ring > 0 ? <div style={{ position: "absolute", left: -10, right: -10, top: 40, bottom: 60, borderRadius: 70, border: `10px solid ${B.olive}`, opacity: ring }} /> : null}
    </div>
  );
};

// ---------- scene 3: «لوغو، ألوان، خطوط… وكيف رح يطلع ع اليافطة والكيس والبوست» ----------
const Swatches: React.FC<{ at: number }> = ({ at }) => {
  const s = useAbsSpring(at, 12);
  const colors = [B.maroon, B.crimson, B.ink, B.olive, B.gold];
  return (
    <div style={{ display: "flex", gap: 18, scale: String(s) }}>
      {colors.map((c) => (
        <div key={c} style={{ width: 80, height: 80, borderRadius: 40, background: c, border: "5px solid rgba(255,255,255,0.8)" }} />
      ))}
    </div>
  );
};

const Item: React.FC<{ at: number; label: string; children: React.ReactNode }> = ({ at, label, children }) => {
  const s = useAbsSpring(at, 12);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18, opacity: s, translate: `0px ${(1 - s) * 60}px` }}>
      <div style={{ height: 150, display: "flex", alignItems: "center" }}>{children}</div>
      <div style={{ fontFamily: amin, fontSize: 60, color: B.maroon }}>{label}</div>
    </div>
  );
};

const LogoMark: React.FC = () => (
  <div style={{ width: 150, height: 150, borderRadius: 75, background: B.maroon, display: "flex", alignItems: "center", justifyContent: "center" }}>
    <OliveSprig size={100} />
  </div>
);

// ---------- scene 5: «وكل أربعاء منفرجيكم الشّغل… قبل وبعد» ----------
const BeforeAfter: React.FC<{ at: number; swap: number }> = ({ at, swap }) => {
  const { t } = useAbs();
  return (
    <>
      <Floor top={1200} />
      <El src="old-shop" at={at} x={540} y={960} w={640} out={swap} imgStyle={{ filter: "grayscale(0.6) drop-shadow(0 30px 30px rgba(40,30,20,0.35))" }} />
      {t < swap ? <Label at={at + 0.2} text="قبل" x={540} y={505} color={B.gray} size={90} /> : null}
      <El src="brand-shop" at={swap - 0.05} x={540} y={960} w={680} />
      <El src="brand-bag" at={swap + 0.2} x={230} y={1180} w={280} from="left" />
      <Burst at={swap} x={540} y={900} />
      {t >= swap ? <Label at={swap + 0.05} text="بعد" x={540} y={505} color={B.olive} size={90} /> : null}
    </>
  );
};

// ---------- scene 6: end card ----------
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
  const caret = Math.floor(t * 3) % 2 === 0;
  return (
    <span>
      {t >= at ? text.slice(0, n) : ""}
      <span style={{ opacity: caret ? 1 : 0, color: B.maroon }}>|</span>
    </span>
  );
};

const Scene2: React.FC = () => (
  <>
    <TopTag at={4.2} color={B.olive} text="كل أسبوع" textColor={B.ink} width={860} />
    <Comment at={4.3} x={330} y={620} text="مطعم صغير" />
    <Comment at={4.7} x={750} y={860} text="محل عطور" pick={5.8} />
    <Comment at={5.1} x={330} y={1100} text="كافيه" />
    <Label at={7.4} text="من الصفر" x={750} y={1110} color={B.maroon} size={80} />
  </>
);

const PostCard: React.FC<{ at: number }> = ({ at }) => {
  const s = useAbsSpring(at, 12);
  return (
    <div style={{ position: "absolute", left: 760, top: 1000, width: 230, height: 280, borderRadius: 24, background: B.white, boxShadow: "0 20px 40px rgba(40,30,20,0.3)", scale: String(s), rotate: "6deg", overflow: "hidden" }}>
      <div style={{ height: 190, background: `linear-gradient(135deg, ${B.maroon}, ${B.crimson})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <OliveSprig size={90} />
      </div>
      <div style={{ padding: "16px 18px", display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ height: 14, width: "80%", borderRadius: 7, background: "rgba(16,20,28,0.25)" }} />
        <div style={{ height: 14, width: "55%", borderRadius: 7, background: "rgba(16,20,28,0.15)" }} />
      </div>
    </div>
  );
};

const Scene3: React.FC = () => {
  const { t } = useAbs();
  const toMock = interpolate(t, [11.3, 11.7], [1, 0], clamp);
  return (
    <>
      <div style={{ position: "absolute", top: 380, width: "100%", display: "flex", justifyContent: "center", gap: 70, direction: "rtl", opacity: toMock, translate: `0px ${-(1 - toMock) * 200}px` }}>
        <Item at={9.28} label="لوغو"><LogoMark /></Item>
        <Item at={9.9} label="ألوان"><Swatches at={9.9} /></Item>
        <Item at={10.56} label="خطوط"><div style={{ fontFamily: amin, fontSize: 140, color: B.ink, direction: "ltr" }}>Aa</div></Item>
      </div>
      {t >= 11.4 ? (
        <>
          <Floor top={1220} />
          <El src="brand-shop" at={12.28} x={470} y={880} w={620} />
          <El src="brand-bag" at={12.92} x={200} y={1180} w={260} from="left" />
          <PostCard at={13.54} />
        </>
      ) : null}
    </>
  );
};

// ---------- scene 4: «والشّرط؟ يكون مشروع حقيقي… وتكون متابع للحساب» ----------
const Rule: React.FC<{ at: number; text: string; top: number }> = ({ at, text, top }) => {
  const s = useAbsSpring(at, 13);
  return (
    <div style={{ position: "absolute", top, left: 120, right: 120, display: "flex", alignItems: "center", gap: 30, direction: "rtl", padding: "26px 40px 32px", borderRadius: 34, background: "rgba(255,255,255,0.75)", border: `5px solid ${B.olive}`, translate: `${(1 - s) * 900}px 0px`, opacity: s }}>
      <Check size={90} />
      <div style={{ fontFamily: amin, fontSize: 80, color: B.ink }}>{text}</div>
    </div>
  );
};

const Scene4: React.FC = () => (
  <>
    <TopTag at={14.38} color={B.maroon} text="الشرط" textColor={B.maroon} width={700} />
    <Rule at={15.52} text="مشروع حقيقي" top={620} />
    <Rule at={17.3} text="متابع للحساب" top={880} />
  </>
);

// ---------- scene 5 ----------
const Scene5: React.FC = () => (
  <>
    <TopTag at={20.24} color={B.olive} text="كل أربعاء" textColor={B.ink} width={860} />
    <BeforeAfter at={20.3} swap={23.34} />
  </>
);

// ---------- scene 6: «اكتب اسم مشروعك ونوعه بالتعليقات… يمكن تكون إنت الحلقة الأولى!» ----------
const Scene6: React.FC = () => {
  const { t } = useAbs();
  const pulse = t > 28.3 ? 1 + Math.max(0, Math.sin((t - 28.3) * 7)) * 0.05 : 1;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 30%, ${B.crimson}, ${B.maroon} 60%, #3e0f0f)` }} />
      <OliveLines />
      <Pop at={24.05} top={250} style={{ fontSize: 46, color: B.stone, letterSpacing: 16 }}>
        <span style={{ direction: "ltr" }}>NOVA LABS GROUP</span>
      </Pop>
      <Pop at={24.08} top={370}>
        <div style={{ background: B.olive, color: B.ink, fontSize: 70, padding: "0 54px 12px", borderRadius: 999 }}>مشروعك هو الجاي</div>
      </Pop>
      <Pop at={24.16} top={530} style={{ fontSize: 110, color: B.white }}>اكتب اسم مشروعك</Pop>
      <div style={{ position: "absolute", left: 540 - 300, top: 700, width: 600, height: 600 }}>
        <El src="comment-bubble" at={24.5} x={300} y={300} w={600} float={false}>
          <div style={{ position: "absolute", left: 80, right: 60, top: 180, bottom: 260, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: amin, fontSize: 70, whiteSpace: "nowrap", color: B.ink, direction: "rtl" }}>
            <TypedWord at={24.72} text="اسم مشروعك" perChar={0.07} />
          </div>
        </El>
      </div>
      <Pop at={27.84} top={1330}>
        <div style={{ background: B.gold, color: B.ink, fontSize: 70, padding: "0 56px 14px", borderRadius: 999, scale: String(pulse) }}>أول حلقة الأربعاء الجاي</div>
      </Pop>
      <Pop at={28.4} top={1500} style={{ fontSize: 58, color: B.white }}>
        <span style={{ direction: "ltr" }}>@salahhammal1</span>
      </Pop>
    </AbsoluteFill>
  );
};

export const Reel04: React.FC = () => {
  const { fps } = useT();
  const s = (sec: number) => Math.round(sec * fps);
  const sfx = (name: string) => staticFile(`sfx/${name}.mp3`);
  return (
    <AbsoluteFill style={{ backgroundColor: B.stone }}>
      <StoneBackground />
      <OliveLines />

      <Span from={0} to={CUT.s2} name="1 Hook"><Scene1 free={3.3} /></Span>
      <Span from={CUT.s2} to={CUT.s3} name="2 One project a week"><Scene2 /></Span>
      <Span from={CUT.s3} to={CUT.s4} name="3 Full identity"><Scene3 /></Span>
      <Span from={CUT.s4} to={CUT.s5} name="4 Conditions"><Scene4 /></Span>
      <Span from={CUT.s5} to={CUT.s6} name="5 Every Wednesday"><Scene5 /></Span>
      <Span from={CUT.s6} to={CUT.end} name="6 End card"><Scene6 /></Span>

      <BrandCaptions words={words as Word[]} until={CUT.s6} />

      <TagWipe at={CUT.s2} color={B.olive} />
      <TagWipe at={CUT.s3} color={B.maroon} />
      <TagWipe at={CUT.s4} color={B.ink} />
      <TagWipe at={CUT.s5} color={B.olive} />
      <TagWipe at={CUT.s6} color={B.maroon} />
      <ProgressBar />

      {/* ---------- audio ---------- */}
      <Audio src={staticFile("reel-04/voice.mp3")} />
      <Audio
        src={sfx("music-bed")}
        loop
        volume={(f) => interpolate(f / fps, [0, 0.5, CUT.s6, CUT.s6 + 0.6, CUT.end - 0.8, CUT.end], [0, 0.12, 0.12, 0.22, 0.22, 0], clamp)}
      />
      <Sequence from={s(0.1)} name="sfx open"><Audio src={sfx("pop")} volume={0.4} /></Sequence>
      <Sequence from={s(3.28)} name="sfx free stamp"><Audio src={sfx("impact")} volume={0.55} /></Sequence>
      {[CUT.s2, CUT.s3, CUT.s4, CUT.s5, CUT.s6].map((c) => (
        <Sequence key={c} from={s(c - 0.22)} name={`sfx wipe ${c}`}><Audio src={sfx("whoosh")} volume={0.45} /></Sequence>
      ))}
      {[4.3, 4.7, 5.1].map((c) => (
        <Sequence key={c} from={s(c)} name={`sfx comment ${c}`}><Audio src={sfx("pop")} volume={0.35} /></Sequence>
      ))}
      <Sequence from={s(5.8)} name="sfx pick"><Audio src={sfx("cashing")} volume={0.45} /></Sequence>
      {[9.28, 9.9, 10.56, 12.28, 12.92, 13.54].map((c) => (
        <Sequence key={c} from={s(c)} name={`sfx item ${c}`}><Audio src={sfx("pop")} volume={0.4} /></Sequence>
      ))}
      <Sequence from={s(15.52)} name="sfx rule 1"><Audio src={sfx("pop")} volume={0.45} /></Sequence>
      <Sequence from={s(17.3)} name="sfx rule 2"><Audio src={sfx("pop")} volume={0.45} /></Sequence>
      <Sequence from={s(23.34)} name="sfx after"><Audio src={sfx("cashing")} volume={0.55} /></Sequence>
      <Sequence from={s(24.5)} name="sfx bubble"><Audio src={sfx("pop")} volume={0.55} /></Sequence>
      <Sequence from={s(27.84)} name="sfx episode"><Audio src={sfx("impact")} volume={0.45} /></Sequence>
    </AbsoluteFill>
  );
};
