// «مشروعك هو الجاي» — episode 1, NOVA PRO MOTION version (9/11, Salah: «قريب من آخر ريل»): same cut as ReelEp01
// + SceneFx transitions, Shake hits, Punch/BigNum text slams, XStamp/CheckBadge/Sparks/Pulse, riser -> bass-hit sound hook.
// Voice (9/11 v2) = Salah CLONE with emotion tags (scripts/reel-ep01-clone.txt → audio/reel-ep01/clone-v1, podcast D) → public/reel-ep01/voice-clone.wav.
// All times re-mapped word by word from the Salah-take cut (backup out/ReelEp01Pro.salahvoice.tsx.bak).
// Original header:
// «مشروعك هو الجاي» — episode 1 (Wed 11/11): Bushra Bakir beauty studio, before → after. Nova Pro style.
// Voice: Salah's own (phone takes → method A → audio/reel-ep01/final-salah.wav, 19.2 s). Times were re-mapped
// from the temp Khaled cut word by word (backup of the old timing: out/ReelEp01.temp-voice.tsx.bak).
// Hook = Kling clip of the new logo wall lighting up (public/reel-ep01/hook.mp4, start frame hook-start.png).
// «Before» = her public profile (public/reel-ep01/before-*.png — shown with her consent only).
// «After» = the identity Nova designed (src/bushra/*, public/clients/bushra/*).
import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { B, clamp } from "./brand";
import { Span, Word, useAbs, useT } from "./kit";
import { FilmLook, Flash, LightSweep } from "./cine";
import { Captions, Grade, Progress, SHADOW, Title, VideoShot, Wordmark } from "./novapro";
import { FONTS } from "./novafonts";
import { LAT, AR } from "./bushra/fonts";
import { BB } from "./bushra/Logo";
import { BBProfile } from "./bushra/Social";
import words from "./reelep01-words-clone.json";
import { BigNum, CheckBadge, GlitchBars, Hit, Pulse, Punch, SceneFx, Shake, Sparks, XStamp } from "./motion";

const HITS: Hit[] = [[2.34, 36], [3.48, 20], [8.52, 22], [12.20, 24], [15.88, 14], [18.94, 10], [21.78, 22]];

const CUT = { s2: 4.50, s3: 9.21, s4: 13.00, s5: 16.68, s6: 19.42, split: 21.10, end: 25.46 };
export const REELEP01PRO_SECONDS = CUT.end;
const F = FONTS.alexandria;
const pub = (p: string) => staticFile(`reel-ep01/${p}`);
const ease = (x: number) => 1 - Math.pow(1 - x, 3);

