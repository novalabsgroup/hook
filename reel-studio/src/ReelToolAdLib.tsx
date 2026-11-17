// TEST (16/11) — «value content» pillar: a free tool for business owners, shown with a REAL screen capture.
// Topic: Meta Ad Library — see every ad a competitor is running, free, no account.
// Capture = tools/recorder/adlib.mjs (public/reel-tool-adlib: landing.png, results.mp4, card.png; third-party
// advertisers are blurred, the info block with the start date stays sharp). 0 Higgsfield credits.
// Voice = «Nova - Salah 2» clone (audio/reel-tool-adlib). Not scheduled — a sample for Salah to judge the format.
import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Audio, Video } from "@remotion/media";
import { B, clamp } from "./brand";
import { Span, Word, useAbs, useT } from "./kit";
import { FilmLook, Flash, LightSweep } from "./cine";
import { Captions, EndCard, Grade, Progress, SHADOW, Wordmark } from "./novapro";
import { FONTS } from "./novafonts";
import { CheckBadge, Hit, Icon, MarkerCircle, Pulse, Punch, SceneFx, Shake, Sparks, easeOut, useSpr } from "./motion";
import words from "./reeltooladlib-words.json";

const CUT = { s2: 4.0, s3: 7.78, s4: 11.9, s5: 16.84, s6: 19.44, card: 23.0, end: 25.4 };
export const REELTOOLADLIB_SECONDS = CUT.end;
const F = FONTS.alexandria;
const UI = "Segoe UI, Tahoma, Arial, sans-serif";
const lin = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], clamp);
const io = (x: number) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
const HITS: Hit[] = [[3.16, 34], [6.5, 12], [9.45, 16], [12.9, 14], [15.46, 18], [18.04, 16], [20.38, 22], [21.72, 12]];
const DAYS = 192; // 8 May → 16 Nov 2026, the start date on the captured card

// ---------- phone with the captured page (page space = 432 × 768, like the capture viewport) ----------
const K = 1.432, SW = 432 * K, SH = 768 * K, SL = 540 - SW / 2, BZ = 14;
const pt = (top: number, x: number, y: number): [number, number] => [SL + x * K, top + BZ + y * K];
type Cam = { s: number; x: number; y: number };
const Phone: React.FC<{ top: number; cam?: Cam; children: React.ReactNode }> = ({ top, cam, children }) => {
  const [ox, oy] = cam ? pt(top, cam.x, cam.y) : [540, top + SH / 2];
  return (
    <AbsoluteFill style={{ scale: String(cam?.s ?? 1), transformOrigin: `${ox}px ${oy}px` }}>
      <div style={{ position: "absolute", left: SL - BZ, top, width: SW + BZ * 2, height: SH + BZ * 2, borderRadius: 62, background: "#05060A", boxShadow: "0 50px 110px rgba(0,0,0,0.75), 0 0 0 3px rgba(255,255,255,0.16), 0 0 90px rgba(216,165,40,0.3)" }} />
      <div style={{ position: "absolute", left: SL, top: top + BZ, width: SW, height: SH, borderRadius: 50, overflow: "hidden", background: "#fff" }}>
        <div style={{ width: 432, height: 768, scale: String(K), transformOrigin: "0 0", position: "relative" }}>{children}</div>
      </div>
    </AbsoluteFill>
  );
};
const Shot: React.FC<{ src: string }> = ({ src }) => <Img src={staticFile(`reel-tool-adlib/${src}.png`)} style={{ position: "absolute", left: 0, top: 0, width: 432, height: 768 }} />;
const Rec: React.FC<{ at: number; trim: number; rate?: number }> = ({ at, trim, rate = 1 }) => {
  const { frame, fps } = useAbs();
  const rel = useCurrentFrame();
  return (
    <Sequence from={Math.round(at * fps) - (frame - rel)} layout="none">
      <Video src={staticFile("reel-tool-adlib/results.mp4")} trimBefore={Math.round(trim * fps)} playbackRate={rate} muted style={{ position: "absolute", left: 0, top: 0, width: 432, height: 768 }} />
    </Sequence>
  );
};

