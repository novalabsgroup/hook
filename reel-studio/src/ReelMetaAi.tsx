// «جديد التحديثات» #1 (16/11) — «ميتا عم تعدّل إعلانك بالذكاء… وإنت مو منتبه؟»
// Proof = Salah's REAL Ads Manager screenshots (public/reel-meta-ai/panel-safe.png — the client's ad preview is blurred
// with PIL before it reaches public/; summary.png has no private data). Close-ups of the toggles are redrawn in code
// from those screenshots (labelled «إعادة رسم»), because AI image models garble Arabic UI text and a generated
// «screen» would be fabricated evidence. Higgsfield = cinematic layer only: Kling hook (job e56e279c, start 2076ab96),
// desk background d78acbcf, contract + gavel cut-out dc411db3 (public/elements/metaai).
// Facts: 4 of 8 Advantage+ creative enhancements were ON in his ad; Meta paused (~6/11) the terms due 20/11 that
// made the advertiser solely responsible for AI edits (NiemanLab, 404 Media, ppc.land). Voice = «Nova - Salah 2».
import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { B, clamp } from "./brand";
import { Span, Word, useAbs, useT } from "./kit";
import { FilmLook, Flash, LightSweep } from "./cine";
import { Captions, EndCard, Grade, Progress, SHADOW, Still, VideoShot, Wordmark } from "./novapro";
import { FONTS } from "./novafonts";
import { CheckBadge, DrawLine, ElemPop, Hit, Icon, MarkerCircle, Pulse, Punch, SceneFx, Shake, Sparks, useSpr } from "./motion";
import { Step } from "./ReelToolAdLib";
import words from "./reelmetaai-words.json";

const CUT = { s2: 3.45, s3: 6.8, s4: 11.45, s5: 16.78, s6: 21.2, card: 24.3, end: 26.3 };
export const REELMETAAI_SECONDS = CUT.end;
const F = FONTS.alexandria;
const UI = "Segoe UI, Tahoma, Arial, sans-serif";
const lin = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], clamp);
const HITS: Hit[] = [[1.62, 30], [5.2, 18], [9.48, 16], [13.52, 14], [15.5, 26], [20.02, 10], [20.5, 10], [22.08, 22]];
const BLUE = "#0866FF";

/** A crop of a real screenshot shown as a window card. Coordinates of children are in SOURCE pixels via `at()`. */
type Crop = { src: string; sw: number; cx: number; cy: number; cw: number; ch: number };
const Shot: React.FC<{ c: Crop; left: number; top: number; w: number; bar?: string; push?: number }> = ({ c, left, top, w, bar, push = 1 }) => {
  const k = w / c.cw, bh = bar ? 58 : 0;
  return (
    <div style={{ position: "absolute", left, top, width: w, borderRadius: 26, overflow: "hidden", background: "#fff", boxShadow: "0 40px 90px rgba(0,0,0,0.7), 0 0 0 2px rgba(255,255,255,0.18), 0 0 70px rgba(216,165,40,0.22)" }}>
      {bar ? (
        <div style={{ height: bh, background: "#e9ebee", display: "flex", alignItems: "center", gap: 10, padding: "0 22px", direction: "ltr" }}>
          {["#ff5f57", "#febc2e", "#28c840"].map((col) => <div key={col} style={{ width: 16, height: 16, borderRadius: 8, background: col }} />)}
          <div style={{ flex: 1, textAlign: "center", fontFamily: UI, fontSize: 24, fontWeight: 600, color: "#4b5563", direction: "rtl" }}>{bar}</div>
        </div>
      ) : null}
      <div style={{ position: "relative", width: w, height: c.ch * k, overflow: "hidden" }}>
        <Img src={staticFile(`reel-meta-ai/${c.src}.png`)} style={{ position: "absolute", width: c.sw * k, left: -c.cx * k, top: -c.cy * k, scale: String(push), transformOrigin: "70% 40%" }} />
      </div>
    </div>
  );
};
const PANEL: Crop = { src: "panel-safe", sw: 1484, cx: 0, cy: 0, cw: 1484, ch: 766 };
const SUMMARY: Crop = { src: "summary", sw: 415, cx: 0, cy: 108, cw: 415, ch: 240 };
const STRIP1: Crop = { src: "panel-safe", sw: 1484, cx: 1096, cy: 164, cw: 388, ch: 44 };
const STRIP2: Crop = { src: "panel-safe", sw: 1484, cx: 712, cy: 164, cw: 388, ch: 44 };
const Label: React.FC<{ text: string; top: number; at: number; size?: number; gold?: boolean }> = ({ text, top, at, size = 38, gold = true }) => {
  const { t } = useAbs();
  const p = useSpr(at, 12, 0.5, 200);
  if (t < at) return null;
  return <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: size, color: gold ? B.gold : "rgba(255,255,255,0.9)", direction: "rtl", textShadow: SHADOW, opacity: Math.min(1, p * 2.5), translate: `0px ${(1 - p) * 18}px` }}>{text}</div>;
};
const Desk: React.FC<{ at: number; until: number; dim?: number }> = ({ at, until, dim = 0.3 }) => <Still folder="metaai" src="desk" at={at - 0.35} until={until} zoom={[1.02, 1.1]} dim={dim} />;

