// «ليش لما تحط خيار ما حدا بيشتريه… مبيعاتك بتزيد؟» — the decoy effect (22/11).
// Structure from @yahya.ai_ (analytics/ref-yahya-ai.md): paradox hook → «تخيّل» → the experiment → the reverse → the
// named effect → the lesson → keyword «سعر». Our own design: a Nova mascot host (8 poses) + photoreal cut-outs Salah
// generated in ChatGPT (public/elements/decoy/, prompts video/reel-decoy/element-prompts.md). Prices, counts, names = code.
// Fact: Dan Ariely, Predictably Irrational (2008) — Economist offer tested on 100 MIT students: 16 / 0 / 84 → without the
// print-only option 68 / 32. Captions never repeated on screen; the effect's name shows while captions are hidden.
import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { B, clamp } from "./brand";
import { Span, Word, useAbs, useT } from "./kit";
import { FilmLook, Flash, LightSweep } from "./cine";
import { Captions, EndCard, Grade, Progress, SHADOW, Wordmark } from "./novapro";
import { FONTS } from "./novafonts";
import { CheckBadge, Hit, Icon, Pulse, SceneFx, Shake, Sparks, easeOut, useSpr } from "./motion";
import { Step } from "./ReelToolAdLib";
import words from "./reeldecoy-words.json";

const CUT = { s2: 3.85, s5: 21.45, s6: 26.9, capEnd: 31.9, card: 32.05, end: 34.4 };
export const REELDECOY_SECONDS = CUT.end;
const F = FONTS.alexandria;
const RED = "#E0263A";
const INK = "#3a2414";
const lin = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], clamp);
const font = (size: number, color: string = B.white, extra: React.CSSProperties = {}): React.CSSProperties => ({ fontFamily: F.family, fontWeight: 900, fontSize: size, color, ...extra });
const W = words as Word[];
const HITS: Hit[] = [[1.3, 22], [3.12, 14], [15.1, 16], [16.42, 14], [17.55, 14], [19.66, 12], [22.86, 28], [26.44, 14], [27.4, 14]];

const AR: Record<string, number> = {
  "e01-scale": 966 / 1024, "e02-dusty-box": 927 / 932, "e03-sales-pile": 853 / 993, "e04-price-card": 891 / 835, "e05-magazine": 932 / 916,
  "e06-tablet": 974 / 673, "e07-figure": 1000 / 351, "e08-figure-cheer": 825 / 723, "e09-hook": 972 / 401, "e10-plaque": 452 / 949,
  "e12-menu": 774 / 993,
};
const el = (n: string) => staticFile(`elements/decoy/${n}.png`);
/** Back-eased pop without a hook (safe inside .map / conditionals). */
const popAt = (t: number, at: number, dur = 0.35) => {
  const x = lin(t, at, at + dur);
  if (x <= 0) return 0;
  const c1 = 1.70158, c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};

// ---------------- backdrop + cut-out props ----------------
const Bg: React.FC<{ dark?: number }> = ({ dark = 0 }) => {
  const { t } = useAbs();
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: B.ink }}>
      <Img src={staticFile("elements/decoy/backdrop.jpg")} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", scale: String(1.05 + t * 0.003), transformOrigin: "50% 15%" }} />
      <div style={{ position: "absolute", left: 540 - 560 + Math.sin(t * 0.5) * 50, top: 700 + Math.cos(t * 0.4) * 40, width: 1120, height: 1120, borderRadius: "50%", background: "radial-gradient(circle, rgba(216,165,40,0.10), rgba(216,165,40,0) 62%)" }} />
      {dark ? <AbsoluteFill style={{ background: `rgba(16,20,28,${dark})` }} /> : null}
    </AbsoluteFill>
  );
};

