// Tool reel A (16/11) — «صورة استوديو بالذكاء»: a phone photo of a real product → studio shot with ChatGPT.
// Real material from Salah: his phone photo (before.jpg), ChatGPT's untouched output (after.jpg) and his phone screen
// recording. PRIVACY (Salah: «ماتنسا تغبش على تطبيقاتي وصوري»): the recording is baked with ffmpeg into
// public/reel-tool-photo/screen-safe.mp4 — home screen blurred except the ChatGPT icon, photo picker blurred except
// the product photo. Never put the raw recording (recordings/tools/) into public/.
// Voice = «Nova - Salah 2» clone + 3 demo pauses (0.5 / 0.6 / 0.7 s) inside line 3. 0 Higgsfield credits.
import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Audio, Video } from "@remotion/media";
import { B, clamp } from "./brand";
import { Span, Word, useAbs, useT } from "./kit";
import { FilmLook, Flash, LightSweep } from "./cine";
import { Captions, EndCard, Grade, Progress, SHADOW, Wordmark } from "./novapro";
import { FONTS } from "./novafonts";
import { CheckBadge, Hit, Icon, Pulse, Punch, SceneFx, Shake, Sparks, useSpr } from "./motion";
import { Backdrop, Scrim, Step } from "./ReelToolAdLib";
import words from "./reeltoolphoto-words.json";

const CUT = { s2: 3.25, s3: 7.15, s4: 12.25, s5: 16.4, s6: 20.08, card: 24.0, end: 26.0 };
export const REELTOOLPHOTO_SECONDS = CUT.end;
const F = FONTS.alexandria;
const UI = "Segoe UI, Tahoma, Arial, sans-serif";
const lin = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], clamp);
const io = (x: number) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
const HITS: Hit[] = [[2.82, 30], [5.06, 18], [12.82, 30], [19.52, 16], [20.96, 22], [22.22, 12]];
const img = (name: string) => staticFile(`reel-tool-photo/${name}.jpg`);

// ---------- phone with the (privacy-baked) recording; page space = 384 × 848 like the recording ----------
const PW = 384, PH = 848, K = 1130 / PH, SW = PW * K, SH = PH * K, SL = 540 - SW / 2, BZ = 14, TOP = 335;
type Cam = { s: number; x: number; y: number };
const Phone: React.FC<{ cam?: Cam; children: React.ReactNode }> = ({ cam, children }) => {
  const ox = cam ? SL + cam.x * K : 540, oy = cam ? TOP + BZ + cam.y * K : TOP + SH / 2;
  return (
    <AbsoluteFill style={{ scale: String(cam?.s ?? 1), transformOrigin: `${ox}px ${oy}px` }}>
      <div style={{ position: "absolute", left: SL - BZ, top: TOP, width: SW + BZ * 2, height: SH + BZ * 2, borderRadius: 66, background: "#05060A", boxShadow: "0 50px 110px rgba(0,0,0,0.75), 0 0 0 3px rgba(255,255,255,0.16), 0 0 90px rgba(216,165,40,0.3)" }} />
      <div style={{ position: "absolute", left: SL, top: TOP + BZ, width: SW, height: SH, borderRadius: 54, overflow: "hidden", background: "#fff" }}>
        <div style={{ width: PW, height: PH, scale: String(K), transformOrigin: "0 0", position: "relative" }}>{children}</div>
      </div>
    </AbsoluteFill>
  );
};
const Rec: React.FC<{ at: number; trim: number; rate?: number }> = ({ at, trim, rate = 1 }) => {
  const { frame, fps } = useAbs();
  const rel = useCurrentFrame();
  return (
    <Sequence from={Math.round(at * fps) - (frame - rel)} layout="none">
      <Video src={staticFile("reel-tool-photo/screen-safe.mp4")} trimBefore={Math.round(trim * fps)} playbackRate={rate} muted style={{ position: "absolute", left: 0, top: 0, width: PW, height: PH }} />
    </Sequence>
  );
};