// 1 HOOK (0–3.45) «ميتا عم تعدّل إعلانك بالذكاء… وإنت مو منتبه؟» — the ad on the phone changes by itself
const Scene1: React.FC = () => (
  <>
    <VideoShot src="reel-meta-ai/hook.mp4" at={0} until={CUT.s2 + 0.2} zoom={[1.03, 1.1]} startFrom={30} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(16,20,28,0.88) 0%, rgba(16,20,28,0.5) 22%, rgba(16,20,28,0) 34%, rgba(16,20,28,0) 74%, rgba(16,20,28,0.8) 100%)" }} />
    <Punch text="ميتا عم تعدّل إعلانك" at={-0.2} top={200} size={104} />
    <Punch text="بالذكاء" at={1.62} top={335} size={210} gold />
    <Punch text="وإنت مو منتبه؟" at={2.42} top={1560} size={108} />
    <Pulse at={1.62} x={540} y={470} />
    <Sparks at={1.62} x={540} y={470} n={24} dist={480} />
  </>
);

// 2 (3.45–6.8) «فتحت إعلاني… ولقيت أربع تحسينات شغّالة» — the real panel, then the real summary with 1/4 + 3/4
const Scene2: React.FC = () => {
  const { t } = useAbs();
  const a = useSpr(3.5, 13, 0.6, 150);
  const b = useSpr(4.7, 12, 0.55, 170);
  const n = useSpr(5.2, 9, 0.55, 220);
  const SW = 600, SL = 440, ST = 1000, k = SW / SUMMARY.cw;
  const at = (x: number, y: number): [number, number] => [SL + x * k, ST + (y - SUMMARY.cy) * k];
  const [x1, y1] = at(389, 157), [x2, y2] = at(246, 238);
  return (
    <>
      <Desk at={CUT.s2} until={CUT.s3} />
      <Label text="لقطة من حسابي · مدير الإعلانات" top={300} at={3.6} />
      <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, a * 2.5), translate: `0px ${(1 - a) * 160}px` }}>
        <Shot c={PANEL} left={40} top={380} w={1000} bar="معاينة متقدمة · تصميم Advantage+" />
      </div>
      {t >= 4.7 ? (
        <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, b * 2.5), translate: `${(1 - b) * 240}px 0px` }}>
          <Shot c={SUMMARY} left={SL} top={ST} w={SW} />
        </div>
      ) : null}
      <MarkerCircle at={5.2} x={x1 - 44} y={y1 - 28} w={88} h={56} dur={0.3} />
      <MarkerCircle at={5.5} x={x2 - 14} y={y2 - 22} w={96} h={56} dur={0.3} />
      {t >= 5.2 ? (
        <div style={{ position: "absolute", left: 40, top: 1040, width: 380, textAlign: "center", scale: String(interpolate(n, [0, 1], [2.2, 1])), opacity: Math.min(1, n * 2.5) }}>
          <div style={{ fontFamily: F.family, fontWeight: 900, fontSize: 300, lineHeight: 1, color: B.gold, textShadow: `${SHADOW}, 0 0 60px rgba(216,165,40,0.55)` }}>4</div>
          <div style={{ fontFamily: F.family, fontWeight: 900, fontSize: 64, color: B.white, textShadow: SHADOW, direction: "rtl" }}>من أصل 8</div>
        </div>
      ) : null}
      <Pulse at={5.2} x={230} y={1190} />
    </>
  );
};

