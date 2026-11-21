// «شو يعني بيكسل؟» (18/11) — first reel of the «شو يعني…؟» explainer series (formula from @heap.dev,
// analytics/ref-heap-dev.md): a question about something every viewer lived (the ad that follows you) → an everyday
// shop analogy (a doorman with a notebook) → what it costs the owner → keyword «بيكسل» with a concrete free reward.
// Higgsfield: Kling hook 0db5da77 (start 7627f51e), store-night 35cacbf6, doorman 83d20b25, sneaker cb8a481b,
// notebook 4ace9278 (public/elements/pixel). Voice = «Nova - Salah 2» (audio/reel-pixel/final.wav).
// On-screen words never repeat the captions: chapter labels, «PIXEL», numbers and symbols only; CTA after captions end.
import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { B, clamp } from "./brand";
import { Span, Word, useAbs, useT } from "./kit";
import { FilmLook, Flash, LightSweep } from "./cine";
import { Captions, EndCard, Grade, Progress, SHADOW, Still, Title, VideoShot, Wordmark } from "./novapro";
import { FONTS } from "./novafonts";
import { CheckBadge, ElemPop, GlitchBars, Hit, Icon, Pulse, Punch, SceneFx, Shake, Sparks, XStamp, easeOut, useSpr } from "./motion";
import { Backdrop, Step } from "./ReelToolAdLib";
import words from "./reelpixel-words.json";

const CUT = { s2: 3.75, s3: 6.3, s4: 9.7, s5: 13.6, s6: 17.7, s7: 21.85, s8: 24.45, card: 29.4, end: 31.6 };
export const REELPIXEL_SECONDS = CUT.end;
const F = FONTS.alexandria;
const INK = "#2b1714";
const lin = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], clamp);
const HITS: Hit[] = [[3.04, 26], [5.74, 30], [15.18, 10], [16.7, 14], [18.26, 22], [27.06, 26]];
const EL = (n: string) => `elements/pixel/${n}.png`;

/** Simple person silhouette centred on (x, y). */
const Person: React.FC<{ x: number; y: number; s?: number; color?: string; o?: number }> = ({ x, y, s = 1, color = "rgba(255,255,255,0.32)", o = 1 }) => (
  <svg width={90 * s} height={130 * s} viewBox="0 0 90 130" style={{ position: "absolute", left: x - 45 * s, top: y - 65 * s, opacity: o, overflow: "visible" }}>
    <circle cx={45} cy={30} r={24} fill={color} />
    <path d="M8 128 V98 a37 37 0 0 1 74 0 V128 Z" fill={color} />
  </svg>
);
const Glitch: React.FC<{ at: number; dur?: number }> = ({ at, dur = 0.22 }) => {
  const { t, frame } = useAbs();
  return t >= at && t < at + dur ? <GlitchBars seed={frame} /> : null;
};
const Tiny: React.FC<{ text: string; top: number; at: number; until?: number }> = ({ text, top, at, until = 99 }) => {
  const { t } = useAbs();
  if (t > until) return null;
  return <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 30, color: "rgba(255,255,255,0.6)", direction: "rtl", opacity: lin(t, at, at + 0.3), textShadow: SHADOW }}>{text}</div>;
};

// 1 HOOK (0–3.75) «تفرّجت على كندرة بموقع… وبعد ساعة طلعتلك بإنستغرام؟» — the sneaker climbs out of the feed
const Scene1: React.FC = () => (
  <>
    <VideoShot src="reel-pixel/hook.mp4" at={0} until={CUT.s2 + 0.2} zoom={[1.02, 1.1]} startFrom={33} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(16,20,28,0.85) 0%, rgba(16,20,28,0.35) 20%, rgba(16,20,28,0) 32%, rgba(16,20,28,0) 70%, rgba(16,20,28,0.85) 100%)" }} />
    <Title text="شو يعني…؟" at={-0.45} top={250} size={104} gold />
    <Pulse at={3.04} x={540} y={900} />
    <Sparks at={3.04} x={540} y={900} n={26} dist={520} />
  </>
);

