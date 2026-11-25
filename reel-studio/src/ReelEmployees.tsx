// «عندك محل؟ في أربع موظفين… بيشتغلوا عندك مجاناً» (23/11) — four free tools pitched as four employees
// (Meta Business Agent / WhatsApp Business auto-reply, Google Business Profile, Canva free, Meta Ad Library), names
// only in the DM (keyword «موظفين»), then Salah's line: «وإذا بدّك نظام احترافي أكتر… نحنا منطوّرلك نظام بيدير شغلك كلّه».
// Host = «شخصية نوفا» (src/host.tsx). New ChatGPT images in public/elements/employees/ (video/reel-employees/element-prompts.md).
// Voice = «Nova - Salah 2» (audio/reel-employees/final.wav). On-screen text never repeats the captions at that moment.
import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { B, clamp } from "./brand";
import { Span, Word, useAbs, useT } from "./kit";
import { FilmLook, LightSweep } from "./cine";
import { Captions, EndCard, Grade, Progress, Wordmark } from "./novapro";
import { FONTS } from "./novafonts";
import { CheckBadge, Hit, Icon, MarkerCircle, Pulse, SceneFx, Shake, Sparks, easeOut, useSpr } from "./motion";
import { Step } from "./ReelToolAdLib";
import { Host } from "./host";
import words from "./reelemp-words.json";

const CUT = { s2: 3.85, s3: 8.0, s4: 11.85, s5: 16.62, s6: 21.12, capEnd: 26.3, card: 26.45, end: 29.0 };
export const REELEMP_SECONDS = CUT.end;
const F = FONTS.alexandria;
const lin = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], clamp);
const font = (size: number, color: string = B.white, extra: React.CSSProperties = {}): React.CSSProperties => ({ fontFamily: F.family, fontWeight: 900, fontSize: size, color, ...extra });
const W = words as Word[];
const HITS: Hit[] = [[1.1, 16], [3.1, 22], [7.06, 14], [9.54, 18], [12.5, 12], [15.5, 14], [17.1, 14], [19.14, 12], [22.3, 16]];

const AR: Record<string, number> = {
  "e01-shop": 1243 / 1205, "e02-clock": 1249 / 915, "e03-map": 915 / 1201, "e04-phone": 1236 / 631, "e05-poster": 1254 / 719,
  "e06-rival-shop": 1067 / 1178, "e07-gift": 1150 / 1164, "e08-laptop": 980 / 1194, "e09-gears": 804 / 1246,
  "w01-reply": 1249 / 752, "w02-map": 1251 / 832, "w03-design": 1251 / 701, "w04-spy": 1254 / 621, "w05-team": 819 / 1743,
};
const el = (n: string) => staticFile(`elements/employees/${n}.png`);
const popAt = (t: number, at: number, dur = 0.35) => {
  const x = lin(t, at, at + dur);
  if (x <= 0) return 0;
  const c1 = 1.70158, c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};

// ---------------- building blocks ----------------
const Bg: React.FC<{ dark?: number }> = ({ dark = 0 }) => {
  const { t } = useAbs();
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: B.ink }}>
      <Img src={staticFile("elements/employees/backdrop.jpg")} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", scale: String(1.05 + t * 0.003), transformOrigin: "50% 20%" }} />
      {dark ? <AbsoluteFill style={{ background: `rgba(16,20,28,${dark})` }} /> : null}
    </AbsoluteFill>
  );
};