/** Plain cut-out image centred on (x, y) with drop shadow; motion is driven by the parent. */
const Pic: React.FC<{ n: string; x: number; y: number; w: number; o?: number; s?: number; rot?: number; glow?: number; children?: React.ReactNode; origin?: string }> = ({ n, x, y, w, o = 1, s = 1, rot = 0, glow = 0, children, origin = "50% 50%" }) => {
  const h = w * (AR[n] ?? 1);
  if (o <= 0.001) return null;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, opacity: Math.min(1, o), scale: String(s), rotate: `${rot}deg`, transformOrigin: origin }}>
      {glow ? <div style={{ position: "absolute", left: -w * 0.15, top: -h * 0.15, width: w * 1.3, height: h * 1.3, borderRadius: "50%", background: `radial-gradient(ellipse, rgba(216,165,40,${glow}), transparent 65%)`, filter: "blur(20px)" }} /> : null}
      <Img src={el(n)} style={{ position: "absolute", inset: 0, width: w, height: h, filter: "drop-shadow(0 26px 30px rgba(0,0,0,0.6))" }} />
      {children}
    </div>
  );
};

// ---------------- the Nova mascot host ----------------
type Pose = "m1-hello" | "m1b-hello" | "m2-point-up" | "m3-shocked" | "m4-present" | "m5-think" | "m6-secret" | "m7-point-down";
const talking = (t: number) => W.some((w) => t >= w.start - 0.04 && t <= w.end + 0.04);
/** Mascot (1024×1536 canvas, all poses share scale): springs up from below at `inAt`, swaps poses with a squash,
 * breathes, bobs while the voice speaks, slides out at `outAt`. (x, top) = canvas centre-top. */
const Host: React.FC<{ poses: [number, Pose][]; x: number; top: number; w: number; inAt: number; outAt?: number; from?: "down" | "up" }> = ({ poses, x, top, w, inAt, outAt, from = "down" }) => {
  const { t } = useAbs();
  const p = useSpr(inAt, 11, 0.6, 170);
  if (t < inAt) return null;
  const out = outAt !== undefined ? easeOut(lin(t, outAt, outAt + 0.35)) : 0;
  if (out >= 1) return null;
  const h = w * 1.5;
  let cur = poses[0];
  for (const ps of poses) if (t >= ps[0]) cur = ps;
  const sw = lin(t, cur[0], cur[0] + 0.2);
  const squash = cur === poses[0] ? 0 : Math.sin(sw * Math.PI) * 0.045;
  const bob = talking(t) ? Math.sin(t * 15) * 3 : 0;
  const breathe = 1 + Math.sin(t * 2.4) * 0.006;
  const dir = from === "down" ? 1 : -1;
  const dy = (1 - p) * 700 * dir + out * 900 * dir;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: top + dy + bob, width: w, height: h, transformOrigin: "50% 100%", scale: `${1 + squash} ${breathe - squash}` }}>
      <div style={{ position: "absolute", left: w * 0.12, top: h * 0.55, width: w * 0.76, height: h * 0.5, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(216,165,40,0.28), transparent 70%)", filter: "blur(30px)" }} />
      <Img src={el(cur[1])} style={{ position: "absolute", inset: 0, width: w, height: h, filter: "drop-shadow(0 30px 40px rgba(0,0,0,0.6))" }} />
    </div>
  );
};

// ---------------- option cards (blank generated card + icon + code price) ----------------
type Opt = "online" | "paper" | "both";
const OptCard: React.FC<{ kind: Opt; x: number; y: number; w: number; o: number; s?: number; rot?: number; price?: string; priceO?: number; glow?: number }> = ({ kind, x, y, w, o, s = 1, rot = 0, price, priceO = 1, glow = 0 }) => {
  const h = w * AR["e04-price-card"];
  if (o <= 0.001) return null;
  const icon = (n: string, ix: number, iw: number, ir = 0) => {
    const ih = iw * AR[n];
    return <Img src={el(n)} style={{ position: "absolute", left: w / 2 + ix - iw / 2, top: -ih * 0.55, width: iw, height: ih, rotate: `${ir}deg`, filter: "drop-shadow(0 16px 18px rgba(0,0,0,0.55))" }} />;
  };
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, opacity: Math.min(1, o), scale: String(s), rotate: `${rot}deg` }}>
      {glow ? <div style={{ position: "absolute", left: -w * 0.3, top: -h * 0.4, width: w * 1.6, height: h * 1.7, borderRadius: "50%", background: `radial-gradient(ellipse, rgba(216,165,40,${glow}), transparent 65%)`, filter: "blur(18px)" }} /> : null}
      <Img src={el("e04-price-card")} style={{ position: "absolute", inset: 0, width: w, height: h, filter: "drop-shadow(0 24px 28px rgba(0,0,0,0.6))" }} />
      {kind === "online" ? icon("e06-tablet", 0, w * 0.42, 6) : null}
      {kind === "paper" ? icon("e05-magazine", 0, w * 0.6, -4) : null}
      {kind === "both" ? <>{icon("e05-magazine", -w * 0.16, w * 0.52, -8)}{icon("e06-tablet", w * 0.2, w * 0.36, 8)}</> : null}
      {price ? <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.5, textAlign: "center", direction: "ltr", ...font(w * 0.27, INK), opacity: priceO, scale: String(interpolate(priceO, [0, 1], [1.4, 1])) }}>{price}</div> : null}
    </div>
  );
};

