// Voice test reel (2/11) — «صوّرت منتجك عالطاولة… ونزّلته عالإنستغرام؟» with Salah's own voice
// (phone takes → word-level pause edit → match-EQ «صافي» → per-line calm/energy mix).
// Reuses the brand-bag / bulb / price-tag element images; window, phone, post card and clutter are drawn → 0 credits.
import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, spring, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { B, amin, clamp } from "./brand";
import { BrandCaptions, Burst, El, Floor, Label, OliveLines, ProgressBar, Span, StoneBackground, StrikeX, Tag, TagWipe, TopTag, Word, useAbs, useT } from "./kit";
import words from "./voicephoto-words.json";

const CUT = { s2: 2.89, s3: 5.58, s4: 8.36, s5: 11.04, s6: 13.3, s7: 15.84, end: 19.6 };
export const REELPHOTO_SECONDS = CUT.end;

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

const bag = staticFile("elements/brand-bag.png");

// ---------- drawn props ----------
const Phone: React.FC = () => (
  <svg width={250} height={440} viewBox="0 0 125 220">
    <rect x="4" y="4" width="117" height="212" rx="20" fill={B.ink} />
    <rect x="12" y="22" width="101" height="170" rx="8" fill="#2c3340" />
    <circle cx="62" cy="204" r="7" fill="#3a4250" />
    <circle cx="62" cy="107" r="22" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="3" />
  </svg>
);

/** Instagram-style post: header, photo, actions. `clean` = the good photo. */
const PostCard: React.FC<{ clean?: boolean; w?: number }> = ({ clean, w = 620 }) => (
  <div style={{ width: w, background: "#fffdf8", borderRadius: 34, boxShadow: "0 30px 70px rgba(40,20,20,0.3)", overflow: "hidden", direction: "ltr" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "22px 26px" }}>
      <div style={{ width: 62, height: 62, borderRadius: "50%", background: `conic-gradient(${B.gold}, ${B.crimson}, ${B.olive}, ${B.gold})` }} />
      <div style={{ width: 220, height: 16, borderRadius: 8, background: "#d9d3c8" }} />
    </div>
    <div style={{ width: w, height: w, position: "relative", overflow: "hidden",
      background: clean ? "radial-gradient(circle at 50% 38%, #f3e6cf, #d7c3a0 75%)" : "linear-gradient(160deg, #8d8a82, #6e6b64)" }}>
      {!clean && (
        <>
          <div style={{ position: "absolute", left: 40, top: 300, width: 150, height: 110, background: "#a7a39a", rotate: "-8deg", borderRadius: 8 }} />
          <div style={{ position: "absolute", right: 50, top: 80, width: 90, height: 130, background: "#5d5a54", borderRadius: 14 }} />
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 140, background: "rgba(255,222,120,0.25)" }} />
        </>
      )}
      <Img src={bag} style={{ position: "absolute", left: "50%", top: "50%", width: clean ? w * 0.72 : w * 0.38, translate: "-50% -45%",
        filter: clean ? "drop-shadow(0 26px 26px rgba(60,35,20,0.35))" : "grayscale(0.55) brightness(0.72) sepia(0.35)" }} />
    </div>
    <div style={{ display: "flex", gap: 26, padding: "22px 28px 26px" }}>
      <svg width="54" height="54" viewBox="0 0 24 24"><path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6C19 16.5 12 21 12 21z" fill={clean ? B.crimson : "none"} stroke={clean ? B.crimson : B.ink} strokeWidth="2" /></svg>
      <svg width="54" height="54" viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z" fill="none" stroke={B.ink} strokeWidth="2" strokeLinejoin="round" /></svg>
      <svg width="54" height="54" viewBox="0 0 24 24" style={{ marginLeft: "auto" }}><path d="M6 3h12v18l-6-4-6 4z" fill={clean ? B.gold : "none"} stroke={B.ink} strokeWidth="2" strokeLinejoin="round" /></svg>
    </div>
  </div>
);

const Window: React.FC<{ light: number }> = ({ light }) => (
  <svg width={380} height={470} viewBox="0 0 190 235" style={{ overflow: "visible" }}>
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cfe6f2" /><stop offset="1" stopColor="#fff6dc" /></linearGradient>
      <linearGradient id="beam" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="rgba(255,246,214,0.85)" /><stop offset="1" stopColor="rgba(255,246,214,0)" /></linearGradient>
    </defs>
    <path d={`M150 40 L${190 + 260 * light} ${120 + 160 * light} L${190 + 260 * light} ${300 + 140 * light} L150 200 Z`} fill="url(#beam)" opacity={light} />
    <rect x="10" y="10" width="150" height="200" rx="8" fill="url(#sky)" stroke={B.maroon} strokeWidth="10" />
    <line x1="85" y1="10" x2="85" y2="210" stroke={B.maroon} strokeWidth="8" />
    <line x1="10" y1="105" x2="160" y2="105" stroke={B.maroon} strokeWidth="8" />
    <rect x="0" y="206" width="170" height="16" rx="5" fill="#6d1f1d" />
  </svg>
);

