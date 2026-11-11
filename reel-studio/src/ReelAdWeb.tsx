// PAID AD #3 (11/11) — «انسى موقعك القديم»: web development — stores, dashboards + stock, restaurant menus,
// clinic bookings, real estate. Salah: same level as the «الموبايل الساكت» ad but more professional, stronger
// transitions/motion, precise expressive scenes, very strong hooks + explosions, may be long.
// Hook built from the trend research (pattern interrupt in the first 1.5 s + on-screen text + before/after reveal):
// the dull old site SHATTERS on «انساه».
// Own footage: Kling 3.0 Pro clips in public/reel-ad-web + start frames in public/elements/adweb.
// Proof scene = REAL recordings: the Milano restaurant site (Nova concept, public/reel-02/site-a.mp4) and
// novalabsgroup.art (public/reel-ad-web/site-nova.mp4, recorded with tools/recorder).
// UI panels are examples («مثال») — capabilities, not client results.
import React from "react";
import { AbsoluteFill, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Audio, Video } from "@remotion/media";
import { B, clamp } from "./brand";
import { Span, Word, useAbs, useT } from "./kit";
import { FilmLook, Flash, LightSweep } from "./cine";
import { Captions, Grade, Progress, SHADOW, Wordmark } from "./novapro";
import { FONTS } from "./novafonts";
import { BigNum, CheckBadge, Hit, Icon, Pulse, Punch, SceneFx, Shake, Sparks, easeOut, useSpr } from "./motion";
import words from "./reeladweb-words.json";

const CUT = { s2: 3.4, s3: 5.2, s4: 8.3, s5: 12.9, s6: 16.7, s7: 20.7, s8: 24.9, s9: 27.9, s10: 31.9, end: 34.8, total: 38.6 };
export const REELADWEB_SECONDS = CUT.total;
const F = FONTS.alexandria;
const U = FONTS.almarai;
const lin = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], clamp);
const HITS: Hit[] = [[1.51, 46], [3.4, 14], [5.2, 14], [6.43, 8], [8.3, 14], [10.9, 12], [12.9, 14], [15.87, 12], [16.7, 14], [19.05, 10], [20.7, 14], [24.9, 16], [26.43, 26], [30.17, 24], [34.17, 22]];
const RED = "#E0263A";
const INK = "rgba(16,20,28,";

/** Generated/recorded video shot; works inside a Span (inner Sequence re-bases the clip to `at`). */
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
        <Video src={staticFile(src.includes("/") ? src : `reel-ad-web/${src}.mp4`)} trimBefore={Math.round(trim * fps)} playbackRate={rate} muted
          style={{ width: "100%", height: "100%", objectFit: "cover", scale: String(interpolate(p, [0, 1], zoom)), transformOrigin: origin, filter: `${filter} ${blur ? `blur(${blur}px)` : ""}` }} />
      </Sequence>
      {dim ? <AbsoluteFill style={{ background: `${INK}${dim})` }} /> : null}
    </AbsoluteFill>
  );
};

const Scrim: React.FC<{ top?: number; bottom?: number }> = ({ top = 0.8, bottom = 0.6 }) => (
  <AbsoluteFill style={{ background: `linear-gradient(180deg, ${INK}${top}) 0%, ${INK}${top * 0.25}) 28%, ${INK}0) 44%, ${INK}0) 56%, ${INK}${bottom}) 100%)` }} />
);

/** Chapter tag: gold number slams in, a hairline draws, a letter-spaced label types on. */
const Tag: React.FC<{ n: string; label: string; at: number }> = ({ n, label, at }) => {
  const { t } = useAbs();
  const p = useSpr(at, 11, 0.5, 210);
  if (t < at) return null;
  const line = easeOut(lin(t, at + 0.08, at + 0.5));
  const chars = Math.round(lin(t, at + 0.12, at + 0.55) * label.length);
  return (
    <div style={{ position: "absolute", top: 232, left: 70, direction: "ltr", display: "flex", alignItems: "center", gap: 26 }}>
      <span style={{ fontFamily: F.family, fontWeight: 900, fontSize: 150, lineHeight: 1, color: B.gold, textShadow: `${SHADOW}, 0 0 44px rgba(216,165,40,0.55)`, scale: String(interpolate(p, [0, 1], [2.6, 1])), opacity: Math.min(1, p * 2.5), filter: `blur(${Math.max(0, 1 - p * 1.6) * 16}px)` }}>{n}</span>
      <div>
        <div style={{ height: 5, width: 300 * line, background: `linear-gradient(90deg, ${B.gold}, rgba(216,165,40,0))`, marginBottom: 14 }} />
        <span style={{ fontFamily: F.family, fontWeight: 900, fontSize: 60, letterSpacing: 9, color: B.white, textShadow: SHADOW }}>{label.slice(0, chars)}</span>
      </div>
    </div>
  );
};