// 1 HOOK (0–3.85) «ليش لما تحط خيار ما حدا بيشتريه… مبيعاتك بتزيد؟» — a dusty box nobody buys drops on one pan,
// and the sales on the other pan grow anyway.
const Scene1: React.FC = () => {
  const { t } = useAbs();
  const sc = useSpr(-0.3, 12, 0.6, 160);
  const SX = 470, SY = 560, SW = 820, SH = SW * AR["e01-scale"];
  const lpX = SX - SW / 2 + SW * 0.17, rpX = SX - SW / 2 + SW * 0.83, panY = SY - SH / 2 + SH * 0.655;
  const drop = Math.min(1, Math.pow(lin(t, 0.9, 1.3), 2));
  const land = Math.max(0, 1 - Math.abs(t - 1.34) / 0.18);
  const grow = popAt(t, 2.56, 0.55);
  const boxW = 190, boxH = boxW * AR["e02-dusty-box"];
  const pileW = interpolate(grow, [0, 1], [90, 330]), pileH = pileW * AR["e03-sales-pile"];
  const dip = land * 14;
  return (
    <>
      <Bg />
      <div style={{ position: "absolute", inset: 0, translate: `0px ${(1 - sc) * -300 + dip * 0.3}px`, opacity: Math.min(1, sc * 2) }}>
        <Pic n="e01-scale" x={SX} y={SY} w={SW} glow={0.2} />
        {t >= 0.9 ? <Pic n="e02-dusty-box" x={lpX} y={interpolate(drop, [0, 1], [-300, panY - boxH / 2 + 8]) + dip} w={boxW} rot={-4} /> : null}
        {t >= 2.56 ? <Pic n="e03-sales-pile" x={rpX} y={panY - pileH / 2 + 10} w={pileW} glow={0.35 * grow} /> : null}
      </div>
      <Sparks at={1.32} x={lpX} y={panY - 20} n={14} dist={160} color="200,190,170" />
      <Sparks at={3.0} x={rpX} y={panY - 120} n={22} dist={320} />
      {/* the paradox mark: a gold arrow up on the sales */}
      {t >= 3.1 ? (
        <div style={{ position: "absolute", left: rpX + 120, top: panY - 360, opacity: lin(t, 3.1, 3.25), translate: `0px ${(1 - easeOut(lin(t, 3.1, 3.5))) * 80}px` }}>
          <Icon name="arrowUp" size={150} color={B.gold} stroke={4} />
        </div>
      ) : null}
      <Host poses={[[0, "m2-point-up"]]} x={830} top={1010} w={520} inAt={0.1} />
    </>
  );
};

