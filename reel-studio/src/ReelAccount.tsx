// «استنى! لا تنزّله» (25/11) — same story as @hamdo.al.dllal's reel (analytics/ref-hamdo-dllal.md), retold as a dialogue
// in our identity: the shop owner (Khaled's voice, new character, public/elements/account/o*) and «شخصية نوفا» (Salah 2
// clone, host poses incl. new m11-stop / m12-three). Three mistakes: story share, likes from family, «poisoned account»
// → Account Status + ideas, our real numbers. All images + 6 Kling 3.0 Pro clips generated on Higgsfield (≈90 credits).
// Claims are what Instagram said (Mosseri Q&A) — see the reference file. On-screen text never repeats the captions.
import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Audio, Video } from "@remotion/media";
import { B, clamp } from "./brand";
import { Span, Word, useAbs, useT } from "./kit";
import { FilmLook, LightSweep } from "./cine";
import { EndCard, Grade, Progress, SHADOW, Wordmark } from "./novapro";
import { FONTS } from "./novafonts";
import { ChapterHit, Hit, Icon, Pulse, SceneFx, Shake, Sparks, XStamp, easeOut, useSpr } from "./motion";
import { Host, Pose } from "./host";
import words from "./reelacc-words.json";

const CUT = { s2: 4.3, s3: 7.95, s4: 11.5, s5: 16.55, s6: 22.45, s7: 25.7, s8: 29.8, s9: 31.8, s10: 37.65, s11: 41.05, s12: 43.8, s13: 50.0, s14: 52.4, s15: 57.95, s16: 60.0, s17: 65.5, s18: 69.95, capEnd: 69.95, card: 72.5, end: 75.1 };
export const REELACC_SECONDS = CUT.end;
const F = FONTS.alexandria;
const RED = "#E0263A";
const lin = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], clamp);
const font = (size: number, color: string = B.white, extra: React.CSSProperties = {}): React.CSSProperties => ({ fontFamily: F.family, fontWeight: 900, fontSize: size, color, ...extra });
const W = words as Word[];
// who speaks when (audio/reel-account/lines.json): O = shop owner, H = Nova host
const LINES: [string, number, number][] = [["O", 0.25, 2.76], ["H", 2.98, 6.37], ["O", 6.59, 7.8], ["H", 8.02, 22.32], ["O", 22.54, 25.54], ["H", 25.76, 29.66], ["O", 29.88, 31.7], ["H", 31.92, 40.94], ["O", 41.16, 43.64], ["H", 43.86, 57.85], ["O", 58.07, 59.88], ["H", 60.1, 69.81]];
const who = (t: number) => (LINES.find(([, a, b]) => t >= a - 0.1 && t <= b + 0.1) ?? ["H"])[0];
const OW = W.filter((w) => who(w.start) === "O");
const HW = W.filter((w) => who(w.start) === "H");
const HITS: Hit[] = [[3.0, 22], [5.3, 18], [8.32, 12], [8.6, 12], [21.0, 12], [32.52, 14], [36.78, 16], [40.2, 18], [43.98, 12], [48.86, 14], [56.48, 18], [61.24, 12]];

const AR: Record<string, number> = {
  "e01-followers": 961 / 1007, "e02-crowd": 1020 / 1024, "e03-family": 856 / 1022, "e04-fence": 830 / 974, "e05-medals": 384 / 1017, "e06-heart-broken": 952 / 1022,
  "e07-poison": 1016 / 430, "e08-bin": 1024 / 640, "e09-gear": 1024 / 933, "e10-shield": 1024 / 873, "e11-bulb": 1024 / 613, "e12-notebook": 1001 / 992, "e13-phone": 1009 / 519,
};
const el = (n: string) => staticFile(`elements/account/${n}.png`);
const popAt = (t: number, at: number, dur = 0.35) => {
  const x = lin(t, at, at + dur);
  if (x <= 0) return 0;
  const c1 = 1.70158, c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};

// ---------------- shop backdrop, counter in front ----------------
const COUNTER_TOP = 0.636; // fraction of the backdrop height where the marble counter starts
const Shop: React.FC<{ dark?: number; children?: React.ReactNode; blur?: number }> = ({ dark = 0, children, blur = 0 }) => {
  const { t } = useAbs();
  const img = (clip?: string) => (
    <Img src={staticFile("elements/account/backdrop.jpg")} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", scale: String(1.04 + t * 0.002), transformOrigin: "50% 60%", clipPath: clip, filter: blur ? `blur(${blur}px)` : undefined }} />
  );
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: B.ink }}>
      {img()}
      {dark ? <AbsoluteFill style={{ background: `rgba(16,20,28,${dark})` }} /> : null}
      {children}
      {children ? img(`inset(${COUNTER_TOP * 100}% 0 0 0)`) : null}
      {children && dark ? <AbsoluteFill style={{ background: `rgba(16,20,28,${dark})`, clipPath: `inset(${COUNTER_TOP * 100}% 0 0 0)` }} /> : null}
    </AbsoluteFill>
  );
};

