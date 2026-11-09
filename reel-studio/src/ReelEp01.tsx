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
import words from "./reelep01-words-salah.json";

const CUT = { s2: 3.49, s3: 7.54, s4: 9.96, s5: 13.53, s6: 16.28, split: 17.90, end: 22.00 };
export const REELEP01_SECONDS = CUT.end;
const F = FONTS.alexandria;
const pub = (p: string) => staticFile(`reel-ep01/${p}`);
const ease = (x: number) => 1 - Math.pow(1 - x, 3);

// 1 HOOK (0–4.95). Salah 7/11: open on the difference — her old account wipes into the new one,
// then the new logo wall lights up. «وعدتكن كل أسبوع هويّة كاملة ببلاش… وهاد أول مشروع»
const WIPE = [0.76, 1.23];
const HOOK_CUT = 2.05;
const Scene1: React.FC<{ hook: boolean }> = ({ hook }) => {
  const { t } = useAbs();
  const w = ease(interpolate(t, WIPE, [0, 1], clamp)); // new account rises from the bottom half
  if (t >= HOOK_CUT) {
    return (
      <>
        {hook ? <VideoShot src="reel-ep01/hook.mp4" at={HOOK_CUT} until={CUT.s2 + 0.2} zoom={[1.04, 1.1]} startFrom={48} /> : <Still src="hook-start.png" at={HOOK_CUT} until={CUT.s2} zoom={[1.0, 1.08]} />}
        <Title text="الحلقة 01" at={2.50} top={1250} size={130} gold />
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
      <SideTag text="قبل" at={0.07} top={w > 0.5 ? 790 : 1700} />
      <SideTag text="بعد" at={1.07} top={968} dark />
    </AbsoluteFill>
  );
};

/** Big «قبل / بعد» word on the right edge, no box: white on the dimmed old half, mulberry on the white new half. */
const SideTag: React.FC<{ text: string; at: number; top: number; dark?: boolean }> = ({ text, at, top, dark }) => {
  const { t } = useAbs();
  if (t < at) return null;
  const p = ease(interpolate(t, [at, at + 0.35], [0, 1], clamp));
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
  const scroll = interpolate(t, [3.82, 7.36], [0, -820], { ...clamp, easing: (x) => x * x * (3 - 2 * x) });
  const shake = t > 6.92 && t < 7.28 ? Math.sin(t * 90) * 6 : 0;
  return (
    <>
      <AbsoluteFill style={{ background: "#fff", overflow: "hidden" }}>
        <Img src={pub("before-profile.png")} style={{ position: "absolute", top: 0, left: 0, width: 1080, translate: `${shake}px ${scroll}px` }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(16,20,28,0.85) 0%, rgba(16,20,28,0.25) 22%, rgba(16,20,28,0) 40%, rgba(16,20,28,0) 70%, rgba(16,20,28,0.8) 100%)" }} />

      <Title text="بشرى · خبيرة تجميل" at={3.64} top={250} size={92} out={6.25} />
      <Title text="حسابها مشتّت" at={6.58} top={250} size={128} gold />
    </>
  );
};

// 3 (10.62–13.9): the old logo (clean file from Salah). «تلات أسامي، ورقم تلفون جوّا اللوغو»
const Scene3: React.FC = () => {
  const { t } = useAbs();
  const zoom = interpolate(t, [7.54, 9.96], [1.0, 1.08], clamp);
  const ring = ease(interpolate(t, [8.70, 9.04], [0, 1], clamp));
  const names: [string, number][] = [["Büşra Hanım", 7.64], ["Bushra Bakir", 7.85], ["boshra_bekir", 8.01]];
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
        <Title key={n} text={n} at={at} top={1120 + i * 78} size={54} strike={8.20 + i * 0.08} dim />
      ))}
      <Title text="3 أسامي" at={7.64} top={250} size={124} out={8.35} />
      <Title text="ورقم تلفون باللوغو" at={8.40} top={250} size={100} gold />
    </>
  );
};

// 4 (13.9–17.15): the new mark builds itself on mulberry. «عملنالها حرفين بي متقابلين… متل المراية»
const Scene4: React.FC = () => {
  const { t } = useAbs();
  const b1 = ease(interpolate(t, [10.12, 10.77], [0, 1], clamp));
  const flip = ease(interpolate(t, [11.56, 12.30], [0, 1], clamp)); // mirrored B swings in like a page
  const arch = interpolate(t, [12.17, 12.76], [0, 1], clamp);
  const spark = interpolate(t, [12.72, 12.99, 13.23], [0, 1.4, 1], clamp);
  const word = ease(interpolate(t, [12.82, 13.41], [0, 1], clamp));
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
      <Title text="حرفين B متقابلين" at={10.82} top={250} size={104} out={12.37} />
      <Title text="متل المراية" at={12.54} top={250} size={120} gold />
    </>
  );
};

