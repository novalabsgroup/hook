// Thu 12/11 — «4 خطوات قبل أي لوغو», v2 (9/11) after Salah's notes on v1: «ما فيه انتقالات احترافية ولا أيقونات ولا
// موشن جرافيك ولا ضربات على النصوص… والصور ما بتدل على هوية مشروع حقيقي… وما في هوك بالصوت».
// → every cut has its own transition (zoom-blur / whip / glitch) + whoosh, text SLAMS with screen shake + impacts,
// animated icon badges, and a demo identity «بُنّ» (src/demobrand.tsx, labelled «مثال») BUILT on screen:
// old clip-art logo circled + X'd → font slot machine → palette → 3 concepts, one wins → card flip, cup, bag,
// neon shop sign. Real elements (9/11): gpt_image_2_6 cut-outs in public/elements/process2 + our logo on top. Sound hook: riser → bass hit on «4». Voice = Salah's clone (audio/reel-process/clone-v5).
import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { B, clamp } from "./brand";
import { Span, Word, useAbs, useT } from "./kit";
import { FilmLook, Flash, LightSweep } from "./cine";
import { Captions, Grade, Progress, SHADOW, Still, VideoShot, Wordmark } from "./novapro";
import { FONTS } from "./novafonts";
import { BigNum, ChapterHit, CheckBadge, DrawLine, ElemPop, Hit, Icon, MarkerCircle, Pulse, Punch, SceneFx, Shake, Sparks, XStamp, easeOut, useSpr } from "./motion";
import { BUNN, BUNN_FONT, BagReal, BeanMark, BizCardReal, BunnWord, CupReal, CupMark, MonoMark, OldLogo, StorefrontReal } from "./demobrand";
import words from "./reelprocess-words.json";

const CUT = { s2: 3.3, s3: 8.02, s4: 11.46, s5: 15.2, s6: 19.22, end: 24.9 };
export const REELPROCESS2_SECONDS = CUT.end;
const F = FONTS.alexandria;
const lin = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], clamp);
const HITS: Hit[] = [[2.18, 38], [3.44, 10], [7.42, 26], [9.84, 10], [14.1, 22], [14.68, 12], [17.9, 14], [20.08, 24]];

const Studio: React.FC<{ glow?: string }> = ({ glow = "rgba(200,100,59,0.28)" }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 42%, ${glow}, transparent 60%), radial-gradient(ellipse at 50% 115%, rgba(91,24,23,0.5), transparent 60%), linear-gradient(180deg, #17110e, #07090d)` }} />
);

// 1 HOOK (0–3.3) «قبل ما نرسم ولا خط… منعمل هالأربع خطوات» — pen clip, text on frame 0, gold line on «خط», «4» SLAM
const Scene1: React.FC<{ hook: boolean }> = ({ hook }) => (
  <>
    {hook ? <VideoShot src="reel-process/hook.mp4" at={0} until={CUT.s2 + 0.2} zoom={[1.04, 1.14]} /> : <Still folder="process" src="hook-start" at={-0.3} until={CUT.s2} zoom={[1.0, 1.1]} dim={0.05} />}
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(16,20,28,0.55), transparent 45%)" }} />
    <Punch text="قبل أي لوغو" at={-0.2} top={290} size={124} />
    <DrawLine at={1.18} dur={0.4} y={470} x1={230} x2={850} />
    <Pulse at={2.18} x={540} y={800} />
    <BigNum n="4" at={2.18} top={520} size={470} />
    <Sparks at={2.18} x={540} y={760} n={22} dist={420} />
    <Punch text="خطوات" at={2.64} top={1020} size={150} gold />
  </>
);