type OPose = "o1-phone-happy" | "o2-shocked" | "o3-sigh" | "o4-wonder" | "o5-worried" | "o6-excited" | "o7-typing" | "o8-thumbs-up";
/** The shop owner: same motion as Host (spring in, squash on pose change, breathing, bob while he speaks). */
const Owner: React.FC<{ poses: [number, OPose][]; x: number; top: number; w: number; inAt: number; outAt?: number; flip?: boolean }> = ({ poses, x, top, w, inAt, outAt, flip = false }) => {
  const { t } = useAbs();
  const p = useSpr(inAt, 11, 0.6, 170);
  if (t < inAt) return null;
  const out = outAt !== undefined ? easeOut(lin(t, outAt, outAt + 0.35)) : 0;
  if (out >= 1) return null;
  const h = w * (1024 / 688);
  let cur = poses[0];
  for (const ps of poses) if (t >= ps[0]) cur = ps;
  const sw = lin(t, cur[0], cur[0] + 0.2);
  const squash = cur === poses[0] ? 0 : Math.sin(sw * Math.PI) * 0.045;
  const talking = OW.some((wd) => t >= wd.start - 0.04 && t <= wd.end + 0.04);
  const bob = talking ? Math.sin(t * 15) * 3 : 0;
  const breathe = 1 + Math.sin(t * 2.4 + 1) * 0.006;
  const dy = (1 - p) * 700 + out * 900;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: top + dy + bob, width: w, height: h, transformOrigin: "50% 100%", scale: `${(1 + squash) * (flip ? -1 : 1)} ${breathe - squash}` }}>
      <Img src={el(cur[1])} style={{ position: "absolute", inset: 0, width: w, height: h, filter: "drop-shadow(0 30px 40px rgba(0,0,0,0.6))" }} />
    </div>
  );
};
// both characters behind the counter (waist at the counter line)
// (25/11 fix: bigger, and already standing when the scene opens — no spring-in on every cut)
const HW_ = 740, OH = HW_ * (1024 / 688);
const BEHIND = 1221 - OH * 0.5;
const Duo: React.FC<{ o: [number, OPose][]; h: [number, Pose][]; inAt: number; ox?: number; hx?: number }> = ({ o, h, inAt, ox = 280, hx = 810 }) => (
  <>
    <Owner poses={o} x={ox} top={BEHIND} w={HW_} inAt={inAt - 1} />
    <Host poses={h} x={hx} top={BEHIND} w={HW_} inAt={inAt - 1} words={HW} />
  </>
);

const Pic: React.FC<{ n: string; x: number; y?: number; foot?: number; w?: number; h?: number; o?: number; s?: number; rot?: number; glow?: number; filter?: string; children?: React.ReactNode }> = ({ n, x, y = 0, foot, w, h, o = 1, s = 1, rot = 0, glow = 0, filter = "", children }) => {
  const ar = AR[n] ?? 1;
  const ww = w ?? (h ?? 100) / ar;
  const hh = h ?? ww * ar;
  if (o <= 0.001 || s <= 0) return null;
  const top = foot !== undefined ? foot - hh : y - hh / 2;
  return (
    <div style={{ position: "absolute", left: x - ww / 2, top, width: ww, height: hh, opacity: Math.min(1, o), scale: String(s), rotate: `${rot}deg`, transformOrigin: foot !== undefined ? "50% 100%" : "50% 50%" }}>
      {glow ? <div style={{ position: "absolute", left: -ww * 0.2, top: -hh * 0.15, width: ww * 1.4, height: hh * 1.3, borderRadius: "50%", background: `radial-gradient(ellipse, rgba(216,165,40,${glow}), transparent 65%)`, filter: "blur(20px)" }} /> : null}
      <Img src={el(n)} style={{ position: "absolute", inset: 0, width: ww, height: hh, filter: `drop-shadow(0 18px 22px rgba(0,0,0,0.6)) ${filter}` }} />
      {children}
    </div>
  );
};