// 3 (6.8–11.45) «ومكتوب فوقها: باستعمالك إلها… إنت موافق على شروط الذكاء» — the literal line from his screen
const Scene3: React.FC = () => {
  const { t } = useAbs();
  const a = useSpr(6.9, 13, 0.6, 150);
  const q = useSpr(8.1, 12, 0.55, 170);
  const g = useSpr(9.48, 10, 0.5, 220);
  return (
    <>
      <Desk at={CUT.s3} until={CUT.s4} dim={0.42} />
      <Label text="نفس اللقطة · مكبّرة" top={330} at={6.95} />
      <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, a * 2.5), scale: String(interpolate(a, [0, 1], [0.86, 1])) }}>
        <Shot c={STRIP1} left={40} top={410} w={1000} />
        <Shot c={STRIP2} left={40} top={540} w={1000} />
      </div>
      <DrawLine at={8.14} dur={0.35} y={528} x1={70} x2={1010} color="#E0263A" width={8} />
      <DrawLine at={8.5} dur={0.35} y={658} x1={70} x2={1010} color="#E0263A" width={8} />
      {t >= 8.1 ? (
        <div style={{ position: "absolute", top: 760, left: 70, right: 70, textAlign: "center", direction: "rtl", opacity: Math.min(1, q * 2.5), translate: `0px ${(1 - q) * 40}px` }}>
          <div style={{ fontFamily: F.family, fontWeight: 900, fontSize: 150, lineHeight: 0.7, color: B.gold, textShadow: SHADOW }}>”</div>
          <div style={{ fontFamily: UI, fontWeight: 600, fontSize: 46, lineHeight: 1.5, color: "rgba(255,255,255,0.92)", textShadow: SHADOW }}>باستخدامك لتحسينات التصميمات المدعومة بالذكاء الاصطناعي،</div>
          <div style={{ marginTop: 26, fontFamily: UI, fontWeight: 800, fontSize: 66, lineHeight: 1.4, color: t >= 9.48 ? B.gold : B.white, textShadow: `${SHADOW}, 0 0 ${40 * (1 - Math.min(1, g))}px rgba(255,200,90,0.9)`, scale: String(1 + 0.08 * Math.sin(Math.min(1, g) * Math.PI)) }}>فإنك توافق على شروط الذكاء الاصطناعي التوليدي</div>
          <div style={{ marginTop: 14, fontFamily: UI, fontWeight: 600, fontSize: 40, color: "rgba(255,255,255,0.75)", textShadow: SHADOW }}>لتصميمات الإعلانات</div>
        </div>
      ) : null}
      <Label text="النص الحرفي من مدير الإعلانات" top={1450} at={9.9} size={32} gold={false} />
    </>
  );
};

// 4 (11.45–16.78) «وهالشروط كانت رح تحمّلك المسؤولية… واعترضوا عليها، فتوقّفت مؤقتاً» — the 20/11 terms, paused
const Scene4: React.FC = () => {
  const { t } = useAbs();
  const d = useSpr(12.64, 10, 0.55, 200);
  const st = useSpr(15.5, 8, 0.5, 240);
  return (
    <>
      <Desk at={CUT.s4} until={CUT.s5} dim={0.45} />
      <ElemPop src="elements/metaai/contract.png" at={11.6} x={540} y={960} w={800} rot={-4} />
      {t >= 12.64 ? (
        <div style={{ position: "absolute", top: 250, left: 0, right: 0, textAlign: "center", opacity: Math.min(1, d * 2.5), scale: String(interpolate(d, [0, 1], [1.8, 1])) }}>
          <div style={{ fontFamily: F.family, fontWeight: 900, fontSize: 190, lineHeight: 1, color: t >= 15.5 ? "rgba(255,255,255,0.55)" : B.gold, direction: "ltr", letterSpacing: 6, textShadow: SHADOW }}>20 / 11</div>
        </div>
      ) : null}
      <DrawLine at={15.5} dur={0.3} y={345} x1={250} x2={830} color="#E0263A" width={14} />
      {t >= 15.5 ? (
        <div style={{ position: "absolute", left: 540 - 170, top: 960 - 170, width: 340, height: 340, borderRadius: 60, border: "16px solid #E0263A", background: "rgba(16,20,28,0.55)", display: "flex", alignItems: "center", justifyContent: "center", gap: 44, rotate: "-8deg", scale: String(interpolate(st, [0, 1], [2.4, 1])), opacity: Math.min(1, st * 3), boxShadow: "0 0 60px rgba(224,38,58,0.55)" }}>
          <div style={{ width: 52, height: 170, borderRadius: 14, background: "#E0263A" }} />
          <div style={{ width: 52, height: 170, borderRadius: 14, background: "#E0263A" }} />
        </div>
      ) : null}
      <Pulse at={15.5} x={540} y={960} color="224,38,58" />
      <Label text="NiemanLab · 404 Media · ppc.land" top={1440} at={13.6} size={30} gold={false} />
    </>
  );
};

