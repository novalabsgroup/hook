// PAID AD (11/11) — «إدارة الصفحات والإعلانات». Salah: strongest possible video, every scene a generated VIDEO
// (not stills), After-Effects-level motion. Nova Pro + Motion.
// Own footage: 8 Kling 3.0 Pro clips in public/reel-ad-manage (hook, tables, burger, goldfx overlay, shoot, city,
// tickets, payoff = empty→full restaurant with start+end frames) + own images in public/elements/admanage.
// Voice = «Nova - Salah 2» clone (audio/reel-ad-manage/final.wav + 0.9 s beat before the CTA → public/.../voice.wav).
// No invented results: the demo page is called «مشروعك» + «مثال»; counters illustrate the viewer's situation.
// Rule 11/11: no mid-screen text repeating the captions — titles are chapter/UI labels, hook and CTA only.
import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { Audio, Video } from "@remotion/media";
import { B, clamp } from "./brand";
import { Span, Word, useAbs, useT } from "./kit";
import { FilmLook, Flash, LightSweep } from "./cine";
import { Captions, Grade, Progress, SHADOW, Wordmark } from "./novapro";
import { FONTS } from "./novafonts";
import { ChapterHit, CheckBadge, Hit, Icon, MarkerCircle, Pulse, Punch, SceneFx, Shake, Sparks, XStamp, easeOut, useSpr } from "./motion";
import words from "./reeladmanage-words.json";

const CUT = { s2: 3.4, s3: 9.4, s3b: 11.05, s4: 13.8, s5: 16.8, s6: 20.95, s7: 25.1, s8: 29.1, s8b: 31.5, s9: 33.4, end: 38.8, total: 42.0 };
export const REELADMANAGE_SECONDS = CUT.total;
const F = FONTS.alexandria;
const U = FONTS.almarai; // UI text inside the phone / panels
const lin = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], clamp);
const HITS: Hit[] = [[2.4, 36], [6.95, 10], [7.9, 8], [8.5, 8], [13.38, 26], [14.38, 14], [20.32, 12], [23.4, 16], [28.32, 12], [31.9, 30], [35.9, 12], [37.84, 24]];
const RED = "#E0263A";
const el = (n: string) => staticFile(`elements/admanage/${n}.png`);
const INK = "rgba(16,20,28,";

/** Generated video shot. Works inside a Span (absolute time) — the inner Sequence re-bases the clip to `at`. */
const Clip: React.FC<{ src: string; at: number; until: number; zoom?: [number, number]; trim?: number; rate?: number; blur?: number; dim?: number; blend?: "screen"; opacity?: number; filter?: string; origin?: string }> = ({
  src, at, until, zoom = [1.04, 1.12], trim = 0, rate = 1, blur = 0, dim = 0, blend, opacity = 1, filter = "", origin = "50% 50%",
}) => {
  const { t, frame, fps } = useAbs();
  const offset = frame - useCurrentFrame();
  if (t < at - 0.02 || t > until + 0.02) return null;
  const p = lin(t, at, until);
  return (
    <AbsoluteFill style={{ overflow: "hidden", mixBlendMode: blend, opacity }}>
      <Sequence from={Math.round(at * fps) - offset} layout="none">
        <Video src={staticFile(`reel-ad-manage/${src}.mp4`)} trimBefore={Math.round(trim * fps)} playbackRate={rate} muted
          style={{ width: "100%", height: "100%", objectFit: "cover", scale: String(interpolate(p, [0, 1], zoom)), transformOrigin: origin, filter: `${filter} ${blur ? `blur(${blur}px)` : ""}` }} />
      </Sequence>
      {dim ? <AbsoluteFill style={{ background: `${INK}${dim})` }} /> : null}
    </AbsoluteFill>
  );
};

const Scrim: React.FC<{ top?: number; bottom?: number }> = ({ top = 0.8, bottom = 0.6 }) => (
  <AbsoluteFill style={{ background: `linear-gradient(180deg, ${INK}${top}) 0%, ${INK}${top * 0.25}) 30%, ${INK}0) 46%, ${INK}0) 62%, ${INK}${bottom}) 100%)` }} />
);

// ---------------- phone + page UI ----------------
const PW = 600, PH = 900;
const Phone: React.FC<{ top: number; scale?: number; enter?: number; grey?: number; glow?: number; children: React.ReactNode }> = ({ top, scale = 1, enter = -10, grey = 0, glow = 0, children }) => {
  const p = useSpr(enter, 13, 0.7, 120);
  return (
    <div style={{ position: "absolute", left: 540 - PW / 2, top: top + (1 - p) * 1100, width: PW, height: PH, scale: String(scale), transformOrigin: "50% 0%", borderRadius: 74,
      background: "#05060A", boxShadow: `0 44px 90px rgba(0,0,0,0.7), 0 0 0 3px rgba(255,255,255,0.12), 0 0 ${90 * glow}px rgba(216,165,40,${0.75 * glow})`,
      filter: grey ? `grayscale(${grey}) brightness(${1 - 0.3 * grey})` : undefined, opacity: Math.min(1, p * 3) }}>
      <div style={{ position: "absolute", inset: 11, borderRadius: 63, overflow: "hidden", background: "#12141A", direction: "rtl" }}>
        <div style={{ position: "absolute", top: 14, left: (PW - 22) / 2 - 70, width: 140, height: 30, borderRadius: 20, background: "#05060A", zIndex: 5 }} />
        {children}
      </div>
    </div>
  );
};