/** Kling clip inside a Span (re-based Sequence). Clips are 1076×1924 → ×1.02 zoom covers the letterbox. */
const Clip: React.FC<{ src: string; at: number; until: number; zoom?: [number, number]; trim?: number; rate?: number; dim?: number; origin?: string }> = ({ src, at, until, zoom = [1.03, 1.1], trim = 0, rate = 1, dim = 0, origin = "50% 50%" }) => {
  const { t, frame, fps } = useAbs();
  const offset = frame - useCurrentFrame();
  if (t < at - 0.02 || t > until + 0.02) return null;
  const p = lin(t, at, until);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Sequence from={Math.round(at * fps) - offset} layout="none">
        <Video src={staticFile(`reel-account/${src}.mp4`)} trimBefore={Math.round(trim * fps)} playbackRate={rate} muted
          style={{ width: "100%", height: "100%", objectFit: "cover", scale: String(interpolate(p, [0, 1], zoom)), transformOrigin: origin }} />
      </Sequence>
      {dim ? <AbsoluteFill style={{ background: `rgba(16,20,28,${dim})` }} /> : null}
    </AbsoluteFill>
  );
};
const Scrim: React.FC<{ top?: number; bottom?: number }> = ({ top = 0.7, bottom = 0.75 }) => (
  <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(16,20,28,${top}) 0%, rgba(16,20,28,0) 26%, rgba(16,20,28,0) 62%, rgba(16,20,28,${bottom}) 100%)` }} />
);

/** Two-voice captions: the owner speaks in warm yellow, the Nova host in white (active word gold). */
const DuoCaptions: React.FC<{ until: number; top?: number; hide?: [number, number][] }> = ({ until, top = 1640, hide = [] }) => {
  const { t } = useT();
  if (t >= until || hide.some(([a, b]) => t >= a && t < b)) return null;
  const pages: Word[][] = [];
  let cur: Word[] = [];
  W.forEach((w, i) => {
    cur.push(w);
    const next = W[i + 1];
    if (cur.length >= 3 || !next || next.start - w.end > 0.25 || /[.؟?!،…:]$/.test(w.text) || who(next.start) !== who(w.start)) { pages.push(cur); cur = []; }
  });
  const page = pages.find((p, i) => t >= p[0].start - 0.05 && t < (pages[i + 1] ? pages[i + 1][0].start - 0.05 : p[p.length - 1].end + 0.4));
  if (!page) return null;
  const owner = who(page[0].start) === "O";
  return (
    <div style={{ position: "absolute", top, left: 70, right: 70, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "4px 20px", direction: "rtl", fontFamily: F.family, fontWeight: 900, fontSize: 66 * F.scale, lineHeight: 1.3 }}>
      {page.map((w, i) => {
        const on = t >= w.start - 0.03;
        const active = on && t < w.end + 0.08;
        const color = owner ? (active ? "#FFFFFF" : on ? "#F6C945" : "rgba(246,201,69,0.45)") : (active ? B.gold : on ? B.white : "rgba(255,255,255,0.4)");
        return <span key={i} style={{ color, textShadow: "0 0 3px rgba(0,0,0,0.85), 0 3px 14px rgba(0,0,0,0.95)" }}>{w.text.replace(/[.،,:!؟?«»…]/g, "")}</span>;
      })}
    </div>
  );
};

/** Gold quote card for what the head of Instagram said (text only, no photo of him). */
const Quote: React.FC<{ at: number; y: number; line: string; s?: number }> = ({ at, y, line, s = 1 }) => {
  const { t } = useAbs();
  const p = popAt(t, at, 0.4);
  if (p <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 540, top: y, translate: "-50% -50%", width: 860, padding: "34px 40px 30px", borderRadius: 30, background: "linear-gradient(165deg, rgba(40,22,22,0.92), rgba(16,20,28,0.94))", border: `2px solid ${B.gold}`, boxShadow: "0 30px 60px rgba(0,0,0,0.55), 0 0 40px rgba(216,165,40,0.25)", direction: "rtl", scale: String(p * s), opacity: Math.min(1, p * 2) }}>
      <div style={{ position: "absolute", right: 30, top: -60, ...font(150, B.gold), lineHeight: 1 }}>”</div>
      <div style={{ ...font(46, B.white), lineHeight: 1.45 }}>{line}</div>
      <div style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ width: 46, height: 3, background: B.gold }} />
        <div style={font(30, B.gold)}>آدم موسيري · رئيس إنستغرام</div>
      </div>
    </div>
  );
};

/** Chapter tag on Kling shots: big gold number + word not said in the caption. */
const Chapter: React.FC<{ n: string; title: string; at: number }> = ({ n, title, at }) => <ChapterHit n={n} title={title} at={at} top={210} />;

// 1 HOOK (0–4.3) one Kling shot with BOTH standing (k7-dialog, 25/11 v3): the owner talks and gestures first
// («خلصت ريل المحل… يلا، رح نزّله.»), Nova listens with his mouth closed, then raises his palm on «استنى استنى!».
// Clip action: owner talks 0–3.25, Nova reacts at 3.5 → rate 1.15 puts the reaction on the voice's 3.0.
const Scene1: React.FC = () => {
  const { t } = useAbs();
  const tp = useSpr(-0.2, 12, 0.6, 200);
  const title = 1 - lin(t, 2.8, 3.0);
  return (
    <>
      <Clip src="k7-dialog" at={0} until={CUT.s2} rate={1.15} zoom={[1.03, 1.08]} origin="50% 45%" />
      <Scrim top={0.7} bottom={0.55} />
      {title > 0 ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: 220, textAlign: "center", direction: "rtl", opacity: title }}>
          <div style={{ ...font(82, B.white, { textShadow: SHADOW }), scale: String(interpolate(tp, [0, 1], [1.5, 1])) }}>قبل ما تنزّل</div>
          <div style={{ ...font(118, B.gold, { textShadow: `${SHADOW}, 0 0 30px rgba(216,165,40,0.5)` }), scale: String(interpolate(tp, [0, 1], [1.8, 1])), marginTop: 6 }}>شوف هاد</div>
        </div>
      ) : null}
      <Sparks at={3.0} x={760} y={900} n={22} dist={320} />
    </>
  );
};

// 2 (4.3–7.95) «إذا نزّلته هيك… ما حدا رح يشوفه.» → views card slams «0»; owner: «شو؟! ليش؟»
const Scene2: React.FC = () => {
  const { t } = useAbs();
  const card = popAt(t, 5.3, 0.35);
  return (
    <>
      <Shop dark={0.15}><Duo o={[[0, "o2-shocked"], [6.59, "o4-wonder"]]} h={[[0, "m11-stop"], [6.4, "m9-calm"]]} inAt={CUT.s2} /></Shop>
      {card > 0 ? (
        <div style={{ position: "absolute", left: 540, top: 400, translate: "-50% -50%", display: "flex", alignItems: "center", gap: 26, padding: "26px 56px", borderRadius: 40, background: "rgba(16,20,28,0.85)", border: `3px solid ${RED}`, boxShadow: "0 0 50px rgba(224,38,58,0.5)", scale: String(card), direction: "rtl" }}>
          <svg width={86} height={86} viewBox="0 0 24 24" fill="none" stroke={RED} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx={12} cy={12} r={3} /></svg>
          <div style={font(130, RED)}>0</div>
          <div style={font(46, "rgba(255,255,255,0.8)")}>مشاهدة</div>
        </div>
      ) : null}
      <Sparks at={5.3} x={540} y={400} n={16} dist={260} color="255,120,120" />
    </>
  );
};

// 3 (7.95–11.5) «في تلات غلطات… كل أصحاب المحلات بيعملوها.» — three gold medals slam in, 1·2·3
const Scene3: React.FC = () => {
  const { t } = useAbs();
  const MW = 840, MH = MW * AR["e05-medals"];
  const m = popAt(t, 8.3, 0.4);
  return (
    <>
      <Shop dark={0.2}><Duo o={[[0, "o4-wonder"]]} h={[[0, "m12-three"]]} inAt={CUT.s3} /></Shop>
      {m > 0 ? (
        <Pic n="e05-medals" x={540} y={400} w={MW} s={m} glow={0.35}>
          {["1", "2", "3"].map((d, i) => {
            const at = 8.32 + i * 0.28;
            const p = popAt(t, at, 0.3);
            return p > 0 ? <div key={d} style={{ position: "absolute", left: MW * (0.17 + i * 0.33), top: MH * 0.5, translate: "-50% -50%", ...font(150, "#5a3a08", { textShadow: "0 2px 0 rgba(255,240,190,0.7)" }), scale: String(p), fontVariantNumeric: "tabular-nums" }}>{d}</div> : null;
          })}
        </Pic>
      ) : null}
      {[0, 1, 2].map((i) => <Pulse key={i} at={8.32 + i * 0.28} x={540 + (i - 1) * 280} y={400} />)}
    </>
  );
};

// 4 (11.5–16.55) «أول وحدة: بتشاركه عالستوري…» — chapter 01 on the Kling fence shot
const Scene4: React.FC = () => {
  const { t } = useAbs();
  const ring = popAt(t, 13.05, 0.35);
  return (
    <>
      <Clip src="k2-fence" at={CUT.s4} until={CUT.s5} zoom={[1.03, 1.1]} />
      <Scrim top={0.8} />
      <Chapter n="01" title="الستوري" at={11.62} />
      {ring > 0 ? (
        <div style={{ position: "absolute", left: 540, top: 820, translate: "-50% -50%", width: 210, height: 210, borderRadius: "50%", padding: 9, background: `conic-gradient(${B.gold}, #f6d77c, ${B.maroon}, ${B.gold})`, scale: String(ring), boxShadow: "0 0 40px rgba(216,165,40,0.6)" }}>
          <div style={{ width: "100%", height: "100%", borderRadius: "50%", background: B.ink, border: `6px solid ${B.ink}`, overflow: "hidden" }}>
            <Img src={el("o1-phone-happy")} style={{ width: "100%", height: "150%", objectFit: "cover", objectPosition: "50% 0%" }} />
          </div>
        </div>
      ) : null}
    </>
  );
};

