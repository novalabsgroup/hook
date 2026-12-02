// Restaurant commercial «ONKEL SAMI» — rotisserie chicken + Kabsa (2/12, Salah: German restaurant, German on-screen text,
// slow motion, spits turning, fat dripping, chicken landing on Kabsa, sauces, the brand box; client logo printed on the
// oven / plate / box (done inside the gpt_image_2_6 start frames from the client's own logo) + the cut-out logo on the end card;
// «Präsentiert von NOVA LABS» only at the end, no Instagram handle).
// k5 ends before 3.6 s of the clip: later the folding flap shows a garbled mirrored logo. 6 silent Kling 3.0 Pro shots in public/reel-onkelsami/k1…k6.mp4, start frames in brand/elements/onkelsami/.
import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { Audio, Video } from "@remotion/media";
import { B, clamp } from "./brand";
import { useT } from "./kit";
import { FilmLook, Flash, LightSweep } from "./cine";
import { SHADOW } from "./novapro";
import { FONTS } from "./novafonts";

const F = FONTS.alexandria;
export const ONKELSAMI_SECONDS = 19.4;
const END = ONKELSAMI_SECONDS;
const YEL = "#F7B81B"; // the yellow of the ONKEL wordmark
const lin = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], clamp);
const easeOut = Easing.out(Easing.cubic);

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
  const kick = punch ? interpolate(f, [0, 7], [0.08, 0], { ...clamp, easing: easeOut }) : 0;
  const blur = punch ? interpolate(f, [0, 4], [10, 0], clamp) : 0;
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#140806" }}>
      <Video src={staticFile(src)} trimBefore={Math.round(from * fps)} playbackRate={rate} muted
        style={{ width: "100%", height: "100%", objectFit: "cover", scale: String(base + kick), transformOrigin: origin, filter: `${filter} blur(${blur}px)` }} />
    </AbsoluteFill>
  );
};
const clip = (n: string) => `reel-onkelsami/${n}.mp4`;

const Super: React.FC<{ text: string; at: number; until: number; top?: number; size?: number; color?: string }> = ({ text, at, until, top = 240, size = 100, color = B.white }) => {
  const { t } = useT();
  if (t < at || t > until + 0.3) return null;
  const inn = interpolate(t, [at, at + 0.35], [0, 1], { ...clamp, easing: easeOut });
  const out = lin(t, until, until + 0.25);
  return (
    <div style={{ position: "absolute", top, left: 0, right: 0, height: size * 1.5, overflow: "hidden", display: "flex", justifyContent: "center" }}>
      <div style={{ fontFamily: F.family, fontWeight: 900, fontSize: size, lineHeight: 1.4, color, textShadow: SHADOW, whiteSpace: "nowrap", letterSpacing: -1,
        transform: `translateY(${(1 - inn) * size * 1.2 - out * size * 1.2}px) scale(${1 + (1 - inn) * 0.08})`, filter: `blur(${(1 - inn) * 8 + out * 6}px)`, opacity: Math.min(inn, 1 - out) }}>{text}</div>
    </div>
  );
};

const TopScrim: React.FC<{ from: number; until: number }> = ({ from, until }) => {
  const { t } = useT();
  const o = Math.min(lin(t, from, from + 0.3), 1 - lin(t, until, until + 0.3));
  return o > 0 ? <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(10,3,0,0.78) 0%, rgba(10,3,0,0.35) 22%, transparent 38%)", opacity: o, pointerEvents: "none" }} /> : null;
};

const BottomScrim: React.FC<{ from: number; until: number }> = ({ from, until }) => {
  const { t } = useT();
  const o = Math.min(lin(t, from, from + 0.3), 1 - lin(t, until, until + 0.3));
  return o > 0 ? <AbsoluteFill style={{ background: "linear-gradient(0deg, rgba(10,3,0,0.8) 0%, rgba(10,3,0,0.4) 16%, transparent 32%)", opacity: from === 0 ? 1 - lin(t, until, until + 0.3) : o, pointerEvents: "none" }} /> : null;
};