// 2 RESEARCH (3.3–8.02) «أول شي: مندرس مشروعك وزباينك، ومنطلّع شو عم يخرّب صورتك»
const Scene2: React.FC = () => {
  const { t } = useAbs();
  const logoIn = useSpr(6.04, 12, 0.6, 150);
  const mx = interpolate(t, [6.1, 6.95], [860, 220], { ...clamp, easing: (x) => 0.5 - Math.cos(x * Math.PI) / 2 });
  const my = 1090 + Math.sin(t * 9) * 26;
  return (
    <>
      <Still folder="process" src="research" at={CUT.s2 - 0.4} until={CUT.s3} zoom={[1.15, 1.02]} origin="45% 55%" dim={0.62} filter="blur(4px)" />
      <ChapterHit n="01" title="الدراسة" at={3.44} />
      <ElemPop src="elements/process2/icon-store.png" label="مشروعك" at={4.66} x={770} y={700} w={330} />
      <ElemPop src="elements/process2/icon-people.png" label="زباينك" at={5.28} x={310} y={700} w={330} />
      {t >= 6.04 ? (
        <div style={{ position: "absolute", top: 1000, left: 0, right: 0, display: "flex", justifyContent: "center", scale: String(logoIn), opacity: Math.min(1, logoIn * 2), filter: t > 7.42 ? "grayscale(0.7) brightness(0.7)" : "none" }}>
          <OldLogo w={540} />
        </div>
      ) : null}
      {t >= 6.1 && t < 7.05 ? <Img src={staticFile("elements/process2/icon-magnifier.png")} style={{ position: "absolute", left: mx - 150, top: my - 130, width: 300, height: 300, filter: "drop-shadow(0 16px 24px rgba(0,0,0,0.6))" }} /> : null}
      <MarkerCircle at={7.0} x={230} y={975} w={620} h={360} />
      <XStamp at={7.42} x={540} y={1150} size={300} />
    </>
  );
};

// 3 TYPE & COLOUR (8.02–11.46) «تاني شي: منختار خطوط وألوان بتحكي عنك» — font slot machine, then the palette drops in
const SLOT = [FONTS.amin, FONTS.rubik, FONTS.changa, FONTS.notokufi, FONTS.tajawal, FONTS.readex, FONTS.almarai, FONTS.alexandria];
const SWATCH = [{ c: BUNN.espresso, n: "#2B1A12" }, { c: BUNN.terra, n: "#C8643B" }, { c: BUNN.cream, n: "#F3E5CF" }, { c: BUNN.sage, n: "#8C9A78" }];
const Scene3: React.FC = () => {
  const { t, frame } = useAbs();
  const landed = t >= 9.84;
  const font = landed || t < 8.98 ? BUNN_FONT : SLOT[Math.floor(frame / 2) % SLOT.length];
  const land = useSpr(9.84, 9, 0.5, 220);
  const recolor = lin(t, 10.56, 10.85);
  const col = recolor > 0 ? BUNN.terra : BUNN.cream;
  const wordIn = useSpr(8.98, 12, 0.5, 180);
  return (
    <>
      <Still folder="process" src="type-color" at={CUT.s3 - 0.4} until={CUT.s4} zoom={[1.08, 1.2]} dim={0.78} filter="blur(6px)" />
      <ChapterHit n="02" title="خطوط وألوان" at={8.16} />
      <div style={{ position: "absolute", top: 540, width: "100%", textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 40 * F.scale, color: "rgba(255,255,255,0.65)", direction: "rtl", opacity: lin(t, 8.5, 8.8) }}>مثال: هوية كافيه</div>
      {t >= 8.98 ? (
        <div style={{ position: "absolute", top: 600, width: "100%", display: "flex", justifyContent: "center", scale: String((landed ? interpolate(land, [0, 1], [1.25, 1]) : 1) * wordIn), filter: `drop-shadow(0 0 ${landed ? 40 * (1 - land) : 0}px rgba(216,165,40,0.9))` }}>
          <BunnWord size={260} color={col} font={font} sub={landed} />
        </div>
      ) : null}
      {landed ? <Pulse at={9.84} x={540} y={760} /> : null}
      {SWATCH.map((s, i) => {
        const at = 9.92 + i * 0.12;
        return <Swatch key={i} at={at} x={870 - i * 235} y={1200} color={s.c} label={s.n} bounce={recolor} />;
      })}
      <Sparks at={10.56} x={540} y={760} n={14} dist={300} color="200,100,59" />
    </>
  );
};
const Swatch: React.FC<{ at: number; x: number; y: number; color: string; label: string; bounce: number }> = ({ at, x, y, color, label, bounce }) => {
  const { t } = useAbs();
  const p = useSpr(at, 9, 0.5, 200);
  if (t < at) return null;
  const b = Math.sin(bounce * Math.PI) * 0.12;
  return (
    <div style={{ position: "absolute", left: x - 85, top: y - 85 - (1 - p) * 300, width: 170, display: "flex", flexDirection: "column", alignItems: "center", gap: 18, opacity: Math.min(1, p * 2) }}>
      <div style={{ width: 170, height: 170, borderRadius: "50%", background: color, border: "5px solid rgba(255,255,255,0.85)", boxShadow: "0 20px 40px rgba(0,0,0,0.55)", scale: String(1 + b) }} />
      <div style={{ fontFamily: F.family, fontWeight: 900, fontSize: 34 * F.scale, color: "rgba(255,255,255,0.85)", direction: "ltr", letterSpacing: 2, textShadow: SHADOW }}>{label}</div>
    </div>
  );
};