/** A photo print: rounded, soft shadow, optional tilt. */
const Photo: React.FC<{ src: string; left: number; top: number; w: number; rot?: number; zoom?: number; border?: number; children?: React.ReactNode }> = ({ src, left, top, w, rot = 0, zoom = 1, border = 0, children }) => (
  <div style={{ position: "absolute", left, top, width: w, height: (w * 4) / 3, borderRadius: 34, overflow: "hidden", rotate: `${rot}deg`, boxShadow: "0 40px 90px rgba(0,0,0,0.7), 0 0 0 2px rgba(255,255,255,0.14)", border: border ? `${border}px solid #fff` : undefined, boxSizing: "border-box" }}>
    <Img src={img(src)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", scale: String(zoom) }} />
    {children}
  </div>
);
const Tag: React.FC<{ text: string; gold?: boolean; o?: number }> = ({ text, gold, o = 1 }) => (
  <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 150, background: "linear-gradient(180deg, rgba(16,20,28,0.75), rgba(16,20,28,0))", opacity: o }}>
    <div style={{ position: "absolute", top: 22, right: 34, fontFamily: F.family, fontWeight: 900, fontSize: 54, color: gold ? B.gold : B.white, textShadow: SHADOW, direction: "rtl" }}>{text}</div>
  </div>
);

// 1 HOOK (0–3.25) «صورة منتجك مأخودة بالموبايل… وطالعة هيك؟» — his real phone photo
const CW = 820, CL = (1080 - CW) / 2, CT = 430;
const Scene1: React.FC = () => {
  const { t } = useAbs();
  const inn = useSpr(-0.4, 14, 0.6, 130);
  return (
    <>
      <Backdrop />
      <AbsoluteFill style={{ translate: `0px ${(1 - inn) * 220}px` }}>
        <Photo src="before" left={CL} top={CT} w={CW} rot={-2.5 + lin(t, 0, 3.2) * 1.2} zoom={1 + lin(t, 0, 3.2) * 0.05} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(16,20,28,0.85) 0%, rgba(16,20,28,0.35) 20%, rgba(16,20,28,0) 30%)" }} />
      <Punch text="صورة منتجك" at={-0.2} top={210} size={132} />
      <Punch text="هيك؟" at={2.82} top={1530} size={230} gold />
      <Pulse at={2.82} x={540} y={1660} />
    </>
  );
};