// ---------- 1: «صوّرت منتجك عالطاولة… ونزّلته عالإنستغرام؟» ----------
const Scene1: React.FC = () => {
  const { t } = useAbs();
  const flash = interpolate(t, [0.88, 0.93, 1.25], [0, 0.8, 0], clamp);
  const table = interpolate(t, [1.85, 2.1], [1, 0], clamp);
  return (
    <>
      <div style={{ opacity: interpolate(t, [1.8, 2.0], [1, 0], clamp) }}>
        <TopTag at={0.12} color={B.maroon} text="صورتك بتبيع؟" textColor={B.maroon} width={860} />
      </div>
      <div style={{ opacity: table }}>
        <Floor top={1060} />
        <div style={{ position: "absolute", left: 120, top: 930, width: 170, height: 120, background: "#a7a39a", rotate: "-6deg", borderRadius: 10 }} />
        <div style={{ position: "absolute", left: 830, top: 880, width: 90, height: 170, background: "#5d5a54", borderRadius: 16 }} />
        <El src="brand-bag" at={0.15} x={500} y={850} w={380} float={false} imgStyle={{ filter: "brightness(0.78) sepia(0.3)" }} />
        <Pop at={0.5} x={820} y={760}><Phone /></Pop>
      </div>
      <Pop at={1.98} x={540} y={800}><div style={{ scale: "0.85" }}><PostCard /></div></Pop>
      <AbsoluteFill style={{ background: "#fff", opacity: flash }} />
    </>
  );
};

// ---------- 2: «هالصورة بتقرر: الزبون بيكمّل… ولا بيقلّب» (calm) ----------
const Scene2: React.FC = () => {
  const { t } = useAbs();
  const scroll = interpolate(t, [5.08, 5.5], [0, 1], { ...clamp, easing: (x) => x * x });
  return (
    <>
      <div style={{ position: "absolute", left: 540, top: 700, translate: `-50% ${-50 - scroll * 160}%`, scale: "0.82", opacity: 1 - scroll * 0.6 }}>
        <PostCard />
      </div>
      <Pop at={4.36} x={540} y={1190}>
        <div style={{ display: "flex", gap: 34, alignItems: "center", direction: "rtl" }}>
          <Tag color={B.olive} text="بيكمّل" textColor={B.ink} width={430} height={140} fontSize={70} />
        </div>
      </Pop>
      <Pop at={5.08} x={540} y={1340}>
        <Tag color={B.gray} text="بيقلّب" textColor={B.white} width={430} height={140} fontSize={70} />
      </Pop>
    </>
  );
};

// ---------- 3: «الضو: جنب الشباك، مو تحت لمبة صفرا» ----------
const Scene3: React.FC = () => {
  const { t } = useAbs();
  const light = interpolate(t, [6.4, 7.0], [0, 1], clamp);
  return (
    <>
      <TopTag at={5.62} color={B.gold} badge="1" text="الضو" textColor={B.ink} width={760} />
      <Pop at={6.2} x={300} y={780}><Window light={light} /></Pop>
      <El src="brand-bag" at={6.25} x={720} y={900} w={330} float={false} imgStyle={{ filter: `brightness(${0.85 + light * 0.25})` }} />
      <Label at={6.45} text="جنب الشباك" x={300} y={1085} color={B.maroon} size={74} />
      <El src="bulb" at={7.3} x={830} y={660} w={240} imgStyle={{ filter: "sepia(1) saturate(3) hue-rotate(-10deg)" }}>
        <StrikeX at={7.94} size={210} />
      </El>
    </>
  );
};

