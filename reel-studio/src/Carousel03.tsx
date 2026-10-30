// Carousel 3 — "5 أسباب الناس بتشوف إعلانك وما بتشتري" (Tue 3/11). 7 slides, 1080×1350 (4:5).
// One frame per slide: render with `npx remotion still Carousel03 out/c3-N.png --frame=N-1`.
// Static layout (no animation); Amin has no …/✓/✗/←, so marks and arrows are SVG.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { B, amin } from "./brand";
import { OliveSprig, StoneBackground, Tag } from "./kit";

export const CAROUSEL03_SLIDES = 7;

type Reason = { n: string; title: string; body: string; bad: string; good: string };
const REASONS: Reason[] = [
  { n: "1", title: "الصورة رخيصة", body: "صورة موبايل بإضاءة سيئة\nيعني منتج رخيص بعين الزبون\nحتى لو منتجك ممتاز", bad: "صورة عتمة ع الطاولة", good: "تصوير احترافي بإضاءة صح" },
  { n: "2", title: "ما في عرض واضح", body: "منتجاتنا مميزة؟ هاد مو عرض\nالزبون بدو يعرف شو رح ياخد", bad: "منتجاتنا مميزة", good: "خصم 20% لأول 50 طلب" },
  { n: "3", title: "ما في سبب يشتري هلأ", body: "بدون مهلة أو كمية محدودة\nبيقول بعدين، وبينسى", bad: "العرض متوفر دايماً", good: "العرض لآخر الأسبوع بس" },
  { n: "4", title: "الصفحة بتطفّش", body: "الإعلان جابه لعندك\nبس الحساب أو الموقع طفّشه", bad: "صفحة مزحومة وما في سعر", good: "شو، بكم، وكيف يطلب" },
  { n: "5", title: "ما في ثقة", body: "ما في آراء زباين، ولا صور حقيقية\nولا شي بيطمّن", bad: "صور من النت", good: "آراء حقيقية وصور من شغلك" },
];

const OliveCorners: React.FC<{ color?: string }> = ({ color = B.olive }) => (
  <>
    <div style={{ position: "absolute", top: 70, right: 60, display: "flex", alignItems: "center", direction: "ltr" }}>
      <div style={{ width: 380, height: 5, background: color, borderRadius: 3 }} />
      <OliveSprig size={90} />
    </div>
    <div style={{ position: "absolute", bottom: 70, left: 50, display: "flex", alignItems: "center", direction: "ltr" }}>
      <div style={{ scale: "-1 -1" }}>
        <OliveSprig size={90} />
      </div>
      <div style={{ width: 380, height: 5, background: color, borderRadius: 3 }} />
    </div>
  </>
);

const Footer: React.FC<{ i: number; light?: boolean }> = ({ i, light }) => (
  <div style={{ position: "absolute", bottom: 150, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 14, direction: "rtl" }}>
    {Array.from({ length: CAROUSEL03_SLIDES }, (_, k) => (
      <div key={k} style={{ width: k === i ? 46 : 14, height: 14, borderRadius: 7, background: k === i ? (light ? B.olive : B.maroon) : light ? "rgba(255,255,255,0.35)" : "rgba(91,24,23,0.25)" }} />
    ))}
  </div>
);

const Handle: React.FC<{ light?: boolean }> = ({ light }) => (
  <div style={{ position: "absolute", top: 60, left: 70, fontFamily: amin, fontSize: 34, letterSpacing: 4, color: light ? B.stone : B.maroon, direction: "ltr", opacity: 0.85 }}>
    @salahhammal1
  </div>
);

const Mark: React.FC<{ ok: boolean }> = ({ ok }) => (
  <svg width={64} height={64} viewBox="0 0 64 64" style={{ flexShrink: 0 }}>
    <circle cx="32" cy="32" r="30" fill={ok ? B.olive : B.crimson} />
    {ok ? (
      <path d="M18 33 L28 43 L47 22" stroke={B.white} strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    ) : (
      <path d="M21 21 L43 43 M43 21 L21 43" stroke={B.white} strokeWidth="7" strokeLinecap="round" />
    )}
  </svg>
);

const Row: React.FC<{ ok: boolean; text: string }> = ({ ok, text }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: 26,
      direction: "rtl",
      padding: "22px 34px 28px",
      borderRadius: 28,
      background: ok ? "rgba(255,255,255,0.75)" : "rgba(255,255,255,0.35)",
      border: `4px solid ${ok ? B.olive : "rgba(102,11,21,0.35)"}`,
    }}
  >
    <Mark ok={ok} />
    <div style={{ fontFamily: amin, fontSize: 54, color: ok ? B.ink : B.gray, textDecoration: ok ? "none" : "line-through", textDecorationColor: B.crimson, textDecorationThickness: 5 }}>
      {text}
    </div>
  </div>
);

