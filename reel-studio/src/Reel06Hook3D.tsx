// Nova identity pass (7/11): stone studio + leaf-shadow key light, labelled «عود نوفا» concept bottle, brand overlays.
// 3D demo (7/11): the first 7.6 s of reel 6 re-shot as a real 3D scene — procedural glass bottles,
// studio lighting with reflections, a camera that dollies, whip-pans and orbits on the voice.
// Voice: Salah's own (reel-06/voice-v3.wav, method A). Overlays reuse the cinematic kit (./cine).
// Render with the GPU: npx remotion render Reel06Hook3D out/x.mp4 --gl=angle
import React from "react";
import { AbsoluteFill, Easing, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import { ThreeCanvas } from "@remotion/three";
import { ContactShadows, Environment, Lightformer, MeshReflectorMaterial, PerspectiveCamera, Sparkles } from "@react-three/drei";
import { B, amin, clamp } from "./brand";
import { BrandCaptions, OliveLines, ProgressBar, Tag, TagWipe, Word } from "./kit";
import { FilmLook } from "./cine";
import { CheapBottle, GoldRing, LuxBottle } from "./three/Bottles";
import { NovaTextures, useNovaTextures } from "./three/textures";
import words from "./reel06c-words.json";

const END = 8.4;
export const REEL06HOOK3D_SECONDS = END;
const ease = Easing.bezier(0.22, 1, 0.36, 1);
const LUX_X = 0;
const CHEAP_X = 2.4;

// camera keyframes: [time, position, target]
type Key = [number, [number, number, number], [number, number, number]];
const KEYS: Key[] = [
  [0.0, [0.35, 2.3, 1.4], [0, 2.0, 0]],           // macro on the gold cap
  [1.55, [0.0, 1.6, 6.4], [0, 1.5, 0]],            // dolly out: the whole lux bottle
  [1.75, [0.0, 1.6, 6.4], [0, 1.5, 0]],
  [2.05, [CHEAP_X, 1.5, 6.1], [CHEAP_X, 1.45, 0]], // whip pan to the cheap bottle
  [2.6, [CHEAP_X - 0.15, 1.5, 5.9], [CHEAP_X, 1.45, 0]],
  [3.3, [CHEAP_X / 2, 2.0, 10.6], [CHEAP_X / 2, 1.5, 0]], // pull back: both bottles, «نفس الريحة»
  [4.1, [CHEAP_X / 2, 2.0, 11.0], [CHEAP_X / 2, 1.5, 0]],
];

const lerp3 = (a: number[], b: number[], k: number) => a.map((v, i) => v + (b[i] - v) * k) as [number, number, number];

const cameraAt = (t: number) => {
  if (t >= 4.1) {
    // orbit the lux bottle for «الفرق مو بالزجاجة… الفرق باللي حوالين الزجاجة»
    const a = interpolate(t, [4.1, END], [-0.35, 1.05], { ...clamp, easing: Easing.inOut(Easing.cubic) });
    const r = interpolate(t, [4.1, 5.6, END], [7.0, 6.2, 9.4], { ...clamp, easing: ease });
    const y = interpolate(t, [4.1, END], [1.6, 2.6], clamp);
    return { pos: [LUX_X + Math.sin(a) * r, y, Math.cos(a) * r] as [number, number, number], target: [LUX_X, 1.3, 0] as [number, number, number] };
  }
  let i = 0;
  while (i < KEYS.length - 2 && t > KEYS[i + 1][0]) i++;
  const [t0, p0, g0] = KEYS[i];
  const [t1, p1, g1] = KEYS[i + 1];
  const k = ease(Math.min(1, Math.max(0, (t - t0) / Math.max(0.001, t1 - t0))));
  return { pos: lerp3(p0, p1, k), target: lerp3(g0, g1, k) };
};

const Camera: React.FC<{ t: number }> = ({ t }) => {
  const { pos, target } = cameraAt(t);
  return (
    <PerspectiveCamera
      makeDefault
      position={pos}
      fov={38}
      near={0.1}
      far={100}
      ref={(c) => {
        if (c) c.lookAt(...target);
      }}
    />
  );
};

const Scene3D: React.FC<{ t: number; tx: NovaTextures }> = ({ t, tx }) => {
  const spin = t * 0.35;
  const cheapOut = interpolate(t, [4.1, 4.9], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const rings = [0, 1, 2].map((i) => interpolate(t, [5.74 + i * 0.28, 6.3 + i * 0.28], [0, 1], { ...clamp, easing: ease }));
  const lux = interpolate(t, [0, 0.4], [0.92, 1], clamp);
  // the leaf shadow drifts slowly, like leaves moving outside a window
  const goboX = -2.4 + Math.sin(t * 0.5) * 0.35;
  return (
    <>
      <Camera t={t} />
      <color attach="background" args={["#8f8576"]} />
      <fog attach="fog" args={["#7d7466", 11, 26]} />

      {/* Nova studio: warm key through leaves (brand leaf shadow), soft stone bounce, olive-tinted rim */}
      <ambientLight intensity={0.28} color="#efe6da" />
      <spotLight position={[goboX, 6, 5]} angle={0.5} penumbra={0.25} intensity={150} color="#fff6ec" map={tx.gobo} castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0004} />
      <spotLight position={[CHEAP_X + 2, 5, 3]} angle={0.45} penumbra={1} intensity={25} color="#dfe6ee" />
      <pointLight position={[1.5, 2.5, -1.8]} intensity={10} color={B.olive} />

      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={2.5} color="#fff4e2" position={[0, 5, -3]} scale={[8, 2, 1]} />
        <Lightformer form="rect" intensity={2} color="#ffe2b8" position={[-5, 2, 1]} rotation={[0, Math.PI / 2, 0]} scale={[3, 6, 1]} />
        <Lightformer form="rect" intensity={1.2} color="#e7ddd0" position={[5, 2, 1]} rotation={[0, -Math.PI / 2, 0]} scale={[3, 6, 1]} />
        <Lightformer form="ring" intensity={2} color={B.gold} position={[0, 1, 4]} scale={2} />
      </Environment>

      {/* stone plaster wall + polished stone floor (the brand background, now in 3D) */}
      <mesh position={[0, 6, -3.6]} receiveShadow>
        <planeGeometry args={[40, 16]} />
        <meshStandardMaterial map={tx.plaster} color="#ffffff" roughness={0.95} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <MeshReflectorMaterial resolution={1024} mirror={0.35} mixBlur={8} mixStrength={1.4} blur={[500, 160]} roughness={0.75} depthScale={0.5} minDepthThreshold={0.4} maxDepthThreshold={1.4} color={B.stoneDark} metalness={0.2} />
      </mesh>
      <ContactShadows position={[0, 0.005, 0]} opacity={0.45} scale={12} blur={2.6} far={3} color="#3a2a1a" />

      <group position={[LUX_X, 0, 0]} rotation={[0, -0.45 + spin, 0]}>
        <LuxBottle scale={lux} label={tx.luxLabel} capFace={tx.capFace} />
      </group>
      <group position={[CHEAP_X, -cheapOut * 2.4, 0]} rotation={[0, 0.3 + spin * 0.6, 0]} visible={cheapOut < 1}>
        <CheapBottle label={tx.cheapLabel} />
      </group>

      {/* «اللي حوالين الزجاجة»: gold, olive and maroon orbits = packaging, identity, photography */}
      <group position={[LUX_X, 1.05, 0]}>
        <GoldRing radius={1.35} opacity={rings[0]} tilt={[0.35, 0, 0.1]} spin={t * 0.8} color={B.gold} />
        <GoldRing radius={1.6} opacity={rings[1]} tilt={[-0.25, 0, -0.35]} spin={-t * 0.6} color={B.olive} />
        <GoldRing radius={1.85} opacity={rings[2]} tilt={[0.1, 0, 0.55]} spin={t * 0.5} color={B.crimson} />
      </group>

      {/* «نفس الريحة»: scent particles drifting between the bottles */}
      <group position={[CHEAP_X / 2, 1.4, 0]} visible={t > 2.8 && t < 4.6}>
        <Sparkles count={60} scale={[2.6, 2.2, 1]} size={5} speed={0} opacity={interpolate(t, [2.8, 3.2, 4.2, 4.6], [0, 0.9, 0.9, 0], clamp)} color="#fff4dc" />
      </group>
    </>
  );
};

/** Brand headline: maroon Amin, rises out of a mask; optional crimson strike. */
const Headline: React.FC<{ t: number; text: string; at: number; top: number; size?: number; out?: number; strike?: number; color?: string }> = ({ t, text, at, top, size = 130, out, strike, color = B.maroon }) => {
  if (t < at) return null;
  const p = interpolate(t, [at, at + 0.45], [0, 1], { ...clamp, easing: ease });
  const o = out ? interpolate(t, [out, out + 0.3], [1, 0], clamp) : 1;
  const st = strike !== undefined ? interpolate(t, [strike, strike + 0.3], [0, 1], { ...clamp, easing: ease }) : 0;
  return (
    <div style={{ position: "absolute", top, left: 60, right: 60, display: "flex", justifyContent: "center", opacity: o }}>
      <div style={{ overflow: "hidden", position: "relative", paddingBottom: size * 0.1 }}>
        <div style={{ fontFamily: amin, fontSize: size, lineHeight: 1.15, color, direction: "rtl", whiteSpace: "nowrap", translate: `0px ${(1 - p) * size}px`, textShadow: "0 6px 26px rgba(255,248,236,0.55)" }}>{text}</div>
        {strike !== undefined ? <div style={{ position: "absolute", top: "50%", left: 0, width: `${st * 100}%`, height: size * 0.08, background: B.crimson, borderRadius: 8, rotate: "-3deg" }} /> : null}
      </div>
    </div>
  );
};

/** Brand price tag (slanted capsule from the kit) popping in at (x, y), out at `out`. */
const PriceTag: React.FC<{ t: number; text: string; at: number; out: number; x: number; y: number; color: string; textColor: string }> = ({ t, text, at, out, x, y, color, textColor }) => {
  if (t < at || t > out + 0.2) return null;
  const s = interpolate(t, [at, at + 0.3], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.8)) });
  const o = interpolate(t, [out, out + 0.2], [1, 0], clamp);
  return (
    <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", scale: String(s), opacity: o }}>
      <Tag color={color} text={text} width={430} height={140} fontSize={84} textColor={textColor} />
    </div>
  );
};