/** Dark glass panel that springs up. */
const Panel: React.FC<{ at: number; top: number; height: number; children: React.ReactNode; out?: number }> = ({ at, top, height, children, out }) => {
  const { t } = useAbs();
  const p = useSpr(at, 13, 0.65, 150);
  if (t < at) return null;
  const o = out !== undefined ? 1 - lin(t, out, out + 0.2) : 1;
  return (
    <div style={{ position: "absolute", left: 80, top: top + (1 - p) * 420, width: 920, height, borderRadius: 44, background: "rgba(11,14,20,0.86)", boxShadow: "0 40px 90px rgba(0,0,0,0.7), 0 0 0 2px rgba(255,255,255,0.14), inset 0 1px 0 rgba(255,255,255,0.12)", opacity: Math.min(1, p * 2.2) * o, direction: "rtl", padding: "30px 40px", scale: String(0.94 + 0.06 * p) }}>
      <span style={{ position: "absolute", left: 34, top: 26, fontFamily: U.family, fontWeight: 800, fontSize: 22, color: "rgba(255,255,255,0.6)", border: "2px solid rgba(255,255,255,0.3)", borderRadius: 30, padding: "1px 14px" }}>مثال</span>
      {children}
    </div>
  );
};
const H: React.FC<{ children: React.ReactNode }> = ({ children }) => <div style={{ fontFamily: F.family, fontWeight: 900, fontSize: 42, color: B.white, marginBottom: 18 }}>{children}</div>;

/** Diagonal gold/ink slices that wipe across a cut. */
const SliceWipe: React.FC<{ at: number }> = ({ at }) => {
  const { t } = useAbs();
  if (t < at - 0.2 || t > at + 0.26) return null;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {[0, 1, 2, 3, 4].map((i) => {
        const p = lin(t, at - 0.2 + i * 0.03, at + 0.2 + i * 0.03);
        const x = interpolate(p, [0, 1], [-1500, 1500]);
        return <div key={i} style={{ position: "absolute", top: -200 + i * 480, left: -300, width: 1700, height: 500, background: i % 2 ? `linear-gradient(90deg, rgba(216,165,40,0), ${B.gold}, #ffe3a0)` : `linear-gradient(90deg, ${INK}0), ${B.ink}, #2a1012)`, translate: `${x}px 0px`, transform: "skewX(-18deg)", opacity: 0.94 }} />;
      })}
    </AbsoluteFill>
  );
};

// 1 HOOK (0–3.4): «موقعك القديم؟ انساه.» — the dull old site shatters
const Scene1: React.FC = () => (
  <>
    <Clip src="old" at={0} until={CUT.s2 + 0.15} zoom={[1.03, 1.14]} trim={HOOK_TRIM} rate={0.76} />
    <Scrim top={0.82} bottom={0.55} />
    <Punch text="موقعك القديم؟" at={-0.2} top={255} size={150} out={1.42} />
    <Punch text="انساه." at={1.51} top={285} size={300} gold out={3.25} />
    <Pulse at={1.51} x={540} y={1000} />
    <Sparks at={1.51} x={540} y={1000} n={30} dist={720} />
  </>
);
const HOOK_TRIM = 2.34; // the screen cracks at 3.4 s of the clip → lands on «انساه» (1.5 s) at 0.76× speed

// 2 REVEAL (3.4–5.2): «شوف شو منبني هلق!» — fly through a world of screens
const Scene2: React.FC = () => {
  const { t } = useAbs();
  const w = useSpr(3.6, 12, 0.5, 190);
  return (
    <>
      <Clip src="tunnel" at={CUT.s2} until={CUT.s3 + 0.1} zoom={[1.06, 1.22]} />
      <Scrim top={0.7} bottom={0.6} />
      <div style={{ position: "absolute", top: 262, left: 0, right: 0, textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 70, color: B.gold, letterSpacing: 16, direction: "ltr", textShadow: SHADOW, scale: String(interpolate(w, [0, 1], [1.9, 1])), opacity: Math.min(1, w * 2.5) * (1 - lin(t, 5.0, 5.2)) }}>NOVA LABS · WEB</div>
    </>
  );
};

