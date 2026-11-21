// «بتسأل شات جي بي تي عن مشروعك… وبتنفّذ فوراً؟» (19–20/11) — Salah's brief: open on the ChatGPT / Claude marks, show
// owners who ask AI randomly and take the answer as 100 % right, explain why (next-word prediction — keyboard analogy
// from @heap.dev, analytics/ref-heap-hallucination.md), an ILLUSTRATIVE restaurant example (labelled «مثال», not a
// real client), the lesson, then keyword «مشروعي» → free advice.
// v2 (Salah 20/11: «تصاميم العناصر ضعيفة»): every object is a photoreal cut-out he generated with ChatGPT
// (public/elements/aiask/, prompts in video/reel-ai-ask/element-prompts.md); the two tiles are generated BLANK and the
// exact marks (logo-gpt / logo-claude) are laid on top here. Chat text, keyboard, odds and prices stay code (crisp Arabic).
// Voice = «Nova - Salah 2» (audio/reel-ai-ask/final.wav). On-screen words never repeat the captions at that moment.
import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { B, clamp } from "./brand";
import { Span, Word, useAbs, useT } from "./kit";
import { FilmLook, Flash, LightSweep } from "./cine";
import { Captions, EndCard, Grade, Progress, SHADOW, Wordmark } from "./novapro";
import { FONTS } from "./novafonts";
import { GlitchBars, Hit, Icon, Pulse, Punch, SceneFx, Shake, Sparks, easeOut, useSpr } from "./motion";
import { Step } from "./ReelToolAdLib";
import { Bubble, Typing } from "./ReelBot";
import words from "./reelask-words.json";

const CUT = { s2: 4.4, s3: 8.6, s4: 13.75, s5: 18.4, s6: 23.45, s7: 25.65, capEnd: 28.25, card: 32.3, end: 34.5 };
export const REELASK_SECONDS = CUT.end;
const F = FONTS.alexandria;
const RED = "#E0263A";
const lin = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], clamp);
const HITS: Hit[] = [[0.42, 18], [1.4, 26], [3.8, 22], [12.24, 12], [19.46, 22], [28.74, 26]];
const font = (size: number, color: string = B.white, extra: React.CSSProperties = {}): React.CSSProperties => ({ fontFamily: F.family, fontWeight: 900, fontSize: size, color, ...extra });

// ---------------- photoreal elements ----------------
const AR: Record<string, number> = {
  "tile-gpt": 1080 / 999, "tile-claude": 1081 / 1006, phone: 1211 / 622, dice: 1109 / 1062, restaurant: 1152 / 1224,
  "price-tag": 1239 / 664, "robot-neutral": 1254 / 651, "robot-confused": 1252 / 838, "robot-confident": 1249 / 690,
  calculator: 1221 / 1208, figurines: 1177 / 1195, "cash-falling": 1254 / 1066, target: 1218 / 1129, "paper-plane": 945 / 1218,
};
const el = (n: string) => staticFile(`elements/aiask/${n}.png`);

/** Cut-out element centred on (x, y): springs in at `at`, floats, soft gold glow under it, real drop shadow.
 * `p` overrides the pop (for parent-driven moves). Children are laid over the image box (same rotation). */
const Prop: React.FC<{ n: string; at: number; x: number; y: number; w: number; rot?: number; out?: number; float?: number; glow?: number; filter?: string; children?: React.ReactNode }> = ({ n, at, x, y, w, rot = 0, out, float = 8, glow = 0.4, filter = "", children }) => {
  const { t } = useAbs();
  const p = useSpr(at, 10, 0.55, 170);
  if (t < at || (out !== undefined && t > out + 0.3)) return null;
  const o = out !== undefined ? 1 - lin(t, out, out + 0.3) : 1;
  const h = w * (AR[n] ?? 1);
  const fl = Math.sin((t - at) * 2.1) * float;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2 + fl, width: w, height: h, opacity: o * Math.min(1, p * 2), scale: String(p), rotate: `${(1 - p) * -18 + rot}deg` }}>
      {glow ? <div style={{ position: "absolute", left: w * 0.08, top: h * 0.62, width: w * 0.84, height: h * 0.42, borderRadius: "50%", background: `radial-gradient(ellipse, rgba(216,165,40,${glow}), transparent 70%)`, filter: "blur(24px)" }} /> : null}
      <Img src={el(n)} style={{ position: "absolute", inset: 0, width: w, height: h, filter: `drop-shadow(0 30px 34px rgba(0,0,0,0.65)) ${filter}` }} />
      {children}
    </div>
  );
};

/** Full-bleed generated studio backdrop with a slow push-in; `dark` lays ink on top. */
const Bg: React.FC<{ dark?: number }> = ({ dark = 0 }) => {
  const { t } = useAbs();
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: B.ink }}>
      <Img src={staticFile("elements/aiask/backdrop.jpg")} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", scale: String(1.04 + t * 0.003), transformOrigin: "30% 20%" }} />
      <div style={{ position: "absolute", left: 540 - 520 + Math.sin(t * 0.5) * 60, top: 640 + Math.cos(t * 0.4) * 50, width: 1040, height: 1040, borderRadius: "50%", background: "radial-gradient(circle, rgba(216,165,40,0.12), rgba(216,165,40,0) 62%)" }} />
      {dark ? <AbsoluteFill style={{ background: `rgba(16,20,28,${dark})` }} /> : null}
    </AbsoluteFill>
  );
};