// 2 (3.75–6.3) «مين خبّرهن؟… في شي اسمه بيكسل» — the sneaker floats, a tiny gold dot on it starts recording → PIXEL
const Scene2: React.FC = () => {
  const { t } = useAbs();
  const dot = useSpr(4.85, 9, 0.5, 220);
  const px = 470, py = 905;
  const blink = t >= 5.74 ? 1 : 0.55 + 0.45 * Math.sin(t * 18);
  return (
    <>
      <Backdrop />
      <ElemPop src={EL("sneaker")} at={3.8} x={540} y={900} w={860} rot={-6} />
      {t >= 4.85 ? (
        <div style={{ position: "absolute", left: px - 15, top: py - 15, width: 30, height: 30, borderRadius: 4, background: "#FFD36A", scale: String(dot), opacity: blink, boxShadow: "0 0 24px 8px rgba(255,200,90,0.85)" }} />
      ) : null}
      <Pulse at={4.9} x={px} y={py} />
      <Pulse at={5.74} x={px} y={py} />
      <Sparks at={5.74} x={px} y={py} n={22} dist={420} />
      <Punch text="PIXEL" at={5.74} top={330} size={230} gold />
      <Glitch at={5.72} />
    </>
  );
};

// 3 (6.3–9.7) «تخيّل موظف واقف عباب محلّك… ومعه دفتر»
const Scene3: React.FC = () => (
  <>
    <Still folder="pixel" src="store-night" at={CUT.s3} until={CUT.s4} zoom={[1.04, 1.12]} dim={0.18} />
    <ElemPop src={EL("doorman")} at={6.9} x={800} y={1080} w={720} />
    <Step n="01" title="المراقبة" at={6.5} />
  </>
);

// 4 (9.7–13.6) «بيسجّل مين فات… شو مسك… ومين طلع بلا ما يشتري» — the notebook fills itself in
const Row: React.FC<{ at: number; top: number; children: React.ReactNode }> = ({ at, top, children }) => {
  const { t } = useAbs();
  const p = easeOut(lin(t, at, at + 0.45));
  if (t < at) return null;
  return <div style={{ position: "absolute", left: 0, right: 0, top, height: 120, display: "flex", alignItems: "center", justifyContent: "center", gap: 22, direction: "ltr", clipPath: `inset(0 0 0 ${(1 - p) * 100}%)` }}>{children}</div>;
};
const Scene4: React.FC = () => {
  const { t } = useAbs();
  const a = useSpr(9.75, 13, 0.6, 150);
  const W = 960, L = 60, T = 470;
  const num = (s: string, color = INK) => <span style={{ fontFamily: F.family, fontWeight: 900, fontSize: 54, color, whiteSpace: "nowrap" }}>{s}</span>;
  return (
    <>
      <Still folder="pixel" src="store-night" at={CUT.s4 - 0.2} until={CUT.s5} zoom={[1.14, 1.2]} dim={0.55} filter="blur(14px)" />
      <div style={{ position: "absolute", left: L, top: T, width: W, height: W, opacity: Math.min(1, a * 2.5), scale: String(interpolate(a, [0, 1], [0.7, 1])), rotate: `${(1 - a) * -8}deg` }}>
        <Img src={staticFile(EL("notebook"))} style={{ position: "absolute", width: W, height: W, filter: "drop-shadow(0 30px 40px rgba(0,0,0,0.65))" }} />
        {/* right page ≈ x 0.54–0.9, y 0.12–0.78 of the image */}
        <div style={{ position: "absolute", left: W * 0.52, top: W * 0.16, width: W * 0.38, height: W * 0.62 }}>
          <Row at={9.9} top={0}><Icon name="users" size={62} color={INK} stroke={2.2} />{num("08:41")}</Row>
          <Row at={11.3} top={140}><Img src={staticFile(EL("sneaker"))} style={{ width: 150, height: 100, objectFit: "contain" }} />{num("×1")}</Row>
          <Row at={12.2} top={280}><Icon name="users" size={62} color={INK} stroke={2.2} /><Icon name="x" size={56} color="#C3122B" stroke={3.2} />{num("$0", "#C3122B")}</Row>
        </div>
      </div>
      {t >= 12.5 ? <Pulse at={12.5} x={L + W * 0.72} y={T + W * 0.14 + 360} color="224,38,58" /> : null}
      <Step n="01" title="المراقبة" at={6.5} />
    </>
  );
};

