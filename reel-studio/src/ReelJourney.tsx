// Sat 14/11 — «رحلة الزبون» (🩺 تشريح): «عشرة دخلوا محلك اليوم… كم واحد اشترى؟». Nova Pro + Motion.
// Own images (public/elements/journey, 8 × gpt_image_2_6) + own Kling hook (public/reel-journey/hook.mp4, shoppers
// walking into a boutique). Voice = «Nova - Salah 2» clone (audio/reel-journey, pcm + clone_polish).
// «عشرة» is a question to the owner, not a statistic.
import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { B, clamp } from "./brand";
import { Span, Word, useAbs, useT } from "./kit";
import { FilmLook, Flash, LightSweep } from "./cine";
import { Captions, Grade, Progress, SHADOW, Still, VideoShot, Wordmark } from "./novapro";
import { FONTS } from "./novafonts";
import { ChapterHit, CheckBadge, ElemPop, GlitchBars, Hit, MarkerCircle, Pulse, Punch, SceneFx, Shake, Sparks, XStamp, easeOut, useSpr } from "./motion";
import words from "./reeljourney-words.json";

const CUT = { s2: 3.05, s3: 6.4, s4: 9.6, s5: 13.6, s6: 16.7, end: 22.6 };
export const REELJOURNEY_SECONDS = CUT.end;
const F = FONTS.alexandria;
const lin = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], clamp);
const HITS: Hit[] = [[2.24, 38], [4.86, 14], [9.04, 24], [12.14, 18], [16.22, 22], [18.94, 14]];
const RED = "#E0263A";

/** One simple person glyph (head + shoulders). */
const Person: React.FC<{ color: string; size: number }> = ({ color, size }) => (
  <svg width={size} height={size * 1.25} viewBox="0 0 40 50">
    <circle cx="20" cy="12" r="9" fill={color} />
    <path d="M3 50 C3 32 11 25 20 25 C29 25 37 32 37 50 Z" fill={color} />
  </svg>
);

// 1 HOOK (0–3.05) — shoppers walk in; 10 people, a counter drops 10 → 1 on «كم واحد اشترى؟», one keeps a bag
const Scene1: React.FC<{ hook: boolean }> = ({ hook }) => {
  const { t } = useAbs();
  const drop = lin(t, 1.8, 2.24);                         // 9 of 10 fade out one by one
  const gone = Math.floor(drop * 9 + 0.0001);
  const n = t < 1.8 ? 10 : Math.max(1, 10 - gone);
  const win = useSpr(2.24, 9, 0.5, 220);
  const rowIn = useSpr(0.35, 12, 0.6, 150);
  return (
    <>
      {hook ? <VideoShot src="reel-journey/hook.mp4" at={0} until={CUT.s2 + 0.2} zoom={[1.06, 1.16]} /> : <Still folder="journey" src="hook-start" at={-0.3} until={CUT.s2} zoom={[1.0, 1.1]} dim={0.05} />}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(16,20,28,0.78), rgba(16,20,28,0.15) 42%, rgba(16,20,28,0) 55%, rgba(16,20,28,0.55) 100%)" }} />
      <Punch text="10 دخلوا" at={-0.2} top={260} size={150} />
      <Punch text="كم اشترى؟" at={1.8} top={450} size={170} gold />
      {/* people row */}
      <div style={{ position: "absolute", top: 1160 + (1 - rowIn) * 200, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 14, opacity: Math.min(1, rowIn * 2), direction: "ltr" }}>
        {Array.from({ length: 10 }).map((_, i) => {
          const keep = i === 4;
          const order = i < 4 ? i : i - 1;                  // fade order, skipping the one who buys
          const out = !keep && order < gone;
          const fade = !keep && t >= 1.8 ? lin(t, 1.8 + order * 0.049, 1.8 + order * 0.049 + 0.08) : 0;
          return (
            <div key={i} style={{ opacity: out ? 0.12 : 1 - 0.88 * fade, scale: keep ? String(1 + 0.45 * win) : "1", filter: keep && t >= 2.24 ? "drop-shadow(0 0 18px rgba(216,165,40,0.9))" : "none", position: "relative" }}>
              <Person color={keep && t >= 2.24 ? B.gold : "rgba(255,255,255,0.92)"} size={70} />
              {keep && t >= 2.24 ? <Img src={staticFile("elements/journey/bag.png")} style={{ position: "absolute", width: 70, height: 70, left: 44, top: 48, scale: String(win), filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.6))" }} /> : null}
            </div>
          );
        })}
      </div>
      {/* counter */}
      <div style={{ position: "absolute", top: 1330, width: "100%", textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 120 * F.scale, color: t >= 2.24 ? B.gold : B.white, textShadow: SHADOW, direction: "ltr", opacity: lin(t, 0.4, 0.7), scale: String(t >= 2.24 ? 1 + 0.25 * (1 - win) : 1) }}>{n} / 10</div>
      <Pulse at={2.24} x={540} y={1210} />
      <Sparks at={2.24} x={540} y={1210} n={22} dist={420} />
    </>
  );
};