/** Cut-out centred on (x, y), or standing on `foot`. Motion comes from the parent. */
const Pic: React.FC<{ n: string; x: number; y?: number; foot?: number; w?: number; h?: number; o?: number; s?: number; rot?: number; glow?: number; children?: React.ReactNode; flip?: boolean }> = ({ n, x, y = 0, foot, w, h, o = 1, s = 1, rot = 0, glow = 0, children, flip }) => {
  const ar = AR[n] ?? 1;
  const ww = w ?? (h ?? 100) / ar;
  const hh = h ?? ww * ar;
  if (o <= 0.001) return null;
  const top = foot !== undefined ? foot - hh : y - hh / 2;
  return (
    <div style={{ position: "absolute", left: x - ww / 2, top, width: ww, height: hh, opacity: Math.min(1, o), scale: flip ? `${-s} ${s}` : String(s), rotate: `${rot}deg`, transformOrigin: foot !== undefined ? "50% 100%" : "50% 50%" }}>
      {glow ? <div style={{ position: "absolute", left: -ww * 0.2, top: -hh * 0.15, width: ww * 1.4, height: hh * 1.3, borderRadius: "50%", background: `radial-gradient(ellipse, rgba(216,165,40,${glow}), transparent 65%)`, filter: "blur(20px)" }} /> : null}
      <Img src={el(n)} style={{ position: "absolute", inset: 0, width: ww, height: hh, filter: "drop-shadow(0 18px 22px rgba(0,0,0,0.6))" }} />
      {children}
    </div>
  );
};

/** Gold map pin drawn in code. */
const PinSvg: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size * 1.3} viewBox="0 0 40 52" style={{ overflow: "visible", filter: "drop-shadow(0 10px 12px rgba(0,0,0,0.55))" }}>
    <defs><linearGradient id="pin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f6d77c" /><stop offset="1" stopColor="#b9851a" /></linearGradient></defs>
    <path d="M20 51 C 20 51 3 30 3 18 A 17 17 0 0 1 37 18 C 37 30 20 51 20 51 Z" fill="url(#pin)" stroke="#8a6212" strokeWidth={1.2} />
    <circle cx={20} cy={18} r={7} fill="#5B1817" />
  </svg>
);

/** CSS matrix3d that maps a w×h box onto a quad (tl, tr, br, bl) — for laying a flat UI onto the laptop screen. */
const quad = (w: number, h: number, q: [number, number][]) => {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = q;
  const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3;
  const dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
  const den = dx1 * dy2 - dx2 * dy1;
  const g = (dx3 * dy2 - dx2 * dy3) / den, k = (dx1 * dy3 - dx3 * dy1) / den;
  const a = x1 - x0 + g * x1, b = x3 - x0 + k * x3, c = x0;
  const d = y1 - y0 + g * y1, e = y3 - y0 + k * y3, f = y0;
  return `matrix3d(${a / w},${d / w},0,${g / w},${b / h},${e / h},0,${k / h},0,0,1,0,${c},${f},0,1)`;
};

// 1 HOOK (0–3.85) «عندك محل؟ في أربع موظفين… بيشتغلوا عندك مجاناً.»
const Scene1: React.FC = () => {
  const { t } = useAbs();
  const team = popAt(t, 0.96, 0.45);
  const zero = popAt(t, 3.08, 0.3);
  const hop = (i: number) => (t > 1.4 ? Math.abs(Math.sin((t - 1.4) * 6 + i * 0.8)) * 10 : 0);
  return (
    <>
      <Bg />
      {/* four blank name tags float over the team */}
      <Pic n="w05-team" x={560} y={760 - hop(0)} w={960} s={team} o={team * 2} glow={0.25} />
      {[0, 1, 2, 3].map((i) => {
        const p = popAt(t, 1.44 + i * 0.12, 0.3);
        return p > 0 ? (
          <div key={i} style={{ position: "absolute", left: 160 + i * 226, top: 440 - hop(i), width: 120, height: 70, borderRadius: 16, background: "linear-gradient(170deg, #f7efde, #eadcbd)", boxShadow: "0 10px 24px rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", ...font(46, B.maroon), scale: String(p), rotate: `${(i % 2 ? 6 : -6)}deg` }}>؟</div>
        ) : null;
      })}
      {/* «free» = a gold 0$ slam */}
      {t >= 3.08 ? (
        <div style={{ position: "absolute", left: 600, top: 1060, width: 300, height: 300, borderRadius: "50%", background: `radial-gradient(circle at 35% 30%, #f6d77c, ${B.gold} 55%, #a8770f)`, boxShadow: "0 0 60px rgba(216,165,40,0.7), 0 20px 40px rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", ...font(120, B.ink), direction: "ltr", scale: String(interpolate(zero, [0, 1], [2, 1])), opacity: Math.min(1, zero * 3), rotate: "-10deg" }}>0$</div>
      ) : null}
      <Sparks at={3.1} x={750} y={1210} n={22} dist={320} />
      <Host poses={[[0, "m2-point-up"], [3.1, "m3-shocked"]]} x={220} top={1080} w={420} inAt={0.1} words={W} />
    </>
  );
};