// 5 (13.6–17.7) «وتاني يوم… بتبعت عرض بس للي مسك الكندرة ورجّعها!» — the offer flies to ONE person
const COLS = [170, 400, 680, 910];
const Scene5: React.FC = () => {
  const { t } = useAbs();
  const card = useSpr(15.15, 12, 0.55, 170);
  const fly = easeOut(lin(t, 16.36, 16.75));
  const tx = 680, ty = 1130;
  const dimOthers = 1 - 0.8 * lin(t, 16.36, 16.6);
  return (
    <>
      <Backdrop />
      <Step n="02" title="الرجعة" at={13.75} />
      {COLS.flatMap((x, ci) => [1130, 1360].map((y, ri) => {
        const at = 13.8 + (ci + ri * 4) * 0.07;
        const target = ci === 2 && ri === 0;
        const p = easeOut(lin(t, at, at + 0.3));
        return <Person key={`${ci}${ri}`} x={x} y={y + (1 - p) * 60} s={1.25} o={p * (target ? 1 : dimOthers)} color={target && t >= 16.36 ? B.gold : "rgba(255,255,255,0.34)"} />;
      }))}
      {t >= 15.15 && fly < 1 ? (
        <div style={{ position: "absolute", left: interpolate(fly, [0, 1], [120, tx - 60]), top: interpolate(fly, [0, 1], [400, ty - 80]), width: interpolate(fly, [0, 1], [840, 120]), height: interpolate(fly, [0, 1], [440, 70]), borderRadius: 40, overflow: "hidden", background: "linear-gradient(150deg, #7a1f1d, #3a1012)", border: "2px solid rgba(216,165,40,0.7)", boxShadow: "0 30px 70px rgba(0,0,0,0.6), 0 0 60px rgba(216,165,40,0.3)", opacity: Math.min(1, card * 2.5) * (1 - fly * 0.6), translate: `0px ${(1 - card) * -200}px` }}>
          <div style={{ position: "absolute", inset: 0, opacity: 1 - fly * 2 }}>
            <div style={{ position: "absolute", left: 40, top: 34, width: 64, height: 64, borderRadius: 18, background: B.gold, display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name="heart" size={38} color={B.ink} stroke={2.6} /></div>
            <div style={{ position: "absolute", left: 128, top: 46, fontFamily: F.family, fontWeight: 900, fontSize: 34, color: "rgba(255,255,255,0.7)", direction: "ltr", letterSpacing: 2 }}>SHOP · now</div>
            <Img src={staticFile(EL("sneaker"))} style={{ position: "absolute", left: 30, top: 130, width: 440, height: 290, objectFit: "contain", rotate: "-8deg" }} />
            <div style={{ position: "absolute", right: 50, top: 170, fontFamily: F.family, fontWeight: 900, fontSize: 170, color: B.gold, direction: "ltr", textShadow: SHADOW }}>-20%</div>
          </div>
        </div>
      ) : null}
      <Tiny text="مثال" top={870} at={15.4} until={16.4} />
      <Pulse at={16.75} x={tx} y={ty} />
      <Sparks at={16.75} x={tx} y={ty} n={20} dist={300} />
      <CheckBadge at={16.85} x={tx + 70} y={ty - 90} size={90} />
    </>
  );
};

// 6 (17.7–21.85) «بلا بيكسل؟ كل زبون بيطلع من موقعك… بيروح عليك» — the doorman vanishes, customers walk out unseen
const Scene6: React.FC = () => {
  const { t } = useAbs();
  return (
    <>
      <Still folder="pixel" src="store-night" at={CUT.s6} until={CUT.s7} zoom={[1.12, 1.04]} dim={0.3} />
      <ElemPop src={EL("doorman")} at={17.72} x={820} y={1080} w={680} out={18.24} />
      <Glitch at={18.22} dur={0.3} />
      <XStamp at={18.3} x={820} y={1000} size={300} />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const at = 19.1 + i * 0.32;
        const p = lin(t, at, at + 1.3);
        if (t < at) return null;
        const dir = i % 2 ? 1 : -1;
        return <Person key={i} x={540 + dir * easeOut(p) * (360 + i * 30)} y={1200 + easeOut(p) * 120} s={1.1 + p * 0.5} o={Math.sin(Math.min(1, p) * Math.PI) * 0.9} color="rgba(235,225,215,0.55)" />;
      })}
      <Step n="03" title="الخسارة" at={17.85} />
    </>
  );
};