// 2 (3.05–6.4) «الزبون ما بيطلع عشوائي… بيوقف بنقطة معيّنة» — top-down shop, gold path from the door, stops at a point
const PATH = "M 430 1720 C 470 1560, 610 1500, 600 1360 S 380 1200, 430 1080 S 600 960, 590 880";
const Scene2: React.FC = () => {
  const { t } = useAbs();
  const draw = easeOut(lin(t, 3.4, 4.8));
  const stop = useSpr(4.86, 9, 0.5, 220);
  return (
    <>
      <Still folder="journey" src="map" at={CUT.s2 - 0.4} until={CUT.s3} zoom={[1.02, 1.1]} origin="50% 55%" dim={0.35} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(16,20,28,0.8), rgba(16,20,28,0) 32%)" }} />
      <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <path d={PATH} fill="none" stroke={B.gold} strokeWidth="10" strokeLinecap="round" strokeDasharray="22 18" pathLength={1000}
          style={{ strokeDashoffset: 0, filter: "drop-shadow(0 0 10px rgba(216,165,40,0.85))" }}
          mask="url(#jmask)" />
        <defs>
          <mask id="jmask"><path d={PATH} fill="none" stroke="white" strokeWidth="24" pathLength={1000} strokeDasharray="1000" strokeDashoffset={1000 * (1 - draw)} /></mask>
        </defs>
        {t >= 4.86 ? <circle cx="590" cy="880" r={34 * stop} fill={RED} stroke="white" strokeWidth="6" /> : null}
      </svg>
      <Pulse at={4.86} x={590} y={880} color="224,38,58" />
      <MarkerCircle at={5.2} x={470} y={780} w={240} h={200} />
    </>
  );
};

// 3 (6.4–9.6) «أول شي: إذا الواجهة ما شدّته، ما بيدخل» — dull shop front, X on «ما بيدخل»
const Scene3: React.FC = () => (
  <>
    <Still folder="journey" src="storefront" at={CUT.s3 - 0.4} until={CUT.s4} zoom={[1.12, 1.0]} origin="50% 40%" dim={0.3} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(16,20,28,0.8), rgba(16,20,28,0) 35%)" }} />
    <ChapterHit n="01" title="الواجهة" at={6.56} />
    <XStamp at={9.04} x={540} y={900} size={360} />
  </>
);

// 4 (9.6–13.6) «تاني شي: إذا ما لقى سعر واضح، بيحتار وبيطلع» — shelf without prices, blank tag pops with «؟»
const Scene4: React.FC = () => {
  const { t } = useAbs();
  const q = useSpr(11.3, 8, 0.5, 240);
  const wob = t > 12.14 && t < 12.8 ? Math.sin((t - 12.14) * 28) * 8 * (1 - lin(t, 12.14, 12.8)) : 0;
  return (
    <>
      <Still folder="journey" src="shelf" at={CUT.s4 - 0.4} until={CUT.s5} zoom={[1.0, 1.12]} origin="60% 40%" dim={0.3} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(16,20,28,0.8), rgba(16,20,28,0) 35%)" }} />
      <ChapterHit n="02" title="السعر" at={9.78} />
      <div style={{ position: "absolute", inset: 0, rotate: `${wob * 0.4}deg`, transformOrigin: "760px 860px" }}>
        <ElemPop src="elements/journey/price-tag.png" at={11.18} x={760} y={860} w={420} rot={-14} />
        {t >= 11.3 ? <div style={{ position: "absolute", left: 760 - 120, top: 860 - 110, width: 240, textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 200 * F.scale, color: RED, scale: String(q), rotate: "-14deg", textShadow: "0 4px 14px rgba(0,0,0,0.35)" }}>؟</div> : null}
      </div>
    </>
  );
};

// 5 (13.6–16.7) «وآخر شي: إذا ما وثق فيك… ما بيدفع» — hand hesitates over the card terminal
const Scene5: React.FC = () => {
  const { t } = useAbs();
  return (
    <>
      <Still folder="journey" src="checkout" at={CUT.s5 - 0.4} until={CUT.s6} zoom={[1.0, 1.16]} origin="45% 45%" dim={0.32} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(16,20,28,0.8), rgba(16,20,28,0) 35%)" }} />
      <ChapterHit n="03" title="الثقة" at={13.78} />
      {t > 15.6 && t < 15.82 ? <GlitchBars seed={Math.floor(t * 30)} /> : null}
      <XStamp at={16.06} x={600} y={1080} size={260} />
    </>
  );
};