// 2 (3.85–8.0) «الأول بيرد على زباينك عالواتساب… حتى الساعة تنتين بالليل.» — the shop is closed, the phone still answers
const PH = { x: 540, y: 1150, w: 400 };
const Scene2: React.FC = () => {
  const { t } = useAbs();
  const ph = useSpr(4.0, 12, 0.6, 160);
  const shop = popAt(t, 3.95, 0.4);
  const clk = popAt(t, 6.3, 0.35);
  const ring = t > 7.0 && t < 7.9 ? Math.sin(t * 60) * 6 : 0;
  const h = PH.w * AR["e04-phone"];
  const bubble = (at: number, side: "r" | "l", top: number, text: React.ReactNode) => {
    const p = popAt(t, at, 0.3);
    if (p <= 0) return null;
    return (
      <div style={{ position: "absolute", top, [side === "r" ? "right" : "left"]: 16, maxWidth: 290, padding: "14px 20px", borderRadius: side === "r" ? "24px 24px 6px 24px" : "24px 24px 24px 6px", background: side === "r" ? "#25553a" : "#2a2a31", ...font(28), direction: "rtl", scale: String(p), transformOrigin: side === "r" ? "100% 100%" : "0% 100%", lineHeight: 1.35 }}>{text}</div>
    );
  };
  return (
    <>
      <Bg dark={0.12} />
      <Step n="01" title="خدمة 24/7" at={3.95} />
      <Pic n="e01-shop" x={780} y={560} w={440} s={shop} o={shop * 2} glow={0.15} />
      <Pic n="e02-clock" x={250} y={560} w={250} s={Math.max(0.01, clk)} o={clk * 2} rot={ring} glow={t > 7.0 ? 0.45 : 0.1} />
      <div style={{ position: "absolute", left: PH.x - PH.w / 2, top: PH.y - h / 2 + (1 - ph) * 900, width: PH.w, height: h }}>
        <Img src={el("e04-phone")} style={{ position: "absolute", inset: 0, width: PH.w, height: h, filter: "drop-shadow(0 40px 50px rgba(0,0,0,0.7))" }} />
        <div style={{ position: "absolute", left: PH.w * 0.07, right: PH.w * 0.09, top: h * 0.045, bottom: h * 0.04, borderRadius: PH.w * 0.12, overflow: "hidden", background: "linear-gradient(180deg, #121a17, #0b0f0d)" }}>
          <div style={{ height: 96, display: "flex", alignItems: "center", gap: 14, padding: "0 20px", direction: "rtl", background: "rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
            <div style={{ width: 54, height: 54, borderRadius: "50%", background: B.maroon, border: `2px solid ${B.gold}` }} />
            <div><div style={font(26)}>محلّك</div><div style={{ ...font(18, "#7fd68a"), marginTop: 2 }}>متصل دايماً</div></div>
          </div>
          {bubble(4.9, "r", 120, "في عندكن توصيل؟")}
          {bubble(5.5, "l", 220, <>أكيد! بيوصلك <span style={{ color: B.gold }}>خلال ساعة</span> 🚚</>)}
          {bubble(6.5, "r", 350, "الله يعطيك العافية 🙏")}
        </div>
      </div>
      {t >= 5.6 ? <CheckBadge at={5.6} x={PH.x + PH.w / 2 - 20} y={PH.y - h / 2 + 240} size={90} /> : null}
      <Pic n="w01-reply" x={900} foot={1560} h={360} s={popAt(t, 4.4, 0.35)} o={popAt(t, 4.4, 0.35) * 2} />
      <Pulse at={7.04} x={250} y={560} />
    </>
  );
};

// 3 (8.0–11.85) «التاني بيحطّ محلك عالخريطة… لما حدا يدوّر جنبك.»
const Scene3: React.FC = () => {
  const { t } = useAbs();
  const open = easeOut(lin(t, 8.1, 8.6));
  const pin = Math.min(1, Math.pow(lin(t, 9.3, 9.56), 2));
  const MW = 860, MH = MW * AR["e03-map"];
  const search = lin(t, 10.3, 10.5);
  const typed = "محل قريب مني".slice(0, Math.floor(lin(t, 10.4, 11.0) * 12 + 0.001));
  const res = popAt(t, 11.2, 0.3);
  return (
    <>
      <Bg dark={0.12} />
      <Step n="02" title="الظهور" at={8.1} />
      <div style={{ position: "absolute", left: 540 - MW / 2, top: 900 - MH / 2, width: MW, height: MH, scale: `${interpolate(open, [0, 1], [0.25, 1])} ${interpolate(open, [0, 1], [0.8, 1])}`, opacity: Math.min(1, open * 3) }}>
        <Img src={el("e03-map")} style={{ position: "absolute", inset: 0, width: MW, height: MH, filter: "drop-shadow(0 30px 40px rgba(0,0,0,0.6))" }} />
      </div>
      {t >= 9.3 ? (
        <div style={{ position: "absolute", left: 540 - 50, top: interpolate(pin, [0, 1], [-200, 840 - 130]) }}>
          <PinSvg size={100} />
        </div>
      ) : null}
      <Pulse at={9.56} x={540} y={840} />
      <Sparks at={9.56} x={540} y={840} n={18} dist={260} />
      {/* someone nearby searches… and finds you */}
      {t >= 10.3 ? (
        <div style={{ position: "absolute", left: 140, top: 330, width: 800, height: 110, borderRadius: 55, background: "rgba(255,255,255,0.94)", boxShadow: "0 20px 40px rgba(0,0,0,0.5)", display: "flex", alignItems: "center", gap: 20, padding: "0 34px", direction: "rtl", opacity: search, translate: `0px ${(1 - search) * -40}px` }}>
          <Icon name="search" size={48} color="#555" stroke={2.4} />
          <span style={font(44, "#333")}>{typed}</span>
        </div>
      ) : null}
      {res > 0 ? (
        <div style={{ position: "absolute", left: 600, top: 640, padding: "18px 28px", borderRadius: 24, background: "linear-gradient(170deg, #f7efde, #eadcbd)", boxShadow: "0 18px 40px rgba(0,0,0,0.55)", direction: "rtl", scale: String(res), transformOrigin: "0% 100%" }}>
          <div style={font(36, B.maroon)}>محلّك</div>
          <div style={{ ...font(26, "rgba(58,36,20,0.7)"), marginTop: 4 }}>مفتوح · ٣٠٠ م منك</div>
        </div>
      ) : null}
      <Pic n="w02-map" x={210} foot={1560} h={430} s={popAt(t, 8.4, 0.35)} o={popAt(t, 8.4, 0.35) * 2} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1520, textAlign: "center", ...font(26, "rgba(255,255,255,0.55)"), opacity: lin(t, 11.0, 11.2) }}>مثال</div>
    </>
  );
};