/** End card: the client's cut-out logo (no tile) + «Präsentiert von NOVA LABS». */
const EndCard: React.FC<{ at: number }> = ({ at }) => {
  const { t } = useT();
  if (t < at) return null;
  const k = (d: number, dur = 0.45) => interpolate(t, [at + d, at + d + dur], [0, 1], { ...clamp, easing: easeOut });
  const pop = interpolate(t, [at + 0.15, at + 0.75], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.5)) });
  const glow = 0.5 + 0.5 * Math.sin((t - at) * 2.2);
  const shine = lin(t, at + 0.6, at + 1.5);
  const txt = (o: number): React.CSSProperties => ({ opacity: o, transform: `translateY(${(1 - o) * 30}px)`, filter: `blur(${(1 - o) * 6}px)` });
  const line = k(1.1, 0.6);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, rgba(120,30,10,0.45), rgba(8,4,2,0.93) 65%)", opacity: k(0, 0.35) }} />
      <div style={{ position: "absolute", left: 540 - 270, top: 330, width: 540, height: 966, transform: `scale(${0.6 + 0.4 * pop})`, opacity: Math.min(1, pop * 1.4),
        filter: `drop-shadow(0 0 ${30 + glow * 30}px rgba(247,140,27,0.45)) drop-shadow(0 20px 40px rgba(0,0,0,0.6))` }}>
        <Img src={staticFile("reel-onkelsami/logo.png")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
        <div style={{ position: "absolute", inset: 0, WebkitMaskImage: `url(${staticFile("reel-onkelsami/logo.png")})`, WebkitMaskSize: "contain", WebkitMaskRepeat: "no-repeat", WebkitMaskPosition: "center",
          background: `linear-gradient(100deg, transparent ${shine * 140 - 30}%, rgba(255,255,255,0.75) ${shine * 140 - 15}%, transparent ${shine * 140}%)` }} />
      </div>
      <div style={{ position: "absolute", top: 1420, left: 540 - 230 * line, width: 460 * line, height: 3, background: `linear-gradient(90deg, transparent, ${B.gold}, transparent)` }} />
      <div style={{ position: "absolute", top: 1470, width: "100%", textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 46, letterSpacing: 4, color: "rgba(255,255,255,0.78)", textShadow: SHADOW, ...txt(k(1.3)) }}>Präsentiert von</div>
      <div style={{ position: "absolute", top: 1540, width: "100%", textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 96, letterSpacing: 8, whiteSpace: "nowrap", color: B.gold,
        textShadow: `0 0 36px rgba(216,165,40,0.45), ${SHADOW}`, ...txt(k(1.5)) }}>NOVA LABS</div>
    </AbsoluteFill>
  );
};

// cuts (s)
const C = { drip: 3.0, plate: 5.4, sauce: 8.2, box: 10.4, hero: 13.2, end: 16.2 };