// 7 (21.85–24.45) «وإعلانك بيضل يدوّر على ناس غريبة» — the ad goes out to strangers while the spend counter climbs
const STRANGERS: [number, number][] = [[150, 1110], [360, 1250], [560, 1120], [760, 1260], [950, 1130], [250, 1420], [660, 1430], [880, 1400]];
const Scene7: React.FC = () => {
  const { t } = useAbs();
  const a = useSpr(21.95, 12, 0.55, 160);
  const spend = Math.round(lin(t, 22.1, 24.3) * 48);
  return (
    <>
      <Backdrop dark={0.15} />
      <div style={{ position: "absolute", left: 270, top: 430, width: 540, height: 560, borderRadius: 36, overflow: "hidden", background: "#16131a", border: "2px solid rgba(255,255,255,0.18)", boxShadow: "0 30px 70px rgba(0,0,0,0.6)", opacity: Math.min(1, a * 2.5), scale: String(interpolate(a, [0, 1], [0.8, 1])) }}>
        <div style={{ position: "absolute", left: 26, top: 24, display: "flex", gap: 14, alignItems: "center", direction: "ltr" }}>
          <div style={{ width: 52, height: 52, borderRadius: 26, background: "linear-gradient(140deg, #B7AAB1, #5B5E5C)" }} />
          <div style={{ fontFamily: F.family, fontWeight: 900, fontSize: 26, color: "#fff", background: "rgba(255,255,255,0.14)", borderRadius: 10, padding: "4px 12px", letterSpacing: 2 }}>AD</div>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 100, height: 360, background: "radial-gradient(ellipse at 50% 60%, #5a1d1c, #1c1519)" }} />
        <Img src={staticFile(EL("sneaker"))} style={{ position: "absolute", left: 50, top: 150, width: 440, height: 290, objectFit: "contain", rotate: "-8deg" }} />
        <div style={{ position: "absolute", left: 26, right: 26, top: 490, height: 14, borderRadius: 7, background: "rgba(255,255,255,0.14)" }} />
        <div style={{ position: "absolute", left: 26, width: 300, top: 520, height: 14, borderRadius: 7, background: "rgba(255,255,255,0.1)" }} />
      </div>
      <div style={{ position: "absolute", top: 240, left: 0, right: 0, textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 150, color: "#E0263A", direction: "ltr", textShadow: `${SHADOW}, 0 0 40px rgba(224,38,58,0.5)`, opacity: lin(t, 22.0, 22.3) }}>-${spend}</div>
      {STRANGERS.map(([x, y], i) => {
        const at = 22.25 + i * 0.22;
        const p = easeOut(lin(t, at, at + 0.3));
        if (t < at) return null;
        return (
          <React.Fragment key={i}>
            <Person x={x} y={y} s={1.05} o={p * 0.75} />
            <div style={{ position: "absolute", left: x - 30, top: y - 150, width: 60, textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 64, color: B.gold, opacity: p, scale: String(p), textShadow: SHADOW }}>?</div>
          </React.Fragment>
        );
      })}
      <Tiny text="مثال" top={1010} at={22.3} />
    </>
  );
};