// 4 (11.85–16.62) «التالت بيصمملك بوستاتك… والرابع بيفرجيك كل إعلانات منافسك!»
const SPY = 13.96;
const Scene4: React.FC = () => {
  const { t } = useAbs();
  const fill = easeOut(lin(t, 12.5, 13.1));
  const swap = easeOut(lin(t, SPY - 0.15, SPY + 0.3));
  const PW = 400, PHh = PW * AR["e05-poster"];
  const rival = popAt(t, SPY + 0.05, 0.4);
  const glow = (i: number) => lin(t, 15.48 + i * 0.15, 15.65 + i * 0.15);
  const RW = 600, RH = RW * AR["e06-rival-shop"];
  return (
    <>
      <Bg dark={0.12} />
      {t < SPY ? <Step n="03" title="المحتوى" at={11.95} /> : <Step n="04" title="عين عالسوق" at={SPY} />}
      {/* the designer fills a blank poster */}
      <div style={{ position: "absolute", inset: 0, translate: `${-swap * 1100}px 0px`, opacity: 1 - swap }}>
        <Pic n="e05-poster" x={420} y={860} w={PW} s={popAt(t, 11.95, 0.4)} o={popAt(t, 11.95, 0.4) * 2}>
          <div style={{ position: "absolute", left: PW * 0.12, right: PW * 0.12, top: PHh * 0.07, height: PHh * 0.55, overflow: "hidden", clipPath: `inset(0 0 ${(1 - fill) * 100}% 0)`, background: `linear-gradient(160deg, ${B.maroon}, #2a0c0c)`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, direction: "rtl" }}>
            <div style={font(34, "rgba(255,255,255,0.85)")}>عرض الأسبوع</div>
            <div style={{ width: 150, height: 150, borderRadius: "50%", background: B.gold, display: "flex", alignItems: "center", justifyContent: "center", ...font(56, B.ink), direction: "ltr" }}>-20%</div>
            <div style={font(22, "rgba(255,255,255,0.6)")}>مثال</div>
          </div>
        </Pic>
        <Pic n="w03-design" x={820} foot={1480} h={460} s={popAt(t, 12.1, 0.35)} o={popAt(t, 12.1, 0.35) * 2} />
        <Sparks at={13.1} x={420} y={760} n={18} dist={260} />
      </div>
      {/* the spy looks at the competitor's shop: its ads light up */}
      {t >= SPY - 0.15 ? (
        <div style={{ position: "absolute", inset: 0, translate: `${(1 - swap) * 1100}px 0px` }}>
          <Pic n="e06-rival-shop" x={680} y={820} w={RW} s={Math.max(0.01, rival)} o={rival * 2}>
            {[0, 1, 2].map((i) => (
              <div key={i} style={{ position: "absolute", left: RW * (0.4 + i * 0.118), top: RH * 0.48, width: RW * 0.1, height: RH * 0.17, borderRadius: 4, background: `rgba(255,214,120,${0.75 * glow(i)})`, boxShadow: `0 0 ${30 * glow(i)}px rgba(255,214,120,0.9)` }} />
            ))}
          </Pic>
          {t >= 15.6 ? <MarkerCircle at={15.6} x={680 - RW / 2 + RW * 0.37} y={820 - RH / 2 + RH * 0.43} w={RW * 0.5} h={RH * 0.28} color={B.gold} /> : null}
          <Pic n="w04-spy" x={230} foot={1520} h={500} s={popAt(t, SPY + 0.2, 0.35)} o={popAt(t, SPY + 0.2, 0.35) * 2} />
        </div>
      ) : null}
    </>
  );
};