// ---------- 4: «الخلفية: حيط سادة، بلا أغراض حواليه» ----------
const Scene4: React.FC = () => {
  const { t } = useAbs();
  const plain = interpolate(t, [9.3, 9.75], [0, 1], clamp);
  const fly = (at: number) => interpolate(t, [at, at + 0.35], [0, 1], { ...clamp, easing: (x) => x * x });
  const items = [
    { at: 9.98, x: 70, y: 380, w: 150, h: 110, c: "#a7a39a", dx: -700, r: -8 },
    { at: 10.22, x: 470, y: 90, w: 100, h: 150, c: "#5d5a54", dx: 700, r: 6 },
    { at: 10.4, x: 60, y: 90, w: 120, h: 80, c: "#b8b441", dx: -700, r: 12 },
    { at: 10.56, x: 460, y: 420, w: 110, h: 90, c: "#8a5a44", dx: 700, r: -14 },
  ];
  return (
    <>
      <TopTag at={8.4} color={B.olive} badge="2" text="الخلفية" textColor={B.ink} width={820} />
      <Pop at={8.5} x={540} y={850}>
        <div style={{ width: 620, height: 620, borderRadius: 30, overflow: "hidden", position: "relative", boxShadow: "0 30px 70px rgba(40,20,20,0.3)", border: "14px solid #fffdf8" }}>
          <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(45deg, #7b776f 0 40px, #908b81 40px 80px)" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #efe4d2, #d9c8ab)", opacity: plain }} />
          {items.map((it, i) => {
            const f = fly(it.at);
            return <div key={i} style={{ position: "absolute", left: it.x, top: it.y, width: it.w, height: it.h, background: it.c, borderRadius: 12, rotate: `${it.r + f * 40}deg`, translate: `${f * it.dx}px ${-f * 60}px`, opacity: 1 - f }} />;
          })}
          <Img src={bag} style={{ position: "absolute", left: "50%", top: "52%", width: 380, translate: "-50% -50%", filter: "drop-shadow(0 22px 22px rgba(60,35,20,0.35))" }} />
        </div>
      </Pop>
      <Label at={9.35} text="حيط سادة" x={540} y={1210} color={B.maroon} size={80} />
    </>
  );
};

// ---------- 5: «والقرب: خلّي المنتج يعبّي الصورة» ----------
const Scene5: React.FC = () => {
  const { t } = useAbs();
  const zoom = interpolate(t, [12.35, 12.95], [0.34, 0.95], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 3) });
  const corner = (r: number) => ({ position: "absolute" as const, width: 110, height: 110, borderColor: B.white, borderStyle: "solid", borderWidth: 0, rotate: `${r}deg` });
  return (
    <>
      <TopTag at={11.1} color={B.maroon} badge="3" text="القرب" textColor={B.maroon} width={760} />
      <Pop at={11.25} x={540} y={850}>
        <div style={{ width: 620, height: 720, position: "relative", background: "linear-gradient(180deg, #efe4d2, #d9c8ab)", borderRadius: 24, overflow: "hidden", boxShadow: "0 30px 70px rgba(40,20,20,0.3)" }}>
          <Img src={bag} style={{ position: "absolute", left: "50%", top: "52%", width: 620 * zoom, translate: "-50% -50%", filter: "drop-shadow(0 22px 22px rgba(60,35,20,0.35))" }} />
          <div style={{ ...corner(0), left: 26, top: 26, borderTopWidth: 12, borderLeftWidth: 12 }} />
          <div style={{ ...corner(0), right: 26, top: 26, borderTopWidth: 12, borderRightWidth: 12 }} />
          <div style={{ ...corner(0), left: 26, bottom: 26, borderBottomWidth: 12, borderLeftWidth: 12 }} />
          <div style={{ ...corner(0), right: 26, bottom: 26, borderBottomWidth: 12, borderRightWidth: 12 }} />
        </div>
      </Pop>
    </>
  );
};

// ---------- 6: «صورة نضيفة بتخلّي منتجك يبين أغلى» (calm) ----------
const Scene6: React.FC = () => {
  const { t } = useAbs();
  const rise = interpolate(t, [15.06, 15.6], [0, 1], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 3) });
  return (
    <>
      <Pop at={13.46} x={430} y={760} damping={16}><PostCard clean w={560} /></Pop>
      <div style={{ position: "absolute", left: 870, top: 1000 - rise * 260, translate: "-50% -50%", opacity: Math.min(1, rise * 2) }}>
        <svg width="120" height="200" viewBox="0 0 60 100"><path d="M30 4 L56 40 H40 V96 H20 V40 H4 Z" fill={B.gold} /></svg>
      </div>
      <El src="price-tag" at={15.0} x={860} y={560} w={260} />
      <Label at={15.5} text="أغلى" x={860} y={1180} color={B.gold} size={150} />
      <Burst at={15.5} x={860} y={600} />
    </>
  );
};