// 5 (16.78–21.2) «ادخل على إعلانك، دوّر على أدفانتج بلس… وطفّي اللي ما بدّك» — the list redrawn from his screenshots
type Row = { name: string; on: boolean; ai?: boolean; off?: number };
const ROWS_A: Row[] = [
  { name: "التحسينات النصية", on: false, ai: true },
  { name: "مواءمة تنسيق الصور المتعددة", on: true },
  { name: "إضافة التفاصيل إلى تخطيط الإعلان", on: false },
  { name: "تحسينات الفيديو", on: false, ai: true },
];
const ROWS_B: Row[] = [
  { name: "التعليقات الملائمة", on: true, off: 20.02 },
  { name: "تحسين الدعوة لاتخاذ إجراء", on: true },
  { name: "إضافة تأثيرات الفيديو", on: true, off: 20.5 },
  { name: "عرض أبرز العناصر", on: false },
];
const Toggle: React.FC<{ on: boolean; off?: number }> = ({ on, off }) => {
  const { t } = useAbs();
  const p = on ? (off !== undefined ? 1 - lin(t, off, off + 0.18) : 1) : 0;
  return (
    <div style={{ width: 84, height: 46, borderRadius: 23, background: p > 0.5 ? BLUE : "#1c2b33", position: "relative", flexShrink: 0, boxShadow: off !== undefined && t >= off && t < off + 0.5 ? "0 0 0 8px rgba(224,38,58,0.35)" : "none" }}>
      <div style={{ position: "absolute", top: 5, left: 5 + (1 - p) * 0 + p * 38, width: 36, height: 36, borderRadius: 18, background: "#fff" }} />
    </div>
  );
};
const Group: React.FC<{ title: string; rows: Row[] }> = ({ title, rows }) => (
  <>
    <div style={{ padding: "22px 34px 10px", fontFamily: UI, fontSize: 34, fontWeight: 800, color: "#1c2b33", direction: "rtl" }}>{title}</div>
    {rows.map((r) => (
      <div key={r.name} style={{ display: "flex", alignItems: "center", gap: 22, padding: "13px 34px", direction: "rtl", borderTop: "1px solid #e4e6eb" }}>
        <Toggle on={r.on} off={r.off} />
        <div style={{ fontFamily: UI, fontSize: 36, fontWeight: 600, color: "#1c2b33" }}>{r.name}</div>
        {r.ai ? <div style={{ fontFamily: UI, fontSize: 24, fontWeight: 700, color: "#6b3fd4", background: "#efe9fd", borderRadius: 10, padding: "4px 12px", direction: "ltr" }}>✦ Meta AI</div> : null}
      </div>
    ))}
  </>
);
const Scene5: React.FC = () => {
  const { t } = useAbs();
  const a = useSpr(16.85, 13, 0.6, 150);
  const step = t < 18.2 ? 0 : t < 19.95 ? 1 : 2;
  return (
    <>
      <Desk at={CUT.s5} until={CUT.s6} dim={0.4} />
      <div style={{ position: "absolute", left: 60, top: 330, width: 960, borderRadius: 30, overflow: "hidden", background: "#fff", boxShadow: "0 40px 90px rgba(0,0,0,0.7), 0 0 70px rgba(216,165,40,0.22)", opacity: Math.min(1, a * 2.5), translate: `0px ${(1 - a) * 200}px` }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "22px 34px", background: "#f0f2f5", direction: "rtl" }}>
          <div style={{ fontFamily: UI, fontSize: 34, fontWeight: 800, color: "#1c2b33" }}>معاينة متقدمة</div>
          <div style={{ fontFamily: UI, fontSize: 30, fontWeight: 700, color: "#0a59c9", background: "#dbe9ff", borderRadius: 12, padding: "8px 18px", direction: "ltr", boxShadow: step === 1 ? "0 0 0 6px rgba(216,165,40,0.9)" : "none" }}>✦ Advantage+ تصميم</div>
        </div>
        <Group title="تحسين المحتوى بتصميم Advantage+" rows={ROWS_A} />
        <Group title="التحسينات الأساسية" rows={ROWS_B} />
        <div style={{ height: 18 }} />
      </div>
      <Label text="إعادة رسم للقائمة الحقيقية من حسابي" top={1440} at={17.1} size={30} gold={false} />
      {step === 0 ? <Step n="01" title="الإعلان" at={16.94} /> : step === 1 ? <Step n="02" title="Advantage+" at={18.26} /> : <Step n="03" title="اختار" at={20.0} />}
    </>
  );
};