/** Head of the generated robot, cropped into a round avatar. */
const Avatar: React.FC<{ size: number }> = ({ size }) => (
  <div style={{ width: size, height: size, borderRadius: "50%", overflow: "hidden", flexShrink: 0, background: "radial-gradient(circle at 50% 40%, rgba(216,165,40,0.35), rgba(255,255,255,0.06))", border: "2px solid rgba(216,165,40,0.55)", position: "relative" }}>
    <Img src={el("robot-neutral")} style={{ position: "absolute", width: size * 0.98, left: size * 0.01, top: size * 0.06 }} />
  </div>
);

/** Generated phone with a live code screen inside it (screen box measured on phone.png). */
const Phone: React.FC<{ x: number; y: number; w: number; a: number; name: string; status: string; children: React.ReactNode }> = ({ x, y, w, a, name, status, children }) => {
  const h = w * AR.phone;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2 + (1 - a) * 900, width: w, height: h, opacity: Math.min(1, a * 3), rotate: `${(1 - a) * 6}deg` }}>
      <Img src={el("phone")} style={{ position: "absolute", inset: 0, width: w, height: h, filter: "drop-shadow(0 50px 60px rgba(0,0,0,0.75))" }} />
      <div style={{ position: "absolute", left: w * 0.066, right: w * 0.06, top: h * 0.028, bottom: h * 0.028, borderRadius: w * 0.085, overflow: "hidden", background: "linear-gradient(180deg, #17141a, #0b0d12)" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 150, paddingTop: 22, boxSizing: "border-box", background: "rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", gap: 20, padding: "22px 28px 0", direction: "rtl" }}>
          <Avatar size={78} />
          <div>
            <div style={font(36)}>{name}</div>
            <div style={{ ...font(24, "#7fd68a"), marginTop: 4 }}>{status}</div>
          </div>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 150, bottom: 0 }}>{children}</div>
        <AbsoluteFill style={{ background: "linear-gradient(140deg, rgba(255,255,255,0.10), rgba(255,255,255,0) 30%)", pointerEvents: "none" }} />
      </div>
    </div>
  );
};

const Glitch: React.FC<{ at: number; dur?: number }> = ({ at, dur = 0.22 }) => {
  const { t, frame } = useAbs();
  return t >= at && t < at + dur ? <GlitchBars seed={frame} /> : null;
};
const Tiny: React.FC<{ text: string; top: number; at: number; until?: number }> = ({ text, top, at, until = 99 }) => {
  const { t } = useAbs();
  if (t > until) return null;
  return <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", ...font(30, "rgba(255,255,255,0.62)"), direction: "rtl", opacity: lin(t, at, at + 0.3), textShadow: SHADOW }}>{text}</div>;
};
const QMark: React.FC<{ at: number; x: number; y: number; size?: number }> = ({ at, x, y, size = 150 }) => {
  const { t } = useAbs();
  const p = useSpr(at, 10, 0.5, 220);
  if (t < at) return null;
  return <div style={{ position: "absolute", left: x - size / 2, top: y - size / 2, width: size, textAlign: "center", ...font(size, B.gold), textShadow: `${SHADOW}, 0 0 30px rgba(216,165,40,0.7)`, scale: String(p), opacity: Math.min(1, p * 2), rotate: `${Math.sin((t - at) * 4) * 8}deg` }}>؟</div>;
};

// ---------------- the two app tiles (blank generated tile + exact mark) ----------------
const Tile: React.FC<{ kind: "gpt" | "claude"; x: number; y: number; w: number; o: number; glow: number; spin?: number }> = ({ kind, x, y, w, o, glow, spin = 0 }) => {
  const n = kind === "gpt" ? "tile-gpt" : "tile-claude";
  const h = w * AR[n];
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h + 90, opacity: o }}>
      <div style={{ position: "absolute", left: -w * 0.1, top: -h * 0.1, width: w * 1.2, height: h * 1.2, borderRadius: "40%", background: `radial-gradient(circle, rgba(255,220,150,${0.5 * glow}), transparent 65%)` }} />
      <Img src={el(n)} style={{ position: "absolute", left: 0, top: 0, width: w, height: h, filter: "drop-shadow(0 40px 50px rgba(0,0,0,0.7))" }} />
      <div style={{ position: "absolute", left: w * 0.47 - w * 0.27, top: h * 0.5 - w * 0.27, width: w * 0.54, height: w * 0.54, transform: "skewY(-6deg)" }}>
        <Img src={el(kind === "gpt" ? "logo-gpt" : "logo-claude")} style={{ width: "100%", height: "100%", objectFit: "contain", rotate: `${spin}deg`, filter: kind === "gpt" ? "drop-shadow(0 4px 6px rgba(0,60,40,0.45))" : "drop-shadow(0 3px 5px rgba(120,50,20,0.35))" }} />
      </div>
      <div style={{ position: "absolute", top: h + 14, left: -60, right: -60, textAlign: "center", ...font(w * 0.13, "rgba(255,255,255,0.92)"), direction: "ltr", textShadow: SHADOW }}>{kind === "gpt" ? "ChatGPT" : "Claude"}</div>
    </div>
  );
};