const Tile: React.FC<{ i: number; pop: number; flip: number }> = ({ i, pop, flip }) => (
  <div style={{ width: 186, height: 186, perspective: 700 }}>
    <div style={{ width: "100%", height: "100%", position: "relative", transformStyle: "preserve-3d", transform: `rotateY(${180 * flip}deg) scale(${pop})`, opacity: Math.min(1, pop * 2) }}>
      <Img src={el(`before-${i + 1}`)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", backfaceVisibility: "hidden", borderRadius: 6 }} />
      <Img src={el(`after-${i + 1}`)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", backfaceVisibility: "hidden", transform: "rotateY(180deg)", borderRadius: 6 }} />
    </div>
  </div>
);

const Row: React.FC<{ label: string; value: string; color: string; hot?: number }> = ({ label, value, color, hot = 0 }) => (
  <div style={{ margin: "14px 22px 0", height: 92, borderRadius: 22, background: `rgba(255,255,255,${0.06 + 0.05 * hot})`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 30px",
    fontFamily: U.family, fontWeight: 800 }}>
    <span style={{ fontSize: 34, color: "rgba(255,255,255,0.78)" }}>{label}</span>
    <span style={{ fontSize: 46, color, direction: "ltr", fontFamily: F.family, fontWeight: 900 }}>{value}</span>
  </div>
);

/** The demo profile «مشروعك». tiles = pop progress per tile, flips = flip progress per tile, managed 0..1 = Nova took over. */
const Page: React.FC<{ pops: number[]; flips: number[]; managed?: number; spend?: number | null; msgs?: string; msgHot?: number }> = ({ pops, flips, managed = 0, spend = null, msgs = "0", msgHot = 0 }) => (
  <div style={{ position: "absolute", inset: 0, paddingTop: 62 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 22, padding: "0 26px", height: 150 }}>
      <div style={{ width: 112, height: 112, borderRadius: "50%", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center",
        background: managed > 0.5 ? `radial-gradient(circle at 35% 30%, #8a2a22, ${B.maroon})` : "#3a3d44", boxShadow: managed > 0.5 ? `0 0 0 4px ${B.gold}` : "0 0 0 3px #555" }}>
        <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke={managed > 0.5 ? B.gold : "#8b8f98"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 9.5 4.6 4h14.8L21 9.5" /><path d="M3 9.5a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" /><path d="M5 12.5V20h14v-7.5" />
        </svg>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span style={{ fontFamily: F.family, fontWeight: 900, fontSize: 44, color: B.white }}>مشروعك</span>
          <span style={{ fontFamily: U.family, fontWeight: 800, fontSize: 22, color: "rgba(255,255,255,0.7)", border: "2px solid rgba(255,255,255,0.35)", borderRadius: 30, padding: "2px 14px" }}>مثال</span>
        </div>
        <div style={{ fontFamily: U.family, fontWeight: 800, fontSize: 26, color: "rgba(255,255,255,0.55)", marginTop: 4 }}>مطعم برغر</div>
        <div style={{ height: 34, marginTop: 6, opacity: managed, translate: `${(1 - managed) * 30}px 0px`, fontFamily: F.family, fontWeight: 900, fontSize: 24, color: B.gold, letterSpacing: 1 }}>بإدارة NOVA LABS ✦</div>
      </div>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "186px 186px 186px", gap: 6, justifyContent: "center", marginTop: 20, direction: "ltr" }}>
      {pops.map((p, i) => <Tile key={i} i={i} pop={p} flip={flips[i]} />)}
    </div>
    {spend !== null ? <Row label="مصروف الإعلان" value={`$${Math.round(spend)}`} color={RED} /> : <div style={{ height: 106 }} />}
    <Row label="رسائل جديدة" value={msgs} color={msgs === "0" ? "rgba(255,255,255,0.6)" : B.gold} hot={msgHot} />
  </div>
);

const Notif: React.FC<{ at: number; i: number; who: string }> = ({ at, i, who }) => {
  const { t } = useAbs();
  const p = useSpr(at, 12, 0.5, 190);
  if (t < at) return null;
  return (
    <div style={{ position: "absolute", left: 190, top: 468 + i * 124 - (1 - p) * 60, width: 700, height: 108, borderRadius: 30, background: "rgba(245,245,247,0.96)", boxShadow: "0 18px 40px rgba(0,0,0,0.55)",
      display: "flex", alignItems: "center", gap: 22, padding: "0 26px", direction: "rtl", opacity: Math.min(1, p * 2.5), scale: String(0.9 + 0.1 * p) }}>
      <div style={{ width: 64, height: 64, borderRadius: 18, background: "linear-gradient(135deg,#ff5a7a,#e0263a)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <svg width="36" height="36" viewBox="0 0 24 24" fill="#fff"><path d="M12 20.5s-8-4.8-8-10.4A4.4 4.4 0 0 1 12 7.6a4.4 4.4 0 0 1 8 2.5c0 5.6-8 10.4-8 10.4z" /></svg>
      </div>
      <div style={{ fontFamily: U.family, fontWeight: 800, fontSize: 36, color: "#15171c" }}><span style={{ color: "#b3122a" }}>{who}</span> أعجبه منشورك</div>
    </div>
  );
};

// 1 HOOK (0–3.4): the owner alone in his empty restaurant. «آخر مرة صفحتك جابتلك زبون… إيمتى كانت؟»
const Scene1: React.FC = () => (
  <>
    <Clip src="hook" at={0} until={CUT.s2 + 0.2} zoom={[1.05, 1.15]} trim={0.2} origin="50% 0%" />
    <Scrim top={0.85} bottom={0.7} />
    <Punch text="آخر زبون" at={-0.2} top={235} size={140} out={2.2} />
    <Punch text="من صفحتك…" at={0.7} top={400} size={104} out={2.2} />
    <Punch text="إيمتى؟" at={2.4} top={290} size={260} gold />
    <Pulse at={2.4} x={540} y={420} />
    <Sparks at={2.4} x={540} y={420} n={24} dist={460} />
  </>
);

// 2 PAIN (3.4–9.4): posts every day, ad money burning, likes from family. Phone over the empty tables.
const Scene2: React.FC = () => {
  const { t } = useAbs();
  const pops = [0, 1, 2, 3, 4, 5].map((i) => easeOut(lin(t, 3.7 + i * 0.19, 3.95 + i * 0.19)));
  const spend = t < 5.06 ? null : interpolate(easeOut(lin(t, 5.06, 6.5)), [0, 1], [0, 480]);
  return (
    <>
      <Clip src="tables" at={CUT.s2} until={CUT.s3 + 0.1} zoom={[1.05, 1.14]} rate={0.95} blur={3} dim={0.38} />
      <Phone top={400} enter={CUT.s2 + 0.05}>
        <Page pops={pops} flips={[0, 0, 0, 0, 0, 0]} spend={spend} />
      </Phone>
      <Notif at={6.95} i={0} who="ماما" />
      <Notif at={7.9} i={1} who="خالك" />
      <Notif at={8.5} i={2} who="رفيقك" />
    </>
  );
};

// 3 TURN (9.4–13.8): the product is great (burger, nobody there) → the page is the problem (dead page, X)
const Scene3: React.FC = () => {
  const { t } = useAbs();
  const b = t >= CUT.s3b;
  return (
    <>
      <Clip src="burger" at={CUT.s3} until={CUT.s4 + 0.1} zoom={[1.05, 1.16]} blur={b ? 14 : 0} dim={b ? 0.5 : 0} />
      {!b ? <><Scrim top={0.6} bottom={0.75} /><CheckBadge at={10.28} x={810} y={980} size={150} /><Sparks at={10.28} x={810} y={980} n={14} dist={300} /></> : null}
      {b ? (
        <>
          <Phone top={400} enter={CUT.s3b - 0.05} grey={lin(t, 11.2, 11.9)}>
            <Page pops={[1, 1, 1, 1, 1, 1]} flips={[0, 0, 0, 0, 0, 0]} spend={480} msgHot={lin(t, 11.88, 12.2)} />
          </Phone>
          <MarkerCircle at={11.95} x={240} y={1112} w={600} h={150} />
          <XStamp at={13.38} x={540} y={790} size={420} />
        </>
      ) : null}
    </>
  );
};

// 4 TAKEOVER (13.8–16.8): gold wave, Nova takes the page. «نحنا منديرها عنك… من الألف للياء»
const Scene4: React.FC = () => {
  const { t } = useAbs();
  const managed = easeOut(lin(t, 14.38, 14.85));
  const bar = easeOut(lin(t, 15.5, 16.45));
  const lab = useSpr(15.45, 13, 0.6, 150);
  return (
    <>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 45%, #5a1c1a 0%, ${B.ink} 72%)` }} />
      <Phone top={480} scale={1} glow={managed} grey={(1 - managed) * 1}>
        <Page pops={[1, 1, 1, 1, 1, 1]} flips={[0, 0, 0, 0, 0, 0]} managed={managed} spend={null} />
        <div style={{ position: "absolute", left: 0, right: 0, top: `${interpolate(lin(t, 14.2, 14.9), [0, 1], [-10, 110])}%`, height: 90, background: `linear-gradient(180deg, transparent, rgba(255,214,140,0.85), transparent)`, mixBlendMode: "screen" }} />
      </Phone>
      <Pulse at={14.38} x={540} y={930} />
      {/* من الألف للياء: a gold line running from أ to ي */}
      <div style={{ position: "absolute", top: 262, left: 120, right: 120, height: 110, opacity: Math.min(1, lab * 2), direction: "rtl", display: "flex", alignItems: "center", gap: 26 }}>
        <span style={{ fontFamily: F.family, fontWeight: 900, fontSize: 96, color: B.gold, textShadow: SHADOW }}>أ</span>
        <div style={{ flex: 1, height: 8, borderRadius: 8, background: "rgba(255,255,255,0.16)", position: "relative" }}>
          <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: `${bar * 100}%`, borderRadius: 8, background: `linear-gradient(270deg, ${B.gold}, #ffe3a0)`, boxShadow: "0 0 22px rgba(216,165,40,0.9)" }} />
        </div>
        <span style={{ fontFamily: F.family, fontWeight: 900, fontSize: 96, color: bar > 0.98 ? B.gold : "rgba(255,255,255,0.45)", textShadow: SHADOW }}>ي</span>
      </div>
      <Sparks at={16.42} x={170} y={318} n={12} dist={200} />
    </>
  );
};

// 5 CONTENT (16.8–20.95): the shoot → the feed flips from amateur to pro, tile by tile
const Scene5: React.FC = () => {
  const { t } = useAbs();
  const flips = [0, 1, 2, 3, 4, 5].map((i) => { const x = lin(t, 18.05 + i * 0.27, 18.5 + i * 0.27); return x * x * (3 - 2 * x); });
  return (
    <>
      <Clip src="shoot" at={CUT.s5} until={CUT.s6 + 0.1} zoom={[1.05, 1.14]} blur={interpolate(lin(t, 17.7, 18.1), [0, 1], [0, 7])} dim={interpolate(lin(t, 17.7, 18.1), [0, 1], [0, 0.35])} />
      <Scrim top={0.8} bottom={0.55} />
      <ChapterHit n="01" title="المحتوى" at={17.0} />
      <Phone top={560} scale={1} enter={17.7} glow={lin(t, 19.9, 20.4) * 0.8}>
        <Page pops={[1, 1, 1, 1, 1, 1]} flips={flips} managed={1} spend={null} />
      </Phone>
      <CheckBadge at={20.32} x={850} y={600} size={140} />
      <Sparks at={20.32} x={850} y={600} n={16} dist={320} />
    </>
  );
};

// 6 ADS (20.95–25.1): the city at night — radar finds the right customers, the rest stay grey
const TARGETS: [number, number][] = [[250, 780], [700, 700], [860, 960], [380, 1080], [610, 1230], [200, 1300], [820, 1360]];
const Scene6: React.FC = () => {
  const { t } = useAbs();
  const cx = 540, cy = 1030, R = 470;
  const rIn = useSpr(21.7, 14, 0.7, 120);
  const ang = (t - 21.7) * 250;
  const dull = lin(t, 24.05, 24.5);
  return (
    <>
      <Clip src="city" at={CUT.s6} until={CUT.s7 + 0.1} zoom={[1.05, 1.16]} dim={0.18} />
      <Scrim top={0.85} bottom={0.6} />
      <ChapterHit n="02" title="الإعلان" at={21.16} />
      <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, opacity: Math.min(1, rIn * 1.5) }}>
        {[1, 0.68, 0.36].map((k) => <circle key={k} cx={cx} cy={cy} r={R * k * rIn} fill="none" stroke="rgba(255,214,140,0.45)" strokeWidth="2.5" />)}
        <line x1={cx - R * rIn} y1={cy} x2={cx + R * rIn} y2={cy} stroke="rgba(255,214,140,0.22)" strokeWidth="2" />
        <line x1={cx} y1={cy - R * rIn} x2={cx} y2={cy + R * rIn} stroke="rgba(255,214,140,0.22)" strokeWidth="2" />
        <defs><linearGradient id="sw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="rgba(255,214,140,0)" /><stop offset="1" stopColor="rgba(255,214,140,0.55)" /></linearGradient></defs>
        {t < 24.0 ? <path d={`M ${cx} ${cy} L ${cx + R} ${cy} A ${R} ${R} 0 0 0 ${cx + R * Math.cos(-0.6)} ${cy + R * Math.sin(-0.6)} Z`} fill="url(#sw)" transform={`rotate(${ang} ${cx} ${cy})`} opacity={rIn} /> : null}
        {/* everyone else: grey dots */}
        {Array.from({ length: 46 }).map((_, i) => {
          const a = random(`a${i}`) * Math.PI * 2, d = Math.sqrt(random(`d${i}`)) * R * 0.97;
          const o = lin(t, 21.9 + random(`o${i}`) * 0.8, 22.2 + random(`o${i}`) * 0.8);
          return <circle key={i} cx={cx + Math.cos(a) * d} cy={cy + Math.sin(a) * d} r={7} fill={`rgba(255,255,255,${(0.75 - 0.6 * dull) * o})`} />;
        })}
        {/* the right customers: lines + reticles */}
        {TARGETS.map(([x, y], i) => {
          const at = 22.9 + i * 0.09;
          const l = easeOut(lin(t, at, at + 0.3));
          const len = Math.hypot(x - cx, y - cy);
          return (
            <g key={i}>
              <line x1={cx} y1={cy} x2={x} y2={y} stroke={B.gold} strokeWidth="4" strokeDasharray={len} strokeDashoffset={len * (1 - l)} opacity={0.85} />
              {l > 0.9 ? <><circle cx={x} cy={y} r={30 + 14 * (1 - lin(t, at + 0.27, at + 0.55))} fill="none" stroke={B.gold} strokeWidth="5" /><circle cx={x} cy={y} r={11} fill={B.gold} /></> : null}
            </g>
          );
        })}
        <circle cx={cx} cy={cy} r={20 * rIn} fill={B.gold} />
      </svg>
      {/* the ad itself at the centre */}
      <div style={{ position: "absolute", left: cx - 95, top: cy - 95, width: 190, height: 190, borderRadius: 26, overflow: "hidden", boxShadow: `0 0 0 5px ${B.gold}, 0 0 50px rgba(216,165,40,0.8)`, scale: String(useSpr(22.48, 11, 0.5, 200)) }}>
        <Img src={el("after-1")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <Pulse at={23.4} x={cx} y={cy} />
    </>
  );
};

