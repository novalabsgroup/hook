// «اسأل شات جي بي تي هلق: مين أحسن محل بشغلي بمدينتي؟… طلع اسمك؟» (23/11) — AI recommendations decide where the
// customer goes; ChatGPT picks from what it finds about you (reviews, location, info on the map). Keyword «ترشيح» → 5 steps.
// News hook: OpenAI «Businesses in ChatGPT» beta 10/11/2026 (shops can only claim US listings for now → we teach the
// universal part: be findable). Host = «شخصية نوفا» (src/host.tsx, m10-phone is new). New ChatGPT images in
// public/elements/recommend/ (video/reel-ai-recommend/element-prompts.md). The ChatGPT mark = the official file laid on a
// blank generated tile. On-screen text never repeats the captions at that moment.
import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { B, clamp } from "./brand";
import { Span, Word, useAbs, useT } from "./kit";
import { FilmLook, LightSweep } from "./cine";
import { Captions, EndCard, Grade, Progress, SHADOW, Wordmark } from "./novapro";
import { FONTS } from "./novafonts";
import { Hit, Icon, Pulse, SceneFx, Shake, Sparks, XStamp, easeOut, useSpr } from "./motion";
import { Host } from "./host";
import words from "./reelrec-words.json";

const CUT = { s2: 4.6, s3: 8.9, s4: 13.45, s5: 18.98, s6: 23.05, capEnd: 27.85, card: 28.0, end: 30.5 };
export const REELREC_SECONDS = CUT.end;
const F = FONTS.alexandria;
const RED = "#E0263A";
const lin = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], clamp);
const font = (size: number, color: string = B.white, extra: React.CSSProperties = {}): React.CSSProperties => ({ fontFamily: F.family, fontWeight: 900, fontSize: size, color, ...extra });
const W = words as Word[];
const HITS: Hit[] = [[0.4, 10], [3.74, 22], [7.46, 14], [9.98, 22], [15.8, 12], [16.84, 12], [19.46, 14], [24.6, 18], [26.36, 16]];

const AR: Record<string, number> = {
  "c01-customer": 951 / 560, "c02-customer-walk": 927 / 763, "e01-my-shop": 925 / 987, "e02-rival-shop": 870 / 937, "e03-podium": 487 / 928,
  "e04-phone": 933 / 481, "e05-tile": 929 / 838, "e06-magnifier": 944 / 918, "e07-stars": 338 / 939, "e08-pin": 905 / 608, "e09-clipboard": 1017 / 714,
};
const el = (n: string) => staticFile(`elements/recommend/${n}.png`);
const popAt = (t: number, at: number, dur = 0.35) => {
  const x = lin(t, at, at + dur);
  if (x <= 0) return 0;
  const c1 = 1.70158, c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};

const Bg: React.FC<{ dark?: number }> = ({ dark = 0 }) => {
  const { t } = useAbs();
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: B.ink }}>
      <Img src={staticFile("elements/recommend/backdrop.jpg")} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", scale: String(1.05 + t * 0.003), transformOrigin: "50% 20%" }} />
      {dark ? <AbsoluteFill style={{ background: `rgba(16,20,28,${dark})` }} /> : null}
    </AbsoluteFill>
  );
};

const Pic: React.FC<{ n: string; x: number; y?: number; foot?: number; w?: number; h?: number; o?: number; s?: number; rot?: number; glow?: number; filter?: string; children?: React.ReactNode; flip?: boolean }> = ({ n, x, y = 0, foot, w, h, o = 1, s = 1, rot = 0, glow = 0, filter = "", children, flip }) => {
  const ar = AR[n] ?? 1;
  const ww = w ?? (h ?? 100) / ar;
  const hh = h ?? ww * ar;
  if (o <= 0.001) return null;
  const top = foot !== undefined ? foot - hh : y - hh / 2;
  return (
    <div style={{ position: "absolute", left: x - ww / 2, top, width: ww, height: hh, opacity: Math.min(1, o), scale: flip ? `${-s} ${s}` : String(s), rotate: `${rot}deg`, transformOrigin: foot !== undefined ? "50% 100%" : "50% 50%" }}>
      {glow ? <div style={{ position: "absolute", left: -ww * 0.2, top: -hh * 0.15, width: ww * 1.4, height: hh * 1.3, borderRadius: "50%", background: `radial-gradient(ellipse, rgba(216,165,40,${glow}), transparent 65%)`, filter: "blur(20px)" }} /> : null}
      <Img src={el(n)} style={{ position: "absolute", inset: 0, width: ww, height: hh, filter: `drop-shadow(0 18px 22px rgba(0,0,0,0.6)) ${filter}` }} />
      {children}
    </div>
  );
};