// 1 HOOK (0–4.95). Salah 7/11: open on the difference — her old account wipes into the new one,
// then the new logo wall lights up. «وعدتكن كل أسبوع هويّة كاملة ببلاش… وهاد أول مشروع»
const WIPE = [0.79, 1.48];
const HOOK_CUT = 2.55;
const Scene1: React.FC<{ hook: boolean }> = ({ hook }) => {
  const { t } = useAbs();
  const w = ease(interpolate(t, WIPE, [0, 1], clamp)); // new account rises from the bottom half
  if (t >= HOOK_CUT) {
    return (
      <>
        {hook ? <VideoShot src="reel-ep01/hook.mp4" at={HOOK_CUT} until={CUT.s2 + 0.2} zoom={[1.04, 1.1]} startFrom={48} /> : <Still src="hook-start.png" at={HOOK_CUT} until={CUT.s2} zoom={[1.0, 1.08]} />}
        {t < 3.22 ? <AbsoluteFill style={{ opacity: 1 - Math.max(0, (t - 2.80) / 0.3), background: "linear-gradient(180deg, rgba(16,20,28,0.85) 0%, rgba(16,20,28,0.7) 30%, rgba(16,20,28,0) 46%)" }} /> : null}
        <Punch text="هوية كاملة" at={1.40} top={300} size={120} out={2.80} />
        <Punch text="ببلاش" at={2.34} top={470} size={210} gold out={2.80} />
        <Punch text="الحلقة" at={3.00} top={1070} size={120} />
        <Pulse at={3.48} x={540} y={1330} />
        <BigNum n="01" at={3.48} top={1200} size={320} />
        <Sparks at={3.48} x={540} y={1320} n={20} dist={380} />
      </>
    );
  }
  return (
    <AbsoluteFill style={{ background: "#fff" }}>
      {/* before: top half (full screen until the wipe) */}
      <div style={{ position: "absolute", top: 0, left: 0, width: 1080, height: 1920 - 960 * w, overflow: "hidden" }}>
        <Img src={pub("before-profile.png")} style={{ position: "absolute", top: 0, left: 0, width: 1080 }} />
        <AbsoluteFill style={{ background: `rgba(16,20,28,${0.12 + 0.3 * w})` }} />
      </div>
      {/* after: rises into the bottom half */}
      <div style={{ position: "absolute", top: 1920 - 960 * w, left: 0, width: 1080, height: 960 * w + 2, overflow: "hidden", direction: "ltr" }}>
        <div style={{ position: "absolute", top: 110, left: 0, width: 1080, height: 1920 }}><BBProfile /></div>
      </div>
      {w > 0 ? <div style={{ position: "absolute", top: 1920 - 960 * w - 3, left: 0, width: 1080, height: 6, background: B.gold, boxShadow: "0 0 24px rgba(216,165,40,0.8)" }} /> : null}
      <SideTag text="قبل" at={0.03} top={w > 0.5 ? 790 : 1700} />
      <SideTag text="بعد" at={1.23} top={968} dark />
      {t >= 1.29 ? <AbsoluteFill style={{ opacity: Math.min(1, (t - 1.29) / 0.2), background: "linear-gradient(180deg, rgba(16,20,28,0.88) 0%, rgba(16,20,28,0.78) 30%, rgba(16,20,28,0) 46%)" }} /> : null}
      <Punch text="هوية كاملة" at={1.40} top={300} size={120} />
      <Punch text="ببلاش" at={2.34} top={470} size={210} gold />
      <Sparks at={2.34} x={540} y={560} n={22} dist={420} />
    </AbsoluteFill>
  );
};

/** Big «قبل / بعد» word on the right edge, no box: white on the dimmed old half, mulberry on the white new half. */
const SideTag: React.FC<{ text: string; at: number; top: number; dark?: boolean }> = ({ text, at, top, dark }) => {
  const { t } = useAbs();
  if (t < at) return null;
  const p = ease(interpolate(t, [at, at + 0.33], [0, 1], clamp));
  return (
    <div style={{ position: "absolute", top, right: 60, opacity: p, translate: `${(1 - p) * 40}px 0px`, fontFamily: F.family, fontWeight: F.weight, fontSize: 110 * F.scale, direction: "rtl",
      color: dark ? BB.mulberry : B.white, textShadow: dark ? "0 2px 12px rgba(255,255,255,0.9)" : SHADOW }}>{text}</div>
  );
};

const Still: React.FC<{ src: string; at: number; until: number; zoom?: [number, number] }> = ({ src, at, until, zoom = [1, 1.06] }) => {
  const { t } = useAbs();
  if (t < at - 0.05 || t > until + 0.3) return null;
  const p = interpolate(t, [at, until], [0, 1], clamp);
  return <AbsoluteFill style={{ overflow: "hidden" }}><Img src={pub(src)} style={{ width: "100%", height: "100%", objectFit: "cover", scale: String(interpolate(p, [0, 1], zoom)) }} /></AbsoluteFill>;
};

// 2 (4.95–10.62): her current profile scrolls. «بشرى، خبيرة تجميل ببورصة. شغلها حلو… بس حسابها مشتّت»
const Scene2: React.FC = () => {
  const { t } = useAbs();
  const scroll = interpolate(t, [4.88, 9.01], [0, -820], { ...clamp, easing: (x) => x * x * (3 - 2 * x) });
  const shake = t > 8.52 && t < 8.92 ? Math.sin(t * 90) * 6 : 0;
  return (
    <>
      <AbsoluteFill style={{ background: "#fff", overflow: "hidden" }}>
        <Img src={pub("before-profile.png")} style={{ position: "absolute", top: 0, left: 0, width: 1080, translate: `${shake}px ${scroll}px` }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(16,20,28,0.85) 0%, rgba(16,20,28,0.25) 22%, rgba(16,20,28,0) 40%, rgba(16,20,28,0) 70%, rgba(16,20,28,0.8) 100%)" }} />

      <Title text="بشرى · خبيرة تجميل" at={4.68} top={250} size={92} out={7.68} />
      <Punch text="حسابها مشتّت" at={8.12} top={250} size={150} gold />
      {t > 8.52 && t < 8.79 ? <GlitchBars seed={Math.floor(t * 30)} /> : null}
    </>
  );
};