// 7 NUMBERS (25.1–29.1): orders printing → a clear report + customers' messages
const DMS = ["بدي أطلب 🍔", "وين العنوان؟", "في توصيل؟"];
const Scene7: React.FC = () => {
  const { t } = useAbs();
  const p = useSpr(26.05, 13, 0.7, 130);
  const spent = easeOut(lin(t, 26.9, 27.5));
  const back = easeOut(lin(t, 28.02, 28.7));
  const pts = [0.08, 0.14, 0.12, 0.22, 0.3, 0.27, 0.42, 0.55, 0.52, 0.72, 0.9];
  const draw = easeOut(lin(t, 26.4, 28.4));
  const path = pts.map((v, i) => `${i === 0 ? "M" : "L"} ${40 + i * 74} ${230 - v * 200}`).join(" ");
  return (
    <>
      <Clip src="tickets" at={CUT.s7} until={CUT.s8 + 0.1} zoom={[1.05, 1.16]} blur={interpolate(lin(t, 26.0, 26.4), [0, 1], [0, 6])} dim={interpolate(lin(t, 26.0, 26.4), [0, 1], [0, 0.4])} />
      <Scrim top={0.85} bottom={0.6} />
      <ChapterHit n="03" title="الأرقام" at={25.32} />
      <div style={{ position: "absolute", left: 90, top: 560 + (1 - p) * 500, width: 900, height: 700, borderRadius: 44, background: "rgba(13,16,22,0.88)", boxShadow: "0 40px 90px rgba(0,0,0,0.65), 0 0 0 2px rgba(255,255,255,0.12)", opacity: Math.min(1, p * 2), direction: "rtl", padding: "34px 44px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: F.family, fontWeight: 900, fontSize: 44, color: B.white }}>تقرير الحملة</span>
          <span style={{ fontFamily: U.family, fontWeight: 800, fontSize: 24, color: "rgba(255,255,255,0.7)", border: "2px solid rgba(255,255,255,0.35)", borderRadius: 30, padding: "2px 16px" }}>مثال</span>
        </div>
        <svg viewBox="0 0 820 250" style={{ width: 812, height: 248, marginTop: 14, direction: "ltr" }}>
          {[60, 120, 180].map((y) => <line key={y} x1="20" x2="800" y1={y} y2={y} stroke="rgba(255,255,255,0.08)" strokeWidth="2" />)}
          <path d={path} fill="none" stroke={B.gold} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - draw} style={{ filter: "drop-shadow(0 0 10px rgba(216,165,40,0.8))" }} />
          {draw > 0.97 ? <circle cx={40 + 10 * 74} cy={230 - 0.9 * 200} r="14" fill={B.gold} /> : null}
        </svg>
        {[{ l: "المصروف", w: 0.3 * spent, c: "rgba(255,255,255,0.45)" }, { l: "المبيعات", w: 0.92 * back, c: B.gold }].map((r) => (
          <div key={r.l} style={{ display: "flex", alignItems: "center", gap: 24, marginTop: 22 }}>
            <span style={{ width: 190, fontFamily: U.family, fontWeight: 800, fontSize: 36, color: "rgba(255,255,255,0.85)" }}>{r.l}</span>
            <div style={{ flex: 1, height: 44, borderRadius: 14, background: "rgba(255,255,255,0.07)", position: "relative" }}>
              <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: `${r.w * 100}%`, borderRadius: 14, background: r.c, boxShadow: r.c === B.gold ? "0 0 26px rgba(216,165,40,0.7)" : "none" }} />
            </div>
          </div>
        ))}
        <div style={{ display: "flex", gap: 16, marginTop: 34, justifyContent: "flex-start", flexWrap: "wrap" }}>
          {DMS.map((d, i) => {
            const at = 28.32 + i * 0.22; const s = interpolate(lin(t, at, at + 0.22), [0, 0.6, 1], [0, 1.15, 1]);
            return <div key={d} style={{ fontFamily: U.family, fontWeight: 800, fontSize: 34, color: "#15171c", background: "#f4f4f6", borderRadius: "30px 30px 8px 30px", padding: "12px 26px", scale: String(s), opacity: t >= at ? 1 : 0 }}>{d}</div>;
          })}
        </div>
      </div>
      <Sparks at={28.7} x={200} y={1000} n={14} dist={260} />
    </>
  );
};