// 5 (17.15–20.37): palette wipe, then the mockups in quick cuts. «ألوان أنضج، وكل شي صار يشبه بعضه»
const SWATCH = [BB.mulberry, BB.rosewood, BB.blush, BB.ivory, BB.champagne];
const MOCKS: [string, number][] = [["01-cards", 14.62], ["04-storefront", 15.01], ["03-products", 15.44], ["05-bag", 15.81]];
const Scene5: React.FC = () => {
  const { t } = useAbs();
  return (
    <>
      <AbsoluteFill style={{ flexDirection: "row" }}>
        {SWATCH.map((c, i) => {
          const p = ease(interpolate(t, [13.66 + i * 0.09, 14.01 + i * 0.09], [0, 1], clamp));
          return <div key={c} style={{ flex: 1, background: c, translate: `0px ${(1 - p) * 1920}px` }} />;
        })}
      </AbsoluteFill>
      {MOCKS.map(([m, at], i) => {
        const until = MOCKS[i + 1]?.[1] ?? CUT.s6;
        if (t < at || t > until + 0.05) return null;
        const p = interpolate(t, [at, until], [0, 1], clamp);
        return <AbsoluteFill key={m} style={{ overflow: "hidden" }}><Img src={staticFile(`clients/bushra/mockups/${m}.png`)} style={{ width: "100%", height: "100%", objectFit: "cover", scale: String(1.08 - p * 0.06) }} /></AbsoluteFill>;
      })}
      {t > 14.62 ? <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(16,20,28,0.75) 0%, rgba(16,20,28,0) 30%, rgba(16,20,28,0) 70%, rgba(16,20,28,0.7) 100%)" }} /> : null}
      <Title text="ألوان أنضج" at={13.66} top={250} size={128} out={14.54} />
      <Title text="وكل شي بيشبه بعضه" at={14.76} top={250} size={100} gold />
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
      <Title text="بدّك مشروعك" at={16.42} top={700} size={100} out={17.84} />
      <Title text="يكون الجاي؟" at={16.86} top={860} size={140} gold out={17.84} />
      <Title text="اكتب اسم مشروعك" at={CUT.split + 0.1} top={700} size={110} />
      <Title text="بالتعليقات" at={CUT.split + 0.5} top={860} size={170} gold />
      <Title text="يمكن تكون الحلقة الجاية" at={CUT.split + 1.2} top={1110} size={70} dim />
      {t > CUT.split + 0.8 ? <div style={{ position: "absolute", top: 1400, width: "100%", textAlign: "center", fontFamily: F.family, fontWeight: F.weight, fontSize: 44, color: "rgba(255,255,255,0.85)", direction: "ltr", letterSpacing: 2, textShadow: SHADOW }}>@salahhammal1</div> : null}
    </>
  );
};

export const ReelEp01: React.FC<{ hook?: boolean }> = ({ hook = false }) => {
  const { fps } = useT();
  const s = (sec: number) => Math.round(sec * fps);
  const sfx = (name: string) => staticFile(`sfx/${name}.mp3`);
  const cuts = [HOOK_CUT, CUT.s2, CUT.s3, CUT.s4, CUT.s5, CUT.s6];
  return (
    <AbsoluteFill style={{ backgroundColor: B.ink }}>
      <Span from={0} to={CUT.s2} name="1 Hook"><Scene1 hook={hook} /></Span>
      <Span from={CUT.s2} to={CUT.s3} name="2 Before feed"><Scene2 /></Span>
      <Span from={CUT.s3} to={CUT.s4} name="3 Old logo"><Scene3 /></Span>
      <Span from={CUT.s4} to={CUT.s5} name="4 Mirror mark"><Scene4 /></Span>
      <Span from={CUT.s5} to={CUT.s6} name="5 Palette + mockups"><Scene5 /></Span>
      <Span from={CUT.s6} to={CUT.end} name="6 Before|After + CTA"><Scene6 /></Span>

      <Grade />
      <Captions words={words as Word[]} until={CUT.s6} top={1580} hide={[[0, HOOK_CUT]]} />
      {cuts.map((c) => <LightSweep key={c} at={c} />)}
      <Flash at={CUT.s4} />
      <FilmLook />
      <Wordmark />
      <Progress end={CUT.end} />

      {/* ---------- audio ---------- */}
      <Audio src={pub("voice-salah.wav")} />
      <Audio src={sfx("music-bed")} loop
        volume={(f) => interpolate(f / fps, [0, 0.6, CUT.s6, CUT.s6 + 0.6, CUT.end - 0.8, CUT.end], [0, 0.07, 0.07, 0.14, 0.14, 0], clamp)} />
      <Sequence from={0} name="sfx boom"><Audio src={sfx("boom")} volume={0.4} /></Sequence>
      {cuts.map((c) => <Sequence key={c} from={s(c - 0.25)} name={`sfx sweep ${c}`}><Audio src={sfx("whoosh")} volume={0.36} /></Sequence>)}
      <Sequence from={s(2.50)} name="sfx ep"><Audio src={sfx("impact")} volume={0.32} /></Sequence>
      <Sequence from={s(WIPE[0])} name="sfx wipe"><Audio src={sfx("swipe")} volume={0.45} /></Sequence>
      <Sequence from={s(6.92)} name="sfx messy"><Audio src={sfx("glitch")} volume={0.3} /></Sequence>
      <Sequence from={s(8.20)} name="sfx strike"><Audio src={sfx("tick")} volume={0.5} /></Sequence>
      <Sequence from={s(8.70)} name="sfx ring"><Audio src={sfx("swipe")} volume={0.35} /></Sequence>
      <Sequence from={s(11.56)} name="sfx flip"><Audio src={sfx("swipe")} volume={0.4} /></Sequence>
      <Sequence from={s(12.72)} name="sfx spark"><Audio src={sfx("pop")} volume={0.45} /></Sequence>
      {MOCKS.map(([m, at]) => <Sequence key={m} from={s(at)} name={`sfx ${m}`}><Audio src={sfx("tick")} volume={0.3} /></Sequence>)}
      <Sequence from={s(CUT.split + 0.5)} name="sfx cta"><Audio src={sfx("pop")} volume={0.5} /></Sequence>
    </AbsoluteFill>
  );
};