// 2–4 OFFER + EXPERIMENT (3.85–21.45): three cards → 100 students → 16 / 0 / 84 → paper removed → 68 / 32
const CX: Record<Opt, number> = { online: 830, paper: 540, both: 250 };
const T = { online: 5.58, paper: 7.52, both: 9.08, pOnline: 6.16, pPaper: 8.06, pBoth: 10.12, eq: 10.55, shrink: 11.4, grid: 11.55, toA: 13.25, zero: 14.04, toC: 15.06, cheer: 16.42, yank: 17.5, move: 19.64 };
const FIG_W = 34, FIG_H = FIG_W * 2.85;
const slot = (cx: number, k: number) => ({ x: cx + ((k % 6) - 2.5) * 34, y: 790 + Math.floor(k / 6) * 50 });
const gridPos = (i: number) => ({ x: 540 + ((i % 10) - 4.5) * 78, y: 900 + Math.floor(i / 10) * 62 });
type FigPlan = { leave: number; to: { x: number; y: number }; leave2?: number; to2?: { x: number; y: number } };
const PLAN: FigPlan[] = Array.from({ length: 100 }, (_, i) => {
  if (i < 16) return { leave: T.toA + i * 0.025, to: slot(CX.online, i) };
  const k = i - 16;
  const base: FigPlan = { leave: T.toC + k * 0.009, to: slot(CX.both, k) };
  if (k >= 32) { const j = k - 32; return { ...base, leave2: T.move + j * 0.012, to2: slot(CX.online, 16 + j) }; }
  return base;
});
const TRAVEL = 0.45;
const arc = (a: { x: number; y: number }, b: { x: number; y: number }, p: number) => ({ x: a.x + (b.x - a.x) * easeOut(p), y: a.y + (b.y - a.y) * easeOut(p) - Math.sin(p * Math.PI) * 120 });

const Crowd: React.FC = () => {
  const { t } = useAbs();
  if (t < T.grid) return null;
  return (
    <>
      {PLAN.map((f, i) => {
        const appear = popAt(t, T.grid + i * 0.011, 0.3);
        let pos = gridPos(i);
        let moving = 0;
        if (t >= f.leave) { const p = lin(t, f.leave, f.leave + TRAVEL); pos = arc(gridPos(i), f.to, p); moving = Math.sin(p * Math.PI); }
        if (f.leave2 !== undefined && f.to2 && t >= f.leave2) { const p = lin(t, f.leave2, f.leave2 + TRAVEL); pos = arc(f.to, f.to2, p); moving = Math.sin(p * Math.PI); }
        const inC = i >= 16 && t >= f.leave + TRAVEL && (f.leave2 === undefined || t < f.leave2);
        const cheer = inC && t >= T.cheer && t < T.yank;
        const jump = cheer ? Math.abs(Math.sin((t - T.cheer) * 9 + i)) * 14 : 0;
        const n = cheer ? "e08-figure-cheer" : "e07-figure";
        const w = cheer ? FIG_H / AR["e08-figure-cheer"] : FIG_W;
        const h = FIG_H;
        return (
          <Img key={i} src={el(n)} style={{ position: "absolute", left: pos.x - w / 2, top: pos.y - h / 2 - jump, width: w, height: h, opacity: Math.min(1, appear * 2), scale: String(appear * (1 + moving * 0.15)), filter: "drop-shadow(0 8px 8px rgba(0,0,0,0.6))" }} />
        );
      })}
    </>
  );
};

const count = (t: number, test: (f: FigPlan, i: number) => boolean) => PLAN.filter(test).length;
const Counter: React.FC<{ x: number; value: number; color: string; o: number; pulse?: number }> = ({ x, value, color, o, pulse = 0 }) => (
  <div style={{ position: "absolute", left: x - 140, width: 280, top: 650, textAlign: "center", direction: "ltr", ...font(78, color, { textShadow: `${SHADOW}, 0 0 26px ${color === RED ? "rgba(224,38,58,0.55)" : "rgba(216,165,40,0.5)"}` }), opacity: o, scale: String(1 + pulse * 0.25) }}>{value}</div>
);