export const Backdrop: React.FC<{ dark?: number }> = ({ dark = 0 }) => {
  const { t } = useAbs();
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 36%, #4a1717 0%, #1c1519 46%, #10141C 80%)" }}>
      <div style={{ position: "absolute", left: 540 - 520 + Math.sin(t * 0.5) * 60, top: 620 + Math.cos(t * 0.4) * 50, width: 1040, height: 1040, borderRadius: "50%", background: "radial-gradient(circle, rgba(216,165,40,0.20), rgba(216,165,40,0) 62%)" }} />
      {dark ? <AbsoluteFill style={{ background: `rgba(16,20,28,${dark})` }} /> : null}
    </AbsoluteFill>
  );
};
/** Dark bands behind the step label (top) and the captions (bottom) while the phone is pushed in. */
export const Scrim: React.FC<{ o: number }> = ({ o }) => (
  <AbsoluteFill style={{ opacity: o, background: "linear-gradient(180deg, rgba(16,20,28,0.94) 0%, rgba(16,20,28,0.86) 15%, rgba(16,20,28,0) 24%, rgba(16,20,28,0) 70%, rgba(16,20,28,0.9) 80%, rgba(16,20,28,0.96) 100%)" }} />
);
/** Step label: gold number · title, one quiet line above the phone. */
export const Step: React.FC<{ n: string; title: string; at: number }> = ({ n, title, at }) => {
  const { t } = useAbs();
  const p = useSpr(at, 12, 0.5, 200);
  if (t < at) return null;
  return (
    <div style={{ position: "absolute", top: 180, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 26, direction: "rtl", opacity: Math.min(1, p * 2.5), scale: String(interpolate(p, [0, 1], [1.5, 1])) }}>
      <span style={{ fontFamily: F.family, fontWeight: 900, fontSize: 70, color: B.gold, direction: "ltr", letterSpacing: 4, textShadow: SHADOW }}>{n}</span>
      <span style={{ width: 3, height: 62, background: `linear-gradient(180deg, transparent, ${B.gold}, transparent)` }} />
      <span style={{ fontFamily: F.family, fontWeight: 900, fontSize: 70, color: B.white, textShadow: SHADOW }}>{title}</span>
    </div>
  );
};

// 1 HOOK (0–4.0) «منافسك عم يعمل إعلانات؟ فيك تشوفها كلها… ومجاناً» — the library already scrolling in the phone
const Scene1: React.FC = () => {
  const { t } = useAbs();
  const inn = useSpr(-0.4, 14, 0.6, 130);
  const d = lin(t, 3.02, 3.2);
  return (
    <>
      <Backdrop />
      <AbsoluteFill style={{ translate: `0px ${(1 - inn) * 240}px`, filter: `blur(${d * 8}px) brightness(${1 - d * 0.55})` }}>
        <Phone top={640} cam={{ s: interpolate(t, [0, 4], [1, 1.06], clamp), x: 216, y: 300 }}><Rec at={0} trim={0.5} rate={1.25} /></Phone>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(16,20,28,0.9) 0%, rgba(16,20,28,0.55) 28%, rgba(16,20,28,0) 40%)" }} />
      <Punch text="إعلانات منافسك" at={-0.2} top={210} size={128} />
      <Punch text="كلها قدامك" at={1.88} top={380} size={128} />
      <Punch text="مجاناً" at={3.16} top={860} size={270} gold />
      <Pulse at={3.16} x={540} y={1010} />
      <Sparks at={3.16} x={540} y={1010} n={26} dist={520} />
    </>
  );
};

// 2 (4.0–7.78) «الأداة من فيسبوك نفسه… اسمها مكتبة الإعلانات» — the real landing page, its name circled
const NAME = "Meta Ad Library";
const Scene2: React.FC = () => {
  const { t } = useAbs();
  const TOP = 350;
  const z = io(lin(t, 6.0, 6.5));
  const n = Math.floor(lin(t, 4.25, 5.1) * NAME.length);
  const sub = useSpr(5.3, 12, 0.5, 200);
  const [mx, my] = pt(TOP, 271, 27);
  return (
    <>
      <Backdrop />
      <Phone top={TOP} cam={{ s: 1 + 0.5 * z, x: 271, y: 27 }}><Shot src="landing" /></Phone>
      <Scrim o={z * 0.9} />
      <div style={{ position: "absolute", top: 172, left: 0, right: 0, textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 62, color: B.gold, letterSpacing: 5, direction: "ltr", textShadow: SHADOW }}>{NAME.slice(0, n)}{n < NAME.length && t > 4.2 ? "▍" : ""}</div>
      <div style={{ position: "absolute", top: 262, left: 0, right: 0, textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 40, color: B.white, direction: "rtl", textShadow: SHADOW, opacity: Math.min(1, sub * 2.5), translate: `0px ${(1 - sub) * 20}px` }}>مجانية · بدون حساب</div>
      <MarkerCircle at={6.5} x={mx - 105} y={my - 44} w={210} h={88} />
    </>
  );
};