// 6 CTA (21.2–26.3) «اكتب كلمة إعلان… وببعتلك الخطوات»
const KEY = "إعلان";
const Scene6: React.FC = () => {
  const { t } = useAbs();
  const bar = useSpr(21.4, 12, 0.55, 170);
  const dm = useSpr(22.68, 10, 0.55, 200);
  const n = Math.floor(lin(t, 21.75, 22.2) * KEY.length + 0.001);
  const sent = useSpr(22.4, 10, 0.5, 220);
  const out = 1 - lin(t, CUT.card - 0.25, CUT.card - 0.05);
  return (
    <>
      <Desk at={CUT.s6} until={CUT.end} dim={0.55} />
      <AbsoluteFill style={{ opacity: out }}>
        <Punch text="اكتب" at={21.32} top={430} size={112} />
        <Punch text="إعلان" at={22.08} top={570} size={250} gold />
        <Sparks at={22.08} x={540} y={720} n={22} dist={440} />
        <Pulse at={22.08} x={540} y={720} />
        <div style={{ position: "absolute", left: 120, top: 980 + (1 - bar) * 160, width: 840, height: 132, borderRadius: 66, background: "rgba(255,255,255,0.1)", border: "2px solid rgba(255,255,255,0.28)", boxShadow: "0 24px 50px rgba(0,0,0,0.45)", opacity: Math.min(1, bar * 2.5), display: "flex", alignItems: "center", direction: "rtl", padding: "0 22px", gap: 26, boxSizing: "border-box" }}>
          <div style={{ width: 88, height: 88, borderRadius: "50%", background: "linear-gradient(140deg, #B7AAB1, #5B5E5C)", flexShrink: 0 }} />
          <div style={{ flex: 1, fontFamily: F.family, fontWeight: 900, fontSize: 58, color: n ? B.white : "rgba(255,255,255,0.4)", direction: "rtl" }}>{n ? KEY.slice(0, n) : "أضف تعليق"}</div>
          <div style={{ width: 88, height: 88, borderRadius: "50%", background: B.gold, display: "flex", alignItems: "center", justifyContent: "center", scale: String(1 + 0.25 * Math.sin(Math.min(1, sent) * Math.PI)), flexShrink: 0 }}><Icon name="send" size={50} color="#10141C" stroke={2.4} /></div>
        </div>
        {t >= 22.68 ? (
          <div style={{ position: "absolute", left: 120, top: 1190 + (1 - dm) * 90, width: 800, boxSizing: "border-box", borderRadius: "44px 44px 44px 10px", background: "linear-gradient(150deg, #7a1f1d, #4a1213)", border: "2px solid rgba(216,165,40,0.6)", boxShadow: "0 28px 60px rgba(0,0,0,0.55), 0 0 60px rgba(216,165,40,0.25)", padding: "30px 38px 34px", opacity: Math.min(1, dm * 2.5), scale: String(interpolate(dm, [0, 1], [0.8, 1])), transformOrigin: "0% 100%" }}>
            <div style={{ fontFamily: F.family, fontWeight: 900, fontSize: 34, color: "rgba(255,255,255,0.7)", direction: "ltr", letterSpacing: 1 }}>@salahhammal1</div>
            <div style={{ marginTop: 10, fontFamily: F.family, fontWeight: 900, fontSize: 50, color: B.white, direction: "rtl" }}>تفضّل الخطوات بالصور</div>
            <div style={{ marginTop: 14, fontFamily: F.family, fontWeight: 900, fontSize: 38, color: B.gold, direction: "rtl" }}>1 الإعلان · 2 تعديل · 3 اختار</div>
          </div>
        ) : null}
        <CheckBadge at={23.1} x={930} y={1215} size={110} />
      </AbsoluteFill>
      {t >= CUT.card ? <EndCard at={CUT.card} line1="كل تحديث جديد" line1At={CUT.card + 0.25} line2="أول بأول" line2At={CUT.card + 0.5} /> : null}
    </>
  );
};