// 3 STORE (5.2–8.3): «متجر أونلاين… بيبيع وإنت نايم» — orders arriving through the night
const ORDERS: [number, string][] = [[6.43, "02:14"], [6.9, "03:40"], [7.38, "05:05"]];
const Scene3: React.FC = () => {
  const { t, frame } = useAbs();
  const moon = useSpr(7.05, 11, 0.5, 190);
  return (
    <>
      <Clip src="store" at={CUT.s3} until={CUT.s4 + 0.1} zoom={[1.05, 1.14]} />
      <Scrim top={0.82} bottom={0.6} />
      <Tag n="01" label="STORE" at={5.37} />
      {ORDERS.map(([at, time], i) => {
        const p = easeOut(lin(t, at, at + 0.22));
        if (t < at) return null;
        return (
          <div key={time} style={{ position: "absolute", right: 70, top: 600 + i * 136, width: 620, height: 116, borderRadius: 32, background: "rgba(245,245,247,0.96)", boxShadow: "0 18px 40px rgba(0,0,0,0.55)", display: "flex", alignItems: "center", gap: 22, padding: "0 28px", direction: "rtl", translate: `${(1 - p) * 420}px 0px`, opacity: p }}>
            <div style={{ width: 72, height: 72, borderRadius: 20, background: `linear-gradient(135deg, #ffe3a0, ${B.gold})`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke={B.ink} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 4h2.5l2.2 10.5h10.6L20.5 7H7" /><circle cx="9.5" cy="19" r="1.6" /><circle cx="17" cy="19" r="1.6" /></svg>
            </div>
            <div style={{ flex: 1, fontFamily: F.family, fontWeight: 900, fontSize: 36, color: "#111318" }}>طلب جديد</div>
            <div style={{ fontFamily: F.family, fontWeight: 900, fontSize: 36, color: "#6b7078", direction: "ltr" }}>{time}</div>
          </div>
        );
      })}
      {t >= 7.05 ? (
        <div style={{ position: "absolute", left: 90, top: 640, scale: String(moon), opacity: Math.min(1, moon * 2) }}>
          <svg width="150" height="150" viewBox="0 0 24 24" fill="#ffe3a0" style={{ filter: "drop-shadow(0 0 26px rgba(255,227,160,0.8))" }}><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z" /></svg>
          <div style={{ position: "absolute", left: 150, top: -10 - (frame % 45) * 0.8, fontFamily: F.family, fontWeight: 900, fontSize: 54, color: "rgba(255,255,255,0.85)", direction: "ltr", opacity: 1 - (frame % 45) / 45 }}>z</div>
        </div>
      ) : null}
    </>
  );
};

// 4 DASHBOARD + STOCK (8.3–12.9): «لوحة تحكم… مبيعاتك ومخزونك قدامك، لحظة بلحظة»
const STOCK: [string, number][] = [["منتج ١", 0.86], ["منتج ٢", 0.58], ["منتج ٣", 0.12]];
const Scene4: React.FC = () => {
  const { t } = useAbs();
  const sales = Math.round(interpolate(easeOut(lin(t, 9.57, 10.5)), [0, 1], [0, 2480]));
  const orders = Math.round(interpolate(easeOut(lin(t, 9.57, 10.5)), [0, 1], [0, 37]));
  const low = lin(t, 10.85, 11.1);
  return (
    <>
      <Clip src="stock" at={CUT.s4} until={CUT.s5 + 0.1} zoom={[1.05, 1.15]} blur={interpolate(lin(t, 9.2, 9.6), [0, 1], [0, 4])} dim={interpolate(lin(t, 9.2, 9.6), [0, 1], [0, 0.25])} />
      <Scrim top={0.82} bottom={0.6} />
      <Tag n="02" label="DASHBOARD" at={8.51} />
      <Panel at={9.3} top={410} height={600}>
        <div style={{ display: "flex", gap: 20 }}>
          {[{ l: "مبيعات اليوم", v: `$${sales.toLocaleString("en-US")}` }, { l: "طلبات", v: String(orders) }].map((k) => (
            <div key={k.l} style={{ flex: 1, borderRadius: 26, background: "rgba(255,255,255,0.07)", padding: "18px 24px" }}>
              <div style={{ fontFamily: U.family, fontWeight: 800, fontSize: 30, color: "rgba(255,255,255,0.7)" }}>{k.l}</div>
              <div style={{ fontFamily: F.family, fontWeight: 900, fontSize: 72, color: B.gold, direction: "ltr", textAlign: "right", lineHeight: 1.2 }}>{k.v}</div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", margin: "22px 0 10px" }}>
          <span style={{ fontFamily: F.family, fontWeight: 900, fontSize: 36, color: B.white }}>المخزون</span>
          <span style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: U.family, fontWeight: 800, fontSize: 28, color: "#7CE38B", opacity: lin(t, 11.55, 11.7) }}>
            <span style={{ width: 16, height: 16, borderRadius: "50%", background: "#7CE38B", opacity: 0.4 + 0.6 * Math.round((t * 3) % 1) }} />مباشر
          </span>
        </div>
        {STOCK.map(([name, v], i) => {
          const g = easeOut(lin(t, 10.25 + i * 0.12, 10.75 + i * 0.12));
          const red = i === 2;
          return (
            <div key={name} style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 14 }}>
              <span style={{ width: 150, fontFamily: U.family, fontWeight: 800, fontSize: 32, color: "rgba(255,255,255,0.85)" }}>{name}</span>
              <div style={{ flex: 1, height: 34, borderRadius: 12, background: "rgba(255,255,255,0.07)", position: "relative" }}>
                <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: `${v * g * 100}%`, borderRadius: 12, background: red ? RED : B.gold, boxShadow: red ? `0 0 ${24 * low}px rgba(224,38,58,0.9)` : "none" }} />
              </div>
              <span style={{ width: 120, fontFamily: F.family, fontWeight: 900, fontSize: 28, color: RED, opacity: red ? low : 0, scale: String(red ? 1 + 0.3 * Math.max(0, 1 - Math.abs(t - 11.0) / 0.15) : 1) }}>ناقص!</span>
            </div>
          );
        })}
      </Panel>
    </>
  );
};