// 3 (7.78–11.9) «بتكتب اسم أي صفحة… وبتطلعلك كل إعلاناتها الشغّالة» — pick «كل الإعلانات», type, results arrive
const QUERY = "اسم منافسك";
const Scene3: React.FC = () => {
  const { t } = useAbs();
  const TOP = 350;
  const z = io(lin(t, 7.85, 8.25)) - io(lin(t, 9.3, 9.6));
  const n = Math.floor(lin(t, 8.42, 9.22) * QUERY.length + 0.001);
  const rip = lin(t, 8.02, 8.4);
  const res = t >= 9.45;
  return (
    <>
      <Backdrop />
      <Phone top={TOP} cam={{ s: 1 + 1.0 * z, x: 216, y: 392 }}>
        {res ? <Rec at={9.45} trim={0.5} rate={1.2} /> : (
          <>
            <Shot src="landing" />
            {t >= 8.16 ? <div style={{ position: "absolute", left: 140, top: 352, width: 112, height: 26, background: "#fff", fontFamily: UI, fontSize: 14, fontWeight: 600, color: "#1c2b33", direction: "rtl", textAlign: "right", lineHeight: "26px" }}>كل الإعلانات</div> : null}
            {t >= 8.02 && rip < 1 ? <div style={{ position: "absolute", left: 146 - 8 - rip * 34, top: 364 - 8 - rip * 34, width: 16 + rip * 68, height: 16 + rip * 68, borderRadius: "50%", background: `rgba(216,165,40,${0.55 * (1 - rip)})`, border: `2px solid rgba(216,165,40,${1 - rip})` }} /> : null}
            {t >= 8.36 ? <div style={{ position: "absolute", left: 180, top: 403, width: 184, height: 28, background: "rgb(247,247,248)", fontFamily: UI, fontSize: 15, fontWeight: 600, color: "#1c2b33", direction: "rtl", textAlign: "right", lineHeight: "28px" }}>{QUERY.slice(0, n)}<span style={{ color: "#0064e0", opacity: Math.floor(t * 4) % 2 ? 1 : 0.2 }}>|</span></div> : null}
          </>
        )}
      </Phone>
      <Scrim o={Math.max(0, z) * 0.95} />
      <Step n="01" title="اكتب الاسم" at={7.96} />
    </>
  );
};

// 4 (11.9–16.84) «وركّز على التاريخ: الإعلان اللي شغّال من شهور… غالباً عم يبيع» — push in on the start date, count the days
const Scene4: React.FC = () => {
  const { t } = useAbs();
  const TOP = 350;
  const z = io(lin(t, 12.2, 12.8));
  const [dx, dy] = pt(TOP, 331, 308);
  const num = useSpr(14.0, 10, 0.55, 200);
  const days = Math.round(easeOut(lin(t, 14.04, 15.2)) * DAYS);
  return (
    <>
      <Backdrop />
      <Phone top={TOP} cam={{ s: 1 + 1.2 * z, x: 331, y: 308 }}><Shot src="card" /></Phone>
      <Scrim o={z} />
      <Step n="02" title="شوف التاريخ" at={12.14} />
      <MarkerCircle at={12.9} x={dx - 215} y={dy - 52} w={430} h={104} />
      {t >= 14.0 ? (
        <>
          <div style={{ position: "absolute", left: 90, top: 930, width: 900, height: 420, background: "radial-gradient(ellipse, rgba(16,20,28,0.88) 0%, rgba(16,20,28,0.6) 45%, rgba(16,20,28,0) 70%)", opacity: Math.min(1, num * 2) }} />
          <div style={{ position: "absolute", top: 1010, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "baseline", gap: 26, direction: "rtl", scale: String(interpolate(num, [0, 1], [1.8, 1])), opacity: Math.min(1, num * 2.5) }}>
            <span style={{ fontFamily: F.family, fontWeight: 900, fontSize: 230, lineHeight: 1, color: B.gold, direction: "ltr", textShadow: `${SHADOW}, 0 0 50px rgba(216,165,40,0.5)` }}>{days}</span>
            <span style={{ fontFamily: F.family, fontWeight: 900, fontSize: 96, color: B.white, textShadow: SHADOW }}>يوم</span>
          </div>
        </>
      ) : null}
      <CheckBadge at={15.5} x={850} y={1010} size={120} />
      <Sparks at={15.46} x={540} y={1130} n={22} dist={460} />
      <Pulse at={15.46} x={540} y={1130} />
    </>
  );
};