const Scene2: React.FC = () => {
  const { t } = useAbs();
  const k = easeOut(lin(t, T.shrink, T.shrink + 0.45));
  const y = interpolate(k, [0, 1], [880, 520]);
  const w = interpolate(k, [0, 1], [280, 210]);
  const yank = lin(t, T.yank, T.yank + 0.6);
  const ye = yank * yank;
  // live counts
  const inA = count(t, (f, i) => (i < 16 && t >= f.leave + TRAVEL * 0.8) || (f.leave2 !== undefined && t >= f.leave2 + TRAVEL * 0.8));
  const inC = count(t, (f, i) => i >= 16 && t >= f.leave + TRAVEL * 0.8 && (f.leave2 === undefined || t < f.leave2 + 0.1));
  const counters = t >= T.toA;
  const cHot = Math.max(0, 1 - Math.abs(t - 16.1) / 0.3);
  const cRed = t >= T.move;
  return (
    <>
      <Bg dark={0.12} />
      {t < T.shrink ? <Step n="01" title="العرض" at={3.95} /> : t < 17.3 ? <Step n="02" title="التجربة" at={T.shrink + 0.05} /> : <Step n="03" title="تجربة تانية" at={17.35} />}
      {t >= T.shrink + 0.3 ? <div style={{ position: "absolute", top: 272, left: 0, right: 0, textAlign: "center", ...font(26, "rgba(255,255,255,0.6)"), direction: "ltr", opacity: lin(t, T.shrink + 0.3, T.shrink + 0.6) }}>Dan Ariely · Predictably Irrational · 2008</div> : null}
      <OptCard kind="online" x={CX.online} y={y} w={w} o={popAt(t, T.online)} s={Math.max(0.2, popAt(t, T.online))} price="59$" priceO={lin(t, T.pOnline, T.pOnline + 0.2)} />
      <OptCard kind="paper" x={CX.paper} y={y - ye * 900} w={w} o={popAt(t, T.paper) * (1 - lin(t, T.yank + 0.4, T.yank + 0.6))} s={Math.max(0.2, popAt(t, T.paper))} rot={ye * 40} price="125$" priceO={lin(t, T.pPaper, T.pPaper + 0.2)} />
      <OptCard kind="both" x={CX.both} y={y} w={w} o={popAt(t, T.both)} s={Math.max(0.2, popAt(t, T.both)) * (1 + cHot * 0.08)} price="125$" priceO={lin(t, T.pBoth, T.pBoth + 0.2)} glow={t >= T.toC && t < T.move ? 0.45 : 0} />
      {/* paper = both, same price */}
      {t >= T.eq && t < T.shrink ? <div style={{ position: "absolute", left: (CX.paper + CX.both) / 2 - 60, width: 120, top: y + 50, textAlign: "center", ...font(120, B.gold, { textShadow: `${SHADOW}, 0 0 30px rgba(216,165,40,0.8)` }), scale: String(popAt(t, T.eq)) }}>=</div> : null}
      <Crowd />
      {counters ? <Counter x={CX.online} value={inA} color={B.white} o={lin(t, T.toA, T.toA + 0.2)} pulse={Math.max(0, 1 - Math.abs(t - 20.6) / 0.3)} /> : null}
      {t >= T.zero && t < T.yank + 0.3 ? <Counter x={CX.paper} value={0} color={RED} o={lin(t, T.zero, T.zero + 0.15) * (1 - lin(t, T.yank, T.yank + 0.3))} pulse={Math.max(0, 1 - Math.abs(t - T.zero - 0.1) / 0.25)} /> : null}
      {t >= T.toC ? <Counter x={CX.both} value={inC} color={cRed ? RED : B.gold} o={1} pulse={cHot} /> : null}
      {t >= T.move ? (
        <div style={{ position: "absolute", left: CX.both + 110, top: 640, opacity: lin(t, T.move, T.move + 0.2), translate: `0px ${easeOut(lin(t, T.move, T.move + 0.6)) * 40}px` }}>
          <Icon name="arrowDown" size={90} color={RED} stroke={4} />
        </div>
      ) : null}
      <Sparks at={T.cheer} x={CX.both} y={1000} n={20} dist={300} />
      <Pulse at={T.zero} x={CX.paper} y={700} color="224,38,58" />
      {/* host: presents the offer, gasps at 84, thinks when the paper option is pulled */}
      <Host poses={[[0, "m4-present"]]} x={300} top={1060} w={430} inAt={3.95} outAt={T.shrink - 0.1} />
      <Host poses={[[0, "m3-shocked"], [17.46, "m5-think"]]} x={540} top={1010} w={400} inAt={15.25} />
    </>
  );
};