// 3 (10.62–13.9): the old logo (clean file from Salah). «تلات أسامي، ورقم تلفون جوّا اللوغو»
const Scene3: React.FC = () => {
  const { t } = useAbs();
  const zoom = interpolate(t, [9.21, 13.00], [1.0, 1.08], clamp);
  const ring = ease(interpolate(t, [11.50, 11.83], [0, 1], clamp));
  const names: [string, number][] = [["Büşra Hanım", 9.32], ["Bushra Bakir", 9.60], ["boshra_bekir", 9.96]];
  return (
    <>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #2a2026 0%, #141016 70%)" }} />
      <div style={{ position: "absolute", top: 450, left: 240, width: 600, height: 600, scale: String(zoom) }}>
        <Img src={pub("old-logo.png")} style={{ width: "100%", height: "100%", borderRadius: "50%", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }} />
        <svg viewBox="0 0 600 600" style={{ position: "absolute", inset: 0 }}>
          <ellipse cx="304" cy="516" rx="150" ry="36" fill="none" stroke={B.crimson} strokeWidth="8" strokeDasharray="1000" strokeDashoffset={1000 * (1 - ring)} style={{ filter: "drop-shadow(0 0 8px rgba(102,11,21,0.9))" }} />
        </svg>
      </div>
      {names.map(([n, at], i) => (
        <Title key={n} text={n} at={at} top={1120 + i * 78} size={54} strike={10.52 + i * 0.08} dim />
      ))}
      <Punch text="3 أسامي" at={9.32} top={250} size={140} out={10.97} />
      <Punch text="ورقم تلفون باللوغو" at={11.12} top={250} size={100} gold />
      <XStamp at={12.20} x={540} y={750} size={360} />
    </>
  );
};

// 4 (13.9–17.15): the new mark builds itself on mulberry. «عملنالها حرفين بي متقابلين… متل المراية»
const Scene4: React.FC = () => {
  const { t } = useAbs();
  const b1 = ease(interpolate(t, [13.24, 13.87], [0, 1], clamp));
  const flip = ease(interpolate(t, [14.44, 15.24], [0, 1], clamp)); // mirrored B swings in like a page
  const arch = interpolate(t, [15.06, 15.86], [0, 1], clamp);
  const spark = interpolate(t, [15.80, 16.10, 16.36], [0, 1.4, 1], clamp);
  const word = ease(interpolate(t, [15.92, 16.55], [0, 1], clamp));
  return (
    <>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 42%, #5e2c42 0%, ${BB.mulberry} 55%, #2e1420 100%)` }} />
      <svg viewBox="0 0 200 250" style={{ position: "absolute", left: 290, top: 470, width: 500, height: 625 }}>
        <path d="M30 240 V100 A70 70 0 0 1 170 100 V240" fill="none" stroke={BB.champagne} strokeWidth="1.6" strokeDasharray="520" strokeDashoffset={520 * (1 - arch)} />
        <g fontFamily={LAT.cormorant} fontWeight={300} fontSize="150" fill={BB.ivory}>
          <text x="100" y="205" dx="-17" opacity={b1} transform={`translate(0 ${(1 - b1) * 20})`}>B</text>
          <g transform={`translate(100 0) scale(${-Math.max(0.02, flip)} 1) translate(-100 0)`} opacity={flip > 0 ? 1 : 0}>
            <text x="100" y="205" dx="-17">B</text>
          </g>
        </g>
        <path d="M100 52 l3 9 l9 3 l-9 3 l-3 9 l-3 -9 l-9 -3 l9 -3 z" fill={BB.champagne} transform={`translate(100 64) scale(${spark}) translate(-100 -64)`} />
      </svg>
      <div style={{ position: "absolute", top: 1150, left: 0, right: 0, textAlign: "center", opacity: word, translate: `0px ${(1 - word) * 20}px` }}>
        <div style={{ fontFamily: LAT.cormorant, fontWeight: 500, fontSize: 84, letterSpacing: 16, color: BB.ivory, paddingLeft: 16 }}>BUSHRA BAKIR</div>
        <div style={{ fontFamily: AR.messiri, fontWeight: 500, fontSize: 52, color: BB.blush, direction: "rtl", marginTop: 6 }}>بشرى باكير</div>
      </div>
      <Title text="حرفين B متقابلين" at={13.92} top={250} size={104} out={15.34} />
      <Punch text="متل المراية" at={15.58} top={250} size={140} gold />
      <Pulse at={15.88} x={540} y={780} color="246,214,190" />
      <Sparks at={15.88} x={540} y={760} n={18} dist={360} color="240,220,190" />
    </>
  );
};

