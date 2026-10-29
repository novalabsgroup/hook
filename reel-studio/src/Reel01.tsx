// Reel 1 — "زبون فات ع محلك… وطلع بعد تمن ثواني" (Sat 31/10)
// Timings come from audio/reel-01/words.json (ElevenLabs forced alignment of final.mp3).
import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Audio } from "@remotion/media";
import { C, clamp } from "./brand";
import {
  BeforeAfterLabel,
  BrandWord,
  BulbIcon,
  CheapTag,
  Countdown,
  EndCard,
  Footage,
  HookHeadline,
  LogoMissingIcon,
  ProgressBar,
  ReasonCard,
  Stamp,
  StoreIcon,
  Vignette,
  WhyBlock,
  WipeLine,
} from "./components";
import { Captions, Word } from "./Captions";
import words from "./reel01-words.json";

// scene boundaries (seconds)
const T = { s2: 4.6, s3: 7.5, s4: 9.8, s5: 13.4, s6: 16.5, wipe: 18.94, s7: 20.2, end: 25.5 };
export const REEL01_SECONDS = T.end;

const PROBLEM_GRADE = "saturate(0.55) contrast(1.08) brightness(0.85) hue-rotate(-8deg)";
const sfx = (name: string) => staticFile(`sfx/${name}.mp3`);
const clip = (name: string) => staticFile(`reel-01/${name}.mp4`);