export const ReelMetaAi: React.FC = () => {
  const { fps } = useT();
  const s = (sec: number) => Math.round(sec * fps);
  const sfx = (name: string) => staticFile(`sfx/${name}.mp3`);
  const S = (name: string, at: number, vol: number) => <Sequence key={`${name}${at}`} from={Math.max(0, s(at))} name={`sfx ${name} ${at}`}><Audio src={sfx(name)} volume={vol} /></Sequence>;
  const cuts = [CUT.s2, CUT.s3, CUT.s4, CUT.s5, CUT.s6];
  return (
    <AbsoluteFill style={{ backgroundColor: B.ink }}>
      <Shake hits={HITS}>
        <Span from={0} to={CUT.s2} name="1 Hook"><SceneFx from={0} to={CUT.s2} outFx="zoom"><Scene1 /></SceneFx></Span>
        <Span from={CUT.s2} to={CUT.s3} name="2 Proof"><SceneFx from={CUT.s2} to={CUT.s3} inFx="zoom" outFx="whipL"><Scene2 /></SceneFx></Span>
        <Span from={CUT.s3} to={CUT.s4} name="3 Quote"><SceneFx from={CUT.s3} to={CUT.s4} inFx="whipL" outFx="glitch"><Scene3 /></SceneFx></Span>
        <Span from={CUT.s4} to={CUT.s5} name="4 Terms"><SceneFx from={CUT.s4} to={CUT.s5} inFx="glitch" outFx="whipR"><Scene4 /></SceneFx></Span>
        <Span from={CUT.s5} to={CUT.s6} name="5 Fix"><SceneFx from={CUT.s5} to={CUT.s6} inFx="whipR" outFx="zoom"><Scene5 /></SceneFx></Span>
        <Span from={CUT.s6} to={CUT.end} name="6 CTA"><SceneFx from={CUT.s6} to={CUT.end} inFx="zoom"><Scene6 /></SceneFx></Span>
      </Shake>

      <Grade />
      <Captions words={words as Word[]} until={CUT.s6} top={1590} hide={[[0, CUT.s2]]} />
      {cuts.map((c) => <LightSweep key={c} at={c} dur={0.4} />)}
      <Flash at={1.62} />
      <FilmLook />
      <Wordmark />
      <Progress end={CUT.end} />

      {/* ---------- audio ---------- */}
      <Audio src={staticFile("reel-meta-ai/voice.wav")} />
      <Audio src={sfx("music-bed")} volume={(f) => interpolate(f / fps, [0, 1.5, 1.8, CUT.s6, CUT.s6 + 0.5, CUT.end - 0.8, CUT.end], [0.03, 0.03, 0.08, 0.08, 0.12, 0.12, 0], clamp)} />
      {/* sound hook: riser into a bass hit on «بالذكاء» */}
      {S("riser", 0.0, 0.28)}{S("bass-hit", 1.58, 0.6)}{S("glitch", 1.62, 0.25)}{S("pop", 2.42, 0.25)}
      {/* transitions */}
      {S("whoosh", CUT.s2 - 0.22, 0.4)}{S("whip", CUT.s3 - 0.15, 0.45)}{S("glitch", CUT.s4 - 0.1, 0.28)}{S("whip", CUT.s5 - 0.15, 0.45)}{S("whoosh", CUT.s6 - 0.22, 0.4)}
      {/* proof */}
      {S("pop", 3.55, 0.25)}{S("swipe", 4.7, 0.3)}{S("scribble", 5.2, 0.4)}{S("scribble", 5.5, 0.4)}{S("impact", 5.22, 0.3)}
      {/* quote */}
      {S("pen", 8.14, 0.4)}{S("pop", 8.1, 0.2)}{S("bass-hit", 9.46, 0.35)}{S("ding", 9.52, 0.35)}
      {/* terms */}
      {S("pop", 11.6, 0.3)}{S("stamp", 12.64, 0.35)}{S("stamp", 15.48, 0.55)}{S("impact", 15.5, 0.4)}
      {/* fix */}
      {S("stamp", 16.94, 0.28)}{S("stamp", 18.26, 0.28)}{S("stamp", 20.0, 0.28)}{S("tick", 20.02, 0.5)}{S("tick", 20.5, 0.5)}
      {/* CTA */}
      {S("pop", 21.32, 0.3)}{[21.75, 21.85, 21.95, 22.05].map((c) => S("tick", c, 0.25))}{S("bass-hit", 22.06, 0.5)}{S("swipe", 22.4, 0.3)}{S("notif", 22.68, 0.45)}{S("ding", 23.1, 0.4)}{S("whoosh", CUT.card - 0.2, 0.35)}
    </AbsoluteFill>
  );
};