// 4 CONCEPTS (11.46–15.2) «تالت شي: منرسم أكتر من فكرة… ومنختار الأقوى» — 3 cards draw themselves, two are X'd, one wins
const Scene4: React.FC = () => {
  const { t } = useAbs();
  const pick = easeOut(lin(t, 14.1, 14.45));
  const cards = [
    { x: 830, at: 12.46, mark: "cup" },
    { x: 250, at: 12.78, mark: "mono" },
    { x: 540, at: 12.62, mark: "bean" }, // winner drawn last = on top
  ];
  return (
    <>
      <Studio />
      <ChapterHit n="03" title="أكتر من فكرة" at={11.6} />
      {cards.map((c, i) => <ConceptCard key={i} {...c} win={c.mark === "bean"} pick={pick} />)}
      <XStamp at={14.1} x={830} y={960} size={170} />
      <XStamp at={14.2} x={250} y={960} size={170} />
      <CheckBadge at={14.3} x={700} y={720} size={130} />
      <Sparks at={14.1} x={540} y={940} n={20} dist={380} />
      <Pulse at={14.1} x={540} y={940} />
      <Punch text="الأقوى" at={14.68} top={1250} size={180} gold />
    </>
  );
};
const ConceptCard: React.FC<{ x: number; at: number; mark: string; win: boolean; pick: number }> = ({ x, at, mark, win, pick }) => {
  const { t } = useAbs();
  const p = useSpr(at, 12, 0.6, 150);
  if (t < at) return null;
  const draw = easeOut(lin(t, at + 0.15, at + 0.85));
  const sc = win ? 1 + 0.32 * pick : 1 - 0.14 * pick;
  const W = 280, H = 360;
  const M = mark === "cup" ? CupMark : mark === "mono" ? MonoMark : null;
  return (
    <div style={{
      position: "absolute", left: x - W / 2, top: 960 - H / 2 + (1 - p) * 900 - (win ? 30 * pick : 0), width: W, height: H, borderRadius: 16,
      background: `linear-gradient(135deg, rgba(255,255,255,0.2), rgba(0,0,0,0.06)), ${BUNN.cream}`, rotate: `${(1 - p) * (x > 540 ? 18 : x < 540 ? -18 : 0)}deg`,
      scale: String(sc), display: "flex", alignItems: "center", justifyContent: "center",
      boxShadow: win && pick > 0 ? `0 30px 60px rgba(0,0,0,0.6), 0 0 0 ${6 * pick}px ${B.gold}, 0 0 ${60 * pick}px rgba(216,165,40,0.7)` : "0 30px 60px rgba(0,0,0,0.6)",
      filter: !win && pick > 0 ? `grayscale(${pick}) brightness(${1 - 0.45 * pick})` : "none",
    }}>
      {M ? <M size={190} draw={draw} /> : <BeanMark size={190} draw={draw} fill={lin(t, at + 0.8, at + 1.1)} />}
    </div>
  );
};