// 5 MENU (12.9–16.7): «منيو مطعم… بيفتح من الطاولة، وبيطلب لحاله»
const DISHES: [string, string][] = [["ستيك مشوي", "$18"], ["باستا بالكريمة", "$12"], ["تشيز كيك", "$7"]];
const Scene5: React.FC = () => {
  const { t } = useAbs();
  const press = Math.max(0, 1 - Math.abs(t - 15.42) / 0.14);
  const sent = useSpr(15.87, 11, 0.5, 200);
  return (
    <>
      <Clip src="menu" at={CUT.s5} until={CUT.s6 + 0.1} zoom={[1.05, 1.14]} />
      <Scrim top={0.82} bottom={0.6} />
      <Tag n="03" label="MENU" at={13.09} />
      <Panel at={14.05} top={410} height={500}>
        <H>المنيو</H>
        {DISHES.map(([name, price], i) => {
          const p = easeOut(lin(t, 14.2 + i * 0.12, 14.5 + i * 0.12));
          const on = i === 0 && t >= 15.37;
          return (
            <div key={name} style={{ display: "flex", alignItems: "center", gap: 18, height: 96, borderRadius: 24, background: on ? "rgba(216,165,40,0.18)" : "rgba(255,255,255,0.06)", boxShadow: on ? `inset 0 0 0 3px ${B.gold}` : "none", marginTop: 12, padding: "0 24px", opacity: p, translate: `${(1 - p) * 60}px 0px` }}>
              <span style={{ flex: 1, fontFamily: F.family, fontWeight: 900, fontSize: 38, color: B.white }}>{name}</span>
              <span style={{ fontFamily: F.family, fontWeight: 900, fontSize: 38, color: B.gold, direction: "ltr" }}>{price}</span>
              {i === 0 ? <span style={{ fontFamily: F.family, fontWeight: 900, fontSize: 30, color: B.ink, background: B.gold, borderRadius: 30, padding: "8px 26px", scale: String(1 - 0.14 * press) }}>اطلب</span> : null}
            </div>
          );
        })}
      </Panel>
      {t >= 15.87 ? (
        <div style={{ position: "absolute", left: 140, right: 140, top: 940, height: 110, borderRadius: 55, background: `linear-gradient(135deg, #ffe3a0, ${B.gold})`, boxShadow: "0 20px 50px rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", gap: 16, direction: "rtl", scale: String(sent), opacity: Math.min(1, sent * 2), fontFamily: F.family, fontWeight: 900, fontSize: 44, color: B.ink }}>وصل الطلب للمطبخ ✓</div>
      ) : null}
      <Sparks at={15.87} x={540} y={995} n={16} dist={340} />
    </>
  );
};

// 6 CLINIC BOOKINGS (16.7–20.7): «حجوزات عيادتك… أونلاين، بدون ولا اتصال»
const SLOTS = ["9:00", "10:00", "11:00", "12:00", "1:00", "2:00", "3:00", "4:00", "5:00"];
const ORDER = [4, 0, 7, 2, 5, 1, 8, 3];
const Scene6: React.FC = () => {
  const { t } = useAbs();
  const call = useSpr(19.05, 10, 0.5, 210);
  return (
    <>
      <Clip src="clinic" at={CUT.s6} until={CUT.s7 + 0.1} zoom={[1.05, 1.14]} blur={interpolate(lin(t, 17.4, 17.8), [0, 1], [0, 3])} dim={interpolate(lin(t, 17.4, 17.8), [0, 1], [0, 0.2])} />
      <Scrim top={0.82} bottom={0.6} />
      <Tag n="04" label="BOOKING" at={16.91} />
      <Panel at={17.5} top={410} height={530}>
        <H>احجز موعدك</H>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14, direction: "ltr" }}>
          {SLOTS.map((s, i) => {
            const k = ORDER.indexOf(i);
            const at = 17.95 + k * 0.14;
            const taken = k >= 0 && t >= at;
            const pop = taken ? 1 + 0.18 * Math.max(0, 1 - (t - at) / 0.18) : 1;
            return (
              <div key={s} style={{ height: 104, borderRadius: 24, background: taken ? `linear-gradient(135deg, #ffe3a0, ${B.gold})` : "rgba(255,255,255,0.07)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", scale: String(pop) }}>
                <span style={{ fontFamily: F.family, fontWeight: 900, fontSize: 36, color: taken ? B.ink : B.white }}>{s}</span>
                <span style={{ fontFamily: U.family, fontWeight: 800, fontSize: 22, color: taken ? "rgba(16,20,28,0.75)" : "rgba(255,255,255,0.45)", direction: "rtl" }}>{taken ? "محجوز ✓" : "متاح"}</span>
              </div>
            );
          })}
        </div>
      </Panel>
      {t >= 19.05 ? (
        <div style={{ position: "absolute", left: 820, top: 960, width: 170, height: 170, borderRadius: "50%", background: "rgba(11,14,20,0.88)", boxShadow: `0 0 0 5px ${RED}, 0 16px 40px rgba(0,0,0,0.6)`, display: "flex", alignItems: "center", justifyContent: "center", scale: String(call), opacity: Math.min(1, call * 2) }}>
          <svg width="96" height="96" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M5 4h3.5l1.6 4.2-2 1.4a12 12 0 0 0 6.3 6.3l1.4-2 4.2 1.6V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /><path d="M3 3l18 18" stroke={RED} strokeWidth="2.6" /></svg>
        </div>
      ) : null}
    </>
  );
};