// 5 (16.55–22.45) «الستوري بيشوفه يلي متابعينك أصلاً… ورئيس إنستغرام نفسه قالها: ما بيزيد الوصول.»
// (fix: crowds on both sides of the fence, nothing overlaps, no squeeze)
const Scene5: React.FC = () => {
  const { t } = useAbs();
  const fence = popAt(t, 16.6, 0.4);
  const fol = popAt(t, 17.2, 0.4);
  const crowd = popAt(t, 17.94, 0.45);
  const grey = lin(t, 18.3, 18.9);
  const lbl = lin(t, 18.4, 18.7);
  return (
    <>
      <Shop dark={0.5} />
      <Pic n="e02-crowd" x={150} y={690} w={330} s={crowd} filter={`grayscale(${grey}) brightness(${1 - grey * 0.4})`} />
      <Pic n="e02-crowd" x={930} y={690} w={330} s={crowd} filter={`grayscale(${grey}) brightness(${1 - grey * 0.4})`} />
      <Pic n="e04-fence" x={540} y={700} w={500} s={fence} glow={0.35} />
      <Pic n="e01-followers" x={540} foot={760} w={290} s={fol} />
      {lbl > 0 ? (
        <>
          <div style={{ position: "absolute", left: 540, top: 960, translate: "-50% 0", padding: "12px 30px", borderRadius: 24, background: `linear-gradient(170deg, #f6d77c, ${B.gold})`, ...font(36, B.ink), direction: "rtl", opacity: lbl }}>متابعينك</div>
          <div style={{ position: "absolute", left: 150, top: 900, translate: "-50% 0", ...font(32, "rgba(255,255,255,0.75)", { textShadow: SHADOW }), direction: "rtl", opacity: lbl, whiteSpace: "nowrap" }}>ناس جداد</div>
          <div style={{ position: "absolute", left: 930, top: 900, translate: "-50% 0", ...font(32, "rgba(255,255,255,0.75)", { textShadow: SHADOW }), direction: "rtl", opacity: lbl, whiteSpace: "nowrap" }}>ناس جداد</div>
        </>
      ) : null}
      <Quote at={19.2} y={1290} line="مشاركة منشورك عالستوري ما بتزوّد الوصول بشكل يُذكر." />
    </>
  );
};

// 6 (22.45–25.7) owner: «[sigh] إيه… مشان هيك ريلزاتي واقفة.» — flat views line behind him
const Scene6: React.FC = () => {
  const { t } = useAbs();
  const d = easeOut(lin(t, 23.0, 24.6));
  const pts = Array.from({ length: 30 }, (_, i) => {
    const x = 120 + i * 29;
    const y = i < 4 ? 520 - i * 40 : 400 + Math.sin(i * 1.7) * 6;
    return `${x},${y}`;
  });
  const n = Math.max(2, Math.floor(d * pts.length));
  return (
    <>
      <Shop dark={0.35} />
      <svg width={1080} height={700} style={{ position: "absolute", left: 0, top: 120 }}>
        <polyline points={pts.slice(0, n).join(" ")} fill="none" stroke={B.gold} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" style={{ filter: "drop-shadow(0 0 12px rgba(216,165,40,0.7))" }} />
        <line x1={110} y1={560} x2={980} y2={560} stroke="rgba(255,255,255,0.25)" strokeWidth={3} />
      </svg>
      {t >= 23.0 ? <div style={{ position: "absolute", left: 120, top: 430, ...font(40, "rgba(255,255,255,0.75)", { textShadow: SHADOW }), direction: "rtl" }}>مشاهدات</div> : null}
      <Owner poses={[[0, "o3-sigh"]]} x={540} top={760} w={760} inAt={22.47} />
    </>
  );
};

