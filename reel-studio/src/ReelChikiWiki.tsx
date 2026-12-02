// Food commercial «Chiki Wiki — broasted» (2/12, Salah: «إعلان بروستد احترافي جداً… كيف يتطاير وكيف بينحط بصحن
// وكيف تطلع القرمشة والبطاطا والصوصات», ending = Nova's professional work, NO price).
// 6 silent Kling 3.0 Pro shots (public/reel-chikiwiki/k0…k5.mp4) from gpt_image_2_6 start frames
// (brand/elements/chikiwiki/). No client logo (Salah 2/12). Real food SFX in public/sfx/food/ (ElevenLabs, peak-normalised).
import React from "react";
import { AbsoluteFill, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { Audio, Video } from "@remotion/media";
import { B, clamp } from "./brand";
import { useT } from "./kit";
import { FilmLook, Flash, LightSweep } from "./cine";
import { SHADOW } from "./novapro";
import { FONTS } from "./novafonts";

const F = FONTS.alexandria;
export const CHIKIWIKI_SECONDS = 18.6;
const END = CHIKIWIKI_SECONDS;
const YEL = "#FFE13A";
const lin = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], clamp);
const easeOut = Easing.out(Easing.cubic);

/** One shot: `from` = seconds into the clip; punch-in on the cut, then a slow push. */
const Shot: React.FC<{ src: string; at: number; until: number; from?: number; rate?: number; zoom?: [number, number]; origin?: string; filter?: string; punch?: boolean }> = ({ src, at, until, from = 0, rate = 1, zoom = [1.03, 1.09], origin = "50% 50%", filter = "", punch = true }) => {
  const { fps } = useVideoConfig();
  const a = Math.round(at * fps), d = Math.max(1, Math.round((until - at) * fps));
  return (
    <Sequence from={a} durationInFrames={d} layout="none">
      <ShotInner src={src} d={d} from={from} rate={rate} zoom={zoom} origin={origin} filter={filter} punch={punch} />
    </Sequence>
  );
};
const ShotInner: React.FC<{ src: string; d: number; from: number; rate: number; zoom: [number, number]; origin: string; filter: string; punch: boolean }> = ({ src, d, from, rate, zoom, origin, filter, punch }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const base = interpolate(f, [0, d], zoom, clamp);
  const kick = punch ? interpolate(f, [0, 7], [0.09, 0], { ...clamp, easing: easeOut }) : 0;
  const blur = punch ? interpolate(f, [0, 4], [10, 0], clamp) : 0;
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#1a0606" }}>
      <Video src={staticFile(src)} trimBefore={Math.round(from * fps)} playbackRate={rate} muted
        style={{ width: "100%", height: "100%", objectFit: "cover", scale: String(base + kick), transformOrigin: origin, filter: `${filter} blur(${blur}px)` }} />
    </AbsoluteFill>
  );
};
const clip = (n: string) => `reel-chikiwiki/${n}.mp4`;

/** Big food super: slides up out of a mask with a soft blur, holds, leaves upward. */
const Super: React.FC<{ text: string; at: number; until: number; top: number; size?: number; color?: string; delay?: number }> = ({ text, at, until, top, size = 118, color = B.white, delay = 0 }) => {
  const { t } = useT();
  const s = at + delay;
  if (t < s || t > until + 0.3) return null;
  const inn = interpolate(t, [s, s + 0.35], [0, 1], { ...clamp, easing: easeOut });
  const out = lin(t, until, until + 0.25);
  return (
    <div style={{ position: "absolute", top, left: 0, right: 0, height: size * 1.5, overflow: "hidden", display: "flex", justifyContent: "center" }}>
      <div style={{ fontFamily: F.family, fontWeight: 900, fontSize: size, lineHeight: 1.4, color, textShadow: SHADOW, direction: "rtl",
        transform: `translateY(${(1 - inn) * size * 1.2 - out * size * 1.2}px) scale(${1 + (1 - inn) * 0.08})`, filter: `blur(${(1 - inn) * 8 + out * 6}px)`, opacity: Math.min(inn, 1 - out) }}>{text}</div>
    </div>
  );
};