// 2 (3.25–7.15) «شوف كيف بتصير صورة استوديو… بدقيقتين، ومجاناً» — a gold wipe turns the same frame into the result
const Scene2: React.FC = () => {
  const { t } = useAbs();
  const p = io(lin(t, 4.3, 5.1));
  const note = useSpr(6.2, 12, 0.5, 200);
  const H = (CW * 4) / 3;
  return (
    <>
      <Backdrop />
      <Photo src="before" left={CL} top={CT} w={CW} rot={-1.3 * (1 - lin(t, 3.3, 4.2))}><Tag text="قبل" o={1 - p} /></Photo>
      <div style={{ position: "absolute", left: CL, top: CT, width: CW, height: H, borderRadius: 34, overflow: "hidden", clipPath: `inset(0 0 0 ${(1 - p) * 100}%)` }}>
        <Img src={img("after")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", scale: String(1.04 + lin(t, 5.1, 7.2) * 0.04) }} />
        <Tag text="بعد" gold />
      </div>
      {p > 0 && p < 1 ? <div style={{ position: "absolute", left: CL + (1 - p) * CW - 5, top: CT - 20, width: 10, height: H + 40, borderRadius: 5, background: B.gold, boxShadow: "0 0 40px rgba(216,165,40,0.95), 0 0 120px rgba(216,165,40,0.6)" }} /> : null}
      <Sparks at={5.08} x={540} y={CT + H / 2} n={26} dist={560} />
      <Pulse at={5.08} x={540} y={CT + H / 2} />
      <div style={{ position: "absolute", top: 262, left: 0, right: 0, textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 40, color: "rgba(255,255,255,0.9)", direction: "rtl", textShadow: SHADOW, opacity: Math.min(1, note * 2.5), translate: `0px ${(1 - note) * 20}px` }}>الحساب المجاني إله حد يومي</div>
    </>
  );
};

// 3 (7.15–12.25) «افتح شات جي بي تي، ارفع الصورة… والصق هالجملة» — the real recording, three beats
const Scene3: React.FC = () => {
  const { t } = useAbs();
  const beat = t < 8.95 ? 0 : t < 10.5 ? 1 : 2;
  const za = io(lin(t, 7.3, 7.9)) - io(lin(t, 8.75, 8.95));
  const zc = io(lin(t, 10.6, 11.1)) - io(lin(t, 11.9, 12.2));
  const cam: Cam = beat === 0 ? { s: 1 + 0.55 * za, x: 148, y: 505 } : beat === 2 ? { s: 1 + 0.3 * zc, x: 192, y: 440 } : { s: 1, x: 192, y: 424 };
  return (
    <>
      <Backdrop />
      <Phone cam={cam}>
        {beat === 0 ? <Rec at={CUT.s3} trim={1.25} rate={1.3} /> : beat === 1 ? <Rec at={8.95} trim={5.7} rate={3.5} /> : <Rec at={10.5} trim={14.15} rate={1.5} />}
      </Phone>
      <Scrim o={Math.max(0, beat === 0 ? za : beat === 2 ? zc : 0) * 0.95} />
      {beat === 0 ? <Step n="01" title="التطبيق" at={7.3} /> : beat === 1 ? <Step n="02" title="صورتك" at={8.98} /> : <Step n="03" title="الأمر" at={10.56} />}
      {beat === 0 ? <Pulse at={7.78} x={SL + 148 * K} y={TOP + BZ + 505 * K} /> : null}
    </>
  );
};

// 4 (12.25–16.4) «وهي النتيجة! نفس المنتج… بس كأنو طالع من إعلان» — it is still generating… then the untouched output
const Scene4: React.FC = () => {
  const { t } = useAbs();
  const show = t >= 12.82;
  const big = useSpr(12.82, 12, 0.6, 160);
  const mini = useSpr(13.6, 11, 0.55, 190);
  const lab = useSpr(13.0, 12, 0.5, 200);
  return (
    <>
      <Backdrop />
      {!show ? <Phone><Rec at={CUT.s4} trim={40} rate={2} /></Phone> : (
        <>
          <div style={{ position: "absolute", inset: 0, scale: String(interpolate(big, [0, 1], [1.12, 1])), opacity: Math.min(1, big * 3) }}>
            <Photo src="after" left={90} top={310} w={900} zoom={1 + lin(t, 12.82, 16.4) * 0.07} />
          </div>
          <div style={{ position: "absolute", top: 190, left: 0, right: 0, textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 46, color: B.gold, direction: "rtl", textShadow: SHADOW, opacity: Math.min(1, lab * 2.5), translate: `0px ${(1 - lab) * 20}px` }}>النتيجة متل ما طلعت · بدون تعديل</div>
          {t >= 13.6 ? (
            <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, mini * 2.5), translate: `${(1 - mini) * -260}px 0px` }}>
              <Photo src="before" left={50} top={1170} w={250} rot={-5} border={6} />
              <div style={{ position: "absolute", left: 50, top: 1100, width: 250, textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 46, color: B.white, textShadow: SHADOW, rotate: "-5deg" }}>قبل</div>
            </div>
          ) : null}
          <Sparks at={12.82} x={540} y={900} n={28} dist={600} />
          <Pulse at={12.82} x={540} y={900} />
        </>
      )}
    </>
  );
};

// 5 (16.4–20.08) «بس انتبه: تأكد إنو المنتج واللوغو ما تغيّروا» — the embossed logo, before vs after, side by side
const Crop: React.FC<{ src: string; top: number; at: number; label: string; gold?: boolean; iw: number; cx: number; cy: number; cw: number }> = ({ src, top, at, label, gold, iw, cx, cy, cw }) => {
  const { t } = useAbs();
  const p = useSpr(at, 12, 0.55, 170);
  if (t < at) return null;
  const W = 900, H = 346, k = W / cw, push = 1 + lin(t, at, CUT.s6) * 0.06;
  return (
    <div style={{ position: "absolute", left: 90, top, width: W, opacity: Math.min(1, p * 2.5), translate: `${(1 - p) * (gold ? -200 : 200)}px 0px` }}>
      <div style={{ fontFamily: F.family, fontWeight: 900, fontSize: 56, color: gold ? B.gold : B.white, textShadow: SHADOW, direction: "rtl", textAlign: "right", marginBottom: 14 }}>{label}</div>
      <div style={{ position: "relative", width: W, height: H, borderRadius: 30, overflow: "hidden", boxShadow: `0 30px 70px rgba(0,0,0,0.65), 0 0 0 3px ${gold ? "rgba(216,165,40,0.8)" : "rgba(255,255,255,0.25)"}` }}>
        <Img src={img(src)} style={{ position: "absolute", width: iw * k, left: -cx * k, top: -cy * k, scale: String(push), transformOrigin: `${(cx + cw / 2) * k}px ${cy * k + H / 2}px` }} />
      </div>
    </div>
  );
};
const Scene5: React.FC = () => (
  <>
    <Backdrop dark={0.2} />
    <Crop src="before" top={380} at={16.6} label="قبل" iw={768} cx={200} cy={372} cw={390} />
    <Crop src="after" top={900} at={17.3} label="بعد" gold iw={1086} cx={345} cy={537} cw={500} />
    <CheckBadge at={19.52} x={540} y={1440} size={150} />
    <Sparks at={19.52} x={540} y={1440} n={18} dist={340} />
  </>
);