// 5 (16.84–19.44) «اتعلّم منه… واعمل أحسن منه» — his ad next to yours, yours rises
const AdCard: React.FC<{ x: number; y: number; at: number; mine?: boolean; label: string }> = ({ x, y, at, mine, label }) => {
  const { t } = useAbs();
  const p = useSpr(at, mine ? 9 : 13, 0.55, mine ? 220 : 150);
  if (t < at) return null;
  const W = 320, H = 430, c = mine ? B.gold : "rgba(255,255,255,0.45)";
  return (
    <div style={{ position: "absolute", left: x - W / 2, top: y - H / 2 - (mine ? p * 60 : 0), width: W, opacity: Math.min(1, p * 2.5), scale: String(interpolate(p, [0, 1], [0.6, mine ? 1.16 : 0.94])) }}>
      <div style={{ height: H, borderRadius: 30, border: `3px solid ${c}`, background: mine ? "linear-gradient(160deg, rgba(91,24,23,0.95), rgba(16,20,28,0.95))" : "rgba(255,255,255,0.07)", boxShadow: mine ? "0 0 70px rgba(216,165,40,0.55), 0 30px 60px rgba(0,0,0,0.6)" : "0 24px 50px rgba(0,0,0,0.5)", padding: 22, display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ flex: 1, borderRadius: 18, background: mine ? "linear-gradient(140deg, #D8A528, #7a2a1c)" : "rgba(255,255,255,0.14)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ width: 0, height: 0, borderTop: "30px solid transparent", borderBottom: "30px solid transparent", borderLeft: `50px solid ${mine ? "#fff" : "rgba(255,255,255,0.5)"}`, marginLeft: 12 }} />
        </div>
        <div style={{ height: 14, borderRadius: 7, background: c, width: "82%", alignSelf: "flex-end" }} />
        <div style={{ height: 14, borderRadius: 7, background: c, width: "55%", alignSelf: "flex-end", opacity: 0.7 }} />
      </div>
      <div style={{ marginTop: 22, textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 60, color: mine ? B.gold : B.white, textShadow: SHADOW, direction: "rtl" }}>{label}</div>
    </div>
  );
};
const Scene5: React.FC = () => {
  const { t } = useAbs();
  const up = useSpr(18.04, 10, 0.5, 220);
  return (
    <>
      <Backdrop />
      <AbsoluteFill style={{ filter: "blur(9px) brightness(0.42)" }}><Phone top={350}><Rec at={CUT.s5} trim={4.6} rate={0.9} /></Phone></AbsoluteFill>
      <AdCard x={290} y={900} at={16.98} label="إعلانه" />
      <AdCard x={770} y={900} at={18.04} mine label="إعلانك" />
      {t >= 18.04 ? (
        <svg width="120" height="150" viewBox="0 0 120 150" style={{ position: "absolute", left: 710, top: 430 - up * 40, opacity: Math.min(1, up * 2.5), filter: "drop-shadow(0 0 16px rgba(216,165,40,0.8))" }}>
          <path d="M60 140 L60 22 M22 62 L60 20 L98 62" fill="none" stroke={B.gold} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : null}
      <Sparks at={18.04} x={770} y={860} n={22} dist={420} />
      <Pulse at={18.04} x={770} y={860} />
    </>
  );
};

// 6 CTA (19.44–25.4) «اكتب كلمة مكتبة بالتعليقات… وببعتلك الرابط!» — typed comment, the link arrives, end card
const KEY = "مكتبة";
const Scene6: React.FC = () => {
  const { t } = useAbs();
  const bar = useSpr(19.62, 12, 0.55, 170);
  const dm = useSpr(21.72, 10, 0.55, 200);
  const n = Math.floor(lin(t, 20.0, 20.5) * KEY.length + 0.001);
  const sent = useSpr(20.9, 10, 0.5, 220);
  const out = 1 - lin(t, CUT.card - 0.25, CUT.card - 0.05);
  return (
    <>
      <Backdrop dark={0.25} />
      <AbsoluteFill style={{ opacity: out }}>
        <Punch text="اكتب" at={19.58} top={430} size={112} />
        <Punch text="مكتبة" at={20.38} top={570} size={250} gold />
        <Sparks at={20.38} x={540} y={720} n={22} dist={440} />
        <Pulse at={20.38} x={540} y={720} />
        {/* comment field */}
        <div style={{ position: "absolute", left: 120, top: 980 + (1 - bar) * 160, width: 840, height: 132, borderRadius: 66, background: "rgba(255,255,255,0.1)", border: "2px solid rgba(255,255,255,0.28)", boxShadow: "0 24px 50px rgba(0,0,0,0.45)", opacity: Math.min(1, bar * 2.5), display: "flex", alignItems: "center", direction: "rtl", padding: "0 22px", gap: 26, boxSizing: "border-box" }}>
          <div style={{ width: 88, height: 88, borderRadius: "50%", background: "linear-gradient(140deg, #B7AAB1, #5B5E5C)", flexShrink: 0 }} />
          <div style={{ flex: 1, fontFamily: F.family, fontWeight: 900, fontSize: 58, color: n ? B.white : "rgba(255,255,255,0.4)", direction: "rtl" }}>{n ? KEY.slice(0, n) : "أضف تعليق"}</div>
          <div style={{ width: 88, height: 88, borderRadius: "50%", background: B.gold, display: "flex", alignItems: "center", justifyContent: "center", scale: String(1 + 0.25 * Math.sin(Math.min(1, sent) * Math.PI)), flexShrink: 0 }}><Icon name="send" size={50} color="#10141C" stroke={2.4} /></div>
        </div>
        {/* the reply with the link */}
        {t >= 21.72 ? (
          <div style={{ position: "absolute", left: 120, top: 1190 + (1 - dm) * 90, width: 760, boxSizing: "border-box", borderRadius: "44px 44px 44px 10px", background: "linear-gradient(150deg, #7a1f1d, #4a1213)", border: "2px solid rgba(216,165,40,0.6)", boxShadow: "0 28px 60px rgba(0,0,0,0.55), 0 0 60px rgba(216,165,40,0.25)", padding: "30px 38px 34px", opacity: Math.min(1, dm * 2.5), scale: String(interpolate(dm, [0, 1], [0.8, 1])), transformOrigin: "0% 100%" }}>
            <div style={{ fontFamily: F.family, fontWeight: 900, fontSize: 34, color: "rgba(255,255,255,0.7)", direction: "ltr", letterSpacing: 1 }}>@salahhammal1</div>
            <div style={{ marginTop: 10, fontFamily: F.family, fontWeight: 900, fontSize: 52, color: B.white, direction: "rtl" }}>تفضّل الرابط</div>
            <div style={{ marginTop: 14, fontFamily: UI, fontWeight: 700, fontSize: 44, color: B.gold, direction: "ltr", textDecoration: "underline", textUnderlineOffset: 8 }}>facebook.com/ads/library</div>
          </div>
        ) : null}
        <CheckBadge at={22.1} x={900} y={1215} size={110} />
      </AbsoluteFill>
      {t >= CUT.card ? <EndCard at={CUT.card} line1="أدوات مجانية" line1At={CUT.card + 0.3} line2="لمشروعك" line2At={CUT.card + 0.6} /> : null}
    </>
  );
};

export const ReelToolAdLib: React.FC = () => {
  const { fps } = useT();
  const s = (sec: number) => Math.round(sec * fps);
  const sfx = (name: string) => staticFile(`sfx/${name}.mp3`);
  const S = (name: string, at: number, vol: number) => <Sequence key={`${name}${at}`} from={Math.max(0, s(at))} name={`sfx ${name} ${at}`}><Audio src={sfx(name)} volume={vol} /></Sequence>;
  const cuts = [CUT.s2, CUT.s3, CUT.s4, CUT.s5, CUT.s6];
  return (
    <AbsoluteFill style={{ backgroundColor: B.ink }}>
      <Shake hits={HITS}>
        <Span from={0} to={CUT.s2} name="1 Hook"><SceneFx from={0} to={CUT.s2} outFx="zoom"><Scene1 /></SceneFx></Span>
        <Span from={CUT.s2} to={CUT.s3} name="2 Tool"><SceneFx from={CUT.s2} to={CUT.s3} inFx="zoom" outFx="whipL"><Scene2 /></SceneFx></Span>
        <Span from={CUT.s3} to={CUT.s4} name="3 Search"><SceneFx from={CUT.s3} to={CUT.s4} inFx="whipL" outFx="glitch"><Scene3 /></SceneFx></Span>
        <Span from={CUT.s4} to={CUT.s5} name="4 Date"><SceneFx from={CUT.s4} to={CUT.s5} inFx="glitch" outFx="whipR"><Scene4 /></SceneFx></Span>
        <Span from={CUT.s5} to={CUT.s6} name="5 Better"><SceneFx from={CUT.s5} to={CUT.s6} inFx="whipR" outFx="zoom"><Scene5 /></SceneFx></Span>
        <Span from={CUT.s6} to={CUT.end} name="6 CTA"><SceneFx from={CUT.s6} to={CUT.end} inFx="zoom"><Scene6 /></SceneFx></Span>
      </Shake>

      <Grade />
      <Captions words={words as Word[]} until={CUT.s6} top={1590} hide={[[0, CUT.s2]]} />
      {cuts.map((c) => <LightSweep key={c} at={c} dur={0.4} />)}
      <Flash at={3.16} />
      <FilmLook />
      <Wordmark />
      <Progress end={CUT.end} />

      {/* ---------- audio ---------- */}
      <Audio src={staticFile("reel-tool-adlib/voice.wav")} />
      <Audio src={sfx("music-bed")} volume={(f) => interpolate(f / fps, [0, 3.0, 3.3, CUT.s6, CUT.s6 + 0.5, CUT.end - 0.8, CUT.end], [0.03, 0.03, 0.08, 0.08, 0.12, 0.12, 0], clamp)} />
      {/* sound hook: riser into a bass hit on «مجاناً» */}
      {S("riser", 0.6, 0.3)}{S("pop", 0.0, 0.22)}{S("pop", 1.88, 0.25)}{S("bass-hit", 3.12, 0.6)}{S("ding", 3.2, 0.3)}
      {/* transitions */}
      {S("whoosh", CUT.s2 - 0.22, 0.4)}{S("whip", CUT.s3 - 0.15, 0.45)}{S("glitch", CUT.s4 - 0.1, 0.28)}{S("whip", CUT.s5 - 0.15, 0.45)}{S("whoosh", CUT.s6 - 0.22, 0.4)}
      {/* tool name, circle */}
      {[4.3, 4.5, 4.7, 4.9].map((c) => S("tick", c, 0.22))}{S("scribble", 6.5, 0.4)}
      {/* search */}
      {S("stamp", 7.96, 0.3)}{S("pop", 8.04, 0.3)}{[8.45, 8.6, 8.75, 8.9, 9.05].map((c) => S("tick", c, 0.28))}{S("swipe", 9.4, 0.35)}
      {/* date */}
      {S("stamp", 12.14, 0.3)}{S("scribble", 12.9, 0.42)}{S("slot", 14.04, 0.3)}{S("bass-hit", 15.44, 0.35)}{S("ding", 15.5, 0.45)}
      {/* better */}
      {S("pop", 16.98, 0.3)}{S("impact", 18.04, 0.35)}{S("ding", 18.1, 0.3)}
      {/* CTA */}
      {S("pop", 19.58, 0.3)}{[20.0, 20.12, 20.24, 20.36].map((c) => S("tick", c, 0.25))}{S("bass-hit", 20.36, 0.5)}{S("swipe", 20.9, 0.3)}{S("notif", 21.72, 0.45)}{S("ding", 22.1, 0.4)}{S("whoosh", CUT.card - 0.2, 0.35)}
    </AbsoluteFill>
  );
};