// 6 (16.7–22.6) «بدّك نعرف وين زبونك عم يوقف؟ اكتب رحلة بالتعليقات!»
const Scene6: React.FC = () => {
  const { t } = useAbs();
  return (
    <>
      <Still folder="journey" src="exit" at={CUT.s6 - 0.4} until={CUT.end} zoom={[1.0, 1.1]} dim={0.62} />
      <Punch text="بدّك نعرف" at={16.84} top={380} size={110} out={18.9} />
      <Punch text="وين زبونك بيوقف؟" at={17.52} top={540} size={110} gold out={18.9} />
      <Punch text="اكتب" at={18.94} top={420} size={130} />
      <Punch text="رحلة" at={19.24} top={580} size={260} gold />
      <Punch text="بالتعليقات" at={19.48} top={900} size={120} />
      <Sparks at={19.24} x={540} y={720} n={22} dist={420} />
      <Pulse at={19.24} x={540} y={720} />
      <ElemPop src="elements/journey/bag.png" at={19.9} x={540} y={1260} w={330} rot={4} />
      <CheckBadge at={20.4} x={700} y={1150} size={110} />
      <div style={{ position: "absolute", top: 1500, width: "100%", textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 50 * F.scale, color: "rgba(255,255,255,0.85)", direction: "ltr", letterSpacing: 2, textShadow: SHADOW, opacity: lin(t, 20.4, 20.8) }}>@salahhammal1</div>
    </>
  );
};

export const ReelJourney: React.FC<{ hook?: boolean }> = ({ hook = true }) => {
  const { fps } = useT();
  const s = (sec: number) => Math.round(sec * fps);
  const sfx = (name: string) => staticFile(`sfx/${name}.mp3`);
  const S = (name: string, at: number, vol: number) => <Sequence key={`${name}${at}`} from={Math.max(0, s(at))} name={`sfx ${name} ${at}`}><Audio src={sfx(name)} volume={vol} /></Sequence>;
  const cuts = [CUT.s2, CUT.s3, CUT.s4, CUT.s5, CUT.s6];
  return (
    <AbsoluteFill style={{ backgroundColor: B.ink }}>
      <Shake hits={HITS}>
        <Span from={0} to={CUT.s2} name="1 Hook"><SceneFx from={0} to={CUT.s2} outFx="zoom"><Scene1 hook={hook} /></SceneFx></Span>
        <Span from={CUT.s2} to={CUT.s3} name="2 Map"><SceneFx from={CUT.s2} to={CUT.s3} inFx="zoom" outFx="whipL"><Scene2 /></SceneFx></Span>
        <Span from={CUT.s3} to={CUT.s4} name="3 Storefront"><SceneFx from={CUT.s3} to={CUT.s4} inFx="whipL" outFx="glitch"><Scene3 /></SceneFx></Span>
        <Span from={CUT.s4} to={CUT.s5} name="4 Price"><SceneFx from={CUT.s4} to={CUT.s5} inFx="glitch" outFx="whipR"><Scene4 /></SceneFx></Span>
        <Span from={CUT.s5} to={CUT.s6} name="5 Trust"><SceneFx from={CUT.s5} to={CUT.s6} inFx="whipR" outFx="zoom"><Scene5 /></SceneFx></Span>
        <Span from={CUT.s6} to={CUT.end} name="6 CTA"><SceneFx from={CUT.s6} to={CUT.end} inFx="zoom"><Scene6 /></SceneFx></Span>
      </Shake>

      <Grade />
      <Captions words={words as Word[]} until={CUT.s6} top={1580} hide={[[0, CUT.s2]]} />
      {cuts.map((c) => <LightSweep key={c} at={c} dur={0.4} />)}
      <Flash at={2.24} />
      <FilmLook />
      <Wordmark />
      <Progress end={CUT.end} />

      {/* ---------- audio ---------- */}
      <Audio src={staticFile("reel-journey/voice.wav")} />
      <Audio src={sfx("music-bed")} volume={(f) => interpolate(f / fps, [0, 2.1, 2.3, CUT.s6, CUT.s6 + 0.5, CUT.end - 0.8, CUT.end], [0.03, 0.03, 0.085, 0.085, 0.13, 0.13, 0], clamp)} />
      {/* sound hook: riser into a bass hit on «اشترى؟» */}
      {S("riser", 0, 0.32)}{S("pop", 0.35, 0.25)}{S("tick", 1.8, 0.4)}{S("bass-hit", 2.2, 0.6)}{S("ding", 2.28, 0.35)}
      {/* transitions */}
      {S("whoosh", CUT.s2 - 0.22, 0.4)}{S("whip", CUT.s3 - 0.15, 0.5)}{S("glitch", CUT.s4 - 0.1, 0.3)}{S("whip", CUT.s5 - 0.15, 0.5)}{S("whoosh", CUT.s6 - 0.22, 0.4)}
      {/* chapters */}
      {[6.56, 9.78, 13.78].map((c) => S("stamp", c, 0.35))}
      {/* map */}
      {S("pen", 3.4, 0.5)}{S("impact", 4.86, 0.35)}{S("scribble", 5.2, 0.45)}
      {/* storefront / price / trust */}
      {S("stamp", 9.04, 0.5)}{S("impact", 9.04, 0.35)}{S("pop", 11.18, 0.4)}{S("glitch", 12.14, 0.2)}{S("glitch", 15.6, 0.22)}{S("bass-hit", 16.04, 0.35)}{S("stamp", 16.06, 0.45)}
      {/* CTA */}
      {S("pop", 16.84, 0.3)}{S("pop", 17.52, 0.3)}{S("swipe", 18.94, 0.3)}{S("bass-hit", 19.22, 0.5)}{S("pop", 19.9, 0.35)}{S("ding", 20.4, 0.5)}
    </AbsoluteFill>
  );
};