// 1 HOOK (0–4.4) «بتسأل شات جي بي تي أو كلود عن مشروعك… وبتنفّذ الجواب فوراً؟»
const Scene1: React.FC = () => {
  const { t } = useAbs();
  const g = useSpr(-0.35, 11, 0.55, 170);
  const c = useSpr(1.4, 10, 0.5, 210);
  const up = easeOut(lin(t, 1.86, 2.35));
  const ph = useSpr(1.95, 13, 0.7, 150);
  const hitG = Math.max(0, 1 - Math.abs(t - 0.6) / 0.4);
  const hitC = Math.max(0, 1 - Math.abs(t - 1.55) / 0.4);
  const W0 = 420;
  return (
    <>
      <Bg />
      <Tile kind="gpt" x={interpolate(up, [0, 1], [interpolate(c, [0, 1], [540, 320]), 400])} y={interpolate(up, [0, 1], [800, 330])} w={W0 * interpolate(up, [0, 1], [1, 0.46]) * interpolate(g, [0, 1], [0.6, 1])} o={Math.min(1, g * 2.5)} glow={hitG} />
      {t >= 1.4 ? <Tile kind="claude" x={interpolate(up, [0, 1], [760, 680])} y={interpolate(up, [0, 1], [800, 330])} w={W0 * interpolate(up, [0, 1], [1, 0.46]) * interpolate(c, [0, 1], [1.9, 1])} o={Math.min(1, c * 3)} glow={hitC} spin={(t - 1.4) * 10} /> : null}
      {t >= 1.95 ? (
        <Phone x={540} y={1160} w={600} a={ph} name="مشروعي" status="سؤال سريع">
          <Bubble at={2.0} side="r" top={40}>شو سعر منتجي الجديد؟</Bubble>
          <Typing from={2.35} to={2.75} top={190} />
          <Bubble at={2.75} side="l" top={190}>خلّيه <span style={{ color: B.gold, direction: "ltr", display: "inline-block" }}>9.99$</span></Bubble>
          {t >= 3.8 ? (
            <div style={{ position: "absolute", left: 34, top: 340, height: 96, padding: "0 40px", borderRadius: 48, background: B.gold, display: "flex", alignItems: "center", gap: 16, ...font(40, B.ink), direction: "rtl", scale: String(1 + 0.2 * Math.sin(Math.min(1, lin(t, 3.8, 4.0)) * Math.PI)), boxShadow: "0 0 40px rgba(216,165,40,0.7)" }}>
              <Icon name="check" size={42} color={B.ink} stroke={3} />تم التطبيق
            </div>
          ) : null}
        </Phone>
      ) : null}
      <Punch text="100%؟" at={3.8} top={1300} size={160} gold />
      <Sparks at={1.4} x={760} y={800} n={18} dist={360} />
    </>
  );
};

