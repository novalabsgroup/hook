// Bushra Bakir — one-page brand guide (Nova Labs, 7/11).
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { AR, LAT } from "./fonts";
import { BB } from "./Logo";

const logo = (n: string) => staticFile(`clients/bushra/logo/${n}`);
const mk = (n: string) => staticFile(`clients/bushra/mockups/${n}.png`);
const h = (t: string) => <div style={{ fontFamily: LAT.jost, fontSize: 20, letterSpacing: 7, color: BB.rosewood, marginBottom: 22 }}>{t}</div>;

const SW: [string, string, string, string][] = [
  ["Mulberry", "توتي", BB.mulberry, "الأساسي · خلفيات، نصوص"],
  ["Rosewood", "وردي مغبّر", BB.rosewood, "عناوين فرعية"],
  ["Blush", "بلش", BB.blush, "خلفيات ناعمة"],
  ["Ivory", "عاجي", BB.ivory, "الخلفية الأساسية"],
  ["Champagne", "شامبين", BB.champagne, "لمسة فقط · خطوط، أزرار"],
];
const TYPE: [string, string, string, string][] = [
  ["Cormorant Garamond", LAT.cormorant, "BUSHRA BAKIR", "الاسم والعناوين اللاتينية"],
  ["Jost", LAT.jost, "BEAUTY STUDIO · BURSA", "نصوص لاتينية صغيرة، بحروف كبيرة ومتباعدة"],
  ["El Messiri", AR.messiri, "بشرى باكير · عناية بالبشرة", "العناوين العربية"],
  ["IBM Plex Sans Arabic", AR.plex, "احجزي موعدك برسالة على الخاص", "النصوص العربية"],
];
const RULES = [
  "اللوغو دايماً على عاجي أو توتي — مو فوق صورة مزدحمة",
  "المونوغرام BB لحاله للأماكن الصغيرة: البروفايل، الختم، الأيقونات",
  "ولا رقم تلفون ولا كلمة زيادة جوّا اللوغو",
  "سيريف ناعم للعناوين (Cormorant / El Messiri) وخط نضيف للنص (Jost / Plex)",
  "الشامبين لمسة صغيرة — مو لون خلفية",
  "الصور: إضاءة ناعمة دافية، بشرة طبيعية، خلفيات فاتحة",
];

export const BBGuide: React.FC = () => (
  <AbsoluteFill style={{ background: BB.ivory, color: BB.ink }}>
    <div style={{ position: "absolute", top: 50, left: 80, right: 80, display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
      <div style={{ fontFamily: LAT.cormorant, fontWeight: 500, fontSize: 54, letterSpacing: 10, color: BB.mulberry }}>BUSHRA BAKIR <span style={{ fontSize: 30, letterSpacing: 6, color: BB.rosewood }}>— BRAND GUIDE</span></div>
      <div style={{ fontFamily: LAT.jost, fontSize: 20, letterSpacing: 7, color: BB.rosewood }}>DESIGNED BY NOVA LABS · 2026</div>
    </div>
    {/* logos */}
    <div style={{ position: "absolute", top: 170, left: 80, width: 760 }}>
      {h("LOGO")}
      <div style={{ height: 470, background: "#fff", border: `1px solid ${BB.blush}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Img src={logo("bb-logo-primary-mulberry.svg")} style={{ height: 400 }} />
      </div>
      <div style={{ display: "flex", gap: 16, marginTop: 16 }}>
        <div style={{ flex: 2, height: 200, background: BB.mulberry, display: "flex", alignItems: "center", justifyContent: "center" }}><Img src={logo("bb-logo-horizontal-ivory.svg")} style={{ width: 420 }} /></div>
        <div style={{ flex: 1, height: 200, background: BB.blush, display: "flex", alignItems: "center", justifyContent: "center" }}><Img src={logo("bb-monogram-mulberry.svg")} style={{ height: 160 }} /></div>
      </div>
      <div style={{ fontFamily: AR.plex, fontSize: 24, direction: "rtl", marginTop: 18, lineHeight: 1.6 }}>
        <b style={{ color: BB.mulberry }}>الفكرة — المراية:</b> حرف B وانعكاسه بيتشاركوا نفس الخط (<b>B</b>ushra <b>B</b>akir). التناظر أساس الجمال، والقوس شكل المراية يلي كل زبونة بتشوف حالها فيها.
      </div>
    </div>
    {/* colours */}
    <div style={{ position: "absolute", top: 170, left: 920, width: 620 }}>
      {h("COLOURS")}
      {SW.map(([en, arName, hex, use]) => (
        <div key={en} style={{ display: "flex", alignItems: "center", gap: 24, marginBottom: 22 }}>
          <div style={{ width: 130, height: 104, background: hex, border: `1px solid ${BB.blush}` }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: LAT.jost, fontSize: 24, letterSpacing: 3 }}>{en.toUpperCase()} · {hex}</div>
            <div style={{ fontFamily: AR.plex, fontSize: 22, direction: "rtl", textAlign: "left", color: BB.rosewood }}>{arName} — {use}</div>
          </div>
        </div>
      ))}
    </div>
    {/* rules */}
    <div style={{ position: "absolute", top: 170, left: 1640, width: 680 }}>
      {h("RULES")}
      <div style={{ direction: "rtl" }}>
        {RULES.map((r, i) => (
          <div key={i} style={{ display: "flex", gap: 18, marginBottom: 6, alignItems: "baseline" }}>
            <div style={{ fontFamily: LAT.cormorant, fontSize: 40, color: BB.champagne, minWidth: 40 }}>{`0${i + 1}`}</div>
            <div style={{ fontFamily: AR.plex, fontSize: 24, lineHeight: 1.45 }}>{r}</div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 14 }}>{h("TYPE")}</div>
      {TYPE.map(([name, fam, sample, use]) => (
        <div key={name} style={{ marginBottom: 10 }}>
          <div style={{ fontFamily: fam, fontSize: 32, color: BB.mulberry, direction: /[؀-ۿ]/.test(sample) ? "rtl" : "ltr", textAlign: "left", fontWeight: 500 }}>{sample}</div>
          <div style={{ fontFamily: LAT.jost, fontSize: 18, letterSpacing: 2, color: BB.rosewood }}>{name.toUpperCase()} <span style={{ fontFamily: AR.plex, letterSpacing: 0 }}>— {use}</span></div>
        </div>
      ))}
    </div>
    {/* mockups strip */}
    <div style={{ position: "absolute", bottom: 60, left: 80, right: 80, height: 390, display: "flex", gap: 16 }}>
      {["01-cards", "04-storefront", "03-products", "05-bag", "02-reception", "06-mirror"].map((m) => (
        <div key={m} style={{ flex: 1, overflow: "hidden" }}><Img src={mk(m)} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>
      ))}
    </div>
  </AbsoluteFill>
);