// 8 PROOF (29.1–33.4): «هالفيديو اللي وقّفك هلق؟ نحنا عملناه» — this very edit scrubs backwards on a timeline, then Nova's real reels
const REW: [string, number, number, number][] = [["tickets", 29.1, 29.62, 1.0], ["city", 29.62, 30.1, 1.5], ["shoot", 30.1, 30.55, 1.0], ["burger", 30.55, 31.0, 1.0], ["hook", 31.0, 31.5, 0.6]];
const TRACKS: [string, string, [number, number][]][] = [
  ["V2", B.gold, [[0.06, 0.2], [0.3, 0.44], [0.5, 0.62], [0.7, 0.9]]],
  ["V1", "#8a2a22", [[0, 0.08], [0.08, 0.22], [0.22, 0.33], [0.33, 0.4], [0.4, 0.5], [0.5, 0.6], [0.6, 0.7], [0.7, 0.8], [0.8, 1]]],
  ["A1", "#B7AAB1", [[0.01, 0.08], [0.09, 0.22], [0.23, 0.33], [0.34, 0.4], [0.41, 0.5], [0.51, 0.6], [0.61, 0.69], [0.7, 0.77], [0.8, 0.92]]],
  ["A2", "#5B5E5C", [[0, 1]]],
];
const Scene8: React.FC = () => {
  const { t, frame } = useAbs();
  const pIn = useSpr(29.2, 14, 0.6, 150);
  const head = interpolate(easeOut(lin(t, 29.4, 31.4)), [0, 1], [0.7, 0.02]);
  const tl = 40 + head * 800;
  const sec = head * CUT.total;
  const tc = `00:${String(Math.floor(sec)).padStart(2, "0")}:${String(Math.floor((sec % 1) * 30)).padStart(2, "0")}`;
  const b = t >= CUT.s8b;
  const works: [number, number, number][] = [[250, 720, -8], [830, 720, 8], [540, 660, 0]];
  const rel = useCurrentFrame();
  const ws = [useSpr(31.58, 11, 0.55, 170), useSpr(31.7, 11, 0.55, 170), useSpr(31.82, 11, 0.55, 170)];
  return (
    <>
      {!b ? (
        <>
          {REW.map(([src, a, u, trim]) => <Clip key={src} src={src} at={a} until={u} zoom={[1.16, 1.06]} trim={trim} rate={2.2} filter="saturate(0.85) contrast(1.1)" />)}
          <AbsoluteFill style={{ backgroundImage: "repeating-linear-gradient(180deg, rgba(0,0,0,0.22) 0px, rgba(0,0,0,0.22) 3px, transparent 3px, transparent 8px)", translate: `0px ${(frame * 7) % 8}px` }} />
          <Scrim top={0.7} bottom={0.5} />
          <div style={{ position: "absolute", top: 300, left: 0, right: 0, textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 110, color: B.white, letterSpacing: 8, direction: "ltr", textShadow: SHADOW, opacity: 0.55 + 0.45 * Math.sin(frame * 0.9) ** 2 }}>◀◀ REW</div>
          {/* editing timeline */}
          <div style={{ position: "absolute", left: 60, top: 1010 + (1 - pIn) * 500, width: 960, height: 470, borderRadius: 30, background: "rgba(10,12,16,0.93)", boxShadow: "0 30px 80px rgba(0,0,0,0.7), 0 0 0 2px rgba(255,255,255,0.14)", direction: "ltr", padding: "22px 0 0 0", opacity: Math.min(1, pIn * 2) }}>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "0 40px", fontFamily: F.family, fontWeight: 900, fontSize: 30, color: "rgba(255,255,255,0.7)", letterSpacing: 3 }}>
              <span>NOVA · AD · TIMELINE</span><span style={{ color: B.gold }}>{tc}</span>
            </div>
            <div style={{ position: "relative", margin: "16px 40px 0", height: 370 }}>
              {TRACKS.map(([name, color, segs], r) => (
                <div key={name} style={{ position: "absolute", top: r * 88, left: 0, right: 0, height: 74 }}>
                  <span style={{ position: "absolute", left: 0, top: 22, fontFamily: F.family, fontWeight: 900, fontSize: 22, color: "rgba(255,255,255,0.45)" }}>{name}</span>
                  {segs.map(([a, c], i) => (
                    <div key={i} style={{ position: "absolute", left: 40 + a * 800, width: (c - a) * 800 - 4, top: 0, bottom: 0, borderRadius: 10, background: color, opacity: r === 1 ? 0.95 : 0.85, overflow: "hidden" }}>
                      {r >= 2 ? Array.from({ length: Math.floor((c - a) * 800 / 9) }).map((_, k) => { const h = 12 + random(`w${r}${i}${k}`) * 54; return <div key={k} style={{ position: "absolute", left: 3 + k * 9, top: (74 - h) / 2, width: 4, height: h, borderRadius: 2, background: "rgba(16,20,28,0.55)" }} />; }) : null}
                      {r === 0 ? <div style={{ position: "absolute", left: 8, top: 26, width: 18, height: 18, rotate: "45deg", background: "rgba(16,20,28,0.65)" }} /> : null}
                    </div>
                  ))}
                </div>
              ))}
              <div style={{ position: "absolute", left: tl - 3, top: -14, bottom: 6, width: 6, borderRadius: 3, background: "#fff", boxShadow: "0 0 18px rgba(255,255,255,0.9)" }} />
              <div style={{ position: "absolute", left: tl - 16, top: -30, width: 32, height: 26, background: "#fff", clipPath: "polygon(0 0,100% 0,50% 100%)" }} />
            </div>
          </div>
        </>
      ) : (
        <>
          <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 42%, #5a1c1a 0%, ${B.ink} 74%)` }} />
          {works.map(([x, y, rot], i) => {
            const s = ws[i];
            return (
              <div key={i} style={{ position: "absolute", left: x - 165, top: y - 293 + (1 - s) * 700, width: 330, height: 586, borderRadius: 30, overflow: "hidden", rotate: `${rot * s}deg`, background: "#000",
                boxShadow: `0 30px 70px rgba(0,0,0,0.7), 0 0 0 4px ${i === 2 ? B.gold : "rgba(255,255,255,0.25)"}`, opacity: Math.min(1, s * 2.5), scale: String(i === 2 ? 1.14 : 1) }}>
                <Sequence from={Math.round(CUT.s8b * 30) - (frame - rel)} layout="none">
                  <Video src={staticFile(`reel-ad-manage/work-${i + 1}.mp4`)} muted style={{ width: "100%", height: "100%" }} />
                </Sequence>
              </div>
            );
          })}
          <div style={{ position: "absolute", top: 1290, left: 0, right: 0, textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 60, letterSpacing: 16, color: B.gold, direction: "ltr", textShadow: SHADOW, opacity: lin(t, 31.9, 32.2) }}>NOVA LABS</div>
          <div style={{ position: "absolute", top: 1380, left: 0, right: 0, textAlign: "center", fontFamily: U.family, fontWeight: 800, fontSize: 40, color: "rgba(255,255,255,0.85)", direction: "rtl", opacity: lin(t, 32.1, 32.4) }}>من أعمالنا</div>
          <Pulse at={31.9} x={540} y={700} />
          <Sparks at={31.9} x={540} y={700} n={26} dist={520} />
        </>
      )}
    </>
  );
};