// 2 (4.4–8.6) «افتح كيبورد موبايلك واكتب صباح… شو اقترحلك؟ الخير»
const ROWS = [
  ["ض", "ص", "ث", "ق", "ف", "غ", "ع", "ه", "خ", "ح", "ج"],
  ["ش", "س", "ي", "ب", "ل", "ا", "ت", "ن", "م", "ك", "ط"],
  ["ئ", "ء", "ؤ", "ر", "لا", "ى", "ة", "و", "ز", "ظ", "د"],
];
const TYPE: [string, number][] = [["ص", 5.95], ["ب", 6.15], ["ا", 6.35], ["ح", 6.55]];
const PICK = 7.88;
const Scene2: React.FC = () => {
  const { t } = useAbs();
  const kb = useSpr(4.45, 12, 0.6, 150);
  const typed = TYPE.filter(([, at]) => t >= at).map(([k]) => k).join("");
  const sugg = lin(t, 6.65, 6.9);
  const pick = useSpr(PICK, 10, 0.5, 220);
  const fly = easeOut(lin(t, PICK + 0.12, PICK + 0.45));
  const done = t >= PICK + 0.45;
  const caret = Math.sin(t * 10) > 0;
  const KW = 82, KH = 112, GAP = 9;
  return (
    <>
      <Bg dark={0.15} />
      <Step n="01" title="جرّبها" at={4.55} />
      <div style={{ position: "absolute", left: 90, right: 90, top: 470, height: 150, borderRadius: 75, background: "rgba(255,255,255,0.1)", border: "2px solid rgba(255,255,255,0.22)", boxShadow: "0 24px 50px rgba(0,0,0,0.45)", display: "flex", alignItems: "center", padding: "0 54px", direction: "rtl", opacity: Math.min(1, kb * 2.5), backdropFilter: "blur(6px)" }}>
        <span style={font(76)}>{typed}</span>
        {done ? <span style={{ ...font(76, B.gold), marginRight: 22 }}>الخير</span> : null}
        <span style={{ width: 5, height: 80, background: B.gold, marginRight: 10, opacity: caret ? 1 : 0 }} />
      </div>
      <div style={{ position: "absolute", left: 30, right: 30, top: 760, height: 690, borderRadius: 44, background: "linear-gradient(180deg, #2a2a31, #1b1b21)", boxShadow: "0 40px 90px rgba(0,0,0,0.6)", translate: `0px ${(1 - kb) * 500}px`, opacity: Math.min(1, kb * 2) }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 140, display: "flex", direction: "rtl", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          {["النور", "الخير", "يا"].map((s, i) => {
            const hero = i === 1;
            const g = hero && t >= PICK ? pick : 0;
            return (
              <div key={s} style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", borderLeft: i < 2 ? "2px solid rgba(255,255,255,0.08)" : "none", opacity: sugg }}>
                <span style={{
                  ...font(hero ? 62 : 52, hero && t >= PICK ? B.gold : "rgba(255,255,255,0.75)"),
                  scale: String(1 + 0.35 * g * (1 - fly)), translate: hero ? `0px ${-fly * 560}px` : undefined, opacity: hero ? 1 - fly * 0.9 : 1,
                  textShadow: hero && t >= PICK ? "0 0 30px rgba(216,165,40,0.9)" : "none",
                }}>{s}</span>
              </div>
            );
          })}
        </div>
        {ROWS.map((row, ri) => (
          <div key={ri} style={{ position: "absolute", left: 0, right: 0, top: 170 + ri * (KH + 22), display: "flex", justifyContent: "center", gap: GAP, direction: "rtl" }}>
            {row.map((k) => {
              const hit = TYPE.find(([c]) => c === k);
              const on = hit ? lin(t, hit[1], hit[1] + 0.05) * (1 - lin(t, hit[1] + 0.16, hit[1] + 0.3)) : 0;
              return <div key={k} style={{ width: KW, height: KH, borderRadius: 16, background: on ? B.gold : "#4a4a52", boxShadow: "0 4px 0 rgba(0,0,0,0.35)", display: "flex", alignItems: "center", justifyContent: "center", ...font(46, on ? B.ink : "#fff"), scale: String(1 + on * 0.35), translate: `0px ${-on * 40}px`, zIndex: on ? 2 : 1 }}>{k}</div>;
            })}
          </div>
        ))}
        <div style={{ position: "absolute", left: 180, right: 180, top: 170 + 3 * (KH + 22), height: KH, borderRadius: 16, background: "#4a4a52", boxShadow: "0 4px 0 rgba(0,0,0,0.35)" }} />
      </div>
      <Pulse at={PICK} x={540} y={830} />
      <Sparks at={PICK} x={540} y={830} n={18} dist={300} />
    </>
  );
};

// 3 (8.6–13.75) «الذكاء الاصطناعي هيك… بيختار الكلمة المتوقّعة، مو دايماً الجواب الصح» — dice + likelihood bars, then a business question
const PB = 12.2;
const Scene3: React.FC = () => {
  const { t } = useAbs();
  const a = useSpr(8.65, 12, 0.6, 150);
  const A = { q: "صباح …", rows: [["الخير", 82], ["النور", 11], ["الفل", 4]] as [string, number][] };
  const Bq = { q: "مبيعاتي قليلة… شو أعمل؟", rows: [["نزّل الأسعار", 58], ["اعمل عرض", 25], ["غيّر المنيو", 12]] as [string, number][] };
  const phaseB = t >= PB + 0.2;
  const set = phaseB ? Bq : A;
  const grow = phaseB ? easeOut(lin(t, PB + 0.2, PB + 0.6)) : easeOut(lin(t, 8.8, 9.5)) * (1 - lin(t, PB, PB + 0.2));
  const picked = phaseB || t >= 10.54;
  const W = 900;
  const roll = easeOut(lin(t, PB, PB + 0.5));
  return (
    <>
      <Bg dark={0.2} />
      <Step n="02" title="شو بيصير جوّاته" at={8.75} />
      <div style={{ position: "absolute", left: (1080 - W) / 2, top: 470, width: W, height: 720, borderRadius: 44, background: "rgba(20,18,24,0.86)", border: "2px solid rgba(255,255,255,0.14)", boxShadow: "0 40px 90px rgba(0,0,0,0.6)", opacity: Math.min(1, a * 2.5), scale: String(interpolate(a, [0, 1], [0.85, 1])), backdropFilter: "blur(8px)" }}>
        <div style={{ position: "absolute", top: 46, left: 50, right: 50, display: "flex", alignItems: "center", gap: 24, direction: "rtl" }}>
          <Avatar size={96} />
          <div style={{ ...font(phaseB ? 44 : 60), opacity: phaseB ? lin(t, PB + 0.2, PB + 0.4) : 1 }}>{set.q}</div>
        </div>
        <div style={{ position: "absolute", top: 170, left: 50, right: 50, height: 2, background: "rgba(255,255,255,0.1)" }} />
        {set.rows.map(([label, v0], i) => {
          const v = Math.max(0, v0 * grow);
          const hot = i === 0 && picked;
          return (
            <div key={`${phaseB}${i}`} style={{ position: "absolute", top: 210 + i * 165, left: 50, right: 50, height: 130, direction: "rtl" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <span style={font(50, hot ? B.gold : "rgba(255,255,255,0.85)")}>{label}</span>
                <span style={{ ...font(50, hot ? B.gold : "rgba(255,255,255,0.6)"), direction: "ltr" }}>{Math.round(v)}%</span>
              </div>
              <div style={{ marginTop: 14, height: 34, borderRadius: 17, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}>
                <div style={{ width: `${v}%`, height: "100%", borderRadius: 17, background: hot ? `linear-gradient(270deg, ${B.gold}, #f3d27a)` : "rgba(255,255,255,0.35)", boxShadow: hot ? "0 0 30px rgba(216,165,40,0.7)" : "none" }} />
              </div>
            </div>
          );
        })}
      </div>
      {/* the dice = «it picks the likely word»; they roll again on the business question */}
      <Prop n="dice" at={8.7} x={140} y={360} w={220} rot={-12 + roll * 200} float={10} glow={0.3} />
      {phaseB ? <QMark at={PB + 0.5} x={950} y={380} size={140} /> : null}
      <Glitch at={PB} dur={0.2} />
      <Tiny text="مثال مبسّط" top={1222} at={8.9} />
    </>
  );
};

// 4 (13.75–18.4) «صاحب مطعم سأله: كيف بزيد مبيعاتي؟… قلّه: نزّل أسعارك»
const Scene4: React.FC = () => {
  const { t } = useAbs();
  const mv = easeOut(lin(t, 14.95, 15.4));
  const ph = useSpr(15.05, 13, 0.7, 150);
  return (
    <>
      <Bg dark={0.08} />
      <Step n="03" title="مثال" at={13.85} />
      {t >= 15.0 ? (
        <Phone x={600} y={1230} w={600} a={ph} name="المساعد الذكي" status="متصل الآن">
          <Bubble at={15.3} side="r" top={40} width={460}>المبيعات نازلة هالشهر… شو الحل؟</Bubble>
          <Typing from={15.9} to={16.68} top={250} />
          <Bubble at={16.68} side="l" top={250} width={470}>بسيطة! خفّض الأسعار <span style={{ color: B.gold, direction: "ltr", display: "inline-block" }}>20%</span> والزباين رح يرجعوا</Bubble>
        </Phone>
      ) : null}
      {/* the restaurant arrives big, then steps aside to the corner as the chat starts */}
      <Prop n="restaurant" at={13.8} x={interpolate(mv, [0, 1], [540, 200])} y={interpolate(mv, [0, 1], [860, 430])} w={interpolate(mv, [0, 1], [820, 340])} glow={0.5} />
      <div style={{ position: "absolute", left: interpolate(mv, [0, 1], [340, 30]), width: interpolate(mv, [0, 1], [400, 340]), top: interpolate(mv, [0, 1], [1270, 590]), textAlign: "center", ...font(interpolate(mv, [0, 1], [58, 34])), textShadow: SHADOW, opacity: lin(t, 14.2, 14.45) }}>مطعم مثال</div>
    </>
  );
};

// 5 (18.4–23.45) «نزّلها… وخسر، لأنو الذكاء ما بيعرف تكاليفه ولا زباينه»
const Scene5: React.FC = () => {
  const { t } = useAbs();
  const cut = easeOut(lin(t, 18.62, 19.0));
  const profit = Math.round(interpolate(easeOut(lin(t, 19.46, 20.1)), [0, 1], [1200, -350]));
  const partOut = lin(t, 20.1, 20.35);
  const drop = easeOut(lin(t, 19.44, 20.3));
  return (
    <>
      <Bg dark={0.1} />
      <Step n="03" title="مثال" at={18.4} />
      {/* the price tag gets re-written, the money falls */}
      {t < 20.4 ? (
        <div style={{ opacity: 1 - partOut }}>
          <Prop n="price-tag" at={18.42} x={330} y={700} w={330} rot={-8} glow={0.3}>
            <div style={{ position: "absolute", left: 0, right: 0, top: 330 * AR["price-tag"] * 0.42, display: "flex", flexDirection: "column", alignItems: "center", direction: "ltr" }}>
              <div style={{ position: "relative", ...font(100, cut ? "rgba(58,36,20,0.42)" : "#3a2414") }}>
                45$
                <div style={{ position: "absolute", left: -10, top: "52%", width: `${cut * 120}%`, height: 11, background: RED, borderRadius: 6, rotate: "-6deg" }} />
              </div>
              {t >= 18.8 ? <div style={{ ...font(116, B.maroon), opacity: lin(t, 18.8, 19.0), scale: String(interpolate(lin(t, 18.8, 19.0), [0, 1], [1.4, 1])) }}>36$</div> : null}
            </div>
          </Prop>
          <Prop n="cash-falling" at={19.4} x={790} y={640 + drop * 60} w={420} glow={0} filter="saturate(0.9)" />
          <div style={{ position: "absolute", top: 1100, left: 0, right: 0, textAlign: "center", direction: "ltr", ...font(150, profit < 0 ? RED : "#7fd68a", { textShadow: `${SHADOW}, 0 0 40px ${profit < 0 ? "rgba(224,38,58,0.5)" : "rgba(127,214,138,0.4)"}` }), opacity: lin(t, 19.3, 19.5) }}>
            {profit < 0 ? `-$${-profit}` : `+$${profit}`}
          </div>
          <svg width={700} height={160} style={{ position: "absolute", left: 190, top: 1300, opacity: lin(t, 19.4, 19.6), overflow: "visible" }}>
            <path d="M0 30 C 140 22, 220 46, 300 54 S 480 110, 700 150" fill="none" stroke={RED} strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - drop} style={{ filter: "drop-shadow(0 0 12px rgba(224,38,58,0.6))" }} />
          </svg>
        </div>
      ) : null}
      <Glitch at={19.44} />
      {/* the robot doesn't know the costs or the customers */}
      <Prop n="robot-confused" at={20.15} x={540} y={760} w={480} glow={0.45} float={6} />
      <Prop n="calculator" at={21.66} x={215} y={1180} w={300} rot={-6} glow={0.35} />
      <QMark at={21.8} x={300} y={1010} size={130} />
      <Prop n="figurines" at={22.8} x={865} y={1180} w={300} rot={5} glow={0.35} />
      <QMark at={22.94} x={950} y={1010} size={130} />
      <Tiny text="مثال توضيحي · مو قصة زبون" top={1470} at={18.6} />
    </>
  );
};

// 6 (23.45–25.65) «سؤال عام… بيجيب جواب عام» — a blurry question goes in, the robot answers just as blurry, with confidence
const Scene6: React.FC = () => {
  const { t } = useAbs();
  const inn = useSpr(23.5, 12, 0.6, 160);
  const outC = useSpr(24.52, 12, 0.6, 160);
  const card = (x: number, p: number, rows: number[]) => (
    <div style={{ position: "absolute", left: x, top: 620, width: 300, height: 300, borderRadius: 40, background: "rgba(255,255,255,0.1)", border: "2px solid rgba(255,255,255,0.2)", padding: 38, boxSizing: "border-box", filter: "blur(5px)", opacity: Math.min(1, p * 2.5), scale: String(interpolate(p, [0, 1], [0.6, 1])) }}>
      {rows.map((w, i) => <div key={i} style={{ width: `${w}%`, height: 24, borderRadius: 12, background: "rgba(255,255,255,0.45)", marginBottom: 28 }} />)}
    </div>
  );
  return (
    <>
      <Bg dark={0.18} />
      {card(740, inn, [90, 60, 75])}
      <Prop n="robot-confident" at={23.5} x={540} y={800} w={380} glow={0.5} float={5} />
      {t >= 24.52 ? card(40, outC, [70, 95, 50]) : null}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1200, textAlign: "center", ...font(120, B.gold), opacity: lin(t, 25.3, 25.45), textShadow: SHADOW, direction: "ltr" }}>= ؟</div>
    </>
  );
};

// 7 CTA (25.65–34.5) «بدّك تعرف كيف تسأله صح عن مشروعك؟ اكتب مشروعي بالتعليقات… وببعتلك نصايح مجاناً!»
const CHIPS = ["نوع شغلك", "تكاليفك", "زباينك", "هدفك"];
const KEY = "مشروعي";
const Scene7: React.FC = () => {
  const { t } = useAbs();
  const a = useSpr(25.7, 12, 0.6, 150);
  const partOut = lin(t, CUT.capEnd - 0.2, CUT.capEnd + 0.05);
  const bar = useSpr(29.05, 12, 0.55, 170);
  const n = Math.floor(lin(t, 29.15, 29.75) * KEY.length + 0.001);
  const sent = useSpr(29.85, 10, 0.5, 220);
  const dm = useSpr(30.22, 10, 0.55, 200);
  const out = 1 - lin(t, CUT.card - 0.25, CUT.card - 0.05);
  const fly = lin(t, 29.85, 30.45);
  const fe = easeOut(fly);
  return (
    <>
      <Bg dark={0.22} />
      <AbsoluteFill style={{ opacity: out }}>
        {/* a proper question: context chips fill in, the answer hits the target */}
        {t < CUT.capEnd + 0.1 ? (
          <div style={{ opacity: Math.min(1, a * 2.5) * (1 - partOut) }}>
            <Step n="04" title="الطريقة الصح" at={25.7} />
            <div style={{ position: "absolute", left: 110, top: 560, width: 860, borderRadius: 44, background: "rgba(20,18,24,0.88)", border: `2px solid rgba(216,165,40,0.55)`, boxShadow: "0 40px 90px rgba(0,0,0,0.6)", padding: 44, boxSizing: "border-box", scale: String(interpolate(a, [0, 1], [0.85, 1])), backdropFilter: "blur(8px)" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 20, direction: "rtl" }}>
                {CHIPS.map((c, i) => {
                  const at = 26.0 + i * 0.4;
                  const p = popAt(t, at);
                  return (
                    <div key={c} style={{ padding: "16px 30px", borderRadius: 40, background: "rgba(216,165,40,0.16)", border: `2px solid ${B.gold}`, ...font(40, B.white), opacity: Math.min(1, p), scale: String(interpolate(p, [0, 1], [0.5, 1])), display: "flex", alignItems: "center", gap: 12 }}>
                      <Icon name="check" size={34} color={B.gold} stroke={3} />{c}
                    </div>
                  );
                })}
              </div>
              <div style={{ marginTop: 34, height: 2, background: "rgba(255,255,255,0.1)" }} />
              <div style={{ marginTop: 30, display: "flex", alignItems: "center", gap: 22, direction: "rtl", opacity: lin(t, 27.6, 27.9) }}>
                <Avatar size={96} />
                <div style={{ flex: 1 }}>
                  {[92, 70, 84].map((w, i) => <div key={i} style={{ width: `${w}%`, height: 20, borderRadius: 10, background: "rgba(255,255,255,0.4)", marginBottom: 16 }} />)}
                </div>
              </div>
            </div>
            <Prop n="target" at={27.85} x={900} y={470} w={230} rot={6} glow={0.5} />
          </div>
        ) : null}
        <Punch text="اكتب" at={28.36} top={360} size={112} />
        <Punch text={KEY} at={28.74} top={500} size={230} gold />
        <Sparks at={28.74} x={540} y={650} n={22} dist={440} />
        <Pulse at={28.74} x={540} y={650} />
        {t >= 29.05 ? (
          <div style={{ position: "absolute", left: 120, top: 830 + (1 - bar) * 160, width: 840, height: 132, borderRadius: 66, background: "rgba(255,255,255,0.1)", border: "2px solid rgba(255,255,255,0.28)", boxShadow: "0 24px 50px rgba(0,0,0,0.45)", opacity: Math.min(1, bar * 2.5), display: "flex", alignItems: "center", direction: "rtl", padding: "0 22px", gap: 26, boxSizing: "border-box", backdropFilter: "blur(6px)" }}>
            <div style={{ width: 88, height: 88, borderRadius: "50%", background: "linear-gradient(140deg, #B7AAB1, #5B5E5C)", flexShrink: 0 }} />
            <div style={{ flex: 1, ...font(58, n ? B.white : "rgba(255,255,255,0.4)"), direction: "rtl" }}>{n ? KEY.slice(0, n) : "أضف تعليق"}</div>
            <div style={{ width: 88, height: 88, borderRadius: "50%", background: B.gold, display: "flex", alignItems: "center", justifyContent: "center", scale: String(1 + 0.25 * Math.sin(Math.min(1, sent) * Math.PI)), flexShrink: 0 }}><Icon name="send" size={50} color="#10141C" stroke={2.4} /></div>
          </div>
        ) : null}
        {/* the comment flies off as a paper plane… and comes back as a DM */}
        {fly > 0 && fly < 1 ? (
          <Img src={el("paper-plane")} style={{ position: "absolute", width: 300, left: interpolate(fe, [0, 1], [150, 900]) - 150, top: interpolate(fe, [0, 1], [880, 300]) - 116 + Math.sin(fly * Math.PI) * -120, rotate: `${-14 + fe * 8}deg`, scale: String(interpolate(fly, [0, 0.15, 1], [0.4, 1, 0.55])), opacity: 1 - lin(fly, 0.8, 1), filter: "drop-shadow(0 24px 26px rgba(0,0,0,0.6))" }} />
        ) : null}
        {t >= 30.22 ? (
          <div style={{ position: "absolute", left: 120, top: 1020 + (1 - dm) * 90, width: 800, boxSizing: "border-box", borderRadius: "44px 44px 44px 10px", background: "linear-gradient(150deg, #7a1f1d, #4a1213)", border: "2px solid rgba(216,165,40,0.6)", boxShadow: "0 28px 60px rgba(0,0,0,0.55), 0 0 60px rgba(216,165,40,0.25)", padding: "28px 38px 30px", opacity: Math.min(1, dm * 2.5), scale: String(interpolate(dm, [0, 1], [0.8, 1])), transformOrigin: "0% 100%" }}>
            <div style={{ ...font(32, "rgba(255,255,255,0.7)"), direction: "ltr", letterSpacing: 1 }}>@salahhammal1</div>
            <div style={{ marginTop: 10, ...font(46), direction: "rtl" }}>خبّرني عن شغلك…</div>
            {[0, 1, 2].map((i) => {
              const at = 30.6 + i * 0.2;
              const p = easeOut(lin(t, at, at + 0.25));
              return <div key={i} style={{ marginTop: 16, height: 18, borderRadius: 9, background: "rgba(255,255,255,0.32)", width: [560, 460, 500][i], opacity: p, translate: `${(1 - p) * -40}px 0px` }} />;
            })}
          </div>
        ) : null}
        <Prop n="paper-plane" at={31.25} x={900} y={975} w={200} rot={-10} glow={0.35} />
      </AbsoluteFill>
      {t >= CUT.card ? <EndCard at={CUT.card} line1="الذكاء أداة" line1At={CUT.card + 0.25} line2="والقرار إلك" line2At={CUT.card + 0.5} line2Size={140} /> : null}
    </>
  );
};
/** Back-eased pop without a hook (safe inside .map). */
const popAt = (t: number, at: number) => {
  const x = lin(t, at, at + 0.35);
  if (x <= 0) return 0;
  const c1 = 1.70158, c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};

export const ReelAiAsk: React.FC = () => {
  const { fps } = useT();
  const s = (sec: number) => Math.round(sec * fps);
  const sfx = (name: string) => staticFile(`sfx/${name}.mp3`);
  const S = (name: string, at: number, vol: number) => <Sequence key={`${name}${at}`} from={Math.max(0, s(at))} name={`sfx ${name} ${at}`}><Audio src={sfx(name)} volume={vol * 0.66} /></Sequence>;
  const cuts = [CUT.s2, CUT.s3, CUT.s4, CUT.s5, CUT.s6, CUT.s7];
  return (
    <AbsoluteFill style={{ backgroundColor: B.ink }}>
      <Shake hits={HITS}>
        <Span from={0} to={CUT.s2} name="1 Hook"><SceneFx from={0} to={CUT.s2} outFx="zoom"><Scene1 /></SceneFx></Span>
        <Span from={CUT.s2} to={CUT.s3} name="2 Keyboard"><SceneFx from={CUT.s2} to={CUT.s3} inFx="zoom" outFx="whipL"><Scene2 /></SceneFx></Span>
        <Span from={CUT.s3} to={CUT.s4} name="3 Odds"><SceneFx from={CUT.s3} to={CUT.s4} inFx="whipL" outFx="whipR"><Scene3 /></SceneFx></Span>
        <Span from={CUT.s4} to={CUT.s5} name="4 Restaurant"><SceneFx from={CUT.s4} to={CUT.s5} inFx="whipR" outFx="glitch"><Scene4 /></SceneFx></Span>
        <Span from={CUT.s5} to={CUT.s6} name="5 Loss"><SceneFx from={CUT.s5} to={CUT.s6} inFx="glitch" outFx="whipL"><Scene5 /></SceneFx></Span>
        <Span from={CUT.s6} to={CUT.s7} name="6 Lesson"><SceneFx from={CUT.s6} to={CUT.s7} inFx="whipL" outFx="zoom"><Scene6 /></SceneFx></Span>
        <Span from={CUT.s7} to={CUT.end} name="7 CTA"><SceneFx from={CUT.s7} to={CUT.end} inFx="zoom"><Scene7 /></SceneFx></Span>
      </Shake>

      <Grade />
      <Captions words={words as Word[]} until={CUT.capEnd} top={1600} />
      {cuts.map((c) => <LightSweep key={c} at={c} dur={0.4} />)}
      <Flash at={1.4} />
      <FilmLook />
      <Wordmark />
      <Progress end={CUT.end} />

      {/* ---------- audio ---------- */}
      <Audio src={staticFile("reel-ai-ask/voice.wav")} volume={0.7} />
      <Audio src={sfx("music-bed")} volume={(f) => interpolate(f / fps, [0, 1.2, 1.5, CUT.capEnd, CUT.capEnd + 0.5, CUT.end - 0.8, CUT.end], [0.02, 0.02, 0.058, 0.058, 0.075, 0.075, 0], clamp)} />
      {/* sound hook: riser into a bass hit on «كلود», stamp on «فوراً» */}
      {S("riser", 0.0, 0.18)}{S("pop", 0.0, 0.25)}{S("bass-hit", 1.36, 0.4)}{S("impact", 1.4, 0.15)}
      {S("swipe", 1.86, 0.22)}{S("notif", 2.0, 0.3)}{S("notif", 2.75, 0.3)}{S("bass-hit", 3.78, 0.26)}{S("stamp", 3.8, 0.3)}
      {/* transitions */}
      {S("whoosh", CUT.s2 - 0.22, 0.35)}{S("whip", CUT.s3 - 0.15, 0.4)}{S("whip", CUT.s4 - 0.15, 0.4)}{S("glitch", CUT.s5 - 0.1, 0.25)}{S("whip", CUT.s6 - 0.15, 0.35)}{S("whoosh", CUT.s7 - 0.22, 0.35)}
      {/* keyboard */}
      {TYPE.map(([, at]) => S("tick", at, 0.3))}{S("pop", 6.65, 0.18)}{S("ding", PICK, 0.4)}{S("swipe", PICK + 0.12, 0.2)}
      {/* odds: dice */}
      {S("card-flip", 8.65, 0.25)}{S("slot", 8.7, 0.12)}{[8.85, 9.05, 9.25].map((c) => S("tick", c, 0.16))}{S("ding", 10.54, 0.22)}{S("glitch", PB, 0.2)}{S("slot", PB, 0.12)}{S("pop", PB + 0.5, 0.2)}
      {/* restaurant */}
      {S("pop", 13.85, 0.2)}{S("swipe", 14.95, 0.18)}{S("notif", 15.3, 0.3)}{S("notif", 16.68, 0.3)}
      {/* loss */}
      {S("scribble", 18.62, 0.3)}{S("glitch", 19.44, 0.2)}{S("bass-hit", 19.44, 0.3)}{S("cashing", 19.6, 0.14)}{S("pop", 20.2, 0.2)}{S("pop", 21.66, 0.22)}{S("pop", 22.8, 0.22)}
      {/* lesson */}
      {S("swipe", 23.5, 0.2)}{S("swipe", 24.52, 0.2)}{S("tick", 25.3, 0.2)}
      {/* CTA */}
      {CHIPS.map((_, i) => S("tick", 26.0 + i * 0.4, 0.2))}{S("impact", 27.9, 0.16)}{S("pop", 28.36, 0.3)}{S("bass-hit", 28.72, 0.32)}{[29.15, 29.3, 29.45, 29.6].map((c) => S("tick", c, 0.2))}{S("whoosh", 29.85, 0.28)}{S("notif", 30.22, 0.4)}{S("pop", 31.25, 0.25)}{S("whoosh", CUT.card - 0.2, 0.32)}
    </AbsoluteFill>
  );
};