// ---------- 7: end card «احفظ الفيديو وتابعني» ----------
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
  const pulse = t > 16.9 ? 1 + Math.max(0, Math.sin((t - 16.9) * 7)) * 0.05 : 1;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 30%, ${B.crimson}, ${B.maroon} 60%, #3e0f0f)` }} />
      <OliveLines />
      <EndPop at={15.9} top={290} style={{ fontSize: 46, color: B.stone, letterSpacing: 16 }}>
        <span style={{ direction: "ltr" }}>NOVA LABS GROUP</span>
      </EndPop>
      <EndPop at={15.94} top={560}>
        <div style={{ display: "flex", alignItems: "center", gap: 30, background: "rgba(255,255,255,0.12)", border: `5px solid ${B.gold}`, color: B.white, fontSize: 104, padding: "6px 60px 24px", borderRadius: 999 }}>
          <svg width="80" height="96" viewBox="0 0 24 28"><path d="M3 2h18v24l-9-6-9 6z" fill={B.gold} /></svg>
          احفظ الفيديو
        </div>
      </EndPop>
      <EndPop at={16.8} top={880}>
        <div style={{ background: B.olive, color: B.ink, fontSize: 124, padding: "0 120px 26px", borderRadius: 999, scale: String(pulse), boxShadow: "0 20px 60px rgba(0,0,0,0.35)" }}>تابعني</div>
      </EndPop>
      <EndPop at={17.3} top={1180} style={{ fontSize: 78, color: B.gold }}>لنصايح متل هيك</EndPop>
      <EndPop at={17.6} top={1420} style={{ fontSize: 58, color: B.white }}>
        <span style={{ direction: "ltr" }}>@salahhammal1</span>
      </EndPop>
    </AbsoluteFill>
  );
};

export const ReelPhotoTest: React.FC = () => {
  const { fps } = useT();
  const s = (sec: number) => Math.round(sec * fps);
  const sfx = (name: string) => staticFile(`sfx/${name}.mp3`);
  return (
    <AbsoluteFill style={{ backgroundColor: B.stone }}>
      <StoneBackground />
      <OliveLines />

      <Span from={0} to={CUT.s2} name="1 Hook"><Scene1 /></Span>
      <Span from={CUT.s2} to={CUT.s3} name="2 Decides"><Scene2 /></Span>
      <Span from={CUT.s3} to={CUT.s4} name="3 Light"><Scene3 /></Span>
      <Span from={CUT.s4} to={CUT.s5} name="4 Background"><Scene4 /></Span>
      <Span from={CUT.s5} to={CUT.s6} name="5 Close"><Scene5 /></Span>
      <Span from={CUT.s6} to={CUT.s7} name="6 Pricier"><Scene6 /></Span>
      <Span from={CUT.s7} to={CUT.end} name="7 End card"><Scene7 /></Span>

      <BrandCaptions words={words as Word[]} until={CUT.s7} />

      <TagWipe at={CUT.s3} color={B.gold} />
      <TagWipe at={CUT.s4} color={B.olive} />
      <TagWipe at={CUT.s5} color={B.maroon} />
      <TagWipe at={CUT.s7} color={B.maroon} />
      <ProgressBar />

      {/* ---------- audio ---------- */}
      <Audio src={staticFile("voice-photo/voice.wav")} />
      <Audio
        src={sfx("music-bed")}
        loop
        volume={(f) => interpolate(f / fps, [0, 0.5, CUT.s7, CUT.s7 + 0.6, CUT.end - 0.8, CUT.end], [0, 0.07, 0.07, 0.16, 0.16, 0], clamp)}
      />
      <Sequence from={s(0.5)} name="sfx phone"><Audio src={sfx("pop")} volume={0.3} /></Sequence>
      <Sequence from={s(0.86)} name="sfx shutter"><Audio src={sfx("tick")} volume={0.55} /></Sequence>
      <Sequence from={s(1.98)} name="sfx post"><Audio src={sfx("pop")} volume={0.4} /></Sequence>
      <Sequence from={s(4.36)} name="sfx keeps"><Audio src={sfx("pop")} volume={0.3} /></Sequence>
      <Sequence from={s(5.05)} name="sfx scroll"><Audio src={sfx("whoosh")} volume={0.3} /></Sequence>
      {[CUT.s3, CUT.s4, CUT.s5, CUT.s7].map((c) => (
        <Sequence key={c} from={s(c - 0.22)} name={`sfx wipe ${c}`}><Audio src={sfx("whoosh")} volume={0.35} /></Sequence>
      ))}
      <Sequence from={s(7.94)} name="sfx strike"><Audio src={sfx("glitch")} volume={0.22} /></Sequence>
      {[9.98, 10.22, 10.4, 10.56].map((a) => (
        <Sequence key={a} from={s(a)} name={`sfx clutter ${a}`}><Audio src={sfx("pop")} volume={0.22} /></Sequence>
      ))}
      <Sequence from={s(12.35)} name="sfx zoom"><Audio src={sfx("whoosh")} volume={0.25} /></Sequence>
      <Sequence from={s(15.5)} name="sfx pricier"><Audio src={sfx("cashing")} volume={0.35} /></Sequence>
      <Sequence from={s(16.8)} name="sfx follow"><Audio src={sfx("pop")} volume={0.55} /></Sequence>
    </AbsoluteFill>
  );
};