// 5 CTA (16.62–21.12) «اكتب موظفين بالتعليقات… وببعتلك الأربعة مع طريقة التشغيل.»
const KEY = "موظفين";
const TOOLS = ["Meta Business Agent", "Google Business Profile", "Canva", "Ad Library"];
const Scene5: React.FC = () => {
  const { t } = useAbs();
  const bar = useSpr(16.72, 12, 0.55, 170);
  const n = Math.floor(lin(t, 17.08, 17.62) * KEY.length + 0.001);
  const sent = lin(t, 18.3, 18.6);
  const gift = popAt(t, 18.58, 0.4);
  return (
    <>
      <Bg dark={0.2} />
      <Host poses={[[0, "m7-point-down"]]} x={540} top={170} w={470} inAt={16.7} outAt={18.4} from="up" words={W} />
      {t >= 16.72 && sent < 1 ? (
        <div style={{ position: "absolute", left: 120, top: 920 + (1 - bar) * 160 - easeOut(sent) * 300, width: 840, height: 132, borderRadius: 66, background: "rgba(255,255,255,0.1)", border: "2px solid rgba(255,255,255,0.28)", boxShadow: "0 24px 50px rgba(0,0,0,0.45)", opacity: Math.min(1, bar * 2.5) * (1 - sent), scale: String(1 - sent * 0.4), display: "flex", alignItems: "center", direction: "rtl", padding: "0 22px", gap: 26, boxSizing: "border-box", backdropFilter: "blur(6px)" }}>
          <div style={{ width: 88, height: 88, borderRadius: "50%", background: "linear-gradient(140deg, #B7AAB1, #5B5E5C)", flexShrink: 0 }} />
          <div style={{ flex: 1, ...font(62, n ? B.white : "rgba(255,255,255,0.4)") }}>{n ? KEY.slice(0, n) : "أضف تعليق"}</div>
          <div style={{ width: 88, height: 88, borderRadius: "50%", background: B.gold, display: "flex", alignItems: "center", justifyContent: "center", scale: String(1 + 0.25 * Math.sin(lin(t, 18.1, 18.3) * Math.PI)), flexShrink: 0 }}><Icon name="send" size={50} color="#10141C" stroke={2.4} /></div>
        </div>
      ) : null}
      <Sparks at={17.62} x={540} y={986} n={18} dist={300} />
      {/* the gift opens: four name cards, blurred until the DM */}
      <Pic n="e07-gift" x={540} y={1260} w={420} s={Math.max(0.01, gift)} o={gift * 2} glow={0.5 * gift} />
      {TOOLS.map((name, i) => {
        const p = easeOut(lin(t, 19.14 + i * 0.12, 19.6 + i * 0.12));
        if (p <= 0) return null;
        const tx = interpolate(p, [0, 1], [540, [230, 420, 660, 850][i]]);
        const ty = interpolate(p, [0, 1], [1200, [700, 560, 560, 700][i]]);
        return (
          <div key={name} style={{ position: "absolute", left: tx, top: ty, translate: "-50% -50%", width: 230, padding: "20px 0", borderRadius: 20, background: "linear-gradient(170deg, #f7efde, #eadcbd)", boxShadow: "0 18px 40px rgba(0,0,0,0.55)", textAlign: "center", rotate: `${[-10, -4, 4, 10][i]}deg`, scale: String(interpolate(p, [0, 1], [0.3, 1])) }}>
            <div style={{ ...font(22, B.maroon), filter: "blur(7px)", direction: "ltr" }}>{name}</div>
            <div style={{ ...font(40, B.gold), marginTop: 4 }}>{`0${i + 1}`}</div>
          </div>
        );
      })}
      <Pulse at={18.6} x={540} y={1200} />
    </>
  );
};

