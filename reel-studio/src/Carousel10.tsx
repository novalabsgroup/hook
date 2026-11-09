// Carousel Tue 10/11 «قبل ما تفتح مشروعك… جهّز هالـ7 أشيا» — first carousel in the «Nova Pro» style:
// full-bleed photoreal image (public/elements/open, gpt_image_2_6 4:5), dark top gradient, Alexandria Black,
// gold number + hairline, white title, no boxes. One frame = one slide (render with --sequence).
import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { B } from "./brand";
import { FONTS } from "./novafonts";
import { SHADOW } from "./novapro";

const F = FONTS.alexandria;
const txt = (size: number, color: string = B.white, extra: React.CSSProperties = {}): React.CSSProperties => ({
  fontFamily: F.family, fontWeight: F.weight, fontSize: size, color, direction: "rtl", lineHeight: 1.3, textShadow: SHADOW, ...extra,
});

type Item = { n: string; title: string; size?: number; line: string; img: string };
const ITEMS: Item[] = [
  { n: "01", title: "اسم", line: "سهل ينحفظ وسهل ينلفظ… وشوف إذا الحساب فاضي", img: "name" },
  { n: "02", title: "لوغو", line: "بسيط، وبينقرأ حتى لو صغير", img: "logo" },
  { n: "03", title: "هوية", line: "لونين أو تلاتة وخط واحد… ثابتين بكل شي", img: "identity" },
  { n: "04", title: "إنستغرام", line: "9 بوستات جاهزة قبل يوم الافتتاح", img: "insta" },
  { n: "05", title: "موقع أو واتساب", size: 100, line: "خلّي الزبون يطلب بكبسة وحدة", img: "web" },
  { n: "06", title: "تصوير", line: "الناس بتشتري بعيونها أول شي", img: "photo" },
  { n: "07", title: "عرض افتتاح", line: "واضح، وإله تاريخ بيخلص", img: "offer" },
];
export const CAROUSEL10_SLIDES = ITEMS.length + 2;

const Bg: React.FC<{ img: string; top?: number }> = ({ img, top = 0.88 }) => (
  <>
    <Img src={staticFile(`elements/open/${img}.png`)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
    <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(16,20,28,${top}) 0%, rgba(16,20,28,0.55) 34%, rgba(16,20,28,0) 58%, rgba(16,20,28,0) 82%, rgba(16,20,28,0.6) 100%)` }} />
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(70,14,16,0.35) 100%)" }} />
  </>
);

const Frame: React.FC<{ i: number }> = ({ i }) => (
  <>
    <div style={{ position: "absolute", top: 64, left: 0, right: 0, textAlign: "center", ...txt(24, "rgba(255,255,255,0.55)", { letterSpacing: 14, direction: "ltr", textShadow: "none" }) }}>NOVA LABS</div>
    <div style={{ position: "absolute", bottom: 52, left: 70, ...txt(28, "rgba(255,255,255,0.75)", { direction: "ltr", letterSpacing: 1 }) }}>@salahhammal1</div>
    <div style={{ position: "absolute", bottom: 52, right: 70, ...txt(28, "rgba(255,255,255,0.75)", { direction: "ltr" }) }}>{i + 1} / {CAROUSEL10_SLIDES}</div>
  </>
);

const Hairline: React.FC<{ w?: number }> = ({ w = 220 }) => (
  <div style={{ height: 3, width: w, background: `linear-gradient(90deg, transparent, ${B.gold}, transparent)` }} />
);

/** Swipe hint: an SVG arrow pointing left (the next slide in an RTL swipe). */
const Swipe: React.FC = () => (
  <div style={{ display: "flex", alignItems: "center", gap: 18, ...txt(40, B.gold) }}>
    <span>اسحب</span>
    <svg width="64" height="28" viewBox="0 0 64 28"><path d="M62 14H6M16 3 4 14l12 11" stroke={B.gold} strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
  </div>
);

const Col: React.FC<{ top: number; gap?: number; children: React.ReactNode }> = ({ top, gap = 10, children }) => (
  <div style={{ position: "absolute", top, left: 70, right: 70, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap }}>{children}</div>
);

const Cover: React.FC = () => (
  <>
    <Bg img="cover" top={0.9} />
    <Col top={170} gap={4}>
      <div style={txt(104)}>قبل ما تفتح</div>
      <div style={txt(150, B.gold)}>مشروعك</div>
      <div style={{ height: 18 }} />
      <Hairline w={300} />
      <div style={{ height: 14 }} />
      <div style={txt(76)}>جهّز هالـ7 أشيا</div>
      <div style={{ height: 26 }} />
      <Swipe />
    </Col>
  </>
);

const ItemSlide: React.FC<{ it: Item }> = ({ it }) => (
  <>
    <Bg img={it.img} />
    <Col top={150} gap={6}>
      <div style={txt(150, B.gold, { direction: "ltr", lineHeight: 1.1 })}>{it.n}</div>
      <Hairline />
      <div style={{ height: 10 }} />
      <div style={txt(it.size ?? 128, B.white, { whiteSpace: "nowrap" })}>{it.title}</div>
      <div style={{ height: 6 }} />
      <div style={txt(50, "rgba(255,255,255,0.88)", { maxWidth: 820, lineHeight: 1.45, textWrap: "balance" } as React.CSSProperties)}>{it.line}</div>
    </Col>
  </>
);

const Cta: React.FC = () => (
  <>
    <Bg img="open" top={0.9} />
    <Col top={170} gap={4}>
      <div style={txt(160, B.gold)}>احفظه</div>
      <Hairline w={300} />
      <div style={{ height: 16 }} />
      <div style={txt(84)}>وابعته لصاحبك</div>
      <div style={txt(84)}>يلي ناوي يفتح</div>
      <div style={{ height: 28 }} />
      <div style={txt(40, "rgba(255,255,255,0.88)", { whiteSpace: "nowrap" })}>تابعني وكل أسبوع بفرجيك كيف تبيع أكتر</div>
    </Col>
  </>
);

export const Carousel10: React.FC = () => {
  const i = Math.min(useCurrentFrame(), CAROUSEL10_SLIDES - 1);
  return (
    <AbsoluteFill style={{ backgroundColor: B.ink }}>
      {i === 0 ? <Cover /> : i === CAROUSEL10_SLIDES - 1 ? <Cta /> : <ItemSlide it={ITEMS[i - 1]} />}
      <Frame i={i} />
    </AbsoluteFill>
  );
};