// 7 REAL ESTATE (20.7–24.9): «وعقاراتك؟ الزبون بيتجوّل فيها وهو ببيته»
const Scene7: React.FC = () => {
  const { t } = useAbs();
  const ring = useSpr(22.55, 11, 0.5, 190);
  return (
    <>
      <Clip src="estate" at={CUT.s7} until={CUT.s8 + 0.1} zoom={[1.05, 1.14]} />
      <Scrim top={0.82} bottom={0.6} />
      <Tag n="05" label="REAL ESTATE" at={20.93} />
      {t >= 22.55 ? (
        <div style={{ position: "absolute", left: 540 - 130, top: 560, width: 260, height: 260, scale: String(ring), opacity: Math.min(1, ring * 2) }}>
          <svg viewBox="0 0 100 100" style={{ position: "absolute", inset: 0, rotate: `${(t - 22.55) * 150}deg` }}>
            <circle cx="50" cy="50" r="42" fill="rgba(11,14,20,0.82)" stroke={B.gold} strokeWidth="5" strokeDasharray="200 64" strokeLinecap="round" />
            <path d="M88 38 L93 52 L79 49 Z" fill={B.gold} />
          </svg>
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F.family, fontWeight: 900, fontSize: 86, color: B.white, direction: "ltr" }}>360°</div>
        </div>
      ) : null}
      {["٤ غرف", "مسبح", "حديقة"].map((c, i) => {
        const at = 23.1 + i * 0.16; const p = easeOut(lin(t, at, at + 0.22));
        return <div key={c} style={{ position: "absolute", top: 430, left: 150 + i * 270, width: 240, textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 40, color: B.ink, background: `linear-gradient(135deg, #ffe3a0, ${B.gold})`, borderRadius: 40, padding: "12px 0", direction: "rtl", scale: String(p), opacity: p }}>{c}</div>;
      })}
    </>
  );
};

// 8 PROOF (24.9–27.9): «وهاد مو تخيّل… هاد من شغلنا» — REAL sites playing inside two phones
const SitePhone: React.FC<{ src: string; at: number; x: number; rot: number; trim: number }> = ({ src, at, x, rot, trim }) => {
  const { t, frame, fps } = useAbs();
  const rel = useCurrentFrame();
  const p = useSpr(at, 12, 0.6, 150);
  if (t < at) return null;
  const W = 430, Hh = 880;
  return (
    <div style={{ position: "absolute", left: x - W / 2, top: 420 + (1 - p) * 1200, width: W, height: Hh, borderRadius: 58, background: "#05060A", rotate: `${rot * p}deg`, boxShadow: "0 44px 90px rgba(0,0,0,0.75), 0 0 0 3px rgba(255,255,255,0.16), 0 0 70px rgba(216,165,40,0.35)", opacity: Math.min(1, p * 2.5) }}>
      <div style={{ position: "absolute", inset: 10, borderRadius: 48, overflow: "hidden", background: "#000" }}>
        <Sequence from={Math.round(at * fps) - (frame - rel)} layout="none">
          <Video src={staticFile(src)} trimBefore={Math.round(trim * fps)} muted style={{ width: "100%", height: "100%" }} />
        </Sequence>
      </div>
    </div>
  );
};
const Scene8: React.FC = () => {
  const { t } = useAbs();
  const lab = useSpr(26.43, 11, 0.5, 200);
  return (
    <>
      <Clip src="tunnel" at={CUT.s8} until={CUT.s9 + 0.1} zoom={[1.2, 1.3]} trim={2.2} blur={12} dim={0.6} />
      <SitePhone src="reel-02/site-a.mp4" at={25.2} x={300} rot={-5} trim={1.2} />
      <SitePhone src="reel-ad-web/site-nova.mp4" at={25.42} x={780} rot={5} trim={0.3} />
      <div style={{ position: "absolute", top: 240, left: 0, right: 0, textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 64, color: B.gold, letterSpacing: 4, direction: "rtl", textShadow: SHADOW, scale: String(interpolate(lab, [0, 1], [2, 1])), opacity: Math.min(1, lab * 2.5) }}>✦ من تصميم NOVA LABS ✦</div>
      <CheckBadge at={26.6} x={540} y={1340} size={150} />
      <Sparks at={26.43} x={540} y={860} n={28} dist={560} />
      <Pulse at={26.43} x={540} y={860} />
      <div style={{ position: "absolute", top: 1440, left: 0, right: 0, textAlign: "center", fontFamily: U.family, fontWeight: 800, fontSize: 32, color: "rgba(255,255,255,0.7)", direction: "rtl", opacity: lin(t, 26.7, 27.0) }}>مواقع حقيقية · تسجيل مباشر</div>
    </>
  );
};