/** Dark gradient behind the supers (top) so they read on busy food shots. */
const TopScrim: React.FC<{ from: number; until: number }> = ({ from, until }) => {
  const { t } = useT();
  const o = Math.min(lin(t, from, from + 0.3), 1 - lin(t, until, until + 0.3));
  return o > 0 ? <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(10,0,0,0.75) 0%, rgba(10,0,0,0.35) 22%, transparent 38%)", opacity: o, pointerEvents: "none" }} /> : null;
};

/** Nova end card: this ad is Nova Labs work. */
const NovaCard: React.FC<{ at: number }> = ({ at }) => {
  const { t } = useT();
  if (t < at) return null;
  const k = (d: number, dur = 0.4) => interpolate(t, [at + d, at + d + dur], [0, 1], { ...clamp, easing: easeOut });
  const line = k(0.55, 0.6);
  const txt = (o: number): React.CSSProperties => ({ opacity: o, transform: `translateY(${(1 - o) * 40}px)`, filter: `blur(${(1 - o) * 6}px)` });
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 42%, rgba(91,24,23,0.55), rgba(8,8,12,0.92) 62%)", opacity: k(0, 0.35) }} />
      <div style={{ position: "absolute", top: 620, width: "100%", textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 70, color: "rgba(255,255,255,0.85)", textShadow: SHADOW, ...txt(k(0.1)) }}>إعلان من تصميم</div>
      <div style={{ position: "absolute", top: 740, width: "100%", textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 128, letterSpacing: 8, whiteSpace: "nowrap", color: B.gold, textShadow: `0 0 40px rgba(216,165,40,0.45), ${SHADOW}`, direction: "ltr", ...txt(k(0.25)) }}>NOVA LABS</div>
      <div style={{ position: "absolute", top: 950, left: 540 - 260 * line, width: 520 * line, height: 3, background: `linear-gradient(90deg, transparent, ${B.gold}, transparent)` }} />
      <div style={{ position: "absolute", top: 1010, width: "100%", textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 64, color: B.white, textShadow: SHADOW, ...txt(k(0.75)) }}>
        بدّك إعلان متله <span style={{ color: B.gold }}>لمشروعك؟</span>
      </div>
      <div style={{ position: "absolute", top: 1420, width: "100%", textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 52, color: "rgba(255,255,255,0.8)", direction: "ltr", letterSpacing: 2, ...txt(k(1.0)) }}>@salahhammal1</div>
    </AbsoluteFill>
  );
};

// cuts (s)
const C = { fall: 2.4, crunch: 5.1, fries: 7.8, sauce: 9.9, hero: 12.4, nova: 15.4 };

