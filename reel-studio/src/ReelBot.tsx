// «الرد الآلي عم يألّف» (19/11) — format from @heap.dev's hallucination reel (analytics/ref-heap-hallucination.md):
// a tool everyone trusts caught wrong → an analogy the viewer tests on his own phone (keyboard suggestions) → the term →
// a REAL case with money paid (Moffatt v. Air Canada, 2024 BCCRT 149) → keyword «بوت» with a free reward.
// 100 % code, 0 Higgsfield credits (balance 3.65). Voice = «Nova - Salah 2» (audio/reel-bot/final.wav).
// On-screen words never repeat the captions: chat bubbles, keyboard, bars, numbers, chapter labels; CTA after captions end.
// No brand logos (no airline / ChatGPT marks), no generated newspaper: the case is redrawn and labelled «إعادة رسم».
import React from "react";
import { AbsoluteFill, Sequence, interpolate, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { B, clamp } from "./brand";
import { Span, Word, useAbs, useT } from "./kit";
import { FilmLook, Flash, LightSweep } from "./cine";
import { Captions, EndCard, Grade, Progress, SHADOW, Wordmark } from "./novapro";
import { FONTS } from "./novafonts";
import { CheckBadge, GlitchBars, Hit, Icon, Pulse, Punch, SceneFx, Shake, Sparks, XStamp, easeOut, useSpr } from "./motion";
import { Backdrop, Step } from "./ReelToolAdLib";
import words from "./reelbot-words.json";

const CUT = { s2: 4.25, s3: 8.75, s4: 14.2, s5: 19.8, s6: 25.0, card: 30.4, end: 32.6 };
export const REELBOT_SECONDS = CUT.end;
const F = FONTS.alexandria;
const RED = "#E0263A";
const lin = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], clamp);
const HITS: Hit[] = [[3.42, 26], [12.2, 14], [19.14, 22], [23.78, 32], [25.62, 24]];
const font = (size: number, color: string = B.white, extra: React.CSSProperties = {}): React.CSSProperties => ({ fontFamily: F.family, fontWeight: 900, fontSize: size, color, ...extra });

const Glitch: React.FC<{ at: number; dur?: number }> = ({ at, dur = 0.22 }) => {
  const { t, frame } = useAbs();
  return t >= at && t < at + dur ? <GlitchBars seed={frame} /> : null;
};
const Tiny: React.FC<{ text: string; top: number; at: number; until?: number }> = ({ text, top, at, until = 99 }) => {
  const { t } = useAbs();
  if (t > until) return null;
  return <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", ...font(30, "rgba(255,255,255,0.6)"), direction: "rtl", opacity: lin(t, at, at + 0.3), textShadow: SHADOW }}>{text}</div>;
};

/** Friendly bot face (rounded square, two eyes, antenna). `mood` 0 = calm, 1 = caught (red). */
export const BotFace: React.FC<{ size: number; mood?: number; blink?: boolean }> = ({ size, mood = 0, blink }) => {
  const c = mood > 0.5 ? RED : B.gold;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible" }}>
      <line x1={50} y1={14} x2={50} y2={4} stroke={c} strokeWidth={5} strokeLinecap="round" />
      <circle cx={50} cy={4} r={5} fill={c} />
      <rect x={10} y={16} width={80} height={70} rx={24} fill="#1d1a20" stroke={c} strokeWidth={5} />
      {blink ? (
        <>
          <rect x={28} y={46} width={14} height={4} rx={2} fill={c} />
          <rect x={58} y={46} width={14} height={4} rx={2} fill={c} />
        </>
      ) : (
        <>
          <circle cx={35} cy={48} r={8} fill={c} />
          <circle cx={65} cy={48} r={8} fill={c} />
        </>
      )}
      <path d={mood > 0.5 ? "M36 72 Q50 64 64 72" : "M36 66 Q50 76 64 66"} fill="none" stroke={c} strokeWidth={5} strokeLinecap="round" />
    </svg>
  );
};

