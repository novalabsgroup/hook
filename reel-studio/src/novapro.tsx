// «Nova Pro» — the ONE fixed style for every reel from 7/11 (Salah: «ستايل احترافي وثابت»).
// Rules: full-bleed photoreal shots / an AI hook clip, one colour grade (ink shadows, warm gold highlights,
// a touch of maroon), Amin type in white with gold for the key word, NO boxes, tags, pills, olive lines or
// sprigs on screen. Captions = clean white words, spoken word gold, on a soft dark scrim — never a box.
// Transitions = gold light sweep + whoosh, always the same. All times are ABSOLUTE seconds.
import React from "react";
import { AbsoluteFill, Img, interpolate } from "remotion";
import { Video } from "@remotion/media";
import { staticFile } from "remotion";
import { B, clamp } from "./brand";
import { FONTS, type NovaFont } from "./novafonts";

/** The display font every Nova Pro component uses: Alexandria Black (Salah picked it 7/11 over Amin and 7 others). */
export const FontCtx = React.createContext<NovaFont>(FONTS.alexandria);
const useFont = () => React.useContext(FontCtx);
import { Word, useAbs, useT } from "./kit";

/** The colour grade every shot sits under: deep ink shadows top and bottom, warm centre, maroon edge. */
export const Grade: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, transparent 40%, rgba(70,14,16,0.35) 85%, rgba(16,20,28,0.75) 100%)" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(16,20,28,0.7) 0%, rgba(16,20,28,0) 26%, rgba(16,20,28,0) 66%, rgba(16,20,28,0.85) 100%)" }} />
  </AbsoluteFill>
);

/** Full-bleed video shot (AI hook) with a slow push and a soft fade in/out.
 * NOTE: @remotion/media <Video> letterboxes (objectFit is ignored) — pass a zoom that covers 1080×1920
 * for the clip's aspect (Kling 9:16 comes out 1180×1756 → ×1.2). */
export const VideoShot: React.FC<{ src: string; at: number; until: number; zoom?: [number, number]; startFrom?: number }> = ({ src, at, until, zoom = [1.0, 1.06], startFrom = 0 }) => {
  const { t } = useAbs();
  if (t < at - 0.05 || t > until + 0.05) return null;
  const p = interpolate(t, [at, until], [0, 1], clamp);
  const o = interpolate(t, [until - 0.25, until], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ opacity: o, overflow: "hidden" }}>
      <Video src={staticFile(src)} trimBefore={startFrom} muted style={{ width: "100%", height: "100%", objectFit: "cover", scale: String(interpolate(p, [0, 1], zoom)) }} />
    </AbsoluteFill>
  );
};

/** Text shadow for every headline: a tight dark edge + a wide soft glow, so gold stays readable on busy, warm shots. */
// soft, never a dark block behind the words (a wide heavy blur read as a box — Salah 7/11)
export const SHADOW = "0 0 2px rgba(0,0,0,0.6), 0 3px 10px rgba(0,0,0,0.55), 0 8px 26px rgba(0,0,0,0.35)";

/** Headline: Amin, white, rises out of a mask; `gold` words are coloured, optional crimson strike. */
export const Title: React.FC<{ text: string; at: number; top: number; size?: number; out?: number; gold?: boolean; strike?: number; dim?: boolean }> = ({
  text, at, top, size = 128, out, gold, strike, dim,
}) => {
  const { t } = useAbs();
  const F = useFont();
  if (t < at || (out !== undefined && t > out + 0.35)) return null;
  const p = interpolate(t, [at, at + 0.5], [0, 1], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 4) });
  const o = out ? interpolate(t, [out, out + 0.3], [1, 0], clamp) : 1;
  const st = strike !== undefined ? interpolate(t, [strike, strike + 0.3], [0, 1], clamp) : 0;
  return (
    <div style={{ position: "absolute", top: top - size * 0.1, left: 70, right: 70, display: "flex", justifyContent: "center", opacity: o }}>
      {/* mask with room for Alexandria's deep descenders (ي dots) and top marks (shadda, hamza) */}
      <div style={{ overflow: "hidden", position: "relative", paddingTop: size * 0.1, paddingBottom: size * 0.36 }}>
        <div style={{
          fontFamily: F.family, fontWeight: F.weight, fontSize: size * F.scale, lineHeight: 1.15, whiteSpace: "nowrap", direction: "rtl",
          color: gold ? B.gold : dim ? "rgba(255,255,255,0.6)" : B.white,
          translate: `0px ${(1 - p) * size}px`, letterSpacing: 0.5,
          textShadow: SHADOW,
        }}>{text}</div>
        {strike !== undefined ? <div style={{ position: "absolute", top: size * 0.6, right: 0, width: `${st * 100}%`, height: Math.max(6, size * 0.06), background: B.crimson, borderRadius: 4, boxShadow: "0 0 18px rgba(102,11,21,0.7)" }} /> : null}
      </div>
    </div>
  );
};

/** Chapter marker: small gold number + hairline, nothing boxed. */
export const Chapter: React.FC<{ n: string; title: string; at: number; top?: number }> = ({ n, title, at, top = 270 }) => {
  const { t } = useAbs();
  const F = useFont();
  if (t < at) return null;
  const p = interpolate(t, [at, at + 0.6], [0, 1], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 3) });
  return (
    <div style={{ position: "absolute", top, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 12, opacity: p }}>
      <div style={{ fontFamily: F.family, fontWeight: F.weight, fontSize: 54 * F.scale, color: B.gold, letterSpacing: 8, direction: "ltr" }}>{n}</div>
      <div style={{ height: 2, width: 160 * p, background: `linear-gradient(90deg, transparent, ${B.gold}, transparent)` }} />
      <div style={{ fontFamily: F.family, fontWeight: F.weight, fontSize: 112 * F.scale, color: B.white, direction: "rtl", translate: `0px ${(1 - p) * 30}px`, textShadow: SHADOW }}>{title}</div>
    </div>
  );
};