// 7 (25.7–29.8) «التانية: بتبعته لأهلك ورفقاتك… ليعملولك لايك.» — chapter 02 on the Kling family shot
const Scene7: React.FC = () => {
  const { t } = useAbs();
  return (
    <>
      <Clip src="k3-family" at={CUT.s7} until={CUT.s8} zoom={[1.03, 1.08]} rate={1.15} />
      <Scrim top={0.8} />
      <Chapter n="02" title="لايكات العيلة" at={25.82} />
      {[29.08, 29.2, 29.32].map((a, i) => {
        const p = popAt(t, a, 0.3);
        return p > 0 ? <div key={i} style={{ position: "absolute", left: 300 + i * 240, top: 900 - lin(t, a, a + 0.6) * 160, scale: String(p), opacity: 1 - lin(t, a + 0.4, a + 0.7) }}><Icon name="heart" size={110} color="#ff5a6e" stroke={2.6} /></div> : null;
      })}
    </>
  );
};

// 8 (29.8–31.8) owner: «مو هيك بيصير عليه تفاعل؟»
const Scene8: React.FC = () => (
  <Shop dark={0.15}><Duo o={[[0, "o4-wonder"]]} h={[[0, "m5-think"]]} inAt={CUT.s8} /></Shop>
);

// 9 (31.8–37.65) «هدول مو زباينك… وهالحركات، متل ما قال رئيس إنستغرام، غالباً ما بتزبط.» (fix: clean two-column layout)
const Scene9: React.FC = () => {
  const { t } = useAbs();
  const fam = popAt(t, 31.9, 0.4);
  const cus = popAt(t, 32.4, 0.4);
  const heart = popAt(t, 36.7, 0.35);
  const famOut = lin(t, 36.6, 36.8);
  const pill = (x: number, at: number, text: string, gold: boolean) => (
    <div style={{ position: "absolute", left: x, top: 930, translate: "-50% 0", padding: "12px 28px", borderRadius: 24, background: gold ? `linear-gradient(170deg, #f6d77c, ${B.gold})` : "rgba(255,255,255,0.14)", border: gold ? "none" : "2px solid rgba(255,255,255,0.3)", ...font(36, gold ? B.ink : B.white), direction: "rtl", whiteSpace: "nowrap", opacity: lin(t, at, at + 0.2) }}>{text}</div>
  );
  return (
    <>
      <Shop dark={0.5} />
      <Pic n="e03-family" x={280} y={700} w={440} s={fam} o={1 - famOut} />
      {pill(280, 32.0, "عيلتك ورفقاتك", false)}
      <Pic n="e02-crowd" x={810} y={700} w={420} s={cus} glow={0.3} />
      {pill(810, 32.5, "يلي بيشتروا منك", true)}
      {t >= 32.52 && famOut < 1 ? <XStamp at={32.52} x={280} y={700} size={300} /> : null}
      {heart > 0 ? <Pic n="e06-heart-broken" x={280} y={700} w={320} s={heart} /> : null}
      <Sparks at={36.78} x={280} y={700} n={18} dist={260} color="255,120,130" />
      <Quote at={34.98} y={1290} line="هالحيل أحياناً بتزبط، غالباً لأ… ولما منلاقيها منسكّرها." />
    </>
  );
};

// 10 (37.65–41.05) «والتالتة والأهم: بتفكّر حسابك «مسموم».» — chapter 03 on the Kling poison shot
const Scene10: React.FC = () => (
  <>
    <Clip src="k4-poison" at={CUT.s10} until={CUT.s11} zoom={[1.03, 1.1]} rate={1.2} />
    <Scrim top={0.8} />
    <Chapter n="03" title="حساب مسموم؟" at={37.75} />
  </>
);

// 11 (41.05–43.8) owner: «يعني لازم امسحه وابدأ من جديد؟» — he panics, the bin opens
const Scene11: React.FC = () => {
  const { t } = useAbs();
  const bin = popAt(t, 41.88, 0.4);
  return (
    <>
      <Shop dark={0.3} />
      <Pic n="e08-bin" x={800} foot={1460} w={330} s={bin} rot={Math.sin(t * 9) * (t < 42.6 ? 3 : 0)} />
      <Owner poses={[[0, "o5-worried"]]} x={360} top={640} w={700} inAt={41.07} />
    </>
  );
};