// 5 (17.15–20.37): palette wipe, then the mockups in quick cuts. «ألوان أنضج، وكل شي صار يشبه بعضه»
const SWATCH = [BB.mulberry, BB.rosewood, BB.blush, BB.ivory, BB.champagne];
const MOCKS: [string, number][] = [["01-cards", 17.73], ["04-storefront", 18.16], ["03-products", 18.52], ["05-bag", 18.91]];
const Scene5: React.FC = () => {
  const { t } = useAbs();
  return (
    <>
      <AbsoluteFill style={{ flexDirection: "row" }}>
        {SWATCH.map((c, i) => {
          const p = ease(interpolate(t, [16.82 + i * 0.05, 17.18 + i * 0.05], [0, 1], clamp));
          return <div key={c} style={{ flex: 1, background: c, translate: `0px ${(1 - p) * 1920}px` }} />;
        })}
      </AbsoluteFill>
      {MOCKS.map(([m, at], i) => {
        const until = MOCKS[i + 1]?.[1] ?? CUT.s6;
        if (t < at || t > until + 0.05) return null;
        const p = interpolate(t, [at, until], [0, 1], clamp);
        return <AbsoluteFill key={m} style={{ overflow: "hidden" }}><Img src={staticFile(`clients/bushra/mockups/${m}.png`)} style={{ width: "100%", height: "100%", objectFit: "cover", scale: String(1.08 - p * 0.06) }} /></AbsoluteFill>;
      })}
      {t > 17.73 ? <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(16,20,28,0.75) 0%, rgba(16,20,28,0) 30%, rgba(16,20,28,0) 70%, rgba(16,20,28,0.7) 100%)" }} /> : null}
      <Punch text="ألوان أنضج" at={16.82} top={250} size={140} out={17.67} />
      <Punch text="وكل شي بيشبه بعضه" at={17.86} top={250} size={100} gold />
      <CheckBadge at={18.94} x={540} y={520} size={130} />
      <Sparks at={18.94} x={540} y={520} n={14} dist={300} />
    </>
  );
};

// 6 (20.37–26.6): the new profile scrolls under the question and the CTA.
const Scene6: React.FC = () => {
  const { t } = useAbs();
  const scroll = interpolate(t, [CUT.s6, CUT.end], [0, -320], clamp);
  return (
    <>
      <AbsoluteFill style={{ overflow: "hidden", direction: "ltr", background: "#fff" }}>
        <div style={{ position: "absolute", top: scroll, left: 0, width: 1080, height: 1920 }}><BBProfile /></div>
        <AbsoluteFill style={{ background: "rgba(16,20,28,0.66)" }} />
      </AbsoluteFill>
      <Punch text="بدّك مشروعك" at={19.56} top={700} size={110} out={21.03} />
      <Punch text="يكون الجاي؟" at={20.30} top={860} size={160} gold out={21.03} />
      <Punch text="اكتب اسم مشروعك" at={CUT.split + 0.08} top={700} size={110} />
      <Punch text="بالتعليقات" at={21.78} top={860} size={190} gold />
      <Pulse at={21.78} x={540} y={960} />
      <Sparks at={21.78} x={540} y={960} n={22} dist={420} />
      <Title text="يمكن تكون الحلقة الجاية" at={CUT.split + 1.2} top={1110} size={70} dim />
      {t > CUT.split + 0.8 ? <div style={{ position: "absolute", top: 1400, width: "100%", textAlign: "center", fontFamily: F.family, fontWeight: F.weight, fontSize: 44, color: "rgba(255,255,255,0.85)", direction: "ltr", letterSpacing: 2, textShadow: SHADOW }}>@salahhammal1</div> : null}
    </>
  );
};