/** Chat bubble that pops in. side "r" = customer (right, glass), "l" = bot (left, maroon + gold edge). */
export const Bubble: React.FC<{ at: number; side: "r" | "l"; top: number; children: React.ReactNode; bad?: number; width?: number }> = ({ at, side, top, children, bad = 0, width }) => {
  const { t } = useAbs();
  const p = useSpr(at, 11, 0.5, 210);
  if (t < at) return null;
  const bot = side === "l";
  return (
    <div style={{
      position: "absolute", top, [bot ? "left" : "right"]: 34, maxWidth: width ?? 470, boxSizing: "border-box", padding: "22px 30px 24px",
      borderRadius: bot ? "36px 36px 36px 10px" : "36px 36px 10px 36px",
      background: bot ? `linear-gradient(150deg, ${bad ? "#6e1420" : "#7a1f1d"}, #3e1012)` : "rgba(255,255,255,0.13)",
      border: bot ? `2px solid ${bad ? "rgba(224,38,58,0.95)" : "rgba(216,165,40,0.65)"}` : "2px solid rgba(255,255,255,0.18)",
      boxShadow: bot ? `0 18px 40px rgba(0,0,0,0.45), 0 0 ${30 + bad * 30}px rgba(${bad ? "224,38,58" : "216,165,40"},0.3)` : "0 14px 30px rgba(0,0,0,0.35)",
      opacity: Math.min(1, p * 2.5), scale: String(interpolate(p, [0, 1], [0.6, 1])), transformOrigin: bot ? "0% 100%" : "100% 100%",
      direction: "rtl", ...font(40), lineHeight: 1.45,
    }}>{children}</div>
  );
};
export const Typing: React.FC<{ from: number; to: number; top: number }> = ({ from, to, top }) => {
  const { t } = useAbs();
  if (t < from || t >= to) return null;
  return (
    <div style={{ position: "absolute", top, left: 34, width: 150, height: 76, borderRadius: "36px 36px 36px 10px", background: "rgba(122,31,29,0.85)", border: "2px solid rgba(216,165,40,0.5)", display: "flex", alignItems: "center", justifyContent: "center", gap: 14 }}>
      {[0, 1, 2].map((i) => <div key={i} style={{ width: 16, height: 16, borderRadius: 8, background: B.gold, opacity: 0.35 + 0.65 * Math.max(0, Math.sin((t - from) * 9 - i * 0.9)) }} />)}
    </div>
  );
};
/** Chat window (phone screen) with a header: bot face + name + status. */
export const ChatWindow: React.FC<{ x: number; y: number; w: number; h: number; name: string; status: string; mood?: number; children: React.ReactNode; a: number }> = ({ x, y, w, h, name, status, mood = 0, children, a }) => {
  const { t } = useAbs();
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 64, overflow: "hidden", background: "linear-gradient(180deg, #17151b, #0e1015)", border: "12px solid #23252d", boxShadow: "0 50px 110px rgba(0,0,0,0.75), 0 0 80px rgba(216,165,40,0.12)", opacity: Math.min(1, a * 2.5), scale: String(interpolate(a, [0, 1], [0.9, 1])) }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 150, background: "rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", gap: 22, padding: "0 32px", direction: "rtl" }}>
        <BotFace size={84} mood={mood} blink={Math.sin(t * 2.3) > 0.97} />
        <div>
          <div style={font(40)}>{name}</div>
          <div style={{ ...font(26, mood > 0.5 ? RED : "#7fd68a"), marginTop: 4 }}>{status}</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 150, bottom: 0 }}>{children}</div>
    </div>
  );
};

// 1 HOOK (0–4.25) «الرد الآلي تبع محلّك… ممكن يوعد زبونك بشي مو موجود» — the bot promises a discount that doesn't exist
const Scene1: React.FC = () => {
  const { t } = useAbs();
  const a = useSpr(-0.4, 12, 0.6, 150);
  const bad = lin(t, 3.42, 3.6);
  return (
    <>
      <Backdrop />
      <ChatWindow x={150} y={420} w={780} h={900} name="متجر مثال" status={bad ? "رد آلي" : "متصل الآن"} mood={bad} a={a}>
        <Bubble at={-1} side="r" top={70}>في خصم اليوم؟</Bubble>
        <Typing from={0.45} to={1.2} top={240} />
        <Bubble at={1.2} side="l" top={240} bad={bad} width={600}>
          أكيد! خصم <span style={{ color: bad ? "#ff8a96" : B.gold, fontSize: 72, direction: "ltr", display: "inline-block" }}>50%</span><br />على كل شي اليوم
        </Bubble>
        <Bubble at={2.35} side="r" top={560}>عن جد؟! جايي هلق</Bubble>
      </ChatWindow>
      <XStamp at={3.42} x={420} y={880} size={330} />
      <Glitch at={3.4} dur={0.25} />
      <Pulse at={3.42} x={420} y={880} color="224,38,58" />
      <Tiny text="مثال" top={250} at={0} until={CUT.s2} />
    </>
  );
};