const PUNCT = /[.,،؛:!?؟…"«»]/g;
/** Captions: max 3 words a page, white Amin, the spoken word gold, on a soft scrim (no box). */
export const Captions: React.FC<{ words: Word[]; until: number; top?: number; hide?: [number, number][] }> = ({ words, until, top = 1500, hide = [] }) => {
  const { t } = useT();
  const F = useFont();
  if (hide.some(([a, b]) => t >= a && t < b)) return null;
  if (t >= until) return null;
  const pages: Word[][] = [];
  let cur: Word[] = [];
  words.forEach((w, i) => {
    cur.push(w);
    const next = words[i + 1];
    if (cur.length >= 3 || !next || next.start - w.end > 0.25 || /[.؟?!،]$/.test(w.text)) { pages.push(cur); cur = []; }
  });
  const page = pages.find((p, i) => t >= p[0].start - 0.05 && t < (pages[i + 1] ? pages[i + 1][0].start - 0.05 : p[p.length - 1].end + 0.4));
  if (!page) return null;
  return (
    <div style={{ position: "absolute", top, left: 80, right: 80, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "4px 20px", direction: "rtl", fontFamily: F.family, fontWeight: F.weight, fontSize: 66 * F.scale, lineHeight: 1.3 }}>
      {page.map((w, i) => {
        const on = t >= w.start - 0.03;
        const active = on && t < w.end + 0.08;
        return (
          <span key={i} style={{ color: active ? B.gold : on ? B.white : "rgba(255,255,255,0.4)", textShadow: "0 0 3px rgba(0,0,0,0.85), 0 3px 14px rgba(0,0,0,0.95)" }}>
            {w.text.replace(PUNCT, "")}
          </span>
        );
      })}
    </div>
  );
};

/** Thin progress line: maroon → gold. */
export const Progress: React.FC<{ end: number }> = ({ end }) => {
  const { t } = useT();
  return <div style={{ position: "absolute", bottom: 0, left: 0, height: 5, width: `${Math.min(1, t / end) * 100}%`, background: `linear-gradient(90deg, ${B.maroon}, ${B.gold})` }} />;
};

/** «NOVA LABS» wordmark, top centre, quiet. */
export const Wordmark: React.FC = () => {
  const F = useFont();
  return <div style={{ position: "absolute", top: 110, left: 0, right: 0, textAlign: "center", fontFamily: F.family, fontWeight: F.weight, fontSize: 28 * F.scale, letterSpacing: 16, color: "rgba(255,255,255,0.5)", direction: "ltr" }}>NOVA LABS</div>;
};

/** Full-bleed photoreal still from public/elements/<folder> with a slow camera move and a soft blur-in. */
export const Still: React.FC<{ folder: string; src: string; at: number; until: number; zoom?: [number, number]; pan?: [number, number]; panY?: [number, number]; dim?: number; filter?: string; origin?: string }> = ({
  folder, src, at, until, zoom = [1.05, 1.15], pan = [0, 0], panY = [0, 0], dim = 0.15, filter = "", origin = "50% 50%",
}) => {
  const { t } = useAbs();
  if (t < at - 0.05 || t > until + 0.4) return null;
  const p = interpolate(t, [at, until], [0, 1], clamp);
  const inn = interpolate(t, [at, at + 0.4], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ opacity: inn, overflow: "hidden" }}>
      <Img src={staticFile(`elements/${folder}/${src}.png`)} style={{
        position: "absolute", width: "100%", height: "100%", objectFit: "cover", transformOrigin: origin,
        scale: String(interpolate(p, [0, 1], zoom)), translate: `${interpolate(p, [0, 1], pan)}px ${interpolate(p, [0, 1], panY)}px`,
        filter: `${filter} blur(${(1 - inn) * 8}px)`,
      }} />
      <AbsoluteFill style={{ background: `rgba(16,20,28,${dim})` }} />
    </AbsoluteFill>
  );
};

/** End card used by every reel: «تابعني» + gold hairline, two lines of text, handle. */
export const EndCard: React.FC<{ at: number; line1: string; line1At: number; line2: string; line2At: number; line2Size?: number }> = ({ at, line1, line1At, line2, line2At, line2Size = 150 }) => {
  const { t } = useAbs();
  const F = useFont();
  const inn = interpolate(t, [at, at + 0.36], [0, 1], clamp);
  const line = interpolate(t, [at + 0.16, at + 0.86], [0, 1], clamp);
  return (
    <>
      <div style={{ position: "absolute", top: 520, width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: 14, opacity: inn }}>
        <div style={{ fontFamily: F.family, fontWeight: F.weight, fontSize: 150 * F.scale, color: B.white, textShadow: SHADOW }}>تابعني</div>
        <div style={{ height: 3, width: 300 * line, background: `linear-gradient(90deg, transparent, ${B.gold}, transparent)` }} />
      </div>
      <Title text={line1} at={line1At} top={820} size={92} />
      <Title text={line2} at={line2At} top={960} size={line2Size} gold />
      <div style={{ position: "absolute", top: 1420, width: "100%", textAlign: "center", fontFamily: F.family, fontWeight: F.weight, fontSize: 50 * F.scale, color: "rgba(255,255,255,0.8)", opacity: inn, direction: "ltr", letterSpacing: 2 }}>@salahhammal1</div>
    </>
  );
};