// 6 CTA (20.08–26.0) «اكتب كلمة صورة بالتعليقات… وببعتلك الجملة جاهزة!»
const KEY = "صورة";
const Scene6: React.FC = () => {
  const { t } = useAbs();
  const bar = useSpr(20.3, 12, 0.55, 170);
  const dm = useSpr(22.22, 10, 0.55, 200);
  const n = Math.floor(lin(t, 20.62, 21.1) * KEY.length + 0.001);
  const sent = useSpr(21.5, 10, 0.5, 220);
  const out = 1 - lin(t, CUT.card - 0.25, CUT.card - 0.05);
  return (
    <>
      <Backdrop dark={0.25} />
      <AbsoluteFill style={{ opacity: out }}>
        <Punch text="اكتب" at={20.2} top={430} size={112} />
        <Punch text="صورة" at={20.96} top={570} size={250} gold />
        <Sparks at={20.96} x={540} y={720} n={22} dist={440} />
        <Pulse at={20.96} x={540} y={720} />
        <div style={{ position: "absolute", left: 120, top: 980 + (1 - bar) * 160, width: 840, height: 132, borderRadius: 66, background: "rgba(255,255,255,0.1)", border: "2px solid rgba(255,255,255,0.28)", boxShadow: "0 24px 50px rgba(0,0,0,0.45)", opacity: Math.min(1, bar * 2.5), display: "flex", alignItems: "center", direction: "rtl", padding: "0 22px", gap: 26, boxSizing: "border-box" }}>
          <div style={{ width: 88, height: 88, borderRadius: "50%", background: "linear-gradient(140deg, #B7AAB1, #5B5E5C)", flexShrink: 0 }} />
          <div style={{ flex: 1, fontFamily: F.family, fontWeight: 900, fontSize: 58, color: n ? B.white : "rgba(255,255,255,0.4)", direction: "rtl" }}>{n ? KEY.slice(0, n) : "أضف تعليق"}</div>
          <div style={{ width: 88, height: 88, borderRadius: "50%", background: B.gold, display: "flex", alignItems: "center", justifyContent: "center", scale: String(1 + 0.25 * Math.sin(Math.min(1, sent) * Math.PI)), flexShrink: 0 }}><Icon name="send" size={50} color="#10141C" stroke={2.4} /></div>
        </div>
        {t >= 22.22 ? (
          <div style={{ position: "absolute", left: 120, top: 1190 + (1 - dm) * 90, width: 800, boxSizing: "border-box", borderRadius: "44px 44px 44px 10px", background: "linear-gradient(150deg, #7a1f1d, #4a1213)", border: "2px solid rgba(216,165,40,0.6)", boxShadow: "0 28px 60px rgba(0,0,0,0.55), 0 0 60px rgba(216,165,40,0.25)", padding: "30px 38px 34px", opacity: Math.min(1, dm * 2.5), scale: String(interpolate(dm, [0, 1], [0.8, 1])), transformOrigin: "0% 100%" }}>
            <div style={{ fontFamily: F.family, fontWeight: 900, fontSize: 34, color: "rgba(255,255,255,0.7)", direction: "ltr", letterSpacing: 1 }}>@salahhammal1</div>
            <div style={{ marginTop: 10, fontFamily: F.family, fontWeight: 900, fontSize: 50, color: B.white, direction: "rtl" }}>تفضّل الجملة</div>
            <div style={{ marginTop: 14, fontFamily: UI, fontWeight: 600, fontSize: 32, lineHeight: 1.35, color: B.gold, direction: "ltr", textAlign: "left" }}>Place this exact product in a professional studio product photo…</div>
          </div>
        ) : null}
        <CheckBadge at={22.6} x={930} y={1215} size={110} />
      </AbsoluteFill>
      {t >= CUT.card ? <EndCard at={CUT.card} line1="أدوات مجانية" line1At={CUT.card + 0.25} line2="لمشروعك" line2At={CUT.card + 0.5} /> : null}
    </>
  );
};