// 5 (21.45–26.9) «هاد إله اسم… تأثير الطُّعم. خيار موجود بس ليخلّي التاني يبيّن لقطة.»
const HIDE: [number, number][] = [[22.8, 23.95]];
const Scene5: React.FC = () => {
  const { t } = useAbs();
  const pl = useSpr(22.86, 9, 0.55, 230);
  const hk = easeOut(lin(t, 24.0, 24.55));
  const swing = Math.sin((t - 24.0) * 3.2) * 9 * (1 - lin(t, 24.0, 27));
  const card = popAt(t, 24.34, 0.4);
  const deal = Math.max(0, 1 - Math.abs(t - 26.5) / 0.35);
  const HW = 270, HH = HW * AR["e09-hook"];
  return (
    <>
      <Bg dark={0.2} />
      {/* the plaque with the name — captions are hidden while it lands */}
      {t >= 22.86 ? (
        <Pic n="e10-plaque" x={540} y={560} w={900} s={interpolate(pl, [0, 1], [1.7, 1])} o={pl * 2} glow={0.35}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 900 * AR["e10-plaque"] * 0.2, textAlign: "center", ...font(112, "#4a3210", { textShadow: "0 2px 0 rgba(255,240,200,0.55), 0 -1px 0 rgba(60,40,10,0.5)" }), direction: "rtl" }}>تأثير الطُّعم</div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 900 * AR["e10-plaque"] * 0.62, textAlign: "center", ...font(40, "rgba(74,50,16,0.85)", { letterSpacing: 4, textShadow: "0 1px 0 rgba(255,240,200,0.5)" }), direction: "ltr" }}>DECOY EFFECT</div>
        </Pic>
      ) : null}
      <Sparks at={22.9} x={540} y={560} n={26} dist={520} />
      {/* the bait: the paper option hangs on a gold hook… */}
      {t >= 24.0 ? (
        <div style={{ position: "absolute", left: 260 - HW / 2, top: interpolate(hk, [0, 1], [-HH, 820 - HH * 0.5]), width: HW, height: HH, rotate: `${swing}deg`, transformOrigin: "50% 0%" }}>
          <Img src={el("e09-hook")} style={{ position: "absolute", inset: 0, width: HW, height: HH, filter: "drop-shadow(0 20px 24px rgba(0,0,0,0.6))" }} />
          <div style={{ position: "absolute", left: HW * 0.47, top: HH * 0.8, width: HW * 0.42, textAlign: "center", rotate: "-24deg", ...font(36, INK), direction: "ltr" }}>125$</div>
        </div>
      ) : null}
      {/* …so the bundle looks like the deal */}
      <OptCard kind="both" x={760} y={1060} w={330} o={card} s={Math.max(0.2, card) * (1 + deal * 0.1)} price="125$" glow={0.25 + deal * 0.5} />
      {t >= 26.44 ? <CheckBadge at={26.44} x={900} y={900} size={130} /> : null}
      <Sparks at={26.44} x={760} y={1060} n={22} dist={340} />
      <Host poses={[[0, "m6-secret"]]} x={540} top={830} w={620} inAt={21.5} outAt={23.95} />
    </>
  );
};