// 12 (43.8–50.0) «لأ! افتح «حالة الحساب» بالإعدادات… إذا محتواك بينعرض لغير المتابعين، حسابك سليم.»
// (fix: Nova stands behind the counter like the other scenes, card above him)
const ROWS = ["المحتوى المحذوف", "شو ما بينفع ينرشّح", "ميزات موقوفة عنك"];
const Scene12: React.FC = () => {
  const { t } = useAbs();
  const gear = popAt(t, 44.3, 0.4);
  const card = popAt(t, 44.9, 0.4);
  const shield = popAt(t, 48.86, 0.4);
  const out = lin(t, 48.6, 48.9);
  return (
    <>
      <Shop dark={0.35}><Host poses={[[0, "m9-calm"], [44.3, "m2-point-up"], [48.86, "m4-present"]]} x={540} top={BEHIND} w={HW_} inAt={CUT.s12 - 1} words={HW} /></Shop>
      <Pic n="e09-gear" x={900} y={250} w={200} s={gear} rot={t * 40} glow={0.25} o={1 - out * 0.7} />
      {card > 0 && out < 1 ? (
        <div style={{ position: "absolute", left: 540, top: 500, translate: "-50% -50%", width: 780, padding: "36px 44px", borderRadius: 40, background: "linear-gradient(170deg, rgba(28,32,41,0.97), rgba(18,21,28,0.97))", border: "2px solid rgba(255,255,255,0.14)", boxShadow: "0 40px 80px rgba(0,0,0,0.6)", direction: "rtl", scale: String(card * (1 - out * 0.25)), opacity: 1 - out }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <Icon name="users" size={54} color={B.white} stroke={2} />
            <div style={font(50)}>حالة الحساب</div>
          </div>
          <div style={{ height: 2, background: "rgba(255,255,255,0.12)", margin: "22px 0 6px" }} />
          {ROWS.map((r, i) => {
            const at = 46.4 + i * 0.45;
            const ok = popAt(t, at, 0.3);
            return (
              <div key={r} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 0", borderBottom: i < 2 ? "2px solid rgba(255,255,255,0.07)" : "none" }}>
                <div style={font(38, "rgba(255,255,255,0.88)")}>{r}</div>
                <div style={{ width: 62, height: 62, borderRadius: "50%", background: ok > 0 ? "#2f9e55" : "rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", scale: String(ok > 0 ? ok : 1) }}>{ok > 0 ? <Icon name="check" size={40} color="#fff" stroke={3.4} /> : null}</div>
              </div>
            );
          })}
          <div style={{ marginTop: 12, ...font(24, "rgba(255,255,255,0.4)") }}>إعادة رسم توضيحية</div>
        </div>
      ) : null}
      {shield > 0 ? (
        <Pic n="e10-shield" x={540} y={470} w={380} s={shield} glow={0.45}>
          <div style={{ position: "absolute", left: "50%", top: "46%", translate: "-50% -50%" }}><Icon name="check" size={170} color={B.gold} stroke={3.2} draw={easeOut(lin(t, 49.0, 49.4))} /></div>
        </Pic>
      ) : null}
      <Sparks at={48.9} x={540} y={470} n={26} dist={380} />
    </>
  );
};

// 13 (50.0–52.4) «المشكلة بالأفكار.» — the bulb lights up (Kling)
const Scene13: React.FC = () => (
  <>
    <Clip src="k5-bulb" at={CUT.s13} until={CUT.s14} trim={0.6} rate={1.3} zoom={[1.05, 1.16]} origin="50% 25%" />
    <Scrim top={0.4} bottom={0.8} />
  </>
);

// 14 (52.4–57.95) «الريلز تبعي كانت تجيب شي ميتين وخمسين مشاهدة… غيّرت الأفكار، ووصلت لتلات آلاف ونص.» — our real numbers
const BARS: [number, number, string, string][] = [[53.3, 250, "قبل", "معدّل ريلزاتي القديمة"], [56.45, 3548, "بعد", "ريل «كلود صار يتفرّج»"]];
const Scene14: React.FC = () => {
  const { t } = useAbs();
  const box = popAt(t, 52.45, 0.4);
  const MAXH = 760;
  return (
    <>
      <Shop dark={0.6} />
      {box > 0 ? (
        <div style={{ position: "absolute", left: 140, top: 300, width: 800, height: 1150, scale: String(box), direction: "rtl" }}>
          <div style={font(60, B.gold)}>مشاهدات</div>
          <div style={{ ...font(38, "rgba(255,255,255,0.75)"), marginTop: 8 }}>أرقام حسابي الحقيقية</div>
          <div style={{ position: "absolute", left: 60, right: 60, bottom: 160, height: 3, background: "rgba(255,255,255,0.3)" }} />
          {BARS.map(([at, v, lbl, sub], i) => {
            const g = easeOut(lin(t, at, at + 0.6));
            const h = Math.max(10, (v / 3548) * MAXH * g);
            const n = Math.round(v * g);
            return t >= at - 0.05 ? (
              <div key={lbl} style={{ position: "absolute", right: 120 + i * 330, bottom: 163, width: 220, display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div style={{ ...font(64, i ? B.gold : B.white, { textShadow: SHADOW }), direction: "ltr", fontVariantNumeric: "tabular-nums" }}>{n.toLocaleString("en-US")}</div>
                <div style={{ width: 220, height: h, marginTop: 12, borderRadius: "18px 18px 4px 4px", background: i ? `linear-gradient(180deg, #f6d77c, ${B.gold})` : "rgba(255,255,255,0.35)", boxShadow: i ? "0 0 50px rgba(216,165,40,0.55)" : "none" }} />
                <div style={{ position: "absolute", bottom: -76, ...font(46, B.white) }}>{lbl}</div>
                <div style={{ position: "absolute", top: "100%", marginTop: 76, width: 280, textAlign: "center", ...font(28, "rgba(255,255,255,0.65)"), lineHeight: 1.3 }}>{sub}</div>
              </div>
            ) : null;
          })}
        </div>
      ) : null}
      <Sparks at={57.0} x={430} y={560} n={24} dist={340} />
    </>
  );
};

// 15 (57.95–60.0) owner: «طب فيني أعمل هيك بمحلي؟»
const Scene15: React.FC = () => (
  <Shop dark={0.12}><Duo o={[[0, "o6-excited"]]} h={[[0, "m9-calm"]]} inAt={CUT.s15} /></Shop>
);

// 16 CTA (60.0–65.5) «أكيد! اكتب «حساب» بالتعليقات… وببعتلك خطة أفكار كاملة لمحلك.»
// (fix: both behind the counter; Nova stays while he talks, the owner types the comment)
const KEY = "حساب";
const Scene16: React.FC = () => {
  const { t } = useAbs();
  const bar = useSpr(60.6, 12, 0.55, 170);
  const n = Math.floor(lin(t, 61.2, 61.55) * KEY.length + 0.001);
  const sent = lin(t, 62.2, 62.5);
  const nb = popAt(t, 62.55, 0.45);
  const NW = 520, NH = NW * AR["e12-notebook"];
  return (
    <>
      <Shop dark={0.3}><Duo o={[[0, "o7-typing"], [63.4, "o8-thumbs-up"]]} h={[[0, "m7-point-down"], [62.6, "m4-present"]]} inAt={CUT.s16} /></Shop>
      {t >= 60.6 && sent < 1 ? (
        <div style={{ position: "absolute", left: 120, top: 330 + (1 - bar) * 160 - easeOut(sent) * 200, width: 840, height: 132, borderRadius: 66, background: "rgba(16,20,28,0.75)", border: "2px solid rgba(255,255,255,0.28)", boxShadow: "0 24px 50px rgba(0,0,0,0.45)", opacity: Math.min(1, bar * 2.5) * (1 - sent), scale: String(1 - sent * 0.4), display: "flex", alignItems: "center", direction: "rtl", padding: "0 22px", gap: 26, boxSizing: "border-box", backdropFilter: "blur(6px)" }}>
          <div style={{ width: 88, height: 88, borderRadius: "50%", background: "linear-gradient(140deg, #B7AAB1, #5B5E5C)", flexShrink: 0 }} />
          <div style={{ flex: 1, ...font(62, n ? B.white : "rgba(255,255,255,0.4)") }}>{n ? KEY.slice(0, n) : "أضف تعليق"}</div>
          <div style={{ width: 88, height: 88, borderRadius: "50%", background: B.gold, display: "flex", alignItems: "center", justifyContent: "center", scale: String(1 + 0.25 * Math.sin(lin(t, 62.0, 62.2) * Math.PI)), flexShrink: 0 }}><Icon name="send" size={50} color="#10141C" stroke={2.4} /></div>
        </div>
      ) : null}
      <Sparks at={61.55} x={540} y={396} n={18} dist={300} />
      {nb > 0 ? (
        <Pic n="e12-notebook" x={540} y={400} w={NW} s={nb} glow={0.3} rot={-3}>
          <div style={{ position: "absolute", left: NW * 0.56, top: NH * 0.2, width: NW * 0.3 }}>
            {[0, 1, 2, 3, 4].map((i) => {
              const at = 63.2 + i * 0.22;
              const p = easeOut(lin(t, at, at + 0.25));
              return (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: NH * 0.07 }}>
                  <div style={{ width: 20, height: 20, borderRadius: 6, background: p > 0.5 ? B.gold : "rgba(91,24,23,0.25)" }} />
                  <div style={{ height: 9, width: `${70 * p}%`, borderRadius: 5, background: "rgba(91,24,23,0.45)" }} />
                </div>
              );
            })}
          </div>
        </Pic>
      ) : null}
    </>
  );
};

// 17 (65.5–69.95) «وإذا بدّك حدا يمسكلك الحساب كلّه… نحنا بنوفا جاهزين.» — Nova talks (code), NOVA LABS on «بنوفا»
const Scene17: React.FC = () => {
  const { t } = useAbs();
  const nova = popAt(t, 68.42, 0.4);
  return (
    <>
      <Shop dark={0.15}><Duo o={[[0, "o8-thumbs-up"]]} h={[[0, "m4-present"], [68.42, "m1-hello"]]} inAt={CUT.s17} /></Shop>
      {nova > 0 ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: 300, textAlign: "center", ...font(78, B.gold, { letterSpacing: 14, textShadow: `${SHADOW}, 0 0 40px rgba(216,165,40,0.7)` }), direction: "ltr", scale: String(nova), opacity: Math.min(1, nova * 2) }}>NOVA LABS</div>
      ) : null}
      <Sparks at={68.45} x={540} y={340} n={26} dist={420} />
    </>
  );
};