// 5 TEST (15.2–19.22) «ورابع شي: منجرّبها على كل شي، من الكرت للواجهة» — card flips, cup + bag pop, punch on the card, shop sign lights up
const Scene5: React.FC = () => {
  const { t } = useAbs();
  const cardIn = useSpr(16.3, 13, 0.6, 140);
  const flip = easeOut(lin(t, 16.35, 16.85));
  const cup = useSpr(16.88, 10, 0.5, 190);
  const bag = useSpr(17.16, 10, 0.5, 190);
  const punch = easeOut(lin(t, 17.9, 18.12));
  const shop = easeOut(lin(t, 18.5, 18.85));
  const light = lin(t, 18.62, 18.95);
  const flicker = t < 18.62 ? 0 : t < 18.95 ? (Math.floor(t * 30) % 3 === 0 ? 0.25 : 1) : 1;
  return (
    <>
      <Studio glow="rgba(216,165,40,0.22)" />
      <AbsoluteFill style={{ scale: String(1 + 0.28 * punch), transformOrigin: "50% 40%", opacity: 1 - shop }}>
        {t >= 16.3 ? <div style={{ position: "absolute", top: 640 + (1 - cardIn) * 1100, left: 0, right: 0, display: "flex", justifyContent: "center", rotate: `${(1 - cardIn) * -25}deg` }}><BizCardReal w={680} flip={flip} /></div> : null}
        {t >= 16.88 ? <div style={{ position: "absolute", left: 110, top: 1010, scale: String(cup), rotate: "-5deg" }}><CupReal h={440} /></div> : null}
        {t >= 17.16 ? <div style={{ position: "absolute", left: 660, top: 1000, scale: String(bag), rotate: "4deg" }}><BagReal h={460} /></div> : null}
      </AbsoluteFill>
      {t >= 18.5 ? <div style={{ position: "absolute", top: 430 + (1 - shop) * 1500, left: 0 }}><StorefrontReal light={light} flicker={flicker} /></div> : null}
      <ChapterHit n="04" title="التجربة" at={15.34} />
    </>
  );
};