// 8 CTA (24.45–31.6) «بدّك تعرف إذا موقعك فيه بيكسل؟ اكتب بيكسل بالتعليقات!» — magnifier scans a site, then the comment + DM
const KEY = "بيكسل";
const Scene8: React.FC = () => {
  const { t } = useAbs();
  const site = useSpr(24.5, 12, 0.55, 160);
  const siteOut = 1 - lin(t, 26.45, 26.7);
  const bar = useSpr(27.2, 12, 0.55, 170);
  const dm = useSpr(28.25, 10, 0.55, 200);
  const sent = useSpr(28.0, 10, 0.5, 220);
  const n = Math.floor(lin(t, 27.4, 27.9) * KEY.length + 0.001);
  const out = 1 - lin(t, CUT.card - 0.25, CUT.card - 0.05);
  const mx = 300 + 480 * (0.5 - 0.5 * Math.cos((t - 24.7) * 2.6)), my = 760 + 120 * Math.sin((t - 24.7) * 1.9);
  return (
    <>
      <Backdrop dark={0.2} />
      <AbsoluteFill style={{ opacity: out }}>
        {t < 26.75 ? (
          <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, site * 2.5) * siteOut }}>
            <div style={{ position: "absolute", left: 110, top: 420, width: 860, height: 700, borderRadius: 30, overflow: "hidden", background: "#f4efe9", boxShadow: "0 40px 90px rgba(0,0,0,0.7)", scale: String(interpolate(site, [0, 1], [0.85, 1])) }}>
              <div style={{ height: 64, background: "#e2dcd5", display: "flex", alignItems: "center", gap: 10, padding: "0 24px", direction: "ltr" }}>
                {["#ff5f57", "#febc2e", "#28c840"].map((c) => <div key={c} style={{ width: 16, height: 16, borderRadius: 8, background: c }} />)}
                <div style={{ marginLeft: 20, flex: 1, height: 34, borderRadius: 17, background: "#fff" }} />
              </div>
              <div style={{ position: "absolute", left: 40, right: 40, top: 110, height: 290, borderRadius: 20, background: "radial-gradient(ellipse at 50% 60%, #6a2321, #2a1214)" }} />
              <Img src={staticFile(EL("sneaker"))} style={{ position: "absolute", left: 200, top: 120, width: 460, height: 280, objectFit: "contain", rotate: "-8deg" }} />
              {[440, 480, 520].map((y, i) => <div key={y} style={{ position: "absolute", left: 40, width: [600, 760, 420][i], top: y, height: 18, borderRadius: 9, background: "#d6cec6" }} />)}
              {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 40 + i * 266, top: 580, width: 240, height: 80, borderRadius: 16, background: i === 0 ? B.maroon : "#e6dfd8" }} />)}
            </div>
            <div style={{ position: "absolute", left: mx - 110, top: my - 110, width: 220, height: 220, borderRadius: "50%", border: `12px solid ${B.gold}`, background: "rgba(255,240,200,0.12)", boxShadow: "0 0 40px rgba(216,165,40,0.6), 0 20px 40px rgba(0,0,0,0.5)", opacity: lin(t, 24.65, 24.9) }}>
              <div style={{ position: "absolute", left: 170, top: 170, width: 34, height: 120, borderRadius: 17, background: B.gold, rotate: "-45deg", transformOrigin: "50% 0%" }} />
            </div>
            <Tiny text="موقع مثال" top={1150} at={24.7} />
            <div style={{ position: "absolute", top: 250, left: 0, right: 0, textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 170, color: B.gold, textShadow: SHADOW, opacity: lin(t, 25.9, 26.1), scale: String(1 + 0.15 * Math.sin(Math.max(0, t - 25.9) * 9)) }}>?</div>
          </div>
        ) : null}
        <Punch text="اكتب" at={26.7} top={420} size={112} />
        <Punch text="بيكسل" at={27.06} top={560} size={250} gold />
        <Sparks at={27.06} x={540} y={720} n={22} dist={440} />
        <Pulse at={27.06} x={540} y={720} />
        {t >= 27.2 ? (
          <div style={{ position: "absolute", left: 120, top: 980 + (1 - bar) * 160, width: 840, height: 132, borderRadius: 66, background: "rgba(255,255,255,0.1)", border: "2px solid rgba(255,255,255,0.28)", boxShadow: "0 24px 50px rgba(0,0,0,0.45)", opacity: Math.min(1, bar * 2.5), display: "flex", alignItems: "center", direction: "rtl", padding: "0 22px", gap: 26, boxSizing: "border-box" }}>
            <div style={{ width: 88, height: 88, borderRadius: "50%", background: "linear-gradient(140deg, #B7AAB1, #5B5E5C)", flexShrink: 0 }} />
            <div style={{ flex: 1, fontFamily: F.family, fontWeight: 900, fontSize: 58, color: n ? B.white : "rgba(255,255,255,0.4)", direction: "rtl" }}>{n ? KEY.slice(0, n) : "أضف تعليق"}</div>
            <div style={{ width: 88, height: 88, borderRadius: "50%", background: B.gold, display: "flex", alignItems: "center", justifyContent: "center", scale: String(1 + 0.25 * Math.sin(Math.min(1, sent) * Math.PI)), flexShrink: 0 }}><Icon name="send" size={50} color="#10141C" stroke={2.4} /></div>
          </div>
        ) : null}
        {t >= 28.25 ? (
          <div style={{ position: "absolute", left: 120, top: 1190 + (1 - dm) * 90, width: 800, boxSizing: "border-box", borderRadius: "44px 44px 44px 10px", background: "linear-gradient(150deg, #7a1f1d, #4a1213)", border: "2px solid rgba(216,165,40,0.6)", boxShadow: "0 28px 60px rgba(0,0,0,0.55), 0 0 60px rgba(216,165,40,0.25)", padding: "30px 38px 34px", opacity: Math.min(1, dm * 2.5), scale: String(interpolate(dm, [0, 1], [0.8, 1])), transformOrigin: "0% 100%" }}>
            <div style={{ fontFamily: F.family, fontWeight: 900, fontSize: 34, color: "rgba(255,255,255,0.7)", direction: "ltr", letterSpacing: 1 }}>@salahhammal1</div>
            <div style={{ marginTop: 10, fontFamily: F.family, fontWeight: 900, fontSize: 50, color: B.white, direction: "rtl" }}>تفضّل الطريقة… بدقيقة</div>
          </div>
        ) : null}
        <CheckBadge at={28.6} x={930} y={1215} size={110} />
      </AbsoluteFill>
      {t >= CUT.card ? <EndCard at={CUT.card} line1="سلسلة" line1At={CUT.card + 0.25} line2="شو يعني…؟" line2At={CUT.card + 0.5} /> : null}
    </>
  );
};