export const Reel01: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const s = (sec: number) => Math.round(sec * fps);

  // screen shake on the "ما رح يرجع" stamp
  const shakeK = interpolate(t, [3.44, 3.75], [1, 0], clamp) * (t >= 3.44 ? 1 : 0);
  const shake = `${Math.sin(frame * 2.3) * 22 * shakeK}px ${Math.cos(frame * 1.7) * 16 * shakeK}px`;

  // before/after wipe: reveal "after" from the right edge
  const wipe = interpolate(t, [T.wipe - 0.05, T.wipe + 0.45], [100, 0], clamp);

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg }}>
      <AbsoluteFill style={{ translate: shake }}>
        {/* ---------- 1. HOOK ---------- */}
        <Footage
          src={clip("scene-01")}
          from={0}
          dur={T.s2}
          flash={false}
          filter={t >= 3.44 ? "grayscale(1) contrast(1.2) brightness(0.7)" : PROBLEM_GRADE}
        />
        <Vignette />
        <Sequence from={0} durationInFrames={s(T.s2)} name="Hook headline">
          <HookHeadline />
          <Countdown start={0.3} end={3.35} />
        </Sequence>
        <Sequence from={s(3.44)} durationInFrames={s(T.s2 - 3.44)} name="Stamp">
          <Stamp text="وما رح يرجع" top={1150} />
        </Sequence>

        {/* ---------- 2. WHY? ---------- */}
        <Footage src={clip("scene-02")} from={T.s2} dur={T.s3 - T.s2} filter={PROBLEM_GRADE} />
        <Sequence from={s(T.s2)} durationInFrames={s(T.s3 - T.s2)} name="Why">
          <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(7,11,22,0.55), rgba(7,11,22,0) 40%, rgba(7,11,22,0.5))" }} />
          <WhyBlock chip1At={5.6 - T.s2} chip2At={6.44 - T.s2} />
        </Sequence>

        {/* ---------- 3. REASON 1: storefront (card covers the sign) ---------- */}
        <Footage src={clip("scene-03")} from={T.s3} dur={T.s4 - T.s3} filter={PROBLEM_GRADE} />
        <Sequence from={s(T.s3)} durationInFrames={s(T.s4 - T.s3)} name="Reason 1">
          <ReasonCard n="1" title="الواجهة" icon={<StoreIcon />} />
        </Sequence>

        {/* ---------- 4. REASON 2: lighting ---------- */}
        <Footage src={clip("scene-04")} from={T.s4} dur={T.s5 - T.s4} filter={PROBLEM_GRADE} />
        <Sequence from={s(T.s4)} durationInFrames={s(T.s5 - T.s4)} name="Reason 2">
          <ReasonCard n="2" title="الإضاءة" icon={<BulbIcon />} />
        </Sequence>
        <Sequence from={s(12.6)} durationInFrames={s(T.s5 - 12.6)} name="Cheap tag">
          <CheapTag />
        </Sequence>

        {/* ---------- 5. REASON 3: no identity ---------- */}
        <Footage src={clip("scene-05")} from={T.s5} dur={T.s6 - T.s5} filter={PROBLEM_GRADE} />
        <Sequence from={s(T.s5)} durationInFrames={s(T.s6 - T.s5)} name="Reason 3">
          <ReasonCard n="3" title="ما في هوية" icon={<LogoMissingIcon />} />
        </Sequence>

        {/* ---------- 6. BEFORE → AFTER ---------- */}
        <Footage src={clip("scene-04")} from={T.s6} dur={T.s7 - T.s6} filter="grayscale(0.85) brightness(0.8)" />
        <Footage
          src={clip("scene-06")}
          from={T.wipe - 0.1}
          dur={T.s7 - T.wipe + 0.1}
          flash={false}
          clipPath={`inset(0 0 0 ${wipe}%)`}
          filter="saturate(1.15) contrast(1.05)"
        />
        <Sequence from={s(T.s6)} durationInFrames={s(T.s7 - T.s6)} name="Before/After">
          <WipeLine progress={wipe} />
          <BeforeAfterLabel wipeAt={T.wipe - T.s6} />
        </Sequence>
        <Sequence from={s(19.5)} durationInFrames={s(T.s7 - 19.5)} name="Brand word">
          <BrandWord />
        </Sequence>

        {/* ---------- 7. END CARD ---------- */}
        <Footage
          src={clip("scene-06")}
          from={T.s7}
          dur={T.end - T.s7}
          playbackRate={0.75}
          filter="blur(14px) brightness(0.6)"
        />
        <Sequence from={s(T.s7)} durationInFrames={s(T.end - T.s7)} name="End card">
          <EndCard base={T.s7} />
        </Sequence>

        <Captions words={words as Word[]} ranges={[[T.s3, 19.5]]} top={1330} />
      </AbsoluteFill>
      <ProgressBar />

      {/* ---------- AUDIO ---------- */}
      <Audio src={staticFile("reel-01/voice.mp3")} />
      <Audio
        src={sfx("music-bed")}
        volume={(f) =>
          interpolate(f / fps, [0, 0.4, 20.2, 20.8, T.end - 0.6, T.end], [0, 0.16, 0.16, 0.28, 0.28, 0], clamp)
        }
      />
      <Sequence from={0} name="sfx impact (open)"><Audio src={sfx("impact")} volume={0.55} /></Sequence>
      <Sequence from={s(0.3)} name="sfx tick"><Audio src={sfx("tick")} volume={0.35} /></Sequence>
      <Sequence from={s(3.4)} name="sfx impact (stamp)"><Audio src={sfx("impact")} volume={0.7} /></Sequence>
      <Sequence from={s(3.44)} name="sfx glitch"><Audio src={sfx("glitch")} volume={0.35} /></Sequence>
      <Sequence from={s(T.s2 - 0.15)} name="sfx whoosh 2"><Audio src={sfx("whoosh")} volume={0.5} /></Sequence>
      <Sequence from={s(4.75)} name="sfx pop why"><Audio src={sfx("pop")} volume={0.6} /></Sequence>
      <Sequence from={s(5.75)} name="sfx glitch price"><Audio src={sfx("glitch")} volume={0.3} /></Sequence>
      <Sequence from={s(6.6)} name="sfx glitch goods"><Audio src={sfx("glitch")} volume={0.3} /></Sequence>
      <Sequence from={s(T.s3 - 0.15)} name="sfx whoosh 3"><Audio src={sfx("whoosh")} volume={0.5} /></Sequence>
      <Sequence from={s(T.s4 - 0.15)} name="sfx whoosh 4"><Audio src={sfx("whoosh")} volume={0.5} /></Sequence>
      <Sequence from={s(12.65)} name="sfx pop cheap"><Audio src={sfx("pop")} volume={0.5} /></Sequence>
      <Sequence from={s(T.s5 - 0.15)} name="sfx whoosh 5"><Audio src={sfx("whoosh")} volume={0.5} /></Sequence>
      <Sequence from={s(T.s6 - 0.15)} name="sfx whoosh 6"><Audio src={sfx("whoosh")} volume={0.5} /></Sequence>
      <Sequence from={s(T.wipe - 0.1)} name="sfx whoosh wipe"><Audio src={sfx("whoosh")} volume={0.6} /></Sequence>
      <Sequence from={s(19.5)} name="sfx cha-ching"><Audio src={sfx("cashing")} volume={0.55} /></Sequence>
      <Sequence from={s(T.s7 - 0.1)} name="sfx impact end"><Audio src={sfx("impact")} volume={0.45} /></Sequence>
      <Sequence from={s(24.15)} name="sfx pop follow"><Audio src={sfx("pop")} volume={0.6} /></Sequence>
    </AbsoluteFill>
  );
};