/** Small cream name card; `blur` hides the name (examples only). */
const NameCard: React.FC<{ x: number; y: number; text: string; s: number; blur?: boolean; hot?: boolean; rot?: number }> = ({ x, y, text, s, blur, hot, rot = 0 }) => (
  s > 0 ? (
    <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", padding: "14px 26px", borderRadius: 18, background: hot ? `linear-gradient(170deg, #f6d77c, ${B.gold})` : "linear-gradient(170deg, #f7efde, #eadcbd)", boxShadow: hot ? "0 0 40px rgba(216,165,40,0.8), 0 14px 30px rgba(0,0,0,0.5)" : "0 14px 30px rgba(0,0,0,0.5)", ...font(34, hot ? B.ink : B.maroon), direction: "rtl", whiteSpace: "nowrap", scale: String(s), rotate: `${rot}deg` }}>
      <span style={{ filter: blur ? "blur(7px)" : "none" }}>{text}</span>
    </div>
  ) : null
);

// 1 HOOK (0–4.6) «اسأل شات جي بي تي هلق: مين أحسن محل بشغلي بمدينتي؟… طلع اسمك؟»
const PH = { x: 650, y: 1060, w: 400 };
const ASK = "شو أطيب محل حلويات قريب مني؟";
const Scene1: React.FC = () => {
  const { t } = useAbs();
  const tile = popAt(t, -0.2, 0.45);
  const ph = useSpr(0.6, 12, 0.6, 160);
  const h = PH.w * AR["e04-phone"];
  const n = Math.floor(lin(t, 1.4, 2.9) * ASK.length + 0.001);
  const think = t >= 3.0 && t < 3.72;
  const q = popAt(t, 3.72, 0.3);
  const TW = 240, TH = TW * AR["e05-tile"];
  return (
    <>
      <Bg />
      {/* the ChatGPT tile: blank generated slab + the exact mark */}
      <div style={{ position: "absolute", left: 540 - TW / 2, top: 330 - TH / 2, width: TW, height: TH, scale: String(tile), opacity: Math.min(1, tile * 2) }}>
        <div style={{ position: "absolute", left: -TW * 0.3, top: -TH * 0.3, width: TW * 1.6, height: TH * 1.6, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,226,160,0.35), transparent 62%)" }} />
        <Img src={el("e05-tile")} style={{ position: "absolute", inset: 0, width: TW, height: TH, filter: "drop-shadow(0 30px 40px rgba(0,0,0,0.7))" }} />
        <div style={{ position: "absolute", left: TW * 0.5 - TW * 0.28, top: TH * 0.5 - TW * 0.3, width: TW * 0.56, height: TW * 0.56, transform: "skewY(-4deg)" }}>
          <Img src={staticFile("elements/aiask/logo-gpt.png")} style={{ width: "100%", height: "100%", objectFit: "contain", filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.5))" }} />
        </div>
        <div style={{ position: "absolute", top: TH + 6, left: -80, right: -80, textAlign: "center", ...font(36, "rgba(255,255,255,0.92)"), direction: "ltr", textShadow: SHADOW }}>ChatGPT</div>
      </div>
      {/* the phone: the question types, the AI thinks */}
      <div style={{ position: "absolute", left: PH.x - PH.w / 2, top: PH.y - h / 2 + (1 - ph) * 900, width: PH.w, height: h }}>
        <Img src={el("e04-phone")} style={{ position: "absolute", inset: 0, width: PH.w, height: h, filter: "drop-shadow(0 40px 50px rgba(0,0,0,0.7))" }} />
        <div style={{ position: "absolute", left: PH.w * 0.075, right: PH.w * 0.075, top: h * 0.05, bottom: h * 0.035, borderRadius: PH.w * 0.13, overflow: "hidden", background: "linear-gradient(180deg, #17171c, #0d0e12)" }}>
          {n > 0 ? <div style={{ position: "absolute", right: 16, top: 90, maxWidth: 290, padding: "14px 20px", borderRadius: "24px 24px 6px 24px", background: "#2f2f37", ...font(28), direction: "rtl", lineHeight: 1.4 }}>{ASK.slice(0, n)}</div> : null}
          {think ? <div style={{ position: "absolute", left: 20, top: 230, display: "flex", gap: 10 }}>{[0, 1, 2].map((i) => <div key={i} style={{ width: 16, height: 16, borderRadius: 8, background: "rgba(255,255,255,0.7)", opacity: 0.35 + 0.65 * Math.abs(Math.sin(t * 7 + i)) }} />)}</div> : null}
        </div>
      </div>
      {q > 0 ? <div style={{ position: "absolute", left: 790, top: 520, ...font(220, B.gold, { textShadow: `${SHADOW}, 0 0 40px rgba(216,165,40,0.8)` }), scale: String(q), rotate: `${Math.sin((t - 3.72) * 5) * 8}deg` }}>؟</div> : null}
      <Sparks at={3.74} x={880} y={660} n={20} dist={300} />
      <Host poses={[[0, "m10-phone"], [3.74, "m3-shocked"]]} x={210} top={1080} w={420} inAt={0.05} words={W} />
    </>
  );
};

// 2 (4.6–8.9) «كتير ناس صارت تسأله بدل غوغل… وهو بيعطي كم اسم بس.» — people turn to the AI; it puts 3 names on a podium
const Scene2: React.FC = () => {
  const { t } = useAbs();
  const bar = lin(t, 4.7, 5.0) * (1 - lin(t, 6.2, 6.6));
  const strike = easeOut(lin(t, 6.5, 6.8));
  const pod = popAt(t, 7.12, 0.4);
  const PW = 720, PHh = PW * AR["e03-podium"];
  return (
    <>
      <Bg dark={0.1} />
      {/* the old search bar gets struck */}
      {bar > 0.01 || t < 6.8 ? (
        <div style={{ position: "absolute", left: 140, top: 360, width: 800, height: 110, borderRadius: 55, background: "rgba(255,255,255,0.12)", border: "2px solid rgba(255,255,255,0.25)", display: "flex", alignItems: "center", gap: 20, padding: "0 34px", direction: "rtl", opacity: Math.max(bar, 0.001) }}>
          <Icon name="search" size={46} color="rgba(255,255,255,0.7)" stroke={2.4} />
          <div style={{ flex: 1, height: 14, borderRadius: 7, background: "rgba(255,255,255,0.25)" }} />
          <div style={{ position: "absolute", left: 30, right: 30, top: "50%", height: 10, borderRadius: 5, background: RED, width: `${strike * 92}%`, rotate: "-4deg" }} />
        </div>
      ) : null}
      {/* customers walk toward the AI */}
      {[0, 1, 2, 3, 4].map((i) => {
        const p = popAt(t, 4.9 + i * 0.12, 0.3);
        const walk = easeOut(lin(t, 5.8, 6.8));
        return p > 0 ? <Pic key={i} n="c01-customer" x={150 + i * 190 + walk * (540 - (150 + i * 190)) * 0.25} foot={interpolate(walk, [0, 1], [880, 820])} h={200} s={p} o={p * 2 * (1 - lin(t, 6.9, 7.2))} /> : null;
      })}
      {/* only a few names make it */}
      {pod > 0 ? (
        <Pic n="e03-podium" x={540} y={1150} w={PW} s={pod} o={pod * 2} glow={0.25}>
          <NameCard x={PW * 0.5} y={-PHh * 0.05} text="محل حلويات" s={popAt(t, 7.46, 0.3)} blur />
          <NameCard x={PW * 0.18} y={PHh * 0.22} text="حلويات الشام" s={popAt(t, 7.66, 0.3)} blur rot={-4} />
          <NameCard x={PW * 0.84} y={PHh * 0.38} text="سويت هاوس" s={popAt(t, 7.86, 0.3)} blur rot={4} />
        </Pic>
      ) : null}
      {t >= 7.46 ? <div style={{ position: "absolute", left: 0, right: 0, top: 1440, textAlign: "center", ...font(26, "rgba(255,255,255,0.55)") }}>مثال</div> : null}
      <Sparks at={7.5} x={540} y={1060} n={18} dist={300} />
    </>
  );
};

// 3 (8.9–13.45) «وإذا اسمك مو منهن؟ زبونك راح لغيرك… وإنت ما عرفت.»
const Scene3: React.FC = () => {
  const { t } = useAbs();
  const mine = popAt(t, 8.95, 0.4);
  const rival = popAt(t, 9.1, 0.4);
  const walk = easeOut(lin(t, 10.56, 11.8));
  const dim = lin(t, 12.0, 12.6);
  return (
    <>
      <Bg dark={0.14} />
      <Pic n="e01-my-shop" x={280} y={880} w={420} s={mine} o={mine * 2} filter={`brightness(${1 - dim * 0.45}) saturate(${1 - dim * 0.5})`} />
      <NameCard x={280} y={600} text="محلّك" s={popAt(t, 9.2, 0.3)} />
      {t >= 9.98 ? <XStamp at={9.98} x={280} y={880} size={260} /> : null}
      <Pic n="e02-rival-shop" x={800} y={880} w={420} s={rival} o={rival * 2} glow={0.35} />
      {/* the customer leaves you for the shop next door */}
      {t >= 10.4 ? (
        walk < 0.98
          ? <Pic n="c02-customer-walk" x={interpolate(walk, [0, 1], [300, 760])} foot={1330 - Math.abs(Math.sin(walk * Math.PI * 4)) * 14} h={250} o={lin(t, 10.4, 10.6)} />
          : <Pic n="c02-customer-walk" x={760} foot={1330} h={250} o={1 - lin(t, 12.2, 12.6)} />
      ) : null}
      <Sparks at={11.8} x={800} y={1000} n={16} dist={240} />
      <Host poses={[[0, "m8-facepalm"]]} x={150} top={1200} w={300} inAt={12.0} words={W} />
    </>
  );
};

// 4 (13.45–18.98) «هو بيختار من يلي بيلاقيه عنك: تقييماتك، موقعك، ومعلوماتك عالخريطة.»
const STOPS: [number, number, number][] = [[13.6, 540, 900], [15.78, 540, 600], [16.82, 300, 1090], [17.6, 770, 1090]];
const Scene4: React.FC = () => {
  const { t } = useAbs();
  let a = STOPS[0], b = STOPS[0];
  for (let i = 0; i < STOPS.length; i++) if (t >= STOPS[i][0]) { a = STOPS[i]; b = STOPS[Math.min(i + 1, STOPS.length - 1)]; }
  const seg = b[0] > a[0] ? easeOut(lin(t, b[0] - 0.35, b[0])) : 0;
  const mx = a[1] + (b[1] - a[1]) * seg + Math.sin(t * 3) * 14;
  const my = a[2] + (b[2] - a[2]) * seg + Math.cos(t * 2.6) * 10;
  const mag = popAt(t, 13.55, 0.4);
  const stars = popAt(t, 15.78, 0.35);
  const pin = popAt(t, 16.82, 0.35);
  const info = popAt(t, 17.6, 0.35);
  return (
    <>
      <Bg dark={0.12} />
      <Pic n="e07-stars" x={540} y={600} w={640} s={stars} o={stars * 2} glow={0.35} />
      <Pic n="e08-pin" x={300} y={1090} w={230} s={pin} o={pin * 2} glow={0.35} />
      {info > 0 ? (
        <div style={{ position: "absolute", left: 770, top: 1090, translate: "-50% -50%", width: 360, padding: "26px 30px", borderRadius: 26, background: "linear-gradient(170deg, #f7efde, #eadcbd)", boxShadow: "0 20px 40px rgba(0,0,0,0.55)", direction: "rtl", scale: String(info) }}>
          <div style={font(36, B.maroon)}>محلّك</div>
          {[["store", 220], ["users", 180], ["send", 200]].map(([ic, w], i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 14 }}>
              <Icon name={ic as string} size={30} color={B.maroon} stroke={2.2} />
              <div style={{ width: w as number, height: 14, borderRadius: 7, background: "rgba(91,24,23,0.3)" }} />
            </div>
          ))}
        </div>
      ) : null}
      {/* the AI's magnifier looks for you */}
      <Pic n="e06-magnifier" x={mx + 60} y={my + 60} w={300} s={mag} o={mag * 2} rot={-10 + Math.sin(t * 2) * 6} />
      <Pulse at={15.8} x={540} y={600} />
      <Pulse at={16.84} x={300} y={1090} />
      <Pulse at={18.28} x={770} y={1090} />
    </>
  );
};