// 6 CTA (19.22–24.9) «بدّك هوية مدروسة لمشروعك؟ ابعتلي رسالة» — slams, paper plane, DM notification
const Scene6: React.FC = () => {
  const { t } = useAbs();
  const plane = lin(t, 21.4, 21.85);
  const dm = useSpr(21.84, 11, 0.5, 190);
  return (
    <>
      <Still folder="process" src="laptop" at={CUT.s6 - 0.4} until={CUT.end} zoom={[1.0, 1.12]} dim={0.66} />
      <Punch text="بدّك هوية" at={19.36} top={470} size={124} />
      <Punch text="مدروسة؟" at={20.08} top={640} size={200} gold />
      <Sparks at={20.08} x={540} y={760} n={18} dist={380} />
      <Punch text="ابعتلي رسالة" at={21.4} top={940} size={118} />
      {plane > 0 && plane < 1 ? <Img src={staticFile("elements/process2/icon-plane.png")} style={{ position: "absolute", width: 300, height: 300, left: interpolate(plane, [0, 1], [900, -40]), top: interpolate(plane, [0, 1], [1180, 1060]) + Math.sin(plane * Math.PI) * -130, scale: "-1 1", rotate: "-12deg", opacity: 1 - lin(t, 21.75, 21.85), filter: "drop-shadow(0 18px 24px rgba(0,0,0,0.55)) drop-shadow(0 0 14px rgba(216,165,40,0.5))" }} /> : null}
      {t >= 21.84 ? (
        <div style={{ position: "absolute", top: 1160, left: 110, right: 110, height: 170, borderRadius: 34, background: "rgba(22,24,32,0.88)", border: "2px solid rgba(255,255,255,0.12)", boxShadow: "0 30px 60px rgba(0,0,0,0.6)", display: "flex", alignItems: "center", gap: 28, padding: "0 36px", direction: "rtl", scale: String(dm), opacity: Math.min(1, dm * 2) }}>
          <div style={{ width: 100, height: 100, borderRadius: "50%", background: B.gold, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Icon name="send" size={54} color={B.ink} stroke={2.4} /></div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={{ fontFamily: F.family, fontWeight: 900, fontSize: 40 * F.scale, color: "rgba(255,255,255,0.6)" }}>رسالة جديدة</div>
            <div style={{ fontFamily: F.family, fontWeight: 900, fontSize: 52 * F.scale, color: B.white }}>بدّي هوية لمشروعي!</div>
          </div>
        </div>
      ) : null}
      <div style={{ position: "absolute", top: 1440, width: "100%", textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 50 * F.scale, color: "rgba(255,255,255,0.85)", direction: "ltr", letterSpacing: 2, textShadow: SHADOW, opacity: lin(t, 22.4, 22.8) }}>@salahhammal1</div>
    </>
  );
};

export const ReelProcess2: React.FC<{ hook?: boolean }> = ({ hook = true }) => {
  const { fps } = useT();
  const s = (sec: number) => Math.round(sec * fps);
  const sfx = (name: string) => staticFile(`sfx/${name}.mp3`);
  const S = (name: string, at: number, vol: number) => <Sequence key={`${name}${at}`} from={Math.max(0, s(at))} name={`sfx ${name} ${at}`}><Audio src={sfx(name)} volume={vol} /></Sequence>;
  const cuts = [CUT.s2, CUT.s3, CUT.s4, CUT.s5, CUT.s6];
  return (
    <AbsoluteFill style={{ backgroundColor: B.ink }}>
      <Shake hits={HITS}>
        <Span from={0} to={CUT.s2} name="1 Hook"><SceneFx from={0} to={CUT.s2} outFx="zoom"><Scene1 hook={hook} /></SceneFx></Span>
        <Span from={CUT.s2} to={CUT.s3} name="2 Research"><SceneFx from={CUT.s2} to={CUT.s3} inFx="zoom" outFx="whipL"><Scene2 /></SceneFx></Span>
        <Span from={CUT.s3} to={CUT.s4} name="3 Type & colour"><SceneFx from={CUT.s3} to={CUT.s4} inFx="whipL" outFx="glitch"><Scene3 /></SceneFx></Span>
        <Span from={CUT.s4} to={CUT.s5} name="4 Concepts"><SceneFx from={CUT.s4} to={CUT.s5} inFx="glitch" outFx="whipR"><Scene4 /></SceneFx></Span>
        <Span from={CUT.s5} to={CUT.s6} name="5 Test"><SceneFx from={CUT.s5} to={CUT.s6} inFx="whipR" outFx="zoom"><Scene5 /></SceneFx></Span>
        <Span from={CUT.s6} to={CUT.end} name="6 CTA"><SceneFx from={CUT.s6} to={CUT.end} inFx="zoom"><Scene6 /></SceneFx></Span>
      </Shake>

      <Grade />
      <Captions words={words as Word[]} until={CUT.s6} top={1580} />
      {cuts.map((c) => <LightSweep key={c} at={c} dur={0.4} />)}
      <Flash at={2.18} />
      <FilmLook />
      <Wordmark />
      <Progress end={CUT.end} />

      {/* ---------- audio ---------- */}
      <Audio src={staticFile("reel-process/voice.wav")} />
      <Audio src={sfx("music-bed")} volume={(f) => interpolate(f / fps, [0, 2.1, 2.3, CUT.s6, CUT.s6 + 0.5, CUT.end - 0.8, CUT.end], [0.03, 0.03, 0.085, 0.085, 0.13, 0.13, 0], clamp)} />
      {/* sound hook: riser into a bass hit on «4» */}
      {S("riser", 0, 0.32)}{S("pen", 0.9, 0.9)}{S("bass-hit", 2.15, 0.6)}{S("pop", 2.64, 0.3)}
      {/* transitions */}
      {S("whoosh", CUT.s2 - 0.22, 0.4)}{S("whip", CUT.s3 - 0.15, 0.5)}{S("glitch", CUT.s4 - 0.1, 0.3)}{S("whip", CUT.s5 - 0.15, 0.5)}{S("whoosh", CUT.s6 - 0.22, 0.4)}
      {/* chapters */}
      {[3.44, 8.16, 11.6, 15.34].map((c) => S("stamp", c, 0.35))}
      {/* research */}
      {S("pop", 4.66, 0.42)}{S("pop", 5.28, 0.42)}{S("swipe", 6.04, 0.3)}{S("scribble", 7.0, 0.55)}{S("impact", 7.42, 0.45)}{S("glitch", 7.42, 0.18)}
      {/* type & colour */}
      {S("slot", 8.98, 0.4)}{S("tick", 9.84, 0.5)}{[0, 1, 2, 3].map((i) => S("pop", 9.92 + i * 0.12, 0.28))}
      {/* concepts */}
      {S("swipe", 12.46, 0.3)}{S("pen", 12.6, 0.7)}{S("stamp", 14.1, 0.45)}{S("impact", 14.1, 0.4)}{S("bass-hit", 14.66, 0.3)}
      {/* test */}
      {S("card-flip", 16.33, 0.6)}{S("pop", 16.88, 0.35)}{S("pop", 17.16, 0.35)}{S("impact", 17.9, 0.3)}{S("whip", 18.45, 0.4)}{S("neon", 18.6, 0.5)}
      {/* CTA */}
      {S("pop", 19.36, 0.3)}{S("bass-hit", 20.06, 0.45)}{S("swipe", 21.4, 0.35)}{S("ding", 21.84, 0.55)}
    </AbsoluteFill>
  );
};