// 6 (21.12–29.0) «وإذا بدّك نظام احترافي أكتر… نحنا منطوّرلك نظام بيدير شغلك كلّه.» — the four fly into one dashboard
const LW = 860;
const Scene6: React.FC = () => {
  const { t } = useAbs();
  const lp = useSpr(21.25, 12, 0.6, 150);
  const LH = LW * AR["e08-laptop"];
  const LX = 540 - LW / 2, LY = 820 - LH / 2;
  // measured screen quad on e08-laptop.png (tl, tr, br, bl), pulled 4 % toward its centre
  const raw: [number, number][] = [[0.02, 0.137], [0.708, 0.019], [0.752, 0.584], [0.057, 0.667]];
  const cx = raw.reduce((s, p) => s + p[0], 0) / 4, cy = raw.reduce((s, p) => s + p[1], 0) / 4;
  const q = raw.map(([x, y]) => [(cx + (x - cx) * 0.94) * LW, (cy + (y - cy) * 0.93) * LH] as [number, number]);
  const SW = 800, SH = 520;
  const on = lin(t, 22.9, 23.3);
  const out = 1 - lin(t, CUT.card - 0.25, CUT.card - 0.05);
  const tile = (i: number, label: string, value: string, icon: string) => {
    const p = popAt(t, 23.5 + i * 0.25, 0.3);
    return (
      <div key={label} style={{ flex: 1, padding: "18px 16px", borderRadius: 18, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(216,165,40,0.35)", opacity: Math.min(1, p), scale: String(0.6 + 0.4 * Math.min(1, p)), direction: "rtl" }}>
        <Icon name={icon} size={34} color={B.gold} stroke={2.2} />
        <div style={{ ...font(22, "rgba(255,255,255,0.65)"), marginTop: 6 }}>{label}</div>
        <div style={{ ...font(46), direction: "ltr", textAlign: "right" }}>{value}</div>
      </div>
    );
  };
  return (
    <>
      <Bg dark={0.18} />
      <AbsoluteFill style={{ opacity: out }}>
        <div style={{ position: "absolute", left: LX, top: LY + (1 - lp) * 700, width: LW, height: LH, opacity: Math.min(1, lp * 2) }}>
          <Img src={el("e08-laptop")} style={{ position: "absolute", inset: 0, width: LW, height: LH, filter: "drop-shadow(0 40px 60px rgba(0,0,0,0.7))" }} />
          {/* flat dashboard projected onto the screen */}
          <div style={{ position: "absolute", left: 0, top: 0, width: SW, height: SH, transformOrigin: "0 0", transform: quad(SW, SH, q), background: "linear-gradient(160deg, #1b1418, #0e1016)", opacity: on, overflow: "hidden", padding: 26, boxSizing: "border-box", direction: "rtl" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ ...font(36, B.gold), direction: "ltr", letterSpacing: 3 }}>NOVA</span>
              <span style={{ padding: "4px 14px", borderRadius: 10, background: "rgba(216,165,40,0.18)", ...font(20, B.gold) }}>مثال</span>
            </div>
            <div style={{ display: "flex", gap: 14, marginTop: 20 }}>
              {tile(0, "طلبات جديدة", "12", "store")}
              {tile(1, "رسايل", "8", "send")}
              {tile(2, "زباين اليوم", "37", "users")}
            </div>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 14, height: 170, marginTop: 22, padding: "0 10px" }}>
              {[40, 62, 48, 80, 70, 96].map((v, i) => (
                <div key={i} style={{ flex: 1, height: `${v * easeOut(lin(t, 24.2 + i * 0.08, 24.8 + i * 0.08))}%`, borderRadius: 8, background: i === 5 ? `linear-gradient(0deg, ${B.gold}, #f6d77c)` : "rgba(216,165,40,0.35)" }} />
              ))}
            </div>
          </div>
        </div>
        {/* the four employees jump into the screen */}
        {(["w01-reply", "w02-map", "w03-design", "w04-spy"] as const).map((n, i) => {
          const p = lin(t, 22.25 + i * 0.12, 22.85 + i * 0.12);
          if (p <= 0 || p >= 1) return null;
          const e = easeOut(p);
          const x = interpolate(e, [0, 1], [[160, 380, 700, 920][i], 470]);
          const y = interpolate(e, [0, 1], [1450, 700]) - Math.sin(p * Math.PI) * 260;
          return <Pic key={n} n={n} x={x} y={y} h={260 * (1 - e * 0.8)} o={1 - lin(p, 0.8, 1)} />;
        })}
        <Pic n="e09-gears" x={860} y={1300} w={300} s={popAt(t, 23.8, 0.4)} o={popAt(t, 23.8, 0.4) * 2} rot={Math.sin(t * 2) * 6} glow={0.3} />
        <Sparks at={22.95} x={460} y={700} n={24} dist={420} />
        <Host poses={[[0, "m4-present"]]} x={200} top={1080} w={400} inAt={21.2} words={W} />
      </AbsoluteFill>
      {t >= CUT.card ? <EndCard at={CUT.card} line1="الأدوات مجاناً" line1At={CUT.card + 0.25} line2="والنظام علينا" line2At={CUT.card + 0.5} line2Size={120} /> : null}
    </>
  );
};