// 5 CTA (18.98–23.05) «اكتب ترشيح بالتعليقات… وببعتلك خمس خطوات ليرشّحك.»
const KEY = "ترشيح";
const STEPS = ["بروفايل غوغل كامل", "تقييمات حقيقية + ردودك", "نفس الاسم والرقم دايماً", "صفحة فيها معلوماتك", "بوستات بتذكر منطقتك"];
const Scene5: React.FC = () => {
  const { t } = useAbs();
  const bar = useSpr(19.05, 12, 0.55, 170);
  const n = Math.floor(lin(t, 19.44, 19.84) * KEY.length + 0.001);
  const sent = lin(t, 20.55, 20.85);
  const cb = popAt(t, 20.86, 0.4);
  const CW = 600, CH = CW * AR["e09-clipboard"];
  return (
    <>
      <Bg dark={0.2} />
      <Host poses={[[0, "m7-point-down"]]} x={540} top={170} w={460} inAt={19.0} outAt={20.6} from="up" words={W} />
      {t >= 19.05 && sent < 1 ? (
        <div style={{ position: "absolute", left: 120, top: 900 + (1 - bar) * 160 - easeOut(sent) * 300, width: 840, height: 132, borderRadius: 66, background: "rgba(255,255,255,0.1)", border: "2px solid rgba(255,255,255,0.28)", boxShadow: "0 24px 50px rgba(0,0,0,0.45)", opacity: Math.min(1, bar * 2.5) * (1 - sent), scale: String(1 - sent * 0.4), display: "flex", alignItems: "center", direction: "rtl", padding: "0 22px", gap: 26, boxSizing: "border-box", backdropFilter: "blur(6px)" }}>
          <div style={{ width: 88, height: 88, borderRadius: "50%", background: "linear-gradient(140deg, #B7AAB1, #5B5E5C)", flexShrink: 0 }} />
          <div style={{ flex: 1, ...font(62, n ? B.white : "rgba(255,255,255,0.4)") }}>{n ? KEY.slice(0, n) : "أضف تعليق"}</div>
          <div style={{ width: 88, height: 88, borderRadius: "50%", background: B.gold, display: "flex", alignItems: "center", justifyContent: "center", scale: String(1 + 0.25 * Math.sin(lin(t, 20.35, 20.55) * Math.PI)), flexShrink: 0 }}><Icon name="send" size={50} color="#10141C" stroke={2.4} /></div>
        </div>
      ) : null}
      <Sparks at={19.84} x={540} y={966} n={18} dist={300} />
      {cb > 0 ? (
        <Pic n="e09-clipboard" x={540} y={1000} w={CW} s={cb} o={cb * 2} glow={0.25}>
          <div style={{ position: "absolute", left: CW * 0.1, right: CW * 0.1, top: CH * 0.2, direction: "rtl" }}>
            {STEPS.map((s, i) => {
              const at = 21.4 + i * 0.3;
              const on = t >= at;
              const p = popAt(t, at, 0.3);
              return (
                <div key={s} style={{ display: "flex", alignItems: "center", gap: 16, height: CH * 0.135, borderBottom: i < 4 ? "2px dashed rgba(58,36,20,0.18)" : "none" }}>
                  <div style={{ width: 46, height: 46, borderRadius: 12, border: `3px solid ${on ? "#2f7d3c" : "rgba(58,36,20,0.35)"}`, background: on ? "#2f7d3c" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, scale: String(on ? 0.7 + 0.3 * p : 1) }}>
                    {on ? <Icon name="check" size={32} color="#fff" stroke={3.4} /> : null}
                  </div>
                  <span style={{ ...font(28, "#3a2414"), whiteSpace: "nowrap" }}>{s}</span>
                </div>
              );
            })}
          </div>
        </Pic>
      ) : null}
    </>
  );
};