export const Reel06Hook3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const t = frame / fps;
  const s = (sec: number) => Math.round(sec * fps);
  const sfx = (name: string) => staticFile(`sfx/${name}.mp3`);
  const whipBlur = interpolate(t, [1.75, 1.9, 2.05], [0, 14, 0], clamp);
  const fadeOut = interpolate(t, [END - 0.5, END], [1, 0], clamp);
  const tx = useNovaTextures();
  return (
    <AbsoluteFill style={{ backgroundColor: B.stoneDark }}>
      <AbsoluteFill style={{ filter: whipBlur ? `blur(${whipBlur}px)` : undefined, opacity: fadeOut }}>
        <ThreeCanvas width={width} height={height} dpr={1} gl={{ antialias: true, toneMapping: 4 /* ACESFilmic */, toneMappingExposure: 1.1 }} shadows>
          {tx ? <Scene3D t={t} tx={tx} /> : null}
        </ThreeCanvas>
      </AbsoluteFill>

      {/* cinematic vignette so the stone studio keeps depth */}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, transparent 45%, rgba(40,28,18,0.55) 100%)", pointerEvents: "none" }} />

      {/* type: maroon Amin headlines, slanted brand tags, olive ornaments, maroon-pill captions */}
      <Headline t={t} text="150$ ولا 25$؟" at={0} top={230} size={120} out={2.55} />
      <PriceTag t={t} text="150$" at={0.8} out={1.6} x={540} y={500} color={B.gold} textColor={B.ink} />
      <PriceTag t={t} text="25$" at={2.08} out={2.55} x={540} y={500} color={B.gray} textColor={B.ink} />
      <Headline t={t} text="نفس الريحة" at={2.84} top={300} size={140} out={3.95} />
      <Headline t={t} text="مو بالزجاجة" at={4.8} top={280} size={124} strike={5.25} out={5.9} color={B.gray} />
      <Headline t={t} text="باللي حواليها" at={6.3} top={280} size={134} />

      <TagWipe at={4.1} color={B.maroon} />
      <BrandCaptions words={(words as Word[]).filter((w) => w.start < END - 0.3)} until={END - 0.3} top={1600} />
      <OliveLines />
      <FilmLook />
      <ProgressBar />

      {/* audio */}
      <Audio src={staticFile("reel-06/voice-v3.wav")} volume={(f) => interpolate(f / fps, [END - 0.6, END], [1, 0], clamp)} />
      <Audio src={sfx("music-bed")} loop volume={(f) => interpolate(f / fps, [0, 0.4, END - 0.6, END], [0, 0.08, 0.08, 0], clamp)} />
      <Sequence from={s(0)} name="sfx boom"><Audio src={sfx("boom")} volume={0.45} /></Sequence>
      <Sequence from={s(1.72)} name="sfx whip"><Audio src={sfx("swipe")} volume={0.6} /></Sequence>
      <Sequence from={s(2.05)} name="sfx 25"><Audio src={sfx("pop")} volume={0.3} /></Sequence>
      <Sequence from={s(3.2)} name="sfx pull"><Audio src={sfx("whoosh")} volume={0.3} /></Sequence>
      <Sequence from={s(4.1 - 0.2)} name="sfx sweep"><Audio src={sfx("whoosh")} volume={0.35} /></Sequence>
      <Sequence from={s(5.25)} name="sfx strike"><Audio src={sfx("glitch")} volume={0.22} /></Sequence>
      <Sequence from={s(5.74)} name="sfx rings"><Audio src={sfx("impact")} volume={0.35} /></Sequence>
    </AbsoluteFill>
  );
};