export const ReelEmployees: React.FC = () => {
  const { fps } = useT();
  const s = (sec: number) => Math.round(sec * fps);
  const sfx = (name: string) => staticFile(`sfx/${name}.mp3`);
  const S = (name: string, at: number, vol: number) => <Sequence key={`${name}${at}`} from={Math.max(0, s(at))} name={`sfx ${name} ${at}`}><Audio src={sfx(name)} volume={vol * 0.66} /></Sequence>;
  const cuts = [CUT.s2, CUT.s3, CUT.s4, CUT.s5, CUT.s6];
  return (
    <AbsoluteFill style={{ backgroundColor: B.ink }}>
      <Shake hits={HITS}>
        <Span from={0} to={CUT.s2} name="1 Hook"><SceneFx from={0} to={CUT.s2} outFx="zoom"><Scene1 /></SceneFx></Span>
        <Span from={CUT.s2} to={CUT.s3} name="2 Reply"><SceneFx from={CUT.s2} to={CUT.s3} inFx="zoom" outFx="whipL"><Scene2 /></SceneFx></Span>
        <Span from={CUT.s3} to={CUT.s4} name="3 Map"><SceneFx from={CUT.s3} to={CUT.s4} inFx="whipL" outFx="whipR"><Scene3 /></SceneFx></Span>
        <Span from={CUT.s4} to={CUT.s5} name="4 Design + spy"><SceneFx from={CUT.s4} to={CUT.s5} inFx="whipR" outFx="zoom"><Scene4 /></SceneFx></Span>
        <Span from={CUT.s5} to={CUT.s6} name="5 CTA"><SceneFx from={CUT.s5} to={CUT.s6} inFx="zoom" outFx="glitch"><Scene5 /></SceneFx></Span>
        <Span from={CUT.s6} to={CUT.end} name="6 System"><SceneFx from={CUT.s6} to={CUT.end} inFx="glitch"><Scene6 /></SceneFx></Span>
      </Shake>

      <Grade />
      <Captions words={W} until={CUT.capEnd} top={1640} />
      {cuts.map((c) => <LightSweep key={c} at={c} dur={0.4} />)}
      <FilmLook />
      <Wordmark />
      <Progress end={CUT.end} />

      {/* ---------- audio ---------- */}
      <Audio src={staticFile("reel-employees/voice.wav")} volume={0.7} />
      <Audio src={sfx("music-bed")} volume={(f) => interpolate(f / fps, [0, 1.2, 1.5, CUT.capEnd, CUT.capEnd + 0.5, CUT.end - 0.8, CUT.end], [0.02, 0.02, 0.058, 0.058, 0.075, 0.075, 0], clamp)} />
      {/* hook */}
      {S("riser", 0.0, 0.16)}{S("pop", 0.96, 0.3)}{[1.44, 1.56, 1.68, 1.8].map((c) => S("tick", c, 0.16))}{S("bass-hit", 3.06, 0.42)}{S("cashing", 3.1, 0.18)}
      {/* reply */}
      {S("whoosh", CUT.s2 - 0.22, 0.35)}{S("swipe", 4.0, 0.22)}{S("notif", 4.9, 0.35)}{S("notif", 5.5, 0.35)}{S("ding", 5.6, 0.22)}{S("notif", 6.5, 0.25)}{S("clock", 6.9, 0.25)}
      {/* map */}
      {S("whip", CUT.s3 - 0.15, 0.4)}{S("card-flip", 8.1, 0.3)}{S("whoosh", 9.3, 0.2)}{S("bass-hit", 9.54, 0.3)}{S("stamp", 9.56, 0.2)}{[10.45, 10.6, 10.75, 10.9].map((c) => S("tick", c, 0.18))}{S("pop", 11.2, 0.22)}
      {/* design + spy */}
      {S("whip", CUT.s4 - 0.15, 0.4)}{S("pop", 11.95, 0.2)}{S("scribble", 12.5, 0.25)}{S("ding", 13.1, 0.22)}{S("whoosh", SPY - 0.15, 0.3)}{S("pop", SPY + 0.05, 0.2)}{S("neon", 15.48, 0.2)}{S("pen", 15.6, 0.2)}
      {/* CTA */}
      {S("whoosh", CUT.s5 - 0.22, 0.35)}{S("pop", 16.72, 0.22)}{[17.1, 17.2, 17.3, 17.4, 17.5, 17.6].map((c) => S("tick", c, 0.2))}{S("whoosh", 18.3, 0.26)}{S("pop", 18.6, 0.28)}{S("card-flip", 19.14, 0.25)}{S("ding", 19.6, 0.25)}
      {/* system */}
      {S("glitch", CUT.s6 - 0.1, 0.25)}{S("swipe", 21.25, 0.22)}{S("whoosh", 22.25, 0.3)}{S("bass-hit", 22.9, 0.34)}{S("notif", 23.5, 0.25)}{S("tick", 23.75, 0.2)}{S("tick", 24.0, 0.2)}{S("slot", 24.2, 0.12)}{S("whoosh", CUT.card - 0.2, 0.32)}
    </AbsoluteFill>
  );
};