// 9 CTA (33.4–38.8) + 10 END (38.8–42): the same restaurant fills up; type «إدارة», send, free page analysis
const Scene9: React.FC = () => {
  const { t } = useAbs();
  const end = lin(t, CUT.end - 0.1, CUT.end + 0.4);
  const bar = useSpr(34.7, 13, 0.6, 150);
  const WORD = "إدارة";
  const typed = WORD.slice(0, Math.round(lin(t, 35.3, 35.75) * WORD.length));
  const sent = t >= 35.95;
  const bub = useSpr(35.95, 11, 0.5, 190);
  const fly = easeOut(lin(t, 35.95, 36.75));
  const e1 = useSpr(CUT.end + 0.15, 11, 0.55, 170), e2 = useSpr(CUT.end + 0.5, 10, 0.55, 190);
  return (
    <>
      <Clip src="payoff" at={CUT.s9} until={CUT.total} zoom={[1.04, 1.12]} rate={0.92} dim={0.12 + 0.6 * end} />
      <Scrim top={0.85} bottom={0.75} />
      {t < CUT.end ? (
        <>
          <Punch text="بدّك ندير" at={33.56} top={270} size={120} out={36.5} />
          <Punch text="صفحتك؟" at={34.14} top={410} size={190} gold out={36.5} />
          {/* message composer */}
          <div style={{ position: "absolute", left: 110, top: 1190 + (1 - bar) * 300, width: 860, height: 128, borderRadius: 64, background: "rgba(13,16,22,0.9)", boxShadow: `0 20px 50px rgba(0,0,0,0.6), 0 0 0 3px ${sent ? "rgba(255,255,255,0.18)" : B.gold}`, direction: "rtl", display: "flex", alignItems: "center", padding: "0 20px 0 46px", opacity: Math.min(1, bar * 2) * (1 - lin(t, 38.4, 38.8)) }}>
            <span style={{ flex: 1, fontFamily: F.family, fontWeight: 900, fontSize: 62, color: sent ? "rgba(255,255,255,0.3)" : B.white }}>
              {sent ? "اكتب رسالة…" : typed}{!sent && Math.floor(t * 3) % 2 === 0 ? <span style={{ color: B.gold }}>|</span> : null}
            </span>
            <div style={{ width: 96, height: 96, borderRadius: "50%", background: B.gold, display: "flex", alignItems: "center", justifyContent: "center", scale: String(1 + 0.25 * Math.max(0, 1 - Math.abs(t - 35.95) / 0.15)) }}>
              <Icon name="send" size={52} color={B.ink} stroke={2.4} />
            </div>
          </div>
          {sent ? (
            <div style={{ position: "absolute", right: 110, top: 1020 + (1 - bub) * 150, fontFamily: F.family, fontWeight: 900, fontSize: 70, color: B.ink, background: `linear-gradient(135deg, #ffe3a0, ${B.gold})`, borderRadius: "46px 46px 10px 46px", padding: "16px 50px", scale: String(bub), transformOrigin: "100% 100%", boxShadow: "0 16px 40px rgba(0,0,0,0.5)", direction: "rtl", opacity: 1 - lin(t, 38.4, 38.8) }}>إدارة ✓✓</div>
          ) : null}
          {sent && fly < 1 ? <Img src={el("plane")} style={{ position: "absolute", width: 280, left: interpolate(fly, [0, 1], [430, -240]), top: interpolate(fly, [0, 1], [1080, 430]), rotate: "-14deg", opacity: 1 - lin(fly, 0.85, 1) }} /> : null}
          <Punch text="تحليل صفحتك" at={36.78} top={300} size={124} out={38.5} />
          <Punch text="مجاناً" at={37.84} top={460} size={230} gold out={38.5} />
          <Sparks at={37.84} x={540} y={600} n={24} dist={460} />
          <Pulse at={37.84} x={540} y={600} />
        </>
      ) : (
        <>
          <div style={{ position: "absolute", top: 520, left: 0, right: 0, textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 96, color: B.white, direction: "rtl", textShadow: SHADOW, scale: String(interpolate(e1, [0, 1], [1.8, 1])), opacity: Math.min(1, e1 * 2.5) }}>ابعتلي كلمة</div>
          <div style={{ position: "absolute", top: 660, left: 0, right: 0, textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 250, lineHeight: 1.25, color: B.gold, direction: "rtl", textShadow: `${SHADOW}, 0 0 60px rgba(216,165,40,0.5)`, scale: String(interpolate(e2, [0, 1], [2.4, 1])), opacity: Math.min(1, e2 * 2.5) }}>إدارة</div>
          <div style={{ position: "absolute", top: 1010, left: 0, right: 0, textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 60, color: "rgba(255,255,255,0.92)", direction: "rtl", textShadow: SHADOW, opacity: lin(t, CUT.end + 0.9, CUT.end + 1.3) }}>وتحليل صفحتك علينا</div>
          <div style={{ position: "absolute", top: 1300, left: 0, right: 0, textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 54, color: B.white, direction: "ltr", letterSpacing: 2, textShadow: SHADOW, opacity: lin(t, CUT.end + 1.2, CUT.end + 1.6) }}>@salahhammal1</div>
          <div style={{ position: "absolute", top: 1400, left: 0, right: 0, textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 34, color: B.gold, direction: "ltr", letterSpacing: 14, opacity: lin(t, CUT.end + 1.4, CUT.end + 1.8) }}>NOVA LABS GROUP</div>
          <Sparks at={CUT.end + 0.5} x={540} y={820} n={26} dist={520} />
          <Pulse at={CUT.end + 0.5} x={540} y={820} />
        </>
      )}
    </>
  );
};