// 6 CTA (26.9–34.4) «اكتب سعر بالتعليقات… وببعتلك كيف ترتّب أسعارك بتلات خيارات!»
const KEY = "سعر";
const ITEMS: [string, string, number][] = [["صغير", "3$", 29.3], ["وسط", "6.5$", 29.6], ["كبير", "7$", 29.9]];
const Scene6: React.FC = () => {
  const { t } = useAbs();
  const bar = useSpr(27.0, 12, 0.55, 170);
  const n = Math.floor(lin(t, 27.36, 27.62) * KEY.length + 0.001);
  const sent = lin(t, 28.5, 28.85);
  const menu = useSpr(28.75, 12, 0.6, 160);
  const out = 1 - lin(t, CUT.card - 0.25, CUT.card - 0.05);
  const MW = 900, MH = MW * AR["e12-menu"];
  return (
    <>
      <Bg dark={0.22} />
      <AbsoluteFill style={{ opacity: out }}>
        <Host poses={[[0, "m7-point-down"]]} x={540} top={210} w={540} inAt={26.95} outAt={28.6} />
        {t >= 27.0 && sent < 1 ? (
          <div style={{ position: "absolute", left: 120, top: 1050 + (1 - bar) * 160 - easeOut(sent) * 300, width: 840, height: 132, borderRadius: 66, background: "rgba(255,255,255,0.1)", border: "2px solid rgba(255,255,255,0.28)", boxShadow: "0 24px 50px rgba(0,0,0,0.45)", opacity: Math.min(1, bar * 2.5) * (1 - sent), scale: String(1 - sent * 0.4), display: "flex", alignItems: "center", direction: "rtl", padding: "0 22px", gap: 26, boxSizing: "border-box", backdropFilter: "blur(6px)" }}>
            <div style={{ width: 88, height: 88, borderRadius: "50%", background: "linear-gradient(140deg, #B7AAB1, #5B5E5C)", flexShrink: 0 }} />
            <div style={{ flex: 1, ...font(62, n ? B.white : "rgba(255,255,255,0.4)") }}>{n ? KEY.slice(0, n) : "أضف تعليق"}</div>
            <div style={{ width: 88, height: 88, borderRadius: "50%", background: B.gold, display: "flex", alignItems: "center", justifyContent: "center", scale: String(1 + 0.25 * Math.sin(lin(t, 28.4, 28.6) * Math.PI)), flexShrink: 0 }}><Icon name="send" size={50} color="#10141C" stroke={2.4} /></div>
          </div>
        ) : null}
        <Sparks at={27.4} x={540} y={1116} n={18} dist={300} />
        {/* what they get: a three-price menu where the middle one is the bait */}
        {t >= 28.75 ? (
          <Pic n="e12-menu" x={540} y={980} w={MW} o={menu * 2} s={interpolate(menu, [0, 1], [0.7, 1])} rot={(1 - menu) * -8} glow={0.25}>
            <div style={{ position: "absolute", left: MW * 0.07, top: MH * 0.2, width: MW * 0.36, textAlign: "center", rotate: "-3deg", direction: "rtl" }}>
              <div style={font(52, INK)}>المنيو</div>
              <div style={{ ...font(30, "rgba(58,36,20,0.6)"), marginTop: 10 }}>مثال</div>
              <div style={{ height: 3, width: "60%", margin: "22px auto", background: `linear-gradient(90deg, transparent, ${B.gold}, transparent)` }} />
              <div style={font(34, B.maroon)}>بوشار</div>
            </div>
            <div style={{ position: "absolute", left: MW * 0.56, top: MH * 0.19, width: MW * 0.3, rotate: "2deg", direction: "rtl" }}>
              {ITEMS.map(([name, price, at], i) => {
                const p = popAt(t, at);
                const star = i === 2 && t >= 30.64;
                const bait = i === 1 && t >= 30.9;
                return (
                  <div key={name} style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center", height: 108, borderBottom: "2px dashed rgba(58,36,20,0.25)", opacity: Math.min(1, p), translate: `${(1 - Math.min(1, p)) * 40}px 0px` }}>
                    <span style={font(42, star ? B.maroon : INK)}>{name}</span>
                    <span style={{ ...font(42, star ? B.maroon : INK), direction: "ltr" }}>{price}</span>
                    {star ? <div style={{ position: "absolute", left: "38%", top: 24, scale: String(popAt(t, 30.64)) }}><Icon name="star" size={56} color={B.gold} stroke={3} /></div> : null}
                    {bait ? <div style={{ position: "absolute", left: "30%", top: -14, padding: "4px 14px", borderRadius: 14, background: B.gold, ...font(26, B.ink), rotate: "-8deg", scale: String(popAt(t, 30.9)) }}>الطُّعم</div> : null}
                  </div>
                );
              })}
            </div>
          </Pic>
        ) : null}
        <Pulse at={30.64} x={760} y={1060} />
      </AbsoluteFill>
      {t >= CUT.card ? <EndCard at={CUT.card} line1="التسعير" line1At={CUT.card + 0.25} line2="مو صدفة" line2At={CUT.card + 0.5} line2Size={150} /> : null}
    </>
  );
};