// 6 (23.05–30.5) «وإذا بدّك نجهّزلك كل هالشي باحتراف… نحنا بنوفا منعملّك ياه.» — your shop lights up and takes first place
const Scene6: React.FC = () => {
  const { t } = useAbs();
  const pod = popAt(t, 23.15, 0.4);
  const rise = easeOut(lin(t, 24.3, 24.9));
  const lit = lin(t, 24.6, 25.2);
  const PW = 760, PHh = PW * AR["e03-podium"];
  const nova = popAt(t, 26.34, 0.35);
  const out = 1 - lin(t, CUT.card - 0.25, CUT.card - 0.05);
  return (
    <>
      <Bg dark={0.16} />
      <AbsoluteFill style={{ opacity: out }}>
        <Pic n="e03-podium" x={540} y={1250} w={PW} s={pod} o={pod * 2} glow={0.2 + lit * 0.4} />
        {pod > 0 ? (
          <Pic n="e01-my-shop" x={540} foot={interpolate(rise, [0, 1], [1700, 1250 - PHh / 2 + 10])} w={330} filter={`brightness(${0.6 + lit * 0.6}) saturate(${0.6 + lit * 0.6})`} glow={lit * 0.6} />
        ) : null}
        <NameCard x={540} y={560} text="محلّك ⭐" s={popAt(t, 24.9, 0.35)} hot />
        <Sparks at={24.9} x={540} y={900} n={30} dist={500} />
        {nova > 0 ? (
          <div style={{ position: "absolute", left: 0, right: 0, top: 380, textAlign: "center", ...font(46, B.gold, { letterSpacing: 10, textShadow: `${SHADOW}, 0 0 30px rgba(216,165,40,0.6)` }), direction: "ltr", scale: String(nova), opacity: Math.min(1, nova * 2) }}>NOVA LABS</div>
        ) : null}
        <Host poses={[[0, "m4-present"]]} x={190} top={1080} w={400} inAt={23.2} words={W} />
      </AbsoluteFill>
      {t >= CUT.card ? <EndCard at={CUT.card} line1="خلّي الذكاء" line1At={CUT.card + 0.25} line2="يرشّحك إنت" line2At={CUT.card + 0.5} line2Size={130} /> : null}
    </>
  );
};