export const ReelAdManage: React.FC = () => {
  const { fps } = useT();
  const s = (sec: number) => Math.round(sec * fps);
  const sfx = (name: string) => staticFile(`sfx/${name}.mp3`);
  const S = (name: string, at: number, vol: number) => <Sequence key={`${name}${at}`} from={Math.max(0, s(at))} name={`sfx ${name} ${at}`}><Audio src={sfx(name)} volume={vol} /></Sequence>;
  const cuts = [CUT.s2, CUT.s3, CUT.s4, CUT.s5, CUT.s6, CUT.s7, CUT.s8, CUT.s9];
  return (
    <AbsoluteFill style={{ backgroundColor: B.ink }}>
      <Shake hits={HITS}>
        <Span from={0} to={CUT.s2} name="1 Hook"><SceneFx from={0} to={CUT.s2} outFx="zoom"><Scene1 /></SceneFx></Span>
        <Span from={CUT.s2} to={CUT.s3} name="2 Pain"><SceneFx from={CUT.s2} to={CUT.s3} inFx="zoom" outFx="whipL"><Scene2 /></SceneFx></Span>
        <Span from={CUT.s3} to={CUT.s4} name="3 Turn"><SceneFx from={CUT.s3} to={CUT.s4} inFx="whipL" outFx="glitch"><Scene3 /></SceneFx></Span>
        <Span from={CUT.s4} to={CUT.s5} name="4 Takeover"><SceneFx from={CUT.s4} to={CUT.s5} inFx="glitch" outFx="zoom"><Scene4 /></SceneFx></Span>
        <Span from={CUT.s5} to={CUT.s6} name="5 Content"><SceneFx from={CUT.s5} to={CUT.s6} inFx="zoom" outFx="whipR"><Scene5 /></SceneFx></Span>
        <Span from={CUT.s6} to={CUT.s7} name="6 Ads"><SceneFx from={CUT.s6} to={CUT.s7} inFx="whipR" outFx="whipL"><Scene6 /></SceneFx></Span>
        <Span from={CUT.s7} to={CUT.s8} name="7 Numbers"><SceneFx from={CUT.s7} to={CUT.s8} inFx="whipL" outFx="glitch"><Scene7 /></SceneFx></Span>
        <Span from={CUT.s8} to={CUT.s9} name="8 Proof"><SceneFx from={CUT.s8} to={CUT.s9} inFx="glitch" outFx="zoom"><Scene8 /></SceneFx></Span>
        <Span from={CUT.s9} to={CUT.total} name="9 CTA + end"><SceneFx from={CUT.s9} to={CUT.total} inFx="zoom"><Scene9 /></SceneFx></Span>
      </Shake>

      {/* gold light wave (generated overlay, screen blend): the takeover, the proof beat and the end card */}
      <Clip src="goldfx" at={13.5} until={16.9} trim={1.3} zoom={[1.02, 1.02]} blend="screen" opacity={0.95} />
      <Clip src="goldfx" at={31.45} until={33.4} trim={2.2} zoom={[1.02, 1.02]} blend="screen" opacity={0.45} />
      <Clip src="goldfx" at={CUT.end - 0.2} until={CUT.total} trim={1.3} zoom={[1.02, 1.02]} blend="screen" opacity={0.6} />

      <Grade />
      <Captions words={words as Word[]} until={CUT.s9} top={1580} hide={[[0, CUT.s2]]} />
      {cuts.map((c) => <LightSweep key={c} at={c} dur={0.4} />)}
      <LightSweep at={CUT.s3b} dur={0.35} />
      <Flash at={2.4} />
      <FilmLook />
      <Wordmark />
      <Progress end={CUT.total} />

      {/* ---------- audio ---------- */}
      <Audio src={staticFile("reel-ad-manage/voice.wav")} />
      <Audio src={sfx("music-bed")} loop volume={(f) => interpolate(f / fps, [0, 2.3, 2.5, 31.4, 31.9, CUT.s9, CUT.end, CUT.end + 0.5, CUT.total - 1, CUT.total], [0.03, 0.03, 0.08, 0.08, 0.1, 0.09, 0.09, 0.15, 0.15, 0], clamp)} />
      {/* sound hook: riser into a bass hit on «إيمتى» */}
      {S("riser", 0.1, 0.34)}{S("bass-hit", 2.36, 0.65)}{S("ding", 2.44, 0.3)}
      {/* transitions */}
      {S("whoosh", CUT.s2 - 0.22, 0.4)}{S("whip", CUT.s3 - 0.15, 0.5)}{S("swipe", CUT.s3b - 0.05, 0.35)}{S("glitch", CUT.s4 - 0.1, 0.32)}{S("whoosh", CUT.s5 - 0.22, 0.4)}{S("whip", CUT.s6 - 0.15, 0.5)}{S("whip", CUT.s7 - 0.15, 0.5)}{S("glitch", CUT.s8 - 0.1, 0.32)}{S("whoosh", CUT.s9 - 0.22, 0.45)}
      {/* pain: posts popping, money ticking, family likes */}
      {[0, 1, 2, 3, 4, 5].map((i) => S("pop", 3.7 + i * 0.19, 0.2))}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => S("tick", 5.1 + i * 0.17, 0.26))}{S("cashing", 5.06, 0.22)}
      {S("ding", 6.95, 0.4)}{S("ding", 7.9, 0.36)}{S("ding", 8.5, 0.36)}
      {/* turn */}
      {S("ding", 10.28, 0.35)}{S("scribble", 11.95, 0.5)}{S("stamp", 13.36, 0.6)}{S("impact", 13.38, 0.4)}
      {/* takeover */}
      {S("riser", 13.7, 0.2)}{S("bass-hit", 14.36, 0.45)}{S("swipe", 15.5, 0.3)}{S("ding", 16.42, 0.45)}
      {/* chapters */}
      {[17.0, 21.16, 25.32].map((c) => S("stamp", c, 0.36))}
      {/* content: tiles flip */}
      {S("pop", 17.7, 0.3)}{[0, 1, 2, 3, 4, 5].map((i) => S("card-flip", 18.05 + i * 0.27, 0.4))}{S("ding", 20.32, 0.5)}
      {/* ads: radar + lock-on */}
      {S("neon", 21.7, 0.3)}{S("pop", 22.48, 0.35)}{TARGETS.map((_, i) => S("tick", 22.9 + i * 0.09 + 0.26, 0.4))}{S("bass-hit", 23.38, 0.4)}{S("swipe", 24.08, 0.25)}
      {/* numbers */}
      {S("pop", 26.05, 0.3)}{S("pen", 26.4, 0.45)}{S("swipe", 28.02, 0.3)}{[0, 1, 2].map((i) => S("ding", 28.32 + i * 0.22, 0.42))}
      {/* proof: rewind + reveal */}
      {S("slot", 29.4, 0.4)}{S("whip", 29.6, 0.25)}{S("whip", 30.1, 0.25)}{S("whip", 30.55, 0.25)}{S("whip", 31.0, 0.25)}{S("bass-hit", 31.86, 0.7)}{S("boom", 31.9, 0.3)}{[0, 1, 2].map((i) => S("card-flip", 31.58 + i * 0.12, 0.4))}
      {/* CTA + end */}
      {S("pop", 33.56, 0.3)}{S("bass-hit", 34.12, 0.4)}{S("swipe", 34.7, 0.3)}{[0, 1, 2, 3, 4].map((i) => S("tick", 35.3 + i * 0.09, 0.35))}{S("whip", 35.95, 0.45)}{S("ding", 36.0, 0.5)}{S("pop", 36.78, 0.3)}{S("bass-hit", 37.82, 0.6)}
      {S("whoosh", CUT.end - 0.2, 0.4)}{S("impact", CUT.end + 0.15, 0.35)}{S("bass-hit", CUT.end + 0.48, 0.6)}{S("ding", CUT.end + 1.2, 0.4)}
    </AbsoluteFill>
  );
};