export const ReelChikiWiki: React.FC = () => {
  const { fps } = useVideoConfig();
  const s = (sec: number) => Math.round(sec * fps);
  const sfx = (name: string) => staticFile(`sfx/${name}.mp3`);
  const S = (name: string, at: number, vol: number, dur?: number) => (
    <Sequence key={`${name}${at}`} from={s(at)} durationInFrames={dur ? s(dur) : undefined} name={`sfx ${name} ${at}`}><Audio src={sfx(name)} volume={vol} /></Sequence>
  );
  return (
    <AbsoluteFill style={{ backgroundColor: "#1a0606" }}>
      {/* 1 hook — drumstick flies at the camera */}
      <Shot src={clip("k1-fly")} at={0} until={C.fall} from={0.4} zoom={[1.04, 1.16]} punch={false} />
      {/* 2 pieces land on the slate */}
      <Shot src={clip("k2-fall")} at={C.fall} until={C.crunch} from={0.3} zoom={[1.03, 1.08]} />
      {/* 3 the crunch */}
      <Shot src={clip("k3-crunch")} at={C.crunch} until={C.fries} from={0.0} zoom={[1.04, 1.12]} origin="50% 45%" />
      {/* 4 fries rain */}
      <Shot src={clip("k4-fries")} at={C.fries} until={C.sauce} from={0.2} zoom={[1.03, 1.09]} />
      {/* 5 garlic sauce drip */}
      <Shot src={clip("k5-sauce")} at={C.sauce} until={C.hero} from={1.0} zoom={[1.04, 1.12]} origin="50% 40%" />
      {/* 6 hero (no logo — Salah 2/12) */}
      <Shot src={clip("k0-hero")} at={C.hero} until={C.nova} from={1.2} zoom={[1.03, 1.1]} origin="50% 35%" />
      {/* 7 Nova card over the blurred hero */}
      <Shot src={clip("k0-hero")} at={C.nova} until={END} from={4.2} rate={0.5} zoom={[1.12, 1.2]} filter="blur(18px) brightness(0.55)" punch={false} />

      <TopScrim from={0} until={C.hero} />
      {/* supers: words only, no voice (top third, food stays clear) */}
      <Super text="قرمشة…" at={0} until={1.15} top={250} size={150} />
      <Super text="بتنسمع!" at={1.0} until={2.25} top={250} size={150} color={YEL} />
      <Super text="مقرمشة من برّا" at={C.crunch + 0.15} until={C.crunch + 1.35} top={240} size={104} />
      <Super text="وطريّة من جوّا" at={C.crunch + 1.35} until={C.fries - 0.15} top={240} size={104} color={YEL} />
      <Super text="بطاطا ذهبية" at={C.fries + 0.15} until={C.sauce - 0.15} top={240} size={112} />
      <Super text="وصوص الثوم" at={C.sauce + 0.15} until={C.hero - 0.15} top={240} size={112} color={YEL} />
      <NovaCard at={C.nova} />

      {[C.fall, C.crunch, C.fries, C.sauce, C.hero, C.nova].map((c) => <LightSweep key={c} at={c} dur={0.42} />)}
      <Flash at={C.crunch} />
      <FilmLook />

      {/* ---------- audio: the food is the star, the beat sits under it (Salah 2/12: «ما في أصوات قرمشة حقيقية») ---------- */}
      <Audio src={sfx("food-beat")} volume={(f) => interpolate(f / fps, [0, 0.3, C.fall, C.fall + 0.2, C.hero - 0.2, C.hero, 13.9, 14.5], [0, 0.3, 0.3, 0.17, 0.17, 0.19, 0.19, 0], clamp)} />
      <Sequence from={s(13.6)} name="music-bed tail"><Audio src={sfx("music-bed")} volume={(f) => interpolate(f / fps, [0, 0.8, END - 13.6 - 0.8, END - 13.6], [0, 0.24, 0.24, 0], clamp)} /></Sequence>
      {/* 1 hook: hot oil under the flying drumstick, a big bite on «قرمشة» and again on «بتنسمع!» */}
      {S("food/fryer2", 0.0, 0.3, 2.5)}{S("riser", 0.0, 0.1, 1.0)}{S("bass-hit", 0.05, 0.28)}
      {S("food/bite1", 0.02, 0.85)}{S("food/bite2", 0.92, 1.0)}
      {/* 2 pieces land: crackling impacts + crust crackle bed */}
      {S("whoosh", C.fall - 0.2, 0.2)}{S("food/land1", C.fall + 0.8, 0.9)}{S("land-thud", C.fall + 0.85, 0.25)}
      {S("food/land1", C.fall + 1.85, 0.7)}{S("food/crackle1", C.fall + 0.9, 0.45, 1.8)}
      {/* 3 the crust tears open (crumbs fly in the first second) */}
      {S("whoosh", C.crunch - 0.2, 0.18)}{S("food/tear2", C.crunch - 0.02, 1.0)}{S("food/tear1", C.crunch - 0.55, 0.9)}
      {S("food/bite1", C.crunch + 1.25, 0.55)}{S("food/crackle1", C.crunch + 0.3, 0.4, 2.4)}{S("sizzle", C.crunch + 0.2, 0.12, 2.4)}
      {/* 4 fries rain into the box */}
      {S("whoosh", C.fries - 0.2, 0.18)}{S("food/fries1", C.fries + 0.0, 0.95)}{S("fries-fall", C.fries + 0.05, 0.45)}
      {/* 5 garlic sauce drips on the crust */}
      {S("whoosh", C.sauce - 0.2, 0.18)}{S("food/sauce1", C.sauce + 0.15, 0.85)}{S("sauce-drip", C.sauce + 0.2, 0.5)}{S("food/crackle1", C.sauce + 0.1, 0.3, 2.3)}
      {/* 6 hero: fresh-from-the-fryer sizzle and crackle */}
      {S("whoosh", C.hero - 0.2, 0.22)}{S("food/fryer1", C.hero, 0.26, 3.0)}{S("food/crackle1", C.hero + 0.2, 0.4, 2.8)}{S("bass-hit", C.hero + 0.05, 0.24)}
      {S("whoosh", C.nova - 0.2, 0.24)}{S("bass-hit", C.nova + 0.25, 0.2)}
    </AbsoluteFill>
  );
};