// 18 (69.95–75.1) no voice: the two celebrate (Kling k6), then the end card
const Scene18: React.FC = () => {
  const { t } = useAbs();
  const out = 1 - lin(t, CUT.card - 0.25, CUT.card - 0.05);
  return (
    <>
      <AbsoluteFill style={{ opacity: out }}>
        <Clip src="k6-end" at={CUT.s18} until={CUT.card} trim={1.6} zoom={[1.04, 1.1]} />
        <Scrim top={0.5} bottom={0.3} />
      </AbsoluteFill>
      {t >= CUT.card ? <EndCard at={CUT.card} line1="حسابك مو مسموم" line1At={CUT.card + 0.25} line2="بدّه أفكار" line2At={CUT.card + 0.5} line2Size={140} /> : null}
    </>
  );
};

export const ReelAccount: React.FC = () => {
  const { fps } = useT();
  const s = (sec: number) => Math.round(sec * fps);
  const sfx = (name: string) => staticFile(`sfx/${name}.mp3`);
  const S = (name: string, at: number, vol: number) => <Sequence key={`${name}${at}`} from={Math.max(0, s(at))} name={`sfx ${name} ${at}`}><Audio src={sfx(name)} volume={vol * 0.66} /></Sequence>;
  const scenes: [number, number, string, React.FC, string?, string?][] = [
    [0, CUT.s2, "1 Hook dialogue (Kling)", Scene1, undefined, "zoom"],
    [CUT.s2, CUT.s3, "2 Zero views", Scene2, "zoom", "whipL"],
    [CUT.s3, CUT.s4, "3 Three mistakes", Scene3, "whipL", "zoom"],
    [CUT.s4, CUT.s5, "4 Story (Kling)", Scene4, "zoom", "whipR"],
    [CUT.s5, CUT.s6, "5 Followers only", Scene5, "whipR", "glitch"],
    [CUT.s6, CUT.s7, "6 Sigh", Scene6, "glitch", "zoom"],
    [CUT.s7, CUT.s8, "7 Family (Kling)", Scene7, "zoom", "whipL"],
    [CUT.s8, CUT.s9, "8 Owner asks", Scene8, "whipL", "whipR"],
    [CUT.s9, CUT.s10, "9 Not customers", Scene9, "whipR", "glitch"],
    [CUT.s10, CUT.s11, "10 Poison (Kling)", Scene10, "glitch", "zoom"],
    [CUT.s11, CUT.s12, "11 Delete?", Scene11, "zoom", "whipL"],
    [CUT.s12, CUT.s13, "12 Account status", Scene12, "whipL", "zoom"],
    [CUT.s13, CUT.s14, "13 Bulb (Kling)", Scene13, "zoom", "whipR"],
    [CUT.s14, CUT.s15, "14 Real numbers", Scene14, "whipR", "zoom"],
    [CUT.s15, CUT.s16, "15 Owner excited", Scene15, "zoom", "whipL"],
    [CUT.s16, CUT.s17, "16 CTA", Scene16, "whipL", "zoom"],
    [CUT.s17, CUT.s18, "17 Nova", Scene17, "zoom", "zoom"],
    [CUT.s18, CUT.end, "18 Celebrate (Kling)", Scene18, "zoom", undefined],
  ];
  const cuts = scenes.slice(1).map((x) => x[0]);
  return (
    <AbsoluteFill style={{ backgroundColor: B.ink }}>
      <Shake hits={HITS}>
        {scenes.map(([a, b, name, C, inFx, outFx]) => (
          <Span key={name} from={a} to={b} name={name}>
            <SceneFx from={a} to={b} inFx={inFx as never} outFx={outFx as never}><C /></SceneFx>
          </Span>
        ))}
      </Shake>

      <Grade />
      <DuoCaptions until={CUT.capEnd} top={1640} />
      {cuts.map((c) => <LightSweep key={c} at={c} dur={0.4} />)}
      <FilmLook />
      <Wordmark />
      <Progress end={CUT.end} />

      {/* ---------- audio ---------- */}
      <Audio src={staticFile("reel-account/voice.wav")} volume={0.7} />
      <Audio src={sfx("music-bed")} volume={(f) => interpolate(f / fps, [0, 1.2, 1.5, CUT.capEnd, CUT.capEnd + 0.5, CUT.end - 0.8, CUT.end], [0.02, 0.02, 0.05, 0.05, 0.075, 0.075, 0], clamp)} />
      {/* hook */}
      {S("riser", 0.0, 0.14)}{S("swipe", 1.0, 0.16)}{S("bass-hit", 2.96, 0.42)}{S("impact", 3.0, 0.16)}
      {/* zero views */}
      {S("whoosh", CUT.s2 - 0.22, 0.3)}{S("stamp", 5.3, 0.32)}{S("impact", 5.3, 0.14)}
      {/* three mistakes */}
      {S("whoosh", CUT.s3 - 0.22, 0.3)}{[8.32, 8.6, 8.88].map((c) => S("ding", c, 0.2))}
      {/* story */}
      {S("whoosh", CUT.s4 - 0.22, 0.32)}{S("bass-hit", 11.62, 0.3)}{S("pop", 13.05, 0.2)}
      {/* followers only */}
      {S("whip", CUT.s5 - 0.15, 0.32)}{S("pop", 16.6, 0.2)}{S("pop", 17.2, 0.18)}{S("swipe", 17.94, 0.2)}{S("card-flip", 19.2, 0.26)}
      {/* sigh */}
      {S("glitch", CUT.s6 - 0.1, 0.22)}{S("swipe", 23.0, 0.16)}
      {/* family */}
      {S("whoosh", CUT.s7 - 0.22, 0.3)}{S("bass-hit", 25.82, 0.3)}{S("pop", 29.08, 0.18)}{S("pop", 29.2, 0.16)}{S("pop", 29.32, 0.14)}
      {/* owner asks + not customers */}
      {S("whip", CUT.s8 - 0.15, 0.3)}{S("whip", CUT.s9 - 0.15, 0.3)}{S("pop", 31.9, 0.2)}{S("pop", 32.4, 0.2)}{S("stamp", 32.52, 0.3)}{S("card-flip", 34.98, 0.24)}{S("impact", 36.7, 0.18)}
      {/* poison */}
      {S("glitch", CUT.s10 - 0.1, 0.25)}{S("bass-hit", 37.75, 0.32)}{S("bass-hit", 40.18, 0.36)}
      {/* delete? */}
      {S("whoosh", CUT.s11 - 0.22, 0.3)}{S("card-flip", 41.88, 0.24)}
      {/* account status */}
      {S("whip", CUT.s12 - 0.15, 0.32)}{S("swipe", 44.3, 0.2)}{S("pop", 44.9, 0.22)}{ROWS.map((_, i) => S("tick", 46.4 + i * 0.45, 0.2))}{S("ding", 48.86, 0.3)}{S("bass-hit", 48.84, 0.3)}
      {/* bulb + numbers */}
      {S("whoosh", CUT.s13 - 0.22, 0.3)}{S("neon", 50.3, 0.26)}{S("whip", CUT.s14 - 0.15, 0.3)}{S("slot", 53.3, 0.16)}{S("slot", 56.45, 0.2)}{S("bass-hit", 56.46, 0.36)}{S("ding", 57.0, 0.26)}
      {/* owner excited + CTA */}
      {S("whoosh", CUT.s15 - 0.22, 0.3)}{S("whip", CUT.s16 - 0.15, 0.3)}{S("pop", 60.6, 0.22)}{[61.2, 61.32, 61.44].map((c) => S("tick", c, 0.22))}{S("whoosh", 62.2, 0.26)}{S("notif", 62.55, 0.32)}{[0, 1, 2, 3, 4].map((i) => S("tick", 63.2 + i * 0.22, 0.16))}
      {/* nova */}
      {S("whoosh", CUT.s17 - 0.22, 0.32)}{S("riser", 67.0, 0.12)}{S("neon", 68.42, 0.24)}{S("bass-hit", 68.42, 0.3)}{S("whoosh", CUT.s18 - 0.2, 0.3)}{S("ding", CUT.s18 + 0.6, 0.2)}{S("whoosh", CUT.card - 0.2, 0.32)}
    </AbsoluteFill>
  );
};