// 9 THE EMPLOYEE (27.9–31.9): «موقعك مو ديكور… موقعك أقوى موظف عندك» — the shop is closed, the site keeps working
const Scene9: React.FC = () => {
  const { t } = useAbs();
  return (
    <>
      <Clip src="night" at={CUT.s9} until={CUT.s10 + 0.1} zoom={[1.05, 1.16]} />
      <Scrim top={0.85} bottom={0.6} />
      <BigNum n="24/7" at={30.17} top={300} size={300} />
      <Pulse at={30.17} x={540} y={430} />
      <Sparks at={30.17} x={540} y={430} n={22} dist={460} />
      <div style={{ position: "absolute", top: 600, left: 0, right: 0, textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 52, color: B.white, direction: "rtl", textShadow: SHADOW, opacity: lin(t, 30.6, 30.9) }}>ما بينام · ما بياخد إجازة</div>
    </>
  );
};

// 10 CTA (31.9–34.8) + END (34.8–38.6): «بدّك ياه يشتغل؟ ابعتلي كلمة موقع!»
const Scene10: React.FC = () => {
  const { t } = useAbs();
  const end = lin(t, CUT.end - 0.1, CUT.end + 0.4);
  const bar = useSpr(32.9, 13, 0.6, 150);
  const WORD = "موقع";
  const typed = WORD.slice(0, Math.round(lin(t, 33.4, 33.85) * WORD.length));
  const sent = t >= 34.25;
  const bub = useSpr(34.25, 11, 0.5, 190);
  const e1 = useSpr(CUT.end + 0.15, 11, 0.55, 170), e2 = useSpr(CUT.end + 0.5, 10, 0.55, 190);
  return (
    <>
      <Clip src="hero" at={CUT.s10} until={CUT.total} zoom={[1.04, 1.12]} dim={0.1 + 0.58 * end} />
      <Scrim top={0.88} bottom={0.75} />
      {t < CUT.end ? (
        <>
          <Punch text="بدّك ياه" at={32.17} top={262} size={130} out={34.7} />
          <Punch text="يشتغل؟" at={32.63} top={410} size={230} gold out={34.7} />
          <div style={{ position: "absolute", left: 110, top: 1290 + (1 - bar) * 300, width: 860, height: 128, borderRadius: 64, background: "rgba(13,16,22,0.9)", boxShadow: `0 20px 50px rgba(0,0,0,0.6), 0 0 0 3px ${sent ? "rgba(255,255,255,0.18)" : B.gold}`, direction: "rtl", display: "flex", alignItems: "center", padding: "0 20px 0 46px", opacity: Math.min(1, bar * 2) }}>
            <span style={{ flex: 1, fontFamily: F.family, fontWeight: 900, fontSize: 62, color: sent ? "rgba(255,255,255,0.3)" : B.white }}>
              {sent ? "اكتب رسالة…" : typed}{!sent && Math.floor(t * 3) % 2 === 0 ? <span style={{ color: B.gold }}>|</span> : null}
            </span>
            <div style={{ width: 96, height: 96, borderRadius: "50%", background: B.gold, display: "flex", alignItems: "center", justifyContent: "center", scale: String(1 + 0.25 * Math.max(0, 1 - Math.abs(t - 34.25) / 0.15)) }}>
              <Icon name="send" size={52} color={B.ink} stroke={2.4} />
            </div>
          </div>
          {sent ? <div style={{ position: "absolute", right: 110, top: 1120 + (1 - bub) * 150, fontFamily: F.family, fontWeight: 900, fontSize: 70, color: B.ink, background: `linear-gradient(135deg, #ffe3a0, ${B.gold})`, borderRadius: "46px 46px 10px 46px", padding: "16px 50px", scale: String(bub), transformOrigin: "100% 100%", boxShadow: "0 16px 40px rgba(0,0,0,0.5)", direction: "rtl" }}>موقع ✓✓</div> : null}
        </>
      ) : (
        <>
          <div style={{ position: "absolute", top: 470, left: 0, right: 0, textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 96, color: B.white, direction: "rtl", textShadow: SHADOW, scale: String(interpolate(e1, [0, 1], [1.8, 1])), opacity: Math.min(1, e1 * 2.5) }}>ابعتلي كلمة</div>
          <div style={{ position: "absolute", top: 610, left: 0, right: 0, textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 260, lineHeight: 1.25, color: B.gold, direction: "rtl", textShadow: `${SHADOW}, 0 0 60px rgba(216,165,40,0.5)`, scale: String(interpolate(e2, [0, 1], [2.4, 1])), opacity: Math.min(1, e2 * 2.5) }}>موقع</div>
          <div style={{ position: "absolute", top: 970, left: 0, right: 0, textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 58, color: "rgba(255,255,255,0.92)", direction: "rtl", textShadow: SHADOW, opacity: lin(t, CUT.end + 0.9, CUT.end + 1.3) }}>ومنحكي عن مشروعك</div>
          <div style={{ position: "absolute", top: 1090, left: 0, right: 0, textAlign: "center", fontFamily: U.family, fontWeight: 800, fontSize: 38, color: "rgba(255,255,255,0.75)", direction: "rtl", opacity: lin(t, CUT.end + 1.1, CUT.end + 1.5) }}>مواقع · متاجر · لوحات تحكم · حجوزات · عقارات</div>
          <div style={{ position: "absolute", top: 1300, left: 0, right: 0, textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 54, color: B.white, direction: "ltr", letterSpacing: 2, textShadow: SHADOW, opacity: lin(t, CUT.end + 1.3, CUT.end + 1.7) }}>@salahhammal1</div>
          <div style={{ position: "absolute", top: 1400, left: 0, right: 0, textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 34, color: B.gold, direction: "ltr", letterSpacing: 14, opacity: lin(t, CUT.end + 1.5, CUT.end + 1.9) }}>NOVA LABS GROUP</div>
          <Sparks at={CUT.end + 0.5} x={540} y={790} n={26} dist={520} />
          <Pulse at={CUT.end + 0.5} x={540} y={790} />
        </>
      )}
    </>
  );
};

