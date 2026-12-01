// «شخصية نوفا» — the recurring mascot host (22/11). 10 poses on one 1024×1536 canvas at the same scale, so a pose
// swap happens in place: public/elements/host/m*.png (m1–m7 from the decoy reel, m8–m9 from the debate reel).
import React from "react";
import { Img, interpolate, staticFile } from "remotion";
import { clamp } from "./brand";
import { Word, useAbs } from "./kit";
import { easeOut, useSpr } from "./motion";

export type Pose = "m1-hello" | "m1b-hello" | "m2-point-up" | "m3-shocked" | "m4-present" | "m5-think" | "m6-secret" | "m7-point-down" | "m8-facepalm" | "m9-calm" | "m10-phone" | "m11-stop" | "m12-three";
const lin = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], clamp);

/** Mascot: springs in from below (or above) at `inAt`, swaps poses with a squash, breathes, bobs while a word of
 * `words` is being spoken, slides out at `outAt`. (x, top) = canvas centre-top; w = canvas width (h = 1.5 w). */
export const Host: React.FC<{ poses: [number, Pose][]; x: number; top: number; w: number; inAt: number; outAt?: number; from?: "down" | "up"; words?: Word[]; flip?: boolean }> = ({ poses, x, top, w, inAt, outAt, from = "down", words = [], flip = false }) => {
  const { t } = useAbs();
  const p = useSpr(inAt, 11, 0.6, 170);
  if (t < inAt) return null;
  const out = outAt !== undefined ? easeOut(lin(t, outAt, outAt + 0.35)) : 0;
  if (out >= 1) return null;
  const h = w * 1.5;
  let cur = poses[0];
  for (const ps of poses) if (t >= ps[0]) cur = ps;
  const sw = lin(t, cur[0], cur[0] + 0.2);
  const squash = cur === poses[0] ? 0 : Math.sin(sw * Math.PI) * 0.045;
  const talking = words.some((wd) => t >= wd.start - 0.04 && t <= wd.end + 0.04);
  const bob = talking ? Math.sin(t * 15) * 3 : 0;
  const breathe = 1 + Math.sin(t * 2.4) * 0.006;
  const dir = from === "down" ? 1 : -1;
  const dy = (1 - p) * 700 * dir + out * 900 * dir;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: top + dy + bob, width: w, height: h, transformOrigin: "50% 100%", scale: `${(1 + squash) * (flip ? -1 : 1)} ${breathe - squash}` }}>
      <div style={{ position: "absolute", left: w * 0.12, top: h * 0.55, width: w * 0.76, height: h * 0.5, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(216,165,40,0.28), transparent 70%)", filter: "blur(30px)" }} />
      <Img src={staticFile(`elements/host/${cur[1]}.png`)} style={{ position: "absolute", inset: 0, width: w, height: h, filter: "drop-shadow(0 30px 40px rgba(0,0,0,0.6))" }} />
    </div>
  );
};