export const ReelOnkelSami: React.FC = () => {
  const { fps } = useVideoConfig();
  const s = (sec: number) => Math.round(sec * fps);
  const sfx = (name: string) => staticFile(`sfx/${name}.mp3`);
  const S = (name: string, at: number, vol: number, dur?: number) => (
    <Sequence key={`${name}${at}`} from={s(at)} durationInFrames={dur ? s(dur) : undefined} name={`sfx ${name} ${at}`}><Audio src={sfx(name)} volume={vol} /></Sequence>
  );
  return (
    <AbsoluteFill style={{ backgroundColor: "#140806" }}>
      <Shot src={clip("k1-rotisserie")} at={0} until={C.drip} from={0.2} zoom={[1.02, 1.1]} punch={false} />
      <Shot src={clip("k2-drip")} at={C.drip} until={C.plate} from={1.0} rate={1.2} zoom={[1.03, 1.1]} />
      <Shot src={clip("k3-plate")} at={C.plate} until={C.sauce} from={0.0} zoom={[1.03, 1.1]} />
      <Shot src={clip("k4-sauce")} at={C.sauce} until={C.box} from={0.6} zoom={[1.04, 1.1]} />
      <Shot src={clip("k5-box")} at={C.box} until={C.hero} from={0.4} zoom={[1.03, 1.08]} />
      <Shot src={clip("k6-hero")} at={C.hero} until={C.end} from={0.6} zoom={[1.03, 1.1]} origin="50% 60%" />
      <Shot src={clip("k6-hero")} at={C.end} until={END} from={3.6} rate={0.5} zoom={[1.12, 1.18]} filter="blur(18px) brightness(0.5)" punch={false} />

      {/* hook texts sit at the bottom so the logo printed on the oven stays clear */}
      <BottomScrim from={0} until={C.drip} />
      <TopScrim from={C.drip} until={C.end} />
      <Super text="Langsam gedreht." at={0.1} until={1.5} top={1560} size={98} />
      <Super text="Perfekt gegrillt." at={1.5} until={C.drip - 0.15} top={1560} size={98} color={YEL} />
      <Super text="Knusprig außen." at={C.drip + 0.15} until={C.drip + 1.3} size={98} />
      <Super text="Saftig innen." at={C.drip + 1.3} until={C.plate - 0.15} size={98} color={YEL} />
      <Super text="Auf Kabsa-Reis" at={C.plate + 0.15} until={C.sauce - 0.15} size={100} />
      <Super text="Hausgemachte Soßen" at={C.sauce + 0.15} until={C.box - 0.15} size={84} color={YEL} />
      <Super text="Auch zum Mitnehmen" at={C.box + 0.15} until={C.hero - 0.15} size={84} />
      <Super text="Frisch vom Spieß." at={C.hero + 0.2} until={C.end - 0.15} size={96} color={YEL} />
      <EndCard at={C.end} />

      {[C.drip, C.plate, C.sauce, C.box, C.hero, C.end].map((c) => <LightSweep key={c} at={c} dur={0.42} />)}
      <Flash at={C.plate} />
      <FilmLook />

      {/* ---------- audio: real grill sounds in front, the beat under them ---------- */}
      <Audio src={sfx("grill/grill-beat")} volume={(f) => interpolate(f / fps, [0, 0.4, C.drip, C.drip + 0.2, C.hero - 0.2, C.hero, END - 1.2, END], [0, 0.22, 0.22, 0.16, 0.16, 0.22, 0.24, 0], clamp)} />
      {S("grill/rotisserie", 0.0, 0.55, C.drip + 0.3)}{S("riser", 0.0, 0.08, 1.0)}{S("bass-hit", 0.05, 0.22)}
      {S("food/fryer2", 0.2, 0.28, C.drip - 0.2)}{S("sizzle", 0.0, 0.32, C.drip + 0.2)}{S("food/crackle1", 0.3, 0.45, 2.7)}{S("grill/drip-flare", 1.6, 0.6)}
      {S("whoosh", C.drip - 0.2, 0.18)}{S("food/crackle1", C.drip, 0.45, 2.4)}{S("sizzle", C.drip, 0.28, 2.4)}{S("grill/drip-flare", C.drip + 0.6, 0.85)}{S("grill/flame-burst", C.drip + 1.75, 0.55)}
      {S("whoosh", C.plate - 0.2, 0.2)}{S("grill/rice-drop", C.plate + 0.05, 0.6)}{S("grill/rice-drop", C.plate + 1.75, 0.95)}{S("land-thud", C.plate + 2.0, 0.3)}
      {S("whoosh", C.sauce - 0.2, 0.18)}{S("grill/sauce-pour", C.sauce + 0.05, 0.9)}{S("food/crackle1", C.sauce + 0.2, 0.25, 2.0)}
      {S("whoosh", C.box - 0.2, 0.18)}{S("grill/box-close", C.box + 2.3, 0.55)}{S("food/crackle1", C.box, 0.35, 2.8)}{S("sizzle", C.box, 0.14, 2.8)}
      {S("whoosh", C.hero - 0.2, 0.2)}{S("grill/rotisserie", C.hero, 0.3, 3.0)}{S("sizzle", C.hero, 0.2, 3.0)}{S("food/crackle1", C.hero + 0.2, 0.35, 2.8)}{S("bass-hit", C.hero + 0.05, 0.2)}
      {S("whoosh", C.end - 0.2, 0.22)}{S("grill/flame-burst", C.end + 0.1, 0.35)}{S("bass-hit", C.end + 0.2, 0.24)}{S("ding", C.end + 1.5, 0.14)}
    </AbsoluteFill>
  );
};