// 2 (4.25–8.75) «افتح كيبورد موبايلك واكتب صباح… شو اقترحلك؟ الخير» — a big keyboard types «صباح», the suggestion lights up
const ROWS = [
  ["ض", "ص", "ث", "ق", "ف", "غ", "ع", "ه", "خ", "ح", "ج"],
  ["ش", "س", "ي", "ب", "ل", "ا", "ت", "ن", "م", "ك", "ط"],
  ["ئ", "ء", "ؤ", "ر", "لا", "ى", "ة", "و", "ز", "ظ", "د"],
];
const TYPE: [string, number][] = [["ص", 5.95], ["ب", 6.15], ["ا", 6.35], ["ح", 6.55]];
const PICK = 7.96;
const Scene2: React.FC = () => {
  const { t } = useAbs();
  const kb = useSpr(4.3, 12, 0.6, 150);
  const typed = TYPE.filter(([, at]) => t >= at).map(([k]) => k).join("");
  const sugg = lin(t, 6.65, 6.9);
  const pick = useSpr(PICK, 10, 0.5, 220);
  const fly = easeOut(lin(t, PICK + 0.12, PICK + 0.45));
  const done = t >= PICK + 0.45;
  const caret = Math.sin(t * 10) > 0;
  const KW = 82, KH = 112, GAP = 9;
  return (
    <>
      <Backdrop dark={0.1} />
      <Step n="01" title="جرّبها" at={4.4} />
      {/* text field */}
      <div style={{ position: "absolute", left: 90, right: 90, top: 470, height: 150, borderRadius: 75, background: "rgba(255,255,255,0.1)", border: "2px solid rgba(255,255,255,0.22)", boxShadow: "0 24px 50px rgba(0,0,0,0.45)", display: "flex", alignItems: "center", padding: "0 54px", direction: "rtl", opacity: Math.min(1, kb * 2.5) }}>
        <span style={font(76)}>{typed}</span>
        {done ? <span style={{ ...font(76, B.gold), marginRight: 22 }}>الخير</span> : null}
        <span style={{ width: 5, height: 80, background: B.gold, marginRight: 10, opacity: caret ? 1 : 0 }} />
      </div>
      {/* keyboard */}
      <div style={{ position: "absolute", left: 30, right: 30, top: 760, height: 690, borderRadius: 44, background: "linear-gradient(180deg, #2a2a31, #1b1b21)", boxShadow: "0 40px 90px rgba(0,0,0,0.6)", translate: `0px ${(1 - kb) * 500}px`, opacity: Math.min(1, kb * 2) }}>
        {/* suggestion strip */}
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 140, display: "flex", direction: "rtl", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          {["النور", "الخير", "يا"].map((s, i) => {
            const hero = i === 1;
            const g = hero ? pick * (t >= PICK ? 1 : 0) : 0;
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
              return (
                <div key={k} style={{ width: KW, height: KH, borderRadius: 16, background: on ? B.gold : "#4a4a52", boxShadow: "0 4px 0 rgba(0,0,0,0.35)", display: "flex", alignItems: "center", justifyContent: "center", ...font(46, on ? B.ink : "#fff"), scale: String(1 + on * 0.35), translate: `0px ${-on * 40}px`, zIndex: on ? 2 : 1 }}>{k}</div>
              );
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

// 3 (8.75–14.2) «الذكاء الاصطناعي هيك… وإذا ما عرف الجواب؟ بيألّف واحد… وبثقة» — next-word probabilities, then a guess at 100 %
const PH = { b: 10.65, c: 12.2 };
const Scene3: React.FC = () => {
  const { t } = useAbs();
  const a = useSpr(8.8, 12, 0.6, 150);
  const A = { q: "صباح …", rows: [["الخير", 82], ["النور", 11], ["الفل", 4]] as [string, number][] };
  const Bq = { q: "بتوصّلوا لحلب ببلاش؟", rows: [["أكيد", 34], ["لأ", 32], ["ما بعرف", 30]] as [string, number][] };
  const phaseB = t >= PH.b + 0.2;
  const set = phaseB ? Bq : A;
  const grow = phaseB ? easeOut(lin(t, PH.b + 0.2, PH.b + 0.6)) : easeOut(lin(t, 8.95, 9.6)) * (1 - lin(t, PH.b, PH.b + 0.2));
  const snap = easeOut(lin(t, PH.c, PH.c + 0.3));
  const W = 900;
  return (
    <>
      <Backdrop dark={0.15} />
      {t >= PH.b ? <Step n="02" title="الهلوسة" at={PH.b} /> : null}
      <div style={{ position: "absolute", left: (1080 - W) / 2, top: 400, width: W, height: 760, borderRadius: 44, background: "rgba(20,18,24,0.88)", border: "2px solid rgba(255,255,255,0.14)", boxShadow: "0 40px 90px rgba(0,0,0,0.6)", opacity: Math.min(1, a * 2.5), scale: String(interpolate(a, [0, 1], [0.85, 1])) }}>
        <div style={{ position: "absolute", top: 50, left: 50, right: 50, display: "flex", alignItems: "center", gap: 24, direction: "rtl" }}>
          <BotFace size={90} blink={!phaseB && Math.sin(t * 2.3) > 0.97} />
          <div style={{ ...font(phaseB ? 50 : 60), opacity: phaseB ? lin(t, PH.b + 0.2, PH.b + 0.4) : 1 }}>{set.q}</div>
        </div>
        <div style={{ position: "absolute", top: 170, left: 50, right: 50, height: 2, background: "rgba(255,255,255,0.1)" }} />
        {set.rows.map(([label, v0], i) => {
          const wob = phaseB && t < PH.c ? Math.sin(t * 7 + i * 2) * 3 : 0;
          const target = phaseB ? interpolate(snap, [0, 1], [v0 + wob, i === 0 ? 100 : 0]) : v0;
          const v = Math.max(0, target * grow);
          const hot = i === 0 && (!phaseB || t >= PH.c);
          return (
            <div key={`${phaseB}${i}`} style={{ position: "absolute", top: 220 + i * 170, left: 50, right: 50, height: 130, direction: "rtl" }}>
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
        {phaseB && t < PH.c ? <div style={{ position: "absolute", left: 0, right: 0, bottom: 40, textAlign: "center", ...font(80, B.gold), opacity: 0.5 + 0.5 * Math.sin(t * 8), textShadow: SHADOW }}>?</div> : null}
      </div>
      <Glitch at={PH.c - 0.02} dur={0.28} />
      <Punch text="100%" at={13.4} top={1190} size={190} gold />
      <Sparks at={13.4} x={540} y={1290} n={20} dist={380} />
      <Tiny text="مثال" top={1170} at={PH.b + 0.2} until={13.3} />
    </>
  );
};

// 4 (14.2–19.8) «شركة طيران بكندا… البوت تبعها اخترع لزبون قانون استرجاع مو موجود» — a plane, then the real chat redrawn
const Plane: React.FC<{ x: number; y: number; s: number; r: number }> = ({ x, y, s, r }) => (
  <svg width={220 * s} height={220 * s} viewBox="0 0 100 100" style={{ position: "absolute", left: x - 110 * s, top: y - 110 * s, rotate: `${r}deg`, filter: "drop-shadow(0 0 24px rgba(216,165,40,0.6))", overflow: "visible" }}>
    <path d="M50 6 C54 6 56 12 56 18 L56 40 L92 60 L92 68 L56 58 L56 80 L66 88 L66 94 L50 90 L34 94 L34 88 L44 80 L44 58 L8 68 L8 60 L44 40 L44 18 C44 12 46 6 50 6 Z" fill={B.gold} />
  </svg>
);
const Scene4: React.FC = () => {
  const { t } = useAbs();
  const fp = easeOut(lin(t, 14.25, 15.6));
  const a = useSpr(15.45, 12, 0.6, 150);
  const bad = lin(t, 19.14, 19.3);
  return (
    <>
      <Backdrop dark={0.1} />
      <Step n="03" title="قصة حقيقية" at={14.3} />
      <Tiny text="كندا · 2024" top={290} at={14.6} />
      {t < 15.9 ? (
        <>
          <div style={{ position: "absolute", left: 0, top: 820, width: 1080 * fp, height: 6, background: `linear-gradient(90deg, rgba(216,165,40,0), ${B.gold})`, opacity: 1 - lin(t, 15.4, 15.9), translate: "0px 0px" }} />
          <Plane x={interpolate(fp, [0, 1], [-120, 1200])} y={interpolate(fp, [0, 1], [900, 720])} s={1.6} r={80} />
        </>
      ) : null}
      {t >= 15.45 ? (
        <ChatWindow x={110} y={480} w={860} h={780} name="مساعد شركة الطيران" status={bad ? "معلومة غلط" : "رد آلي"} mood={bad} a={a}>
          <Bubble at={15.75} side="r" top={60} width={560}>جدّتي توفّت… في سعر خاص للعزاء؟</Bubble>
          <Typing from={16.3} to={16.9} top={290} />
          <Bubble at={16.9} side="l" top={290} bad={bad} width={640}>
            احجز هلق بالسعر الكامل، وخلال <span style={{ color: bad ? "#ff8a96" : B.gold, fontSize: 52 }}>90 يوم</span> منرجّعلك الفرق
          </Bubble>
        </ChatWindow>
      ) : null}
      {t >= 17.5 && t < 19.14 ? <CheckBadge at={17.5} x={175} y={935} size={100} /> : null}
      <XStamp at={19.14} x={420} y={1000} size={320} />
      <Glitch at={19.12} />
      <Tiny text="إعادة رسم للمحادثة" top={1300} at={15.8} />
    </>
  );
};

// 5 (19.8–25.0) «الشركة قالت: البوت مسؤول عن حالو! والمحكمة قالت: لا… ودفّعتها» — the company pushes the bot away, the gavel lands
const Building: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <svg width={300} height={380} viewBox="0 0 100 126" style={{ position: "absolute", left: x - 150, top: y - 190, filter: "drop-shadow(0 20px 30px rgba(0,0,0,0.6))" }}>
    <rect x={14} y={10} width={72} height={116} rx={6} fill="#2a2630" stroke="rgba(216,165,40,0.7)" strokeWidth={2.5} />
    {[0, 1, 2, 3, 4].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={26 + c * 18} y={22 + r * 18} width={12} height={10} rx={2} fill={(r + c) % 3 ? "rgba(255,214,140,0.55)" : "rgba(255,255,255,0.12)"} />))}
    <rect x={42} y={106} width={16} height={20} fill="rgba(216,165,40,0.7)" />
  </svg>
);
const Gavel: React.FC<{ x: number; y: number; ang: number }> = ({ x, y, ang }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 0, height: 0, rotate: `${ang}deg` }}>
    {/* pivot = end of the handle; the head swings down onto the block */}
    <div style={{ position: "absolute", left: -380, top: -18, width: 380, height: 36, borderRadius: 18, background: "linear-gradient(180deg, #8a5a2b, #5a3615)" }} />
    <div style={{ position: "absolute", left: -470, top: -80, width: 130, height: 160, borderRadius: 26, background: "linear-gradient(90deg, #6b4220, #a8743c 50%, #6b4220)", boxShadow: "0 20px 40px rgba(0,0,0,0.6)", border: `4px solid ${B.gold}` }} />
  </div>
);
const Scene5: React.FC = () => {
  const { t } = useAbs();
  const a = useSpr(19.85, 12, 0.6, 160);
  const push = easeOut(lin(t, 20.4, 21.2));
  const sideOut = lin(t, 22.4, 22.7);
  const lift = lin(t, 22.5, 23.4);
  const slam = lin(t, 23.62, 23.78);
  const ang = t < 23.62 ? -9 + 44 * easeOut(lift) : interpolate(slam, [0, 1], [35, -9]);
  const g = lin(t, 22.45, 22.75);
  const card = useSpr(23.95, 12, 0.6, 160);
  const money = Math.round(easeOut(lin(t, 24.2, 24.9)) * 812);
  return (
    <>
      <Backdrop dark={0.12} />
      {/* company vs bot */}
      <div style={{ opacity: (1 - sideOut) * Math.min(1, a * 2.5) }}>
        <Building x={800} y={860} />
        <div style={{ position: "absolute", left: 300 - push * 140, top: 700 + push * 90, rotate: `${-push * 24}deg`, scale: String(interpolate(a, [0, 1], [0.6, 1])) }}>
          <BotFace size={300} mood={push > 0.5 ? 1 : 0} />
        </div>
        {t >= 20.4 ? <div style={{ position: "absolute", left: 470, top: 830, ...font(120, B.gold), opacity: lin(t, 20.4, 20.6), translate: `${-push * 120}px 0px`, textShadow: SHADOW }}>←</div> : null}
        <div style={{ position: "absolute", left: 620, top: 520, ...font(110, B.white), opacity: lin(t, 21.1, 21.3) * (0.6 + 0.4 * Math.sin(t * 6)), textShadow: SHADOW }}>؟</div>
      </div>
      {/* the ruling */}
      {t >= 22.45 ? (
        <div style={{ opacity: g }}>
          <div style={{ position: "absolute", left: 300, top: 830, width: 480, height: 90, borderRadius: 20, background: "linear-gradient(180deg, #8a5a2b, #4a2c12)", boxShadow: "0 30px 50px rgba(0,0,0,0.6)" }} />
          <Gavel x={900} y={700} ang={ang} />
        </div>
      ) : null}
      <Pulse at={23.78} x={560} y={830} />
      <Sparks at={23.78} x={560} y={830} n={26} dist={460} />
      <Flash at={23.78} />
      {t >= 23.95 ? (
        <div style={{ position: "absolute", left: 140, top: 1020, width: 800, borderRadius: 36, background: "rgba(20,18,24,0.92)", border: `2px solid ${B.gold}`, boxShadow: "0 30px 70px rgba(0,0,0,0.6), 0 0 50px rgba(216,165,40,0.25)", padding: "30px 40px 34px", boxSizing: "border-box", opacity: Math.min(1, card * 2.5), translate: `0px ${(1 - card) * 120}px` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", direction: "rtl" }}>
            <span style={font(46, B.gold)}>الحكم</span>
            <span style={{ ...font(30, "rgba(255,255,255,0.65)"), direction: "ltr" }}>2024 BCCRT 149</span>
          </div>
          <div style={{ marginTop: 14, display: "flex", alignItems: "baseline", justifyContent: "center", gap: 18, direction: "ltr" }}>
            <span style={font(130, B.white, { textShadow: SHADOW })}>C${money}</span>
          </div>
          <div style={{ textAlign: "center", ...font(32, "rgba(255,255,255,0.7)"), direction: "rtl" }}>تعويض للزبون + رسوم</div>
        </div>
      ) : null}
      <Step n="04" title="النتيجة" at={22.5} />
      <Tiny text="إعادة رسم · Moffatt v. Air Canada" top={1500} at={22.6} />
    </>
  );
};

// 6 CTA (25.0–32.6) «اكتب بوت بالتعليقات… وببعتلك خمس أسئلة بتكشف إذا عم يألّف!» — no captions; comment, DM with 5 rows, end card
const KEY = "بوت";
const Scene6: React.FC = () => {
  const { t } = useAbs();
  const bar = useSpr(25.95, 12, 0.55, 170);
  const n = Math.floor(lin(t, 26.05, 26.45) * KEY.length + 0.001);
  const sent = useSpr(26.6, 10, 0.5, 220);
  const dm = useSpr(26.9, 10, 0.55, 200);
  const out = 1 - lin(t, CUT.card - 0.25, CUT.card - 0.05);
  return (
    <>
      <Backdrop dark={0.2} />
      <AbsoluteFill style={{ opacity: out }}>
        <Punch text="اكتب" at={25.14} top={330} size={112} />
        <Punch text="بوت" at={25.62} top={470} size={250} gold />
        <Sparks at={25.62} x={540} y={620} n={22} dist={440} />
        <Pulse at={25.62} x={540} y={620} />
        {t >= 25.95 ? (
          <div style={{ position: "absolute", left: 120, top: 800 + (1 - bar) * 160, width: 840, height: 132, borderRadius: 66, background: "rgba(255,255,255,0.1)", border: "2px solid rgba(255,255,255,0.28)", boxShadow: "0 24px 50px rgba(0,0,0,0.45)", opacity: Math.min(1, bar * 2.5), display: "flex", alignItems: "center", direction: "rtl", padding: "0 22px", gap: 26, boxSizing: "border-box" }}>
            <div style={{ width: 88, height: 88, borderRadius: "50%", background: "linear-gradient(140deg, #B7AAB1, #5B5E5C)", flexShrink: 0 }} />
            <div style={{ flex: 1, ...font(58, n ? B.white : "rgba(255,255,255,0.4)"), direction: "rtl" }}>{n ? KEY.slice(0, n) : "أضف تعليق"}</div>
            <div style={{ width: 88, height: 88, borderRadius: "50%", background: B.gold, display: "flex", alignItems: "center", justifyContent: "center", scale: String(1 + 0.25 * Math.sin(Math.min(1, sent) * Math.PI)), flexShrink: 0 }}><Icon name="send" size={50} color="#10141C" stroke={2.4} /></div>
          </div>
        ) : null}
        {t >= 26.9 ? (
          <div style={{ position: "absolute", left: 120, top: 990 + (1 - dm) * 90, width: 800, boxSizing: "border-box", borderRadius: "44px 44px 44px 10px", background: "linear-gradient(150deg, #7a1f1d, #4a1213)", border: "2px solid rgba(216,165,40,0.6)", boxShadow: "0 28px 60px rgba(0,0,0,0.55), 0 0 60px rgba(216,165,40,0.25)", padding: "28px 38px 30px", opacity: Math.min(1, dm * 2.5), scale: String(interpolate(dm, [0, 1], [0.8, 1])), transformOrigin: "0% 100%" }}>
            <div style={{ ...font(32, "rgba(255,255,255,0.7)"), direction: "ltr", letterSpacing: 1 }}>@salahhammal1</div>
            {[0, 1, 2, 3, 4].map((i) => {
              const at = 27.6 + i * 0.18;
              const p = easeOut(lin(t, at, at + 0.25));
              return (
                <div key={i} style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 20, direction: "rtl", opacity: p, translate: `${(1 - p) * -40}px 0px` }}>
                  <div style={{ width: 54, height: 54, borderRadius: 27, background: B.gold, display: "flex", alignItems: "center", justifyContent: "center", ...font(32, B.ink), flexShrink: 0 }}>{i + 1}</div>
                  <div style={{ height: 18, borderRadius: 9, background: "rgba(255,255,255,0.32)", width: [520, 440, 560, 400, 480][i] }} />
                </div>
              );
            })}
          </div>
        ) : null}
        <CheckBadge at={29.5} x={930} y={1010} size={110} />
      </AbsoluteFill>
      {t >= CUT.card ? <EndCard at={CUT.card} line1="الذكاء بيكتب" line1At={CUT.card + 0.25} line2="وإنتَ بتراجع" line2At={CUT.card + 0.5} line2Size={130} /> : null}
    </>
  );
};

export const ReelBot: React.FC = () => {
  const { fps } = useT();
  const s = (sec: number) => Math.round(sec * fps);
  const sfx = (name: string) => staticFile(`sfx/${name}.mp3`);
  const S = (name: string, at: number, vol: number) => <Sequence key={`${name}${at}`} from={Math.max(0, s(at))} name={`sfx ${name} ${at}`}><Audio src={sfx(name)} volume={vol * 0.66} /></Sequence>;
  const cuts = [CUT.s2, CUT.s3, CUT.s4, CUT.s5, CUT.s6];
  return (
    <AbsoluteFill style={{ backgroundColor: B.ink }}>
      <Shake hits={HITS}>
        <Span from={0} to={CUT.s2} name="1 Hook"><SceneFx from={0} to={CUT.s2} outFx="zoom"><Scene1 /></SceneFx></Span>
        <Span from={CUT.s2} to={CUT.s3} name="2 Keyboard"><SceneFx from={CUT.s2} to={CUT.s3} inFx="zoom" outFx="whipL"><Scene2 /></SceneFx></Span>
        <Span from={CUT.s3} to={CUT.s4} name="3 Odds"><SceneFx from={CUT.s3} to={CUT.s4} inFx="whipL" outFx="whipR"><Scene3 /></SceneFx></Span>
        <Span from={CUT.s4} to={CUT.s5} name="4 Story"><SceneFx from={CUT.s4} to={CUT.s5} inFx="whipR" outFx="glitch"><Scene4 /></SceneFx></Span>
        <Span from={CUT.s5} to={CUT.s6} name="5 Court"><SceneFx from={CUT.s5} to={CUT.s6} inFx="glitch" outFx="zoom"><Scene5 /></SceneFx></Span>
        <Span from={CUT.s6} to={CUT.end} name="6 CTA"><SceneFx from={CUT.s6} to={CUT.end} inFx="zoom"><Scene6 /></SceneFx></Span>
      </Shake>

      <Grade />
      <Captions words={words as Word[]} until={CUT.s6} top={1600} />
      {cuts.map((c) => <LightSweep key={c} at={c} dur={0.4} />)}
      <Flash at={3.42} />
      <FilmLook />
      <Wordmark />
      <Progress end={CUT.end} />

      {/* ---------- audio ---------- */}
      <Audio src={staticFile("reel-bot/voice.wav")} volume={0.7} />
      <Audio src={sfx("music-bed")} volume={(f) => interpolate(f / fps, [0, 3.2, 3.5, CUT.s6, CUT.s6 + 0.5, CUT.end - 0.8, CUT.end], [0.02, 0.02, 0.058, 0.058, 0.075, 0.075, 0], clamp)} />
      {/* sound hook: riser into a bass hit on «مو موجود» */}
      {S("riser", 0.0, 0.2)}{S("bass-hit", 3.38, 0.4)}{S("stamp", 3.42, 0.3)}{S("glitch", 3.4, 0.14)}
      {S("notif", 1.2, 0.35)}{S("pop", 2.35, 0.2)}
      {/* transitions */}
      {S("whoosh", CUT.s2 - 0.22, 0.35)}{S("whip", CUT.s3 - 0.15, 0.4)}{S("whip", CUT.s4 - 0.15, 0.4)}{S("glitch", CUT.s5 - 0.1, 0.25)}{S("whoosh", CUT.s6 - 0.22, 0.35)}
      {/* keyboard */}
      {TYPE.map(([, at]) => S("tick", at, 0.3))}{S("pop", 6.65, 0.18)}{S("ding", PICK, 0.4)}{S("swipe", PICK + 0.12, 0.2)}
      {/* odds */}
      {S("card-flip", 8.8, 0.25)}{[8.95, 9.15, 9.35].map((c) => S("tick", c, 0.16))}{S("swipe", PH.b, 0.2)}{S("glitch", PH.c - 0.02, 0.28)}{S("bass-hit", 13.38, 0.22)}
      {/* story */}
      {S("whoosh", 14.3, 0.3)}{S("pop", 15.45, 0.2)}{S("notif", 15.75, 0.3)}{S("notif", 16.9, 0.3)}{S("ding", 17.5, 0.25)}{S("stamp", 19.14, 0.4)}{S("glitch", 19.12, 0.18)}
      {/* court */}
      {S("swipe", 20.4, 0.25)}{S("whoosh", 22.5, 0.2)}{S("bass-hit", 23.76, 0.42)}{S("stamp", 23.78, 0.45)}{S("impact", 23.78, 0.2)}{[24.25, 24.55, 24.85].map((c) => S("cashing", c, 0.16))}
      {/* CTA */}
      {S("pop", 25.14, 0.3)}{S("bass-hit", 25.6, 0.32)}{[26.05, 26.2, 26.35].map((c) => S("tick", c, 0.22))}{S("swipe", 26.6, 0.28)}{S("notif", 26.9, 0.4)}{[27.6, 27.78, 27.96, 28.14, 28.32].map((c) => S("tick", c, 0.14))}{S("ding", 29.5, 0.35)}{S("whoosh", CUT.card - 0.2, 0.32)}
    </AbsoluteFill>
  );
};