export const ReelAiRecommend: React.FC = () => {
  const { fps } = useT();
  const s = (sec: number) => Math.round(sec * fps);
  const sfx = (name: string) => staticFile(`sfx/${name}.mp3`);
  const S = (name: string, at: number, vol: number) => <Sequence key={`${name}${at}`} from={Math.max(0, s(at))} name={`sfx ${name} ${at}`}><Audio src={sfx(name)} volume={vol * 0.66} /></Sequence>;
  const cuts = [CUT.s2, CUT.s3, CUT.s4, CUT.s5, CUT.s6];
  return (
    <AbsoluteFill style={{ backgroundColor: B.ink }}>
      <Shake hits={HITS}>
        <Span from={0} to={CUT.s2} name="1 Hook"><SceneFx from={0} to={CUT.s2} outFx="zoom"><Scene1 /></SceneFx></Span>
        <Span from={CUT.s2} to={CUT.s3} name="2 Few names"><SceneFx from={CUT.s2} to={CUT.s3} inFx="zoom" outFx="whipL"><Scene2 /></SceneFx></Span>
        <Span from={CUT.s3} to={CUT.s4} name="3 Lost customer"><SceneFx from={CUT.s3} to={CUT.s4} inFx="whipL" outFx="glitch"><Scene3 /></SceneFx></Span>
        <Span from={CUT.s4} to={CUT.s5} name="4 What it reads"><SceneFx from={CUT.s4} to={CUT.s5} inFx="glitch" outFx="zoom"><Scene4 /></SceneFx></Span>
        <Span from={CUT.s5} to={CUT.s6} name="5 CTA"><SceneFx from={CUT.s5} to={CUT.s6} inFx="zoom" outFx="whipR"><Scene5 /></SceneFx></Span>
        <Span from={CUT.s6} to={CUT.end} name="6 Nova"><SceneFx from={CUT.s6} to={CUT.end} inFx="whipR"><Scene6 /></SceneFx></Span>
      </Shake>

      <Grade />
      <Captions words={W} until={CUT.capEnd} top={1640} />
      {cuts.map((c) => <LightSweep key={c} at={c} dur={0.4} />)}
      <FilmLook />
      <Wordmark />
      <Progress end={CUT.end} />

      {/* ---------- audio ---------- */}
      <Audio src={staticFile("reel-ai-recommend/voice.wav")} volume={0.7} />
      <Audio src={sfx("music-bed")} volume={(f) => interpolate(f / fps, [0, 1.2, 1.5, CUT.capEnd, CUT.capEnd + 0.5, CUT.end - 0.8, CUT.end], [0.02, 0.02, 0.058, 0.058, 0.075, 0.075, 0], clamp)} />
      {/* hook */}
      {S("riser", 0.0, 0.16)}{S("pop", 0.1, 0.25)}{S("swipe", 0.6, 0.2)}{Array.from({ length: 8 }, (_, i) => S("tick", 1.45 + i * 0.18, 0.14))}{S("bass-hit", 3.7, 0.42)}{S("impact", 3.74, 0.14)}
      {/* few names */}
      {S("whoosh", CUT.s2 - 0.22, 0.35)}{[4.9, 5.02, 5.14, 5.26, 5.38].map((c) => S("pop", c, 0.12))}{S("scribble", 6.5, 0.25)}{S("card-flip", 7.12, 0.28)}{S("ding", 7.46, 0.25)}{S("tick", 7.66, 0.2)}{S("tick", 7.86, 0.2)}
      {/* lost customer */}
      {S("whip", CUT.s3 - 0.15, 0.4)}{S("pop", 8.95, 0.2)}{S("bass-hit", 9.96, 0.36)}{S("stamp", 9.98, 0.3)}{S("swipe", 10.56, 0.22)}{S("cashing", 11.8, 0.16)}{S("glitch", 12.0, 0.14)}
      {/* what it reads */}
      {S("glitch", CUT.s4 - 0.1, 0.25)}{S("swipe", 13.6, 0.2)}{S("ding", 15.78, 0.28)}{S("pop", 16.82, 0.25)}{S("card-flip", 17.6, 0.25)}{S("stamp", 18.28, 0.18)}
      {/* CTA */}
      {S("whoosh", CUT.s5 - 0.22, 0.35)}{S("pop", 19.05, 0.22)}{[19.46, 19.6, 19.74].map((c) => S("tick", c, 0.22))}{S("whoosh", 20.55, 0.26)}{S("notif", 20.86, 0.35)}{STEPS.map((_, i) => S("tick", 21.4 + i * 0.3, 0.2))}{S("ding", 22.6, 0.25)}
      {/* nova */}
      {S("whip", CUT.s6 - 0.15, 0.35)}{S("pop", 23.15, 0.22)}{S("riser", 23.6, 0.12)}{S("bass-hit", 24.6, 0.36)}{S("ding", 24.9, 0.3)}{S("neon", 26.34, 0.2)}{S("whoosh", CUT.card - 0.2, 0.32)}
    </AbsoluteFill>
  );
};