export const ReelPixel: React.FC = () => {
  const { fps } = useT();
  const s = (sec: number) => Math.round(sec * fps);
  const sfx = (name: string) => staticFile(`sfx/${name}.mp3`);
  const S = (name: string, at: number, vol: number) => <Sequence key={`${name}${at}`} from={Math.max(0, s(at))} name={`sfx ${name} ${at}`}><Audio src={sfx(name)} volume={vol * 0.66} /></Sequence>;
  const cuts = [CUT.s2, CUT.s3, CUT.s4, CUT.s5, CUT.s6, CUT.s7, CUT.s8];
  return (
    <AbsoluteFill style={{ backgroundColor: B.ink }}>
      <Shake hits={HITS}>
        <Span from={0} to={CUT.s2} name="1 Hook"><SceneFx from={0} to={CUT.s2} outFx="zoom"><Scene1 /></SceneFx></Span>
        <Span from={CUT.s2} to={CUT.s3} name="2 Pixel"><SceneFx from={CUT.s2} to={CUT.s3} inFx="zoom" outFx="whipL"><Scene2 /></SceneFx></Span>
        <Span from={CUT.s3} to={CUT.s4} name="3 Doorman"><SceneFx from={CUT.s3} to={CUT.s4} inFx="whipL" outFx="zoom"><Scene3 /></SceneFx></Span>
        <Span from={CUT.s4} to={CUT.s5} name="4 Notebook"><SceneFx from={CUT.s4} to={CUT.s5} inFx="zoom" outFx="whipR"><Scene4 /></SceneFx></Span>
        <Span from={CUT.s5} to={CUT.s6} name="5 Offer"><SceneFx from={CUT.s5} to={CUT.s6} inFx="whipR" outFx="glitch"><Scene5 /></SceneFx></Span>
        <Span from={CUT.s6} to={CUT.s7} name="6 Lost"><SceneFx from={CUT.s6} to={CUT.s7} inFx="glitch" outFx="whipL"><Scene6 /></SceneFx></Span>
        <Span from={CUT.s7} to={CUT.s8} name="7 Waste"><SceneFx from={CUT.s7} to={CUT.s8} inFx="whipL" outFx="zoom"><Scene7 /></SceneFx></Span>
        <Span from={CUT.s8} to={CUT.end} name="8 CTA"><SceneFx from={CUT.s8} to={CUT.end} inFx="zoom"><Scene8 /></SceneFx></Span>
      </Shake>

      <Grade />
      <Captions words={words as Word[]} until={CUT.s8} top={1600} />
      {cuts.map((c) => <LightSweep key={c} at={c} dur={0.4} />)}
      <Flash at={3.04} />
      <FilmLook />
      <Wordmark />
      <Progress end={CUT.end} />

      {/* ---------- audio ---------- */}
      <Audio src={staticFile("reel-pixel/voice.wav")} volume={0.7} />
      <Audio src={sfx("music-bed")} volume={(f) => interpolate(f / fps, [0, 2.8, 3.1, CUT.s8, CUT.s8 + 0.5, CUT.end - 0.8, CUT.end], [0.02, 0.02, 0.058, 0.058, 0.075, 0.075, 0], clamp)} />
      {/* sound hook: riser into a bass hit on «إنستغرام» */}
      {S("riser", 0.0, 0.2)}{S("bass-hit", 3.0, 0.4)}{S("impact", 3.04, 0.15)}
      {/* transitions */}
      {S("whoosh", CUT.s2 - 0.22, 0.35)}{S("whip", CUT.s3 - 0.15, 0.4)}{S("whoosh", CUT.s4 - 0.22, 0.35)}{S("whip", CUT.s5 - 0.15, 0.4)}{S("glitch", CUT.s6 - 0.1, 0.25)}{S("whip", CUT.s7 - 0.15, 0.4)}{S("whoosh", CUT.s8 - 0.22, 0.35)}
      {/* pixel */}
      {S("pop", 3.8, 0.25)}{S("tick", 4.85, 0.25)}{S("tick", 5.25, 0.18)}{S("bass-hit", 5.7, 0.22)}{S("glitch", 5.72, 0.14)}
      {/* doorman + notebook */}
      {S("pop", 6.9, 0.25)}{S("card-flip", 9.75, 0.3)}{S("pen", 9.9, 0.4)}{S("pen", 11.3, 0.4)}{S("scribble", 12.2, 0.35)}{S("stamp", 12.5, 0.25)}
      {/* offer */}
      {S("pop", 13.8, 0.2)}{S("notif", 15.15, 0.4)}{S("swipe", 16.36, 0.3)}{S("ding", 16.78, 0.4)}
      {/* lost */}
      {S("glitch", 18.22, 0.3)}{S("stamp", 18.28, 0.45)}{S("whoosh", 19.1, 0.18)}{S("whoosh", 19.74, 0.18)}{S("whoosh", 20.38, 0.18)}
      {/* waste */}
      {[22.4, 22.9, 23.4, 23.9].map((c) => S("cashing", c, 0.16))}{STRANGERS.map((_, i) => S("tick", 22.25 + i * 0.22, 0.18))}
      {/* CTA */}
      {S("swipe", 24.55, 0.25)}{S("pop", 25.9, 0.25)}{S("pop", 26.7, 0.3)}{S("bass-hit", 27.04, 0.32)}{[27.4, 27.5, 27.6, 27.7, 27.8].map((c) => S("tick", c, 0.22))}{S("swipe", 28.0, 0.28)}{S("notif", 28.25, 0.4)}{S("ding", 28.62, 0.35)}{S("whoosh", CUT.card - 0.2, 0.32)}
    </AbsoluteFill>
  );
};