export const ReelAdWeb: React.FC = () => {
  const { fps } = useT();
  const s = (sec: number) => Math.round(sec * fps);
  const sfx = (name: string) => staticFile(`sfx/${name}.mp3`);
  const G = 0.78;
  const S = (name: string, at: number, vol: number) => <Sequence key={`${name}${at}`} from={Math.max(0, s(at))} name={`sfx ${name} ${at}`}><Audio src={sfx(name)} volume={vol * G} /></Sequence>;
  const chapters = [CUT.s3, CUT.s4, CUT.s5, CUT.s6, CUT.s7, CUT.s8];
  return (
    <AbsoluteFill style={{ backgroundColor: B.ink }}>
      <Shake hits={HITS}>
        <Span from={0} to={CUT.s2} name="1 Hook"><SceneFx from={0} to={CUT.s2} outFx="zoom"><Scene1 /></SceneFx></Span>
        <Span from={CUT.s2} to={CUT.s3} name="2 Reveal"><SceneFx from={CUT.s2} to={CUT.s3} inFx="zoom" outFx="zoom"><Scene2 /></SceneFx></Span>
        <Span from={CUT.s3} to={CUT.s4} name="3 Store"><SceneFx from={CUT.s3} to={CUT.s4} inFx="zoom" outFx="whipL"><Scene3 /></SceneFx></Span>
        <Span from={CUT.s4} to={CUT.s5} name="4 Dashboard"><SceneFx from={CUT.s4} to={CUT.s5} inFx="whipL" outFx="glitch"><Scene4 /></SceneFx></Span>
        <Span from={CUT.s5} to={CUT.s6} name="5 Menu"><SceneFx from={CUT.s5} to={CUT.s6} inFx="glitch" outFx="whipR"><Scene5 /></SceneFx></Span>
        <Span from={CUT.s6} to={CUT.s7} name="6 Booking"><SceneFx from={CUT.s6} to={CUT.s7} inFx="whipR" outFx="zoom"><Scene6 /></SceneFx></Span>
        <Span from={CUT.s7} to={CUT.s8} name="7 Real estate"><SceneFx from={CUT.s7} to={CUT.s8} inFx="zoom" outFx="glitch"><Scene7 /></SceneFx></Span>
        <Span from={CUT.s8} to={CUT.s9} name="8 Proof"><SceneFx from={CUT.s8} to={CUT.s9} inFx="glitch" outFx="whipL"><Scene8 /></SceneFx></Span>
        <Span from={CUT.s9} to={CUT.s10} name="9 Employee"><SceneFx from={CUT.s9} to={CUT.s10} inFx="whipL" outFx="zoom"><Scene9 /></SceneFx></Span>
        <Span from={CUT.s10} to={CUT.total} name="10 CTA + end"><SceneFx from={CUT.s10} to={CUT.total} inFx="zoom"><Scene10 /></SceneFx></Span>
      </Shake>

      {/* generated glass-shatter burst (screen blend): the hook, the proof beat and the end card */}
      <Clip src="shatter" at={1.3} until={3.5} trim={SHATTER_TRIM} zoom={[1.02, 1.12]} blend="screen" opacity={1} />
      <Clip src="shatter" at={26.2} until={27.9} trim={SHATTER_TRIM} zoom={[1.02, 1.02]} blend="screen" opacity={0.6} />
      <Clip src="shatter" at={CUT.end - 0.25} until={CUT.total} trim={SHATTER_TRIM} zoom={[1.02, 1.02]} blend="screen" opacity={0.6} />
      {chapters.map((c) => <SliceWipe key={c} at={c} />)}

      <Grade />
      <Captions words={words as Word[]} until={CUT.s10} top={1580} hide={[[0, 3.45], [4.85, 5.3], [7.95, 8.45], [12.6, 13.0], [16.35, 16.85], [20.3, 20.85], [24.35, 25.15], [27.35, 28.05], [31.45, 31.9]]} />
      {[CUT.s2, CUT.s9, CUT.s10].map((c) => <LightSweep key={c} at={c} dur={0.4} />)}
      <Flash at={1.51} />
      <FilmLook />
      <Wordmark />
      <Progress end={CUT.total} />

      {/* ---------- audio ---------- */}
      <Audio src={staticFile("reel-ad-web/voice.wav")} volume={G} />
      <Sequence from={s(3.3)} name="beat"><Audio src={sfx("beat-bold")} loop volume={(f) => interpolate(f / fps + 3.3, [3.3, 3.8, CUT.s8, CUT.s8 + 0.3, CUT.s10, CUT.end, CUT.end + 0.4, CUT.total - 1, CUT.total], [0, 0.15, 0.15, 0.11, 0.11, 0.11, 0.17, 0.17, 0], clamp) * G} /></Sequence>
      {/* hook: dull room tone → the shatter on «انساه» */}
      {S("clock", 0.15, 0.25)}{S("riser", 0.2, 0.2)}{S("glitch", 1.44, 0.22)}{S("bass-hit", 1.48, 0.28)}{S("explosion", 1.95, 0.85)}{S("boom", 2.0, 0.35)}
      {/* reveal */}
      {S("whoosh", CUT.s2 - 0.22, 0.45)}{S("riser", 3.5, 0.18)}{S("stamp", 3.6, 0.3)}
      {/* chapters: slice wipe + tag slam */}
      {chapters.map((c) => S("whip", c - 0.2, 0.42))}{[5.37, 8.51, 13.09, 16.91, 20.93].map((c) => S("stamp", c, 0.3))}
      {/* store */}
      {ORDERS.map(([at]) => S("notif", at, 0.3))}{S("cashing", 6.5, 0.22)}
      {/* dashboard */}
      {S("pop", 9.3, 0.25)}{[0, 1, 2, 3, 4].map((i) => S("tick", 9.6 + i * 0.17, 0.22))}{S("swipe", 10.25, 0.2)}{S("glitch", 10.9, 0.22)}{S("ding", 11.6, 0.25)}
      {/* menu */}
      {S("pop", 14.05, 0.25)}{S("tick", 15.42, 0.4)}{S("ding", 15.87, 0.4)}
      {/* booking */}
      {S("pop", 17.5, 0.25)}{ORDER.map((_, k) => S("pop", 17.95 + k * 0.14, 0.16))}{S("stamp", 19.05, 0.3)}
      {/* real estate */}
      {S("neon", 22.55, 0.25)}{[0, 1, 2].map((i) => S("pop", 23.1 + i * 0.16, 0.2))}
      {/* proof */}
      {S("card-flip", 25.2, 0.35)}{S("card-flip", 25.42, 0.35)}{S("bass-hit", 26.4, 0.35)}{S("ding", 26.6, 0.3)}
      {/* employee */}
      {S("whoosh", CUT.s9 - 0.22, 0.4)}{S("bass-hit", 30.15, 0.38)}{S("stamp", 30.17, 0.3)}
      {/* CTA + end */}
      {S("whoosh", CUT.s10 - 0.22, 0.45)}{S("pop", 32.17, 0.22)}{S("bass-hit", 32.61, 0.32)}{S("swipe", 32.9, 0.25)}{[0, 1, 2, 3].map((i) => S("tick", 33.4 + i * 0.11, 0.3))}{S("whip", 34.25, 0.4)}{S("notif", 34.3, 0.4)}
      {S("explosion", CUT.end - 0.15, 0.4)}{S("impact", CUT.end + 0.15, 0.35)}{S("bass-hit", CUT.end + 0.48, 0.6)}{S("ding", CUT.end + 1.2, 0.4)}
    </AbsoluteFill>
  );
};
const SHATTER_TRIM = 0.55;