export const ReelDecoy: React.FC = () => {
  const { fps } = useT();
  const s = (sec: number) => Math.round(sec * fps);
  const sfx = (name: string) => staticFile(`sfx/${name}.mp3`);
  const S = (name: string, at: number, vol: number) => <Sequence key={`${name}${at}`} from={Math.max(0, s(at))} name={`sfx ${name} ${at}`}><Audio src={sfx(name)} volume={vol * 0.66} /></Sequence>;
  const cuts = [CUT.s2, CUT.s5, CUT.s6];
  return (
    <AbsoluteFill style={{ backgroundColor: B.ink }}>
      <Shake hits={HITS}>
        <Span from={0} to={CUT.s2} name="1 Hook"><SceneFx from={0} to={CUT.s2} outFx="zoom"><Scene1 /></SceneFx></Span>
        <Span from={CUT.s2} to={CUT.s5} name="2 Offer + experiment"><SceneFx from={CUT.s2} to={CUT.s5} inFx="zoom" outFx="whipL"><Scene2 /></SceneFx></Span>
        <Span from={CUT.s5} to={CUT.s6} name="5 Decoy"><SceneFx from={CUT.s5} to={CUT.s6} inFx="whipL" outFx="zoom"><Scene5 /></SceneFx></Span>
        <Span from={CUT.s6} to={CUT.end} name="6 CTA"><SceneFx from={CUT.s6} to={CUT.end} inFx="zoom"><Scene6 /></SceneFx></Span>
      </Shake>

      <Grade />
      <Captions words={W} until={CUT.capEnd} top={1640} hide={HIDE} />
      {cuts.map((c) => <LightSweep key={c} at={c} dur={0.4} />)}
      <Flash at={22.86} />
      <FilmLook />
      <Wordmark />
      <Progress end={CUT.end} />

      {/* ---------- audio ---------- */}
      <Audio src={staticFile("reel-decoy/voice.wav")} volume={0.7} />
      <Audio src={sfx("music-bed")} volume={(f) => interpolate(f / fps, [0, 1.2, 1.5, CUT.capEnd, CUT.capEnd + 0.5, CUT.end - 0.8, CUT.end], [0.02, 0.02, 0.058, 0.058, 0.075, 0.075, 0], clamp)} />
      {/* hook: riser, the box drops with a bass hit, the sales ring up */}
      {S("riser", 0.0, 0.16)}{S("whoosh", 0.88, 0.25)}{S("bass-hit", 1.28, 0.4)}{S("impact", 1.3, 0.14)}{S("cashing", 2.58, 0.22)}{S("ding", 3.1, 0.3)}
      {/* offer */}
      {S("whoosh", CUT.s2 - 0.22, 0.35)}{S("pop", 3.95, 0.2)}{S("card-flip", T.online, 0.3)}{S("tick", T.pOnline, 0.3)}{S("card-flip", T.paper, 0.3)}{S("tick", T.pPaper, 0.3)}{S("card-flip", T.both, 0.3)}{S("tick", T.pBoth, 0.3)}{S("ding", T.eq, 0.3)}
      {/* experiment */}
      {S("swipe", T.shrink, 0.25)}{[0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9, 1.05].map((d) => S("tick", T.grid + d, 0.12))}{S("swipe", T.toA, 0.22)}{S("stamp", T.zero, 0.3)}
      {S("slot", T.toC, 0.14)}{S("swipe", T.toC, 0.22)}{S("pop", 15.25, 0.22)}{S("bass-hit", T.cheer, 0.28)}{S("ding", T.cheer, 0.3)}
      {S("whip", T.yank, 0.4)}{S("glitch", T.move - 0.05, 0.2)}{S("swipe", T.move, 0.25)}{S("slot", T.move, 0.12)}{S("tick", 20.6, 0.25)}
      {/* the name */}
      {S("whip", CUT.s5 - 0.15, 0.35)}{S("pop", 21.5, 0.2)}{S("riser", 21.9, 0.12)}{S("bass-hit", 22.84, 0.42)}{S("stamp", 22.86, 0.3)}{S("swipe", 24.0, 0.22)}{S("card-flip", 24.34, 0.25)}{S("ding", 26.44, 0.35)}
      {/* CTA */}
      {S("whoosh", CUT.s6 - 0.22, 0.35)}{S("pop", 26.95, 0.22)}{[27.36, 27.45, 27.54].map((c) => S("tick", c, 0.22))}{S("whoosh", 28.5, 0.28)}{S("notif", 28.75, 0.35)}{S("card-flip", 28.8, 0.22)}
      {ITEMS.map(([, , at]) => S("tick", at, 0.2))}{S("ding", 30.64, 0.3)}{S("pop", 30.9, 0.22)}{S("whoosh", CUT.card - 0.2, 0.32)}
    </AbsoluteFill>
  );
};