export const ReelEp01Pro: React.FC<{ hook?: boolean }> = ({ hook = true }) => {
  const { fps } = useT();
  const s = (sec: number) => Math.round(sec * fps);
  const sfx = (name: string) => staticFile(`sfx/${name}.mp3`);
  const S = (name: string, at: number, vol: number) => <Sequence key={`${name}${at}`} from={Math.max(0, s(at))} name={`sfx ${name} ${at}`}><Audio src={sfx(name)} volume={vol} /></Sequence>;
  const cuts = [HOOK_CUT, CUT.s2, CUT.s3, CUT.s4, CUT.s5, CUT.s6];
  return (
    <AbsoluteFill style={{ backgroundColor: B.ink }}>
      <Shake hits={HITS}>
        <Span from={0} to={CUT.s2} name="1 Hook"><SceneFx from={0} to={CUT.s2} outFx="zoom"><Scene1 hook={hook} /></SceneFx></Span>
        <Span from={CUT.s2} to={CUT.s3} name="2 Before feed"><SceneFx from={CUT.s2} to={CUT.s3} inFx="zoom" outFx="glitch"><Scene2 /></SceneFx></Span>
        <Span from={CUT.s3} to={CUT.s4} name="3 Old logo"><SceneFx from={CUT.s3} to={CUT.s4} inFx="glitch" outFx="whipL"><Scene3 /></SceneFx></Span>
        <Span from={CUT.s4} to={CUT.s5} name="4 Mirror mark"><SceneFx from={CUT.s4} to={CUT.s5} inFx="whipL" outFx="whipR"><Scene4 /></SceneFx></Span>
        <Span from={CUT.s5} to={CUT.s6} name="5 Palette + mockups"><SceneFx from={CUT.s5} to={CUT.s6} inFx="whipR" outFx="zoom"><Scene5 /></SceneFx></Span>
        <Span from={CUT.s6} to={CUT.end} name="6 Before|After + CTA"><SceneFx from={CUT.s6} to={CUT.end} inFx="zoom"><Scene6 /></SceneFx></Span>
      </Shake>

      <Grade />
      <Captions words={words as Word[]} until={CUT.s6} top={1580} hide={[[0, 2.95]]} />
      {cuts.map((c) => <LightSweep key={c} at={c} dur={0.4} />)}
      <Flash at={CUT.s4} />
      <FilmLook />
      <Wordmark />
      <Progress end={CUT.end} />

      {/* ---------- audio ---------- */}
      <Audio src={pub("voice-clone.wav")} />
      <Audio src={sfx("music-bed")} loop
        volume={(f) => interpolate(f / fps, [0, 2.31, 2.52, CUT.s6, CUT.s6 + 0.6, CUT.end - 0.8, CUT.end], [0.03, 0.03, 0.075, 0.075, 0.13, 0.13, 0], clamp)} />
      {/* sound hook: riser into a bass hit on «ببلاش» */}
      {S("riser", 0, 0.3)}{S("swipe", WIPE[0], 0.4)}{S("bass-hit", 2.31, 0.6)}{S("whoosh", HOOK_CUT - 0.22, 0.35)}{S("pop", 3.00, 0.3)}{S("impact", 3.44, 0.45)}
      {/* transitions */}
      {S("whoosh", CUT.s2 - 0.22, 0.4)}{S("glitch", CUT.s3 - 0.1, 0.3)}{S("whip", CUT.s4 - 0.15, 0.5)}{S("whip", CUT.s5 - 0.15, 0.5)}{S("whoosh", CUT.s6 - 0.22, 0.4)}
      {/* before feed */}
      {S("glitch", 8.52, 0.32)}{S("impact", 8.50, 0.3)}
      {/* old logo */}
      {S("pop", 9.32, 0.35)}{S("tick", 10.52, 0.5)}{S("scribble", 11.50, 0.5)}{S("stamp", 12.20, 0.55)}{S("impact", 12.20, 0.35)}
      {/* mirror mark */}
      {S("pen", 13.24, 0.6)}{S("card-flip", 14.44, 0.55)}{S("pop", 15.80, 0.4)}{S("bass-hit", 15.86, 0.35)}
      {/* palette + mockups */}
      {[0, 1, 2, 3, 4].map((i) => S("pop", 16.82 + i * 0.09, 0.22))}
      {MOCKS.map(([, at]) => S("tick", at, 0.3))}{S("ding", 18.94, 0.5)}
      {/* CTA */}
      {S("pop", 19.56, 0.3)}{S("pop", 20.30, 0.35)}{S("swipe", CUT.split + 0.05, 0.35)}{S("bass-hit", 21.76, 0.5)}
    </AbsoluteFill>
  );
};
