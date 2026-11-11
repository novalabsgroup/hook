// PAID AD #2 (11/11) — «الموبايل الساكت»: every sector (restaurant, clinic, shop, online store). Salah's brief:
// film-like, stronger animation — a phone flooded with notifications until the icons explode across the screen,
// before/after («إشعار كل ساعة» → flood), sales/orders bursting out of a phone + laptop.
// Own footage: Kling 3.0 Pro clips in public/reel-ad-flood + own images/icons in public/elements/adflood.
// Icons are generic glossy 3D (heart, chat, bag, bell, coin) — no platform logos (ad-policy safe).
// Voice = «Nova - Salah 2» (audio/reel-ad-flood/final.wav + film pauses → public/reel-ad-flood/voice.wav).
// The flood is a dramatisation («مشهد تمثيلي» on screen) — no result numbers are claimed.
import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { Audio, Video } from "@remotion/media";
import { B, clamp } from "./brand";
import { Span, Word, useAbs, useT } from "./kit";
import { FilmLook, Flash, LightSweep } from "./cine";
import { Captions, Grade, Progress, SHADOW, Wordmark } from "./novapro";
import { FONTS } from "./novafonts";
import { CheckBadge, Hit, Icon, Pulse, Punch, SceneFx, Shake, Sparks, easeOut, useSpr } from "./motion";
import words from "./reeladflood-words.json";

const CUT = { s3: 7.3, s4: 11.5, s5: 15.7, s7: 22.2, s7b: 24.3, s8: 26.2, s9: 30.75, s10: 33.45, end: 39.3, total: 43.0 };
export const REELADFLOOD_SECONDS = CUT.total;
const F = FONTS.alexandria;
const U = FONTS.almarai;
const lin = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], clamp);
const HITS: Hit[] = [[3.68, 34], [6.62, 18], [10.78, 16], [17.78, 16], [19.78, 8], [20.58, 10], [21.44, 14], [22.2, 30], [23.4, 44], [24.3, 36], [32.75, 14], [34.58, 20], [38.58, 24]];
const RED = "#E0263A";
const INK = "rgba(16,20,28,";
const el = (n: string) => staticFile(`elements/adflood/${n}.png`);

/** Generated video shot; works inside a Span (inner Sequence re-bases the clip to `at`). */
const Clip: React.FC<{ src: string; at: number; until: number; zoom?: [number, number]; trim?: number; rate?: number; blur?: number; dim?: number; blend?: "screen"; opacity?: number; filter?: string; origin?: string; punch?: number }> = ({
  src, at, until, zoom = [1.04, 1.12], trim = 0, rate = 1, blur = 0, dim = 0, blend, opacity = 1, filter = "", origin = "50% 50%", punch = 1,
}) => {
  const { t, frame, fps } = useAbs();
  const offset = frame - useCurrentFrame();
  if (t < at - 0.02 || t > until + 0.02) return null;
  const p = lin(t, at, until);
  return (
    <AbsoluteFill style={{ overflow: "hidden", mixBlendMode: blend, opacity }}>
      <Sequence from={Math.round(at * fps) - offset} layout="none">
        <Video src={staticFile(`reel-ad-flood/${src}.mp4`)} trimBefore={Math.round(trim * fps)} playbackRate={rate} muted
          style={{ width: "100%", height: "100%", objectFit: "cover", scale: String(interpolate(p, [0, 1], zoom) * punch), transformOrigin: origin, filter: `${filter} ${blur ? `blur(${blur}px)` : ""}` }} />
      </Sequence>
      {dim ? <AbsoluteFill style={{ background: `${INK}${dim})` }} /> : null}
    </AbsoluteFill>
  );
};

const Scrim: React.FC<{ top?: number; bottom?: number }> = ({ top = 0.8, bottom = 0.6 }) => (
  <AbsoluteFill style={{ background: `linear-gradient(180deg, ${INK}${top}) 0%, ${INK}${top * 0.25}) 30%, ${INK}0) 46%, ${INK}0) 62%, ${INK}${bottom}) 100%)` }} />
);

/** Muted bell + «0»: the motif of the silent phone. */
const MuteBadge: React.FC<{ at: number; x: number; y: number; size?: number }> = ({ at, x, y, size = 150 }) => {
  const { t } = useAbs();
  const p = useSpr(at, 11, 0.5, 200);
  if (t < at) return null;
  return (
    <div style={{ position: "absolute", left: x - size / 2, top: y - size / 2, width: size, height: size, borderRadius: "50%", background: "rgba(13,16,22,0.82)", boxShadow: `0 0 0 4px ${RED}, 0 14px 40px rgba(0,0,0,0.6)`, display: "flex", alignItems: "center", justifyContent: "center", scale: String(p), opacity: Math.min(1, p * 2) }}>
      <svg width={size * 0.56} height={size * 0.56} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9z" /><path d="M10 20a2.2 2.2 0 0 0 4 0" /><path d="M3 3l18 18" stroke={RED} strokeWidth="2.4" />
      </svg>
    </div>
  );
};