export const ReelToolPhoto: React.FC = () => {
  const { fps } = useT();
  const s = (sec: number) => Math.round(sec * fps);
  const sfx = (name: string) => staticFile(`sfx/${name}.mp3`);
  const S = (name: string, at: number, vol: number) => <Sequence key={`${name}${at}`} from={Math.max(0, s(at))} name={`sfx ${name} ${at}`}><Audio src={sfx(name)} volume={vol} /></Sequence>;
  return (
    <AbsoluteFill style={{ backgroundColor: B.ink }}>
      <Shake hits={HITS}>
        <Span from={0} to={CUT.s2} name="1 Hook"><SceneFx from={0} to={CUT.s2} outFx="none"><Scene1 /></SceneFx></Span>
        <Span from={CUT.s2} to={CUT.s3} name="2 Wipe"><SceneFx from={CUT.s2} to={CUT.s3} outFx="whipL"><Scene2 /></SceneFx></Span>
        <Span from={CUT.s3} to={CUT.s4} name="3 Steps"><SceneFx from={CUT.s3} to={CUT.s4} inFx="whipL"><Scene3 /></SceneFx></Span>
        <Span from={CUT.s4} to={CUT.s5} name="4 Result"><SceneFx from={CUT.s4} to={CUT.s5} outFx="glitch"><Scene4 /></SceneFx></Span>
        <Span from={CUT.s5} to={CUT.s6} name="5 Check"><SceneFx from={CUT.s5} to={CUT.s6} inFx="glitch" outFx="zoom"><Scene5 /></SceneFx></Span>
        <Span from={CUT.s6} to={CUT.end} name="6 CTA"><SceneFx from={CUT.s6} to={CUT.end} inFx="zoom"><Scene6 /></SceneFx></Span>
      </Shake>

      <Grade />
      <Captions words={words as Word[]} until={CUT.s6} top={1590} hide={[[0, CUT.s2]]} />
      {[CUT.s3, CUT.s5, CUT.s6].map((c) => <LightSweep key={c} at={c} dur={0.4} />)}
      <Flash at={2.82} />
      <Flash at={12.82} />
      <FilmLook />
      <Wordmark />
      <Progress end={CUT.end} />

      {/* ---------- audio ---------- */}
      <Audio src={staticFile("reel-tool-photo/voice.wav")} />
      <Audio src={sfx("music-bed")} volume={(f) => interpolate(f / fps, [0, 2.7, 3.0, CUT.s6, CUT.s6 + 0.5, CUT.end - 0.8, CUT.end], [0.03, 0.03, 0.08, 0.08, 0.12, 0.12, 0], clamp)} />
      {/* sound hook: riser into a bass hit on «هيك؟» */}
      {S("riser", 0.3, 0.3)}{S("pop", 0.0, 0.22)}{S("bass-hit", 2.78, 0.6)}
      {/* wipe */}
      {S("swipe", 4.3, 0.4)}{S("ding", 5.08, 0.4)}{S("pop", 6.2, 0.25)}
      {/* steps */}
      {S("whip", CUT.s3 - 0.15, 0.45)}{S("stamp", 7.3, 0.3)}{S("pop", 7.78, 0.3)}{S("swipe", 8.9, 0.3)}{S("stamp", 8.98, 0.3)}{S("swipe", 10.45, 0.3)}{S("stamp", 10.56, 0.3)}{[10.9, 11.05, 11.2].map((c) => S("tick", c, 0.25))}
      {/* result */}
      {S("riser", 11.6, 0.22)}{S("bass-hit", 12.78, 0.55)}{S("ding", 12.86, 0.4)}{S("pop", 13.6, 0.3)}
      {/* check */}
      {S("glitch", CUT.s5 - 0.1, 0.25)}{S("pop", 16.6, 0.28)}{S("pop", 17.3, 0.28)}{S("stamp", 19.5, 0.4)}{S("ding", 19.56, 0.4)}
      {/* CTA */}
      {S("whoosh", CUT.s6 - 0.22, 0.4)}{S("pop", 20.2, 0.3)}{[20.62, 20.74, 20.86].map((c) => S("tick", c, 0.25))}{S("bass-hit", 20.94, 0.5)}{S("swipe", 21.5, 0.3)}{S("notif", 22.22, 0.45)}{S("ding", 22.6, 0.4)}{S("whoosh", CUT.card - 0.2, 0.35)}
    </AbsoluteFill>
  );
};