const SwipeArrow: React.FC = () => (
  <svg width={70} height={40} viewBox="0 0 70 40">
    <path d="M66 20 H8 M24 4 L6 20 L24 36" stroke={B.ink} strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Cover: React.FC = () => (
  <>
    <StoneBackground />
    <OliveCorners />
    <Handle />
    <div style={{ position: "absolute", top: 250, width: "100%", textAlign: "center", fontFamily: amin, direction: "rtl" }}>
      <div style={{ fontSize: 230, lineHeight: 1.05, whiteSpace: "nowrap", color: B.maroon, textShadow: "0 12px 30px rgba(91,24,23,0.25)" }}>5 أسباب</div>
      <div style={{ marginTop: 40, fontSize: 92, lineHeight: 1.25, color: B.ink }}>الناس بتشوف إعلانك</div>
      <div style={{ marginTop: 20, display: "inline-block", background: B.maroon, color: B.white, fontSize: 104, padding: "0 50px 18px", borderRadius: 26, rotate: "-2deg" }}>
        وما بتشتري
      </div>
    </div>
    <div style={{ position: "absolute", bottom: 240, width: "100%", display: "flex", justifyContent: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 22, background: B.olive, color: B.ink, fontFamily: amin, fontSize: 56, padding: "6px 46px 16px", borderRadius: 999, direction: "rtl" }}>
        اسحب وشوف
        <SwipeArrow />
      </div>
    </div>
  </>
);

const ReasonSlide: React.FC<{ r: Reason; i: number }> = ({ r, i }) => (
  <>
    <StoneBackground />
    <OliveCorners />
    <Handle />
    <div style={{ position: "absolute", top: 200, width: "100%", display: "flex", justifyContent: "center" }}>
      <Tag color={i % 2 ? B.olive : B.maroon} badge={r.n} text={r.title} textColor={B.ink} width={960} />
    </div>
    <div style={{ position: "absolute", top: 450, left: 90, right: 90, fontFamily: amin, fontSize: 60, lineHeight: 1.45, color: B.ink, textAlign: "center", direction: "rtl", whiteSpace: "pre-line" }}>
      {r.body}
    </div>
    <div style={{ position: "absolute", top: 760, left: 90, right: 90, display: "flex", flexDirection: "column", gap: 26 }}>
      <Row ok={false} text={r.bad} />
      <Row ok text={r.good} />
    </div>
    <Footer i={i} />
  </>
);

const Bookmark: React.FC = () => (
  <svg width={150} height={190} viewBox="0 0 60 76">
    <path d="M6 4 H54 Q56 4 56 6 V72 L30 54 L4 72 V6 Q4 4 6 4 Z" fill={B.olive} stroke={B.white} strokeWidth="3" strokeLinejoin="round" />
  </svg>
);

const CtaSlide: React.FC = () => (
  <>
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 30%, ${B.crimson}, ${B.maroon} 60%, #3e0f0f)` }} />
    <OliveCorners />
    <Handle light />
    <div style={{ position: "absolute", top: 220, width: "100%", display: "flex", flexDirection: "column", alignItems: "center", fontFamily: amin, direction: "rtl" }}>
      <Bookmark />
      <div style={{ marginTop: 40, fontSize: 120, color: B.white }}>احفظ هالبوست</div>
      <div style={{ marginTop: 10, fontSize: 90, color: B.gold }}>قبل إعلانك الجاي</div>
      <div style={{ marginTop: 90, background: B.olive, color: B.ink, fontSize: 64, padding: "4px 60px 18px", borderRadius: 999 }}>تابعني لنصايح كل أسبوع</div>
      <div style={{ marginTop: 26, fontSize: 40, letterSpacing: 14, color: B.stone, direction: "ltr" }}>NOVA LABS GROUP</div>
    </div>
  </>
);

export const Carousel03: React.FC = () => {
  const i = Math.min(useCurrentFrame(), CAROUSEL03_SLIDES - 1);
  return (
    <AbsoluteFill style={{ backgroundColor: B.stone }}>
      {i === 0 ? <Cover /> : i === CAROUSEL03_SLIDES - 1 ? <CtaSlide /> : <ReasonSlide r={REASONS[i - 1]} i={i} />}
    </AbsoluteFill>
  );
};