// 1 SILENT PHONE (0–7.3): «اسمع… هاد صوت موبايل صاحب مشروع.» (silence) «ساكت. وإذا موبايلك ساكت… مشروعك عم يخسر»
const Scene1: React.FC = () => {
  const { t, frame } = useAbs();
  const punch = t >= 3.68 ? 1.22 : 1;
  const fall = easeOut(lin(t, 6.3, 7.0));
  const pts = [0, 0.08, 0.05, 0.2, 0.16, 0.36, 0.33, 0.58, 0.7, 0.86, 1];
  const path = pts.map((v, i) => `${i === 0 ? "M" : "L"} ${140 + i * 80} ${640 + v * 420}`).join(" ");
  const wave = lin(t, 0.5, 1.0) * (1 - lin(t, 3.5, 3.7));
  return (
    <>
      <Clip src="desk" at={0} until={CUT.s3 + 0.1} zoom={[1.04, 1.16]} punch={punch} origin="50% 72%" />
      <Scrim top={0.85} bottom={0.2} />
      {/* a soft pool of light on the silent phone */}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 46% 20% at 50% 84%, rgba(255,214,150,0.32), rgba(255,214,150,0) 100%)", mixBlendMode: "screen" }} />
      <Punch text="اسمع…" at={-0.2} top={250} size={190} out={3.5} />
      {/* the «sound» of this phone: a flat line */}
      <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, opacity: wave }}>
        <line x1={120} x2={120 + 840 * easeOut(lin(t, 0.55, 2.2))} y1={640} y2={640} stroke={B.gold} strokeWidth="6" strokeLinecap="round" style={{ filter: "drop-shadow(0 0 12px rgba(216,165,40,0.9))" }} />
        <circle cx={120 + 840 * easeOut(lin(t, 0.55, 2.2))} cy={640} r={12 + 4 * Math.sin(frame * 0.5)} fill="#fff" />
      </svg>
      <div style={{ position: "absolute", top: 690, left: 0, right: 0, textAlign: "center", fontFamily: U.family, fontWeight: 800, fontSize: 40, color: "rgba(255,255,255,0.75)", direction: "rtl", opacity: wave * lin(t, 1.0, 1.4) }}>صوت الإشعارات</div>
      <Punch text="ساكت." at={3.68} top={270} size={270} gold out={7.2} />
      <MuteBadge at={3.9} x={540} y={720} size={170} />
      {/* «عم يخسر»: a falling line */}
      <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, opacity: lin(t, 6.3, 6.4) }}>
        <path d={path} fill="none" stroke={RED} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - fall} style={{ filter: "drop-shadow(0 0 14px rgba(224,38,58,0.8))" }} />
        {fall > 0.97 ? <path d="M 905 1010 L 940 1060 L 880 1062 Z" fill={RED} /> : null}
      </svg>
    </>
  );
};

// 3 EVERY SECTOR, BEFORE (7.3–11.5): «مطعم، عيادة، محل، ولا متجر أونلاين… ما بتفرق»
const SECT: [string, number, number][] = [["resto", 7.3, 8.08], ["clinic", 8.08, 8.82], ["shop", 8.82, 9.5], ["online", 9.5, 10.75]];
const Grid4: React.FC<{ kind: "before" | "after"; at: number; grey?: boolean }> = ({ kind, at, grey }) => {
  const { t } = useAbs();
  return (
    <AbsoluteFill style={{ background: B.ink }}>
      {["resto", "clinic", "shop", "online"].map((n, i) => {
        const p = easeOut(lin(t, at + i * 0.07, at + 0.3 + i * 0.07));
        const x = i % 2, y = Math.floor(i / 2);
        return (
          <div key={n} style={{ position: "absolute", left: x * 540 + 6, top: y * 960 + 6, width: 528, height: 948, overflow: "hidden", borderRadius: 18, scale: String(0.8 + 0.2 * p), opacity: p,
            boxShadow: grey ? "none" : `inset 0 0 0 5px ${B.gold}` }}>
            <Img src={el(`${n}-${kind}`)} style={{ width: "100%", height: "100%", objectFit: "cover", filter: grey ? "grayscale(0.9) brightness(0.6)" : "saturate(1.1)" }} />
            {!grey ? <div style={{ position: "absolute", inset: 0, borderRadius: 18, boxShadow: `inset 0 0 0 5px ${B.gold}` }} /> : null}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
const Scene3: React.FC = () => {
  const { t } = useAbs();
  return (
    <>
      {SECT.map(([n, a, u]) => <Clip key={n} src={`${n}-before`} at={a} until={u} zoom={[1.06, 1.14]} trim={0.6} filter="saturate(0.8)" />)}
      {t < 10.75 ? <Scrim top={0.6} bottom={0.75} /> : null}
      {SECT.map(([n, a, u]) => (t >= a && t < u ? <MuteBadge key={n} at={a + 0.12} x={890} y={330} size={150} /> : null))}
      {t >= 10.75 ? <><Grid4 kind="before" at={10.75} grey /><MuteBadge at={10.9} x={540} y={960} size={300} /></> : null}
    </>
  );
};

// 4 ONE NOTIFICATION AN HOUR (11.5–15.7): time-lapse; «والزبون؟ راح لعند غيرك»
const Scene4: React.FC = () => {
  const { t } = useAbs();
  const hours = Math.floor(interpolate(lin(t, 11.7, 15.2), [0, 1], [9, 21.99]));
  const mins = Math.floor((interpolate(lin(t, 11.7, 15.2), [0, 1], [9, 21.99]) % 1) * 60);
  const n = useSpr(12.3, 12, 0.5, 190);
  const nOut = lin(t, 13.2, 13.5);
  const walk = easeOut(lin(t, 13.6, 15.2));
  return (
    <>
      <Clip src="timelapse" at={CUT.s4} until={CUT.s5 + 0.1} zoom={[1.05, 1.12]} />
      <Scrim top={0.85} bottom={0.7} />
      <div style={{ position: "absolute", top: 250, left: 0, right: 0, textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 190, color: B.white, direction: "ltr", letterSpacing: 6, textShadow: SHADOW }}>
        {String(hours).padStart(2, "0")}<span style={{ opacity: 0.5 + 0.5 * Math.round((t * 4) % 1) }}>:</span>{String(mins).padStart(2, "0")}
      </div>
      {/* the one lonely notification */}
      {t >= 12.3 ? (
        <div style={{ position: "absolute", left: 150, top: 560 - (1 - n) * 60, width: 780, height: 120, borderRadius: 34, background: "rgba(245,245,247,0.96)", boxShadow: "0 18px 40px rgba(0,0,0,0.55)", display: "flex", alignItems: "center", gap: 22, padding: "0 28px", direction: "rtl", opacity: Math.min(1, n * 2.5) * (1 - nOut), scale: String(0.9 + 0.1 * n) }}>
          <Img src={el("ic-heart-s")} style={{ width: 84, height: 84 }} />
          <div style={{ fontFamily: U.family, fontWeight: 800, fontSize: 38, color: "#15171c" }}>إعجاب واحد بمنشورك</div>
        </div>
      ) : null}
      {/* the customer leaves for a competitor */}
      {t >= 13.5 ? (
        <div style={{ position: "absolute", top: 600, left: 0, right: 0, height: 260, opacity: lin(t, 13.5, 13.7) }}>
          <svg viewBox="0 0 1080 260" style={{ position: "absolute", inset: 0 }}>
            <line x1={860} y1={130} x2={860 - 560 * walk} y2={130} stroke="rgba(255,255,255,0.6)" strokeWidth="6" strokeDasharray="4 20" strokeLinecap="round" />
          </svg>
          <div style={{ position: "absolute", left: 860 - 560 * walk - 45, top: 70 }}>
            <svg width={90} height={112} viewBox="0 0 40 50"><circle cx="20" cy="12" r="9" fill="#fff" /><path d="M3 50 C3 32 11 25 20 25 C29 25 37 32 37 50 Z" fill="#fff" /></svg>
          </div>
          <div style={{ position: "absolute", left: 90, top: 30, width: 170, height: 170, borderRadius: 34, background: "rgba(13,16,22,0.8)", boxShadow: `0 0 0 4px ${B.gold}, 0 0 ${50 * walk}px rgba(216,165,40,0.8)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon name="store" size={96} color={B.gold} stroke={1.8} />
          </div>
          <div style={{ position: "absolute", left: 40, top: 215, width: 270, textAlign: "center", fontFamily: U.family, fontWeight: 800, fontSize: 36, color: B.gold, direction: "rtl" }}>المنافس</div>
        </div>
      ) : null}
    </>
  );
};

// 5–6 SAME PHONE, AFTER (15.7–22.2): it wakes up, then the lock screen floods — رسائل! حجوزات! طلبات!
type N = { at: number; ic: string; title: string; body: string };
const NOTES: N[] = [
  { at: 18.7, ic: "ic-heart-s", title: "تفاعل جديد", body: "٣٢ شخص أعجبهم منشورك" },
  { at: 19.35, ic: "ic-chat-s", title: "رسالة جديدة", body: "كم السعر؟ وكيف بطلب؟" },
  { at: 19.8, ic: "ic-chat-s", title: "رسالة جديدة", body: "بدي أحجز موعد لبكرا" },
  { at: 20.2, ic: "ic-chat-s", title: "رسالة جديدة", body: "وين عنوانكن بالضبط؟" },
  { at: 20.58, ic: "ic-bell-s", title: "حجز جديد", body: "طاولة لـ ٦ أشخاص · الساعة ٨" },
  { at: 20.86, ic: "ic-bell-s", title: "حجز جديد", body: "موعد عيادة · الخميس ٥ المسا" },
  { at: 21.12, ic: "ic-bell-s", title: "حجز جديد", body: "جلسة تصوير · السبت" },
  { at: 21.44, ic: "ic-bag-s", title: "طلب جديد", body: "طلب #214 · تم الدفع ✓" },
  { at: 21.6, ic: "ic-coin-s", title: "دفعة جديدة", body: "تم استلام المبلغ ✓" },
  { at: 21.74, ic: "ic-bag-s", title: "طلب جديد", body: "طلب #215 · تم الدفع ✓" },
  { at: 21.86, ic: "ic-bag-s", title: "طلب جديد", body: "طلب #216 · تم الدفع ✓" },
  { at: 21.96, ic: "ic-coin-s", title: "دفعة جديدة", body: "تم استلام المبلغ ✓" },
  { at: 22.04, ic: "ic-bag-s", title: "طلب جديد", body: "طلب #217 · تم الدفع ✓" },
  { at: 22.1, ic: "ic-bag-s", title: "طلب جديد", body: "طلب #218 · تم الدفع ✓" },
];
const PW = 640, PH = 1180;
const FloodPhone: React.FC = () => {
  const { t, frame } = useAbs();
  const p = useSpr(18.45, 13, 0.7, 120);
  const heat = lin(t, 19.4, 22.2);
  const jx = (random(`jx${frame}`) - 0.5) * 26 * heat * heat, jr = (random(`jr${frame}`) - 0.5) * 3.2 * heat * heat;
  const count = NOTES.filter((n) => t >= n.at).length;
  const badge = count < 8 ? count : Math.round(interpolate(lin(t, 21.12, 22.2), [0, 1], [8, 999]));
  return (
    <div style={{ position: "absolute", left: 540 - PW / 2, top: 330 + (1 - p) * 1300, width: PW, height: PH, borderRadius: 78, background: "#05060A", opacity: Math.min(1, p * 3), translate: `${jx}px 0px`, rotate: `${jr}deg`,
      boxShadow: `0 44px 90px rgba(0,0,0,0.7), 0 0 0 3px rgba(255,255,255,0.14), 0 0 ${40 + 160 * heat}px rgba(216,165,40,${0.25 + 0.7 * heat})` }}>
      <div style={{ position: "absolute", inset: 12, borderRadius: 66, overflow: "hidden", background: `radial-gradient(ellipse at 50% 0%, #6a2320 0%, #1a1014 60%, #0d0f14 100%)`, direction: "rtl" }}>
        <div style={{ position: "absolute", top: 14, left: (PW - 24) / 2 - 72, width: 144, height: 32, borderRadius: 20, background: "#05060A", zIndex: 5 }} />
        <div style={{ position: "absolute", top: 70, left: 0, right: 0, textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 120, color: "#fff", direction: "ltr", letterSpacing: 2, opacity: 0.95 }}>9:41</div>
        <div style={{ position: "absolute", top: 222, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 14, alignItems: "center", fontFamily: U.family, fontWeight: 800, fontSize: 30, color: "rgba(255,255,255,0.8)" }}>
          <span>إشعارات جديدة</span>
          <span style={{ fontFamily: F.family, fontWeight: 900, fontSize: 30, color: "#fff", background: RED, borderRadius: 40, padding: "2px 18px", direction: "ltr", scale: String(1 + 0.25 * heat) }}>{badge >= 999 ? "+999" : badge}</span>
        </div>
        {NOTES.map((n, i) => {
          if (t < n.at) return null;
          const inP = easeOut(lin(t, n.at, n.at + 0.16));
          const pushed = NOTES.slice(i + 1).reduce((s, m) => s + easeOut(lin(t, m.at, m.at + 0.16)), 0);
          const y = 292 + pushed * 116;
          if (y > PH) return null;
          return (
            <div key={i} style={{ position: "absolute", left: 22, right: 22, top: y - (1 - inP) * 70, height: 104, borderRadius: 28, background: "rgba(245,245,247,0.95)", display: "flex", alignItems: "center", gap: 18, padding: "0 20px", opacity: inP * Math.max(0.35, 1 - pushed * 0.09), scale: String(0.92 + 0.08 * inP), boxShadow: "0 10px 26px rgba(0,0,0,0.4)" }}>
              <Img src={el(n.ic)} style={{ width: 72, height: 72, flexShrink: 0 }} />
              <div style={{ lineHeight: 1.25 }}>
                <div style={{ fontFamily: F.family, fontWeight: 900, fontSize: 30, color: "#111318" }}>{n.title}</div>
                <div style={{ fontFamily: U.family, fontWeight: 800, fontSize: 27, color: "#4a4e57", whiteSpace: "nowrap" }}>{n.body}</div>
              </div>
            </div>
          );
        })}
        {/* the screen overheats */}
        <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 45%, rgba(255,230,170,${lin(t, 21.7, 22.2) * 0.9}), rgba(255,200,90,0) 70%)`, mixBlendMode: "screen" }} />
      </div>
    </div>
  );
};
const Scene5: React.FC = () => {
  const { t } = useAbs();
  const chip = useSpr(18.0, 12, 0.5, 190);
  return (
    <>
      <Clip src="wake" at={CUT.s5} until={CUT.s7 + 0.1} zoom={[1.04, 1.16]} rate={0.7} trim={0.4} blur={interpolate(lin(t, 18.4, 18.9), [0, 1], [0, 9])} dim={interpolate(lin(t, 18.4, 18.9), [0, 1], [0, 0.42])} />
      <Scrim top={0.85} bottom={0.65} />
      <div style={{ position: "absolute", top: 232, left: 0, right: 0, textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 52, color: B.gold, letterSpacing: 2, direction: "rtl", textShadow: SHADOW, scale: String(interpolate(chip, [0, 1], [1.8, 1])), opacity: Math.min(1, chip * 2.5) }}>✦ بإدارة NOVA LABS ✦</div>
      <FloodPhone />
    </>
  );
};

// 7 THE EXPLOSION (22.2–26.2): icons erupt from the phone, then orders burst out of the laptop + phone
const ICS = ["ic-heart-s", "ic-chat-s", "ic-bag-s", "ic-bell-s", "ic-coin-s"];
const Burst: React.FC<{ at: number; cx: number; cy: number; n: number; seed: string; dur?: number }> = ({ at, cx, cy, n, seed, dur = 1.9 }) => {
  const { t } = useAbs();
  if (t < at || t > at + dur + 0.6) return null;
  return (
    <>
      {Array.from({ length: n }).map((_, i) => {
        const d0 = random(`${seed}d${i}`) * 0.45;
        const p = lin(t, at + d0, at + d0 + dur * (0.6 + random(`${seed}s${i}`) * 0.5));
        if (p <= 0) return null;
        const e = 1 - Math.pow(1 - p, 2.4);
        const a = random(`${seed}a${i}`) * Math.PI * 2;
        const far = 520 + random(`${seed}f${i}`) * 900;
        const x = cx + Math.cos(a) * far * e, y = cy + Math.sin(a) * far * e * 1.25 + 380 * p * p;   // gravity
        const size = (110 + random(`${seed}z${i}`) * 170) * (0.35 + 1.25 * e);
        const rot = (random(`${seed}r${i}`) - 0.5) * 520 * e;
        return <Img key={i} src={el(ICS[i % ICS.length])} style={{ position: "absolute", left: x - size / 2, top: y - size / 2, width: size, height: size, rotate: `${rot}deg`, opacity: Math.min(1, p * 6) * (1 - lin(p, 0.82, 1)), filter: `drop-shadow(0 14px 22px rgba(0,0,0,0.5)) blur(${(1 - e) * 2 + lin(p, 0.7, 1) * 4}px)` }} />;
      })}
    </>
  );
};
const Scene7: React.FC = () => {
  const { t } = useAbs();
  return (
    <>
      <Clip src="erupt" at={CUT.s7} until={CUT.s7b + 0.05} zoom={[1.06, 1.2]} trim={0.6} />
      <Clip src="devices" at={CUT.s7b} until={CUT.s8 + 0.1} zoom={[1.08, 1.2]} trim={1.8} />
      <Burst at={22.25} cx={540} cy={1150} n={26} seed="a" dur={1.7} />
      <Burst at={23.4} cx={540} cy={1000} n={44} seed="b" dur={2.2} />
      <Burst at={24.35} cx={540} cy={1050} n={34} seed="c" dur={1.9} />
      <Pulse at={23.4} x={540} y={1000} />
      <Sparks at={23.4} x={540} y={1000} n={30} dist={700} />
      <Sparks at={24.35} x={540} y={1050} n={26} dist={640} />
      <div style={{ position: "absolute", top: 250, left: 0, right: 0, textAlign: "center", fontFamily: U.family, fontWeight: 800, fontSize: 30, color: "rgba(255,255,255,0.6)", direction: "rtl", opacity: lin(t, 22.5, 22.9) }}>مشهد تمثيلي</div>
    </>
  );
};

// 8 WHAT WE DO (26.2–30.75): محتوى · إعلانات ممولة · إدارة كاملة — three real objects
const Obj: React.FC<{ src: string; at: number; x: number; y: number; w: number; rot?: number }> = ({ src, at, x, y, w, rot = 0 }) => {
  const { t, frame } = useAbs();
  const p = useSpr(at, 10, 0.55, 180);
  if (t < at) return null;
  const fl = Math.sin((frame + x) * 0.05) * 12;
  return (
    <>
      <div style={{ position: "absolute", left: x - w * 0.55, top: y - w * 0.55, width: w * 1.1, height: w * 1.1, borderRadius: "50%", background: "radial-gradient(circle, rgba(216,165,40,0.42), rgba(216,165,40,0) 68%)", opacity: p }} />
      <Img src={el(src)} style={{ position: "absolute", left: x - w / 2, top: y - w / 2 + fl + (1 - p) * 240, width: w, height: w, rotate: `${rot + (1 - p) * -18}deg`, scale: String(0.4 + 0.6 * p), opacity: Math.min(1, p * 2.5), filter: "drop-shadow(0 30px 40px rgba(0,0,0,0.6))" }} />
    </>
  );
};
const Scene8: React.FC = () => {
  const { t } = useAbs();
  const w = useSpr(26.35, 12, 0.5, 190);
  const l1 = easeOut(lin(t, 28.3, 28.8)), l2 = easeOut(lin(t, 29.55, 30.05));
  return (
    <>
      <Clip src="studio" at={CUT.s8} until={CUT.s9 + 0.1} zoom={[1.05, 1.15]} blur={4} dim={0.45} />
      <Scrim top={0.85} bottom={0.65} />
      <div style={{ position: "absolute", top: 250, left: 0, right: 0, textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 92, color: B.gold, letterSpacing: 18, direction: "ltr", textShadow: SHADOW, scale: String(interpolate(w, [0, 1], [1.9, 1])), opacity: Math.min(1, w * 2.5) }}>NOVA LABS</div>
      <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <line x1={300} y1={780} x2={300 + 480 * l1} y2={780} stroke={B.gold} strokeWidth="5" strokeDasharray="2 18" strokeLinecap="round" opacity={0.8} />
        <line x1={540} y1={830} x2={540} y2={830 + 190 * l2} stroke={B.gold} strokeWidth="5" strokeDasharray="2 18" strokeLinecap="round" opacity={0.8} />
      </svg>
      <Obj src="el-camera" at={27.54} x={270} y={780} w={400} rot={-4} />
      <Obj src="el-megaphone" at={28.22} x={810} y={780} w={400} rot={6} />
      <Obj src="el-phone" at={29.48} x={540} y={1200} w={430} />
      <Sparks at={27.54} x={270} y={780} n={12} dist={260} />
      <Sparks at={28.22} x={810} y={780} n={12} dist={260} />
      <Sparks at={29.48} x={540} y={1200} n={16} dist={320} />
    </>
  );
};

// 9 EVERY SECTOR, AFTER (30.75–33.45): «لأي مشروع… بأي مجال»
const AFT: [string, number, number][] = [["resto", 30.75, 31.25], ["clinic", 31.25, 31.75], ["shop", 31.75, 32.25], ["online", 32.25, 32.75]];
const Scene9: React.FC = () => {
  const { t } = useAbs();
  return (
    <>
      {AFT.map(([n, a, u]) => <Clip key={n} src={`${n}-after`} at={a} until={u} zoom={[1.14, 1.06]} trim={0.5} rate={1.3} filter="saturate(1.12)" />)}
      {t < 32.75 ? <Scrim top={0.55} bottom={0.75} /> : null}
      {AFT.map(([n, a, u]) => (t >= a && t < u ? <CheckBadge key={n} at={a + 0.08} x={890} y={330} size={150} /> : null))}
      {t >= 32.75 ? <><Grid4 kind="after" at={32.75} /><CheckBadge at={32.95} x={540} y={960} size={260} /><Sparks at={32.95} x={540} y={960} n={24} dist={520} /></> : null}
    </>
  );
};

// 10 CTA (33.45–39.3) + END (39.3–43): the phone that never stops; «إدارة» → free page analysis
const Scene10: React.FC = () => {
  const { t } = useAbs();
  const end = lin(t, CUT.end - 0.1, CUT.end + 0.4);
  const bar = useSpr(35.2, 13, 0.6, 150);
  const WORD = "إدارة";
  const typed = WORD.slice(0, Math.round(lin(t, 35.7, 36.2) * WORD.length));
  const sent = t >= 36.55;
  const bub = useSpr(36.55, 11, 0.5, 190);
  const e1 = useSpr(CUT.end + 0.15, 11, 0.55, 170), e2 = useSpr(CUT.end + 0.5, 10, 0.55, 190);
  return (
    <>
      <Clip src="buzz" at={CUT.s10} until={CUT.total} zoom={[1.04, 1.12]} rate={0.85} dim={0.1 + 0.6 * end} />
      <Scrim top={0.88} bottom={0.75} />
      {t < CUT.end ? (
        <>
          <Punch text="بدّك موبايلك" at={33.74} top={260} size={118} out={36.8} />
          <Punch text="ما يسكت؟" at={34.58} top={400} size={210} gold out={36.8} />
          <div style={{ position: "absolute", left: 110, top: 1250 + (1 - bar) * 300, width: 860, height: 128, borderRadius: 64, background: "rgba(13,16,22,0.9)", boxShadow: `0 20px 50px rgba(0,0,0,0.6), 0 0 0 3px ${sent ? "rgba(255,255,255,0.18)" : B.gold}`, direction: "rtl", display: "flex", alignItems: "center", padding: "0 20px 0 46px", opacity: Math.min(1, bar * 2) * (1 - lin(t, 38.9, 39.3)) }}>
            <span style={{ flex: 1, fontFamily: F.family, fontWeight: 900, fontSize: 62, color: sent ? "rgba(255,255,255,0.3)" : B.white }}>
              {sent ? "اكتب رسالة…" : typed}{!sent && Math.floor(t * 3) % 2 === 0 ? <span style={{ color: B.gold }}>|</span> : null}
            </span>
            <div style={{ width: 96, height: 96, borderRadius: "50%", background: B.gold, display: "flex", alignItems: "center", justifyContent: "center", scale: String(1 + 0.25 * Math.max(0, 1 - Math.abs(t - 36.55) / 0.15)) }}>
              <Icon name="send" size={52} color={B.ink} stroke={2.4} />
            </div>
          </div>
          {sent ? <div style={{ position: "absolute", right: 110, top: 1080 + (1 - bub) * 150, fontFamily: F.family, fontWeight: 900, fontSize: 70, color: B.ink, background: `linear-gradient(135deg, #ffe3a0, ${B.gold})`, borderRadius: "46px 46px 10px 46px", padding: "16px 50px", scale: String(bub), transformOrigin: "100% 100%", boxShadow: "0 16px 40px rgba(0,0,0,0.5)", direction: "rtl", opacity: 1 - lin(t, 38.9, 39.3) }}>إدارة ✓✓</div> : null}
          <Punch text="تحليل صفحتك" at={36.96} top={270} size={124} out={39.1} />
          <Punch text="مجاناً" at={38.58} top={430} size={230} gold out={39.1} />
          <Sparks at={38.58} x={540} y={570} n={24} dist={460} />
          <Pulse at={38.58} x={540} y={570} />
        </>
      ) : (
        <>
          <div style={{ position: "absolute", top: 520, left: 0, right: 0, textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 96, color: B.white, direction: "rtl", textShadow: SHADOW, scale: String(interpolate(e1, [0, 1], [1.8, 1])), opacity: Math.min(1, e1 * 2.5) }}>ابعتلي كلمة</div>
          <div style={{ position: "absolute", top: 660, left: 0, right: 0, textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 250, lineHeight: 1.25, color: B.gold, direction: "rtl", textShadow: `${SHADOW}, 0 0 60px rgba(216,165,40,0.5)`, scale: String(interpolate(e2, [0, 1], [2.4, 1])), opacity: Math.min(1, e2 * 2.5) }}>إدارة</div>
          <div style={{ position: "absolute", top: 1010, left: 0, right: 0, textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 58, color: "rgba(255,255,255,0.92)", direction: "rtl", textShadow: SHADOW, opacity: lin(t, CUT.end + 0.9, CUT.end + 1.3) }}>وتحليل صفحتك علينا مجاناً</div>
          <div style={{ position: "absolute", top: 1300, left: 0, right: 0, textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 54, color: B.white, direction: "ltr", letterSpacing: 2, textShadow: SHADOW, opacity: lin(t, CUT.end + 1.2, CUT.end + 1.6) }}>@salahhammal1</div>
          <div style={{ position: "absolute", top: 1400, left: 0, right: 0, textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 34, color: B.gold, direction: "ltr", letterSpacing: 14, opacity: lin(t, CUT.end + 1.4, CUT.end + 1.8) }}>NOVA LABS GROUP</div>
          <Sparks at={CUT.end + 0.5} x={540} y={820} n={26} dist={520} />
          <Pulse at={CUT.end + 0.5} x={540} y={820} />
        </>
      )}
    </>
  );
};

export const ReelAdFlood: React.FC = () => {
  const { fps } = useT();
  const s = (sec: number) => Math.round(sec * fps);
  const sfx = (name: string) => staticFile(`sfx/${name}.mp3`);
  const S = (name: string, at: number, vol: number) => <Sequence key={`${name}${at}`} from={Math.max(0, s(at))} name={`sfx ${name} ${at}`}><Audio src={sfx(name)} volume={vol * G} /></Sequence>;
  const G = 0.78; // headroom: the raw mix was clipping
  const cuts = [CUT.s3, CUT.s4, CUT.s5, CUT.s8, CUT.s9, CUT.s10];
  return (
    <AbsoluteFill style={{ backgroundColor: B.ink }}>
      <Shake hits={HITS}>
        <Span from={0} to={CUT.s3} name="1 Silent phone"><SceneFx from={0} to={CUT.s3} outFx="glitch"><Scene1 /></SceneFx></Span>
        <Span from={CUT.s3} to={CUT.s4} name="3 Sectors before"><SceneFx from={CUT.s3} to={CUT.s4} inFx="glitch" outFx="whipL"><Scene3 /></SceneFx></Span>
        <Span from={CUT.s4} to={CUT.s5} name="4 One per hour"><SceneFx from={CUT.s4} to={CUT.s5} inFx="whipL" outFx="zoom"><Scene4 /></SceneFx></Span>
        <Span from={CUT.s5} to={CUT.s7} name="5 Wake + flood"><SceneFx from={CUT.s5} to={CUT.s7} inFx="zoom" outFx="zoom"><Scene5 /></SceneFx></Span>
        <Span from={CUT.s7} to={CUT.s8} name="7 Explosion"><SceneFx from={CUT.s7} to={CUT.s8} inFx="zoom" outFx="whipR"><Scene7 /></SceneFx></Span>
        <Span from={CUT.s8} to={CUT.s9} name="8 What we do"><SceneFx from={CUT.s8} to={CUT.s9} inFx="whipR" outFx="whipL"><Scene8 /></SceneFx></Span>
        <Span from={CUT.s9} to={CUT.s10} name="9 Sectors after"><SceneFx from={CUT.s9} to={CUT.s10} inFx="whipL" outFx="zoom"><Scene9 /></SceneFx></Span>
        <Span from={CUT.s10} to={CUT.total} name="10 CTA + end"><SceneFx from={CUT.s10} to={CUT.total} inFx="zoom"><Scene10 /></SceneFx></Span>
      </Shake>

      {/* generated gold explosion burst (screen blend): the takeover, the two explosions, the end card */}
      <Clip src="burstfx" at={17.5} until={19.6} trim={0.7} zoom={[1.02, 1.02]} blend="screen" opacity={0.8} />
      <Clip src="burstfx" at={23.15} until={26.2} trim={0.75} zoom={[1.02, 1.1]} blend="screen" opacity={1} />
      <Clip src="burstfx" at={CUT.end - 0.25} until={CUT.total} trim={0.7} zoom={[1.02, 1.02]} blend="screen" opacity={0.7} />

      <Grade />
      <Captions words={words as Word[]} until={CUT.s10} top={1580} hide={[[0, 4.3], [7.15, 7.4], [15.35, 16.1], [19.1, 19.7], [24.1, 26.25], [33.0, 33.45]]} />
      {cuts.map((c) => <LightSweep key={c} at={c} dur={0.4} />)}
      <Flash at={3.68} />
      <Flash at={23.4} />
      <FilmLook />
      <Wordmark />
      <Progress end={CUT.total} />

      {/* ---------- audio ---------- */}
      <Audio src={staticFile("reel-ad-flood/voice.wav")} volume={G} />
      {/* quiet bed while the phone is silent, then the beat from the wake-up */}
      <Audio src={sfx("music-bed")} volume={(f) => interpolate(f / fps, [0, 2.1, 3.6, 3.9, 17.4, 18.2], [0.03, 0.012, 0.012, 0.05, 0.05, 0], clamp) * G} />
      <Sequence from={s(17.6)} name="beat"><Audio src={sfx("beat-bold")} volume={(f) => interpolate(f / fps + 17.6, [17.6, 18.2, 22.1, 23.9, 24.3, 26.6, CUT.s10, CUT.end, CUT.end + 0.4, CUT.total - 1, CUT.total], [0, 0.07, 0.075, 0.1, 0.17, 0.07, 0.07, 0.06, 0.12, 0.12, 0], clamp) * G} /></Sequence>
      <Sequence from={s(39.5)} name="bed out"><Audio src={sfx("music-bed")} volume={(f) => interpolate(f / fps, [0, 0.5, 2.6, 3.5], [0, 0.1, 0.1, 0], clamp) * G} /></Sequence>
      {/* hook: silence + clock, then the hit on «ساكت» */}
      {S("clock", 0.9, 0.3)}{S("clock", 2.2, 0.55)}{S("clock", 2.95, 0.6)}{S("bass-hit", 3.64, 0.7)}{S("impact", 3.68, 0.4)}{S("stamp", 3.9, 0.4)}{S("swipe", 6.3, 0.35)}{S("impact", 6.95, 0.35)}
      {/* sectors before */}
      {S("glitch", CUT.s3 - 0.1, 0.3)}{SECT.map(([n, a]) => S("whip", a - 0.08, 0.34))}{S("stamp", 10.9, 0.5)}{S("impact", 10.78, 0.4)}
      {/* one per hour */}
      {S("whip", CUT.s4 - 0.15, 0.45)}{[0, 1, 2, 3, 4, 5].map((i) => S("tick", 11.8 + i * 0.26, 0.3))}{S("notif", 12.3, 0.5)}{S("swipe", 13.6, 0.3)}
      {/* wake-up */}
      {S("whoosh", CUT.s5 - 0.22, 0.4)}{S("vibrate", 15.9, 0.4)}{S("notif", 16.0, 0.35)}{S("riser", 17.0, 0.18)}{S("bass-hit", 17.76, 0.38)}{S("ding", 18.0, 0.3)}
      {/* flood: every banner chimes, the phone buzzes harder */}
      {NOTES.map((n, i) => S(i % 2 ? "notif" : "pop", n.at, 0.17 + 0.008 * i))}{S("vibrate", 19.6, 0.28)}{S("vibrate", 20.9, 0.36)}{S("riser", 20.2, 0.2)}
      {/* explosions */}
      {S("explosion", 22.15, 0.2)}{S("boom", 22.2, 0.16)}{S("bass-hit", 23.38, 0.26)}{S("explosion", 23.95, 0.7)}{S("boom", 24.0, 0.28)}{S("cashing", 24.2, 0.32)}{S("explosion", 24.5, 0.5)}{S("cashing", 24.9, 0.35)}{[0, 1, 2, 3, 4, 5, 6].map((i) => S("ding", 24.1 + i * 0.28, 0.22))}
      {/* what we do */}
      {S("whip", CUT.s8 - 0.15, 0.5)}{S("stamp", 26.35, 0.4)}{S("pop", 27.54, 0.45)}{S("pop", 28.22, 0.45)}{S("bass-hit", 29.46, 0.4)}{S("ding", 29.5, 0.4)}
      {/* sectors after */}
      {S("whip", CUT.s9 - 0.15, 0.5)}{AFT.map(([n, a]) => S("whip", a - 0.06, 0.3))}{AFT.map(([n, a]) => S("ding", a + 0.1, 0.3))}{S("bass-hit", 32.73, 0.5)}{S("stamp", 32.95, 0.45)}
      {/* CTA + end */}
      {S("whoosh", CUT.s10 - 0.22, 0.45)}{S("vibrate", 33.5, 0.2)}{S("pop", 33.74, 0.25)}{S("bass-hit", 34.56, 0.35)}{S("swipe", 35.2, 0.3)}{[0, 1, 2, 3, 4].map((i) => S("tick", 35.7 + i * 0.1, 0.35))}{S("whip", 36.55, 0.45)}{S("notif", 36.6, 0.5)}{S("pop", 36.96, 0.25)}{S("bass-hit", 38.56, 0.45)}
      {S("whoosh", CUT.end - 0.2, 0.4)}{S("impact", CUT.end + 0.15, 0.35)}{S("bass-hit", CUT.end + 0.48, 0.6)}{S("ding", CUT.end + 1.2, 0.4)}
    </AbsoluteFill>
  );
};
