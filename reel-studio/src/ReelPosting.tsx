// Reel «عشر ريلات باليوم… ولا رسالة» (1/12, Salah's idea) — a comedy dialogue: the guy who posts 10 reels a day
// bets Nova (1 reel a day, with a goal) on «who brings more customers». The punchline is held to the last scene.
// Characters: Nova (host, «Nova - Salah 2» clone) and «أبو الريلز» (generated guy, ElevenLabs «Mussab», no processing).
// Every on-camera line = Kling 3.0 Pro clip piece + Sync Lipsync 3 on OUR line (public/reel-posting/pieces/Lxx-sync.mp4,
// placed at line.at − 0.05). Lines spoken off camera play over a shot where the speaker is not visible or silent.
// Voice = public/reel-posting/voice.wav (= audio/reel-posting/v2/dialog.wav, built by tools/dialog_mix.py).
import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio, Video } from "@remotion/media";
import { B, clamp } from "./brand";
import { Word, useT } from "./kit";
import { FilmLook, Flash, LightSweep } from "./cine";
import { EndCard, Grade, Progress, SHADOW, Wordmark } from "./novapro";
import { FONTS } from "./novafonts";
import { CheckBadge, Hit, Icon, Pulse, Punch, Shake, Sparks } from "./motion";
import words from "./reelposting-words.json";

const F = FONTS.alexandria;
const W = words as Word[];
const END = 62.5;
export const REELPOSTING_SECONDS = END;
const lin = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], clamp);
const ease = (x: number) => 1 - Math.pow(1 - x, 3);
const pop = (t: number, at: number, d = 0.3) => (t < at ? 0 : Math.min(1, 1.12 * ease(lin(t, at, at + d))) - 0.12 * lin(t, at + d * 0.7, at + d * 1.2));
const RED = "#E0263A";
const GUY_Y = "#F6C945";

// who speaks when (from audio/reel-posting/v2/dialog.json): G = the guy, N = Nova
const LINES: ["G" | "N", number, number][] = [["G", 0.1, 3.93], ["N", 4.15, 5.75], ["G", 5.95, 7.55], ["G", 7.7, 10.5], ["N", 10.75, 14.13], ["G", 15.0, 18.44], ["G", 18.75, 21.59], ["N", 21.85, 25.7], ["G", 25.95, 29.34], ["G", 31.4, 33.53], ["N", 33.8, 35.27], ["G", 36.4, 39.96], ["G", 40.6, 43.82], ["N", 44.2, 47.32], ["N", 47.55, 50.41], ["N", 50.8, 53.3], ["G", 53.6, 55.85], ["N", 56.1, 60.42]];
const who = (t: number) => (LINES.find(([, a, b]) => t >= a - 0.15 && t <= b + 0.15) ?? ["N"])[0];

const HITS: Hit[] = [[0.12, 16], [7.7, 12], [19.66, 26], [31.46, 18], [33.75, 30], [40.1, 18], [52.26, 26], [53.6, 10]];

/** One video segment on the absolute timeline. `from` = seconds into the source, `rate` = playback speed. */
const Seg: React.FC<{ src: string; at: number; until: number; from?: number; rate?: number; zoom?: [number, number]; origin?: string; filter?: string }> = ({ src, at, until, from = 0, rate = 1, zoom = [1.03, 1.03], origin = "50% 50%", filter = "" }) => {
  const { fps } = useVideoConfig();
  const a = Math.round(at * fps), d = Math.max(1, Math.round((until - at) * fps));
  return (
    <Sequence from={a} durationInFrames={d} layout="none">
      <SegInner src={src} d={d} from={from} rate={rate} zoom={zoom} origin={origin} filter={filter} />
    </Sequence>
  );
};
const SegInner: React.FC<{ src: string; d: number; from: number; rate: number; zoom: [number, number]; origin: string; filter: string }> = ({ src, d, from, rate, zoom, origin, filter }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const z = interpolate(f, [0, d], zoom, clamp);
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: B.ink }}>
      <Video src={staticFile(src)} trimBefore={Math.round(from * fps)} playbackRate={rate} muted
        style={{ width: "100%", height: "100%", scale: String(z), transformOrigin: origin, filter }} />
    </AbsoluteFill>
  );
};
const piece = (n: string) => `reel-posting/pieces/${n}-sync.mp4`;
const L10_END = 31.35 + 2.3; // length of the L10 lip-sync piece
const clip = (n: string) => `reel-posting/${n}.mp4`;

// ---------------------------------------------------------------- overlays
const font = (size: number, color: string = B.white, extra: React.CSSProperties = {}): React.CSSProperties => ({ fontFamily: F.family, fontWeight: 900, fontSize: size, color, ...extra });

/** Two-voice captions: the guy's words yellow, Nova's white with the spoken word gold. */
const DuoCaptions: React.FC<{ until: number; top?: number }> = ({ until, top = 1590 }) => {
  const { t } = useT();
  if (t >= until) return null;
  const pages: Word[][] = [];
  let cur: Word[] = [];
  W.forEach((w, i) => {
    cur.push(w);
    const next = W[i + 1];
    if (cur.length >= 3 || !next || next.start - w.end > 0.3 || /[.؟?!،…:]$/.test(w.text) || who(next.start) !== who(w.start)) { pages.push(cur); cur = []; }
  });
  const page = pages.find((p, i) => t >= p[0].start - 0.05 && t < (pages[i + 1] ? Math.min(pages[i + 1][0].start - 0.05, p[p.length - 1].end + 0.6) : p[p.length - 1].end + 0.5));
  if (!page) return null;
  const guy = who(page[0].start) === "G";
  return (
    <div style={{ position: "absolute", top, left: 70, right: 70, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "4px 20px", direction: "rtl", ...font(66 * F.scale), lineHeight: 1.3 }}>
      {page.map((w, i) => {
        const on = t >= w.start - 0.03;
        const active = on && t < w.end + 0.08;
        const color = guy ? (active ? "#FFFFFF" : on ? GUY_Y : "rgba(246,201,69,0.45)") : (active ? B.gold : on ? B.white : "rgba(255,255,255,0.4)");
        return <span key={i} style={{ color, textShadow: "0 0 3px rgba(0,0,0,0.85), 0 3px 14px rgba(0,0,0,0.95)" }}>{w.text.replace(/[.،,:!؟?«»…]/g, "")}</span>;
      })}
    </div>
  );
};

/** Dark band behind the captions so they read on bright frames (never a box). */
const BottomScrim: React.FC = () => <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(16,20,28,0) 70%, rgba(16,20,28,0.72) 84%, rgba(16,20,28,0.85) 100%)", pointerEvents: "none" }} />;
const TopScrim: React.FC<{ o?: number }> = ({ o = 1 }) => <AbsoluteFill style={{ opacity: o, background: "linear-gradient(180deg, rgba(16,20,28,0.82) 0%, rgba(16,20,28,0.4) 16%, rgba(16,20,28,0) 26%)", pointerEvents: "none" }} />;

/** Hook: who wins the bet? (words not spoken → no repeat of the captions). */
const Hook: React.FC = () => {
  const { t } = useT();
  if (t > 4.05) return null;
  return (
    <>
      <TopScrim />
      <Punch text="10 ريلات ضد ريل واحد" at={0.0} top={200} size={88} />
      <Punch text="مين رح يربح؟" at={0.55} top={320} size={128} gold />
    </>
  );
};

/** Little name tags so the viewer knows who is who (first appearance of each). */
const NameTag: React.FC<{ at: number; until: number; x: number; y: number; name: string; gold?: boolean }> = ({ at, until, x, y, name, gold }) => {
  const { t } = useT();
  if (t < at || t > until) return null;
  const p = pop(t, at, 0.35), o = 1 - lin(t, until - 0.25, until);
  return (
    <div style={{ position: "absolute", left: x, top: y, translate: "-50% 0", scale: String(p), opacity: o, display: "flex", alignItems: "center", gap: 14, padding: "10px 26px", borderRadius: 40, background: "rgba(16,20,28,0.72)", border: `2px solid ${gold ? B.gold : GUY_Y}`, boxShadow: "0 10px 30px rgba(0,0,0,0.45)" }}>
      <div style={{ width: 14, height: 14, borderRadius: 7, background: gold ? B.gold : GUY_Y }} />
      <div style={font(40, B.white)}>{name}</div>
    </div>
  );
};

/** Bet scoreboard at the top: reels → views → messages. */
const Score: React.FC = () => {
  const { t } = useT();
  const show = (t >= 10.75 && t < 14.2) || (t >= 31.4 && t < 33.75) || (t >= 37.3 && t < 43.9);
  if (!show) return null;
  const phase = t < 14.2 ? 0 : t < 33.75 ? 1 : 2;
  const start = phase === 0 ? 10.75 : phase === 1 ? 31.4 : 37.3;
  const p = pop(t, start, 0.35);
  const views = Math.round(2000 * ease(lin(t, 31.45, 32.3)));
  const msgN = phase === 2 ? Math.min(99, Math.floor(Math.max(0, t - 40.1) * 9)) : 0;
  const cells: [string, string, string][] = phase === 0
    ? [["أبو الريلز", "10", "ريل"], ["نوفا", "1", "ريل"]]
    : phase === 1 ? [["أبو الريلز", views.toLocaleString("en-US"), "مشاهدة"], ["نوفا", "?", ""]]
      : [["أبو الريلز", "0", "رسالة"], ["نوفا", t < 40.1 ? "…" : `+${msgN}`, t < 40.1 ? "" : "رسالة"]];
  return (
    <div style={{ position: "absolute", top: 150, left: 0, right: 0, display: "flex", justifyContent: "center", scale: String(p), opacity: Math.min(1, p * 2) }}>
      <div style={{ display: "flex", direction: "rtl", borderRadius: 26, overflow: "hidden", border: `2px solid rgba(216,165,40,0.7)`, background: "rgba(16,20,28,0.78)", boxShadow: "0 16px 40px rgba(0,0,0,0.5)" }}>
        {cells.map(([name, n, unit], i) => (
          <div key={i} style={{ width: 330, padding: "14px 10px 12px", textAlign: "center", borderLeft: i === 0 ? "2px solid rgba(216,165,40,0.4)" : "none" }}>
            <div style={font(30, i === 0 ? GUY_Y : B.gold)}>{name}</div>
            <div style={{ display: "flex", justifyContent: "center", alignItems: "baseline", gap: 10, direction: "rtl" }}>
              <span style={{ ...font(64, phase === 2 && i === 0 ? RED : B.white), direction: "ltr" }}>{n}</span>
              <span style={font(30, "rgba(255,255,255,0.75)")}>{unit}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/** Full-screen day card. */
const DayCard: React.FC<{ at: number; until: number; text: string; sub: string; night?: boolean }> = ({ at, until, text, sub }) => {
  const { t } = useT();
  if (t < at || t > until) return null;
  const p = ease(lin(t, at, at + 0.3)), o = 1 - lin(t, until - 0.2, until);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 45%, #3a1517 0%, ${B.ink} 75%)`, opacity: o, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 18 }}>
      <div style={{ ...font(46, B.gold), letterSpacing: 6, opacity: p }}>{sub}</div>
      <div style={{ ...font(150), scale: String(0.8 + 0.2 * p), opacity: p, textShadow: SHADOW }}>{text}</div>
      <div style={{ height: 4, width: 320 * p, background: `linear-gradient(90deg, transparent, ${B.gold}, transparent)` }} />
    </AbsoluteFill>
  );
};

/** POV through the guy's phone: REC frame, timer and the reel counter. */
const REC_SHOTS: [number, number, string][] = [[15.0, 15.98, "elements/posting/pov-coffee.png"], [15.98, 16.88, "elements/posting/pov-cat.png"]];
const Pov: React.FC = () => {
  const { t } = useT();
  if (t < 15.0 || t >= 18.6) return null;
  const rec = REC_SHOTS.find(([a, b]) => t >= a && t < b);
  const nested = t >= 16.88;
  const n = t < 15.98 ? 1 : t < 16.88 ? 2 : 3;
  const depth = nested ? Math.min(5, 1 + Math.floor((t - 16.88) * 3.2)) : 0;
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {rec ? <Img src={staticFile(rec[2])} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", scale: String(rec[2].includes("cat") ? 1.55 : 1.08 + (t - rec[0]) * 0.08), transformOrigin: rec[2].includes("cat") ? "62% 33%" : "50% 55%" }} /> : null}
      {nested ? (
        <AbsoluteFill style={{ background: "#0b0d12" }}>
          {Array.from({ length: depth }).map((_, i) => {
            const s = Math.pow(0.78, i);
            return (
              <div key={i} style={{ position: "absolute", left: 540 - 470 * s, top: 960 - 840 * s, width: 940 * s, height: 1680 * s, borderRadius: 60 * s, border: `${Math.max(3, 10 * s)}px solid ${i % 2 ? "#222833" : "#3a4150"}`, background: i === depth - 1 ? `url(${staticFile("elements/posting/f2-film.png")}) center/cover` : "transparent", boxShadow: "0 0 0 2px rgba(255,255,255,0.08)" }}>
                <div style={{ position: "absolute", top: 26 * s, left: 30 * s, display: "flex", alignItems: "center", gap: 10 * s }}>
                  <div style={{ width: 22 * s, height: 22 * s, borderRadius: 11 * s, background: RED, opacity: Math.floor(t * 3) % 2 ? 1 : 0.35 }} />
                  <div style={{ ...font(30 * s, B.white), direction: "ltr" }}>REC</div>
                </div>
              </div>
            );
          })}
        </AbsoluteFill>
      ) : null}
      {/* phone camera UI */}
      <AbsoluteFill style={{ border: "6px solid rgba(255,255,255,0.0)" }}>
        {[[60, 260], [1020, 260], [60, 1500], [1020, 1500]].map(([x, y], i) => (
          <div key={i} style={{ position: "absolute", left: x - (i % 2 ? 70 : 0), top: y - (i > 1 ? 70 : 0), width: 70, height: 70, borderTop: i < 2 ? "6px solid #fff" : "none", borderBottom: i > 1 ? "6px solid #fff" : "none", borderLeft: i % 2 === 0 ? "6px solid #fff" : "none", borderRight: i % 2 ? "6px solid #fff" : "none", opacity: 0.85 }} />
        ))}
        <div style={{ position: "absolute", top: 180, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "8px 22px", borderRadius: 30, background: "rgba(0,0,0,0.45)" }}>
            <div style={{ width: 22, height: 22, borderRadius: 11, background: RED, opacity: Math.floor(t * 3) % 2 ? 1 : 0.4 }} />
            <div style={{ ...font(36), direction: "ltr" }}>{`00:0${Math.floor((t - 15) % 10)}`}</div>
          </div>
        </div>
      </AbsoluteFill>
      <ReelBadge n={n} at={n === 1 ? 15.0 : n === 2 ? 15.98 : 16.88} />
    </AbsoluteFill>
  );
};
const ReelBadge: React.FC<{ n: number; at: number }> = ({ n, at }) => {
  const { t } = useT();
  const p = pop(t, at, 0.3);
  return (
    <div style={{ position: "absolute", top: 300, right: 70, scale: String(p), display: "flex", alignItems: "center", gap: 12, padding: "12px 24px", borderRadius: 22, background: GUY_Y, boxShadow: "0 10px 30px rgba(0,0,0,0.45)", rotate: "4deg" }}>
      <div style={font(40, B.ink)}>ريل</div>
      <div style={{ ...font(56, B.ink), direction: "ltr" }}>#{n}</div>
    </div>
  );
};

/** 10 reels popping into a grid with «نُشر» stamps, counter slams 10 on «عشرة!». */
const THUMBS = ["elements/posting/pov-coffee.png", "elements/posting/pov-cat.png", "elements/posting/f2-film.png", "elements/posting/f1-hook.png", "elements/posting/f3a-cheer.png", "elements/posting/pov-coffee.png", "elements/posting/f2-film.png", "elements/posting/pov-cat.png", "elements/posting/f1-hook.png", "elements/posting/f3a-cheer.png"];
const Grid: React.FC = () => {
  const { t } = useT();
  if (t < 18.6 || t >= 20.3) return null;
  const times = [18.62, 18.72, 18.8, 18.98, 19.12, 19.24, 19.36, 19.46, 19.56, 19.66];
  const big = pop(t, 19.66, 0.3);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 40%, #2a2030 0%, ${B.ink} 80%)` }}>
      <div style={{ position: "absolute", top: 380, left: 90, width: 900, display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 18 }}>
        {THUMBS.map((src, i) => {
          const p = pop(t, times[i], 0.25);
          return (
            <div key={i} style={{ position: "relative", height: 300, borderRadius: 18, overflow: "hidden", scale: String(p), opacity: Math.min(1, p * 2), boxShadow: "0 10px 24px rgba(0,0,0,0.5)" }}>
              <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <div style={{ position: "absolute", bottom: 10, left: 0, right: 0, textAlign: "center" }}>
                <span style={{ ...font(24, B.ink), background: GUY_Y, padding: "2px 10px", borderRadius: 8 }}>نُشر ✓</span>
              </div>
            </div>
          );
        })}
      </div>
      {t >= 19.66 ? <div style={{ position: "absolute", top: 1100, left: 0, right: 0, textAlign: "center", ...font(300, GUY_Y), direction: "ltr", scale: String(big), textShadow: SHADOW }}>10/10</div> : null}
    </AbsoluteFill>
  );
};

/** Time-lapse overlay: clock 09:00 → 23:00 and «one reel published». */
const Clock: React.FC = () => {
  const { t } = useT();
  if (t < 29.35 || t >= 31.35) return null;
  const h = Math.round(9 + 14 * lin(t, 29.4, 31.0));
  const p = pop(t, 30.95, 0.3);
  return (
    <>
      <TopScrim />
      <div style={{ position: "absolute", top: 240, left: 0, right: 0, textAlign: "center", ...font(120), direction: "ltr", textShadow: SHADOW }}>{`${String(h).padStart(2, "0")}:00`}</div>
      {t >= 30.95 ? (
        <div style={{ position: "absolute", top: 400, left: 0, right: 0, display: "flex", justifyContent: "center", scale: String(p) }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 28px", borderRadius: 30, background: B.gold }}>
            <Icon name="check" size={44} color={B.ink} stroke={3} />
            <div style={font(44, B.ink)}>نُشر ريل واحد</div>
          </div>
        </div>
      ) : null}
    </>
  );
};

/** «Messages: 0» inbox card for the sad guy. */
const Inbox: React.FC = () => {
  const { t } = useT();
  if (t < 37.35 || t >= 40.1) return null;
  const p = pop(t, 37.4, 0.35);
  return (
    <div style={{ position: "absolute", top: 380, left: 540, translate: "-50% 0", width: 620, scale: String(p), borderRadius: 30, overflow: "hidden", background: "rgba(255,255,255,0.96)", boxShadow: "0 24px 60px rgba(0,0,0,0.5)" }}>
      <div style={{ padding: "18px 28px", background: "#f0f2f5", direction: "rtl", ...font(40, B.ink) }}>الرسائل</div>
      <div style={{ padding: "36px 28px 40px", textAlign: "center" }}>
        <div style={{ ...font(150, RED), lineHeight: 1 }}>0</div>
        <div style={{ ...font(34, "#6b7280"), marginTop: 10 }}>ما في رسائل جديدة</div>
      </div>
    </div>
  );
};

/** Messages flying out of Nova's phone (dramatised). */
const BUBBLES: [number, number, number, string][] = [[40.12, 600, 1040, "بدي أطلب"], [40.3, 520, 1130, "كم السعر؟"], [40.5, 640, 1220, "في توصيل؟"], [40.75, 560, 1310, "بدي احجز"], [41.0, 660, 1400, "لسا متوفر؟"]];
const Bubbles: React.FC = () => {
  const { t } = useT();
  if (t < 40.1 || t >= 43.9) return null;
  const o = 1 - lin(t, 43.6, 43.9);
  return (
    <AbsoluteFill style={{ opacity: o, pointerEvents: "none" }}>
      {BUBBLES.map(([at, x, y, txt], i) => {
        const p = pop(t, at, 0.3);
        if (p <= 0) return null;
        const drift = Math.min(30, (t - at) * 10);
        return (
          <div key={i} style={{ position: "absolute", left: x, top: y - drift, scale: String(p), display: "flex", alignItems: "center", gap: 12, padding: "14px 22px", borderRadius: 28, background: "rgba(255,255,255,0.97)", boxShadow: "0 14px 32px rgba(0,0,0,0.4)", direction: "rtl" }}>
            <div style={{ width: 46, height: 46, borderRadius: 23, background: `linear-gradient(140deg, ${B.mauve}, ${B.gray})` }} />
            <div style={font(36, B.ink)}>{txt}</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", top: 1480, left: 0, right: 0, textAlign: "center", ...font(28, "rgba(255,255,255,0.75)") }}>مشهد تمثيلي</div>
    </AbsoluteFill>
  );
};

/** Freeze-frame on Nova's «استنى… لبكرا». */
const FreezeCheer: React.FC = () => {
  const { t } = useT();
  if (t < 33.7 || t >= 35.3) return null;
  const k = lin(t, 33.7, 33.9);
  return (
    <AbsoluteFill>
      <Img src={staticFile("reel-posting/freeze-cheer.png")} style={{ width: "100%", height: "100%", objectFit: "cover", scale: String(1.03 + 0.06 * lin(t, 33.7, 35.3)), filter: `grayscale(${0.85 * k}) contrast(${1 + 0.1 * k})` }} />
      <div style={{ position: "absolute", top: 260, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 22, opacity: k }}>
        <div style={{ width: 34, height: 110, borderRadius: 8, background: B.white, boxShadow: SHADOW }} />
        <div style={{ width: 34, height: 110, borderRadius: 8, background: B.white, boxShadow: SHADOW }} />
      </div>
    </AbsoluteFill>
  );
};

/** Reveal icons: views vs customers (pictures only, the words are in the captions). */
const RevealIcons: React.FC = () => {
  const { t } = useT();
  if (t < 44.2 || t >= 50.7) return null;
  const a = pop(t, 45.92, 0.3), b = pop(t, 49.24, 0.3);
  return (
    <>
      <TopScrim />
      <div style={{ position: "absolute", top: 230, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 120 }}>
        <div style={{ scale: String(a), opacity: t > 47.4 ? 0.35 : 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
          <div style={{ width: 150, height: 150, borderRadius: 75, background: "rgba(16,20,28,0.75)", border: "3px solid rgba(255,255,255,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name="heart" size={80} color={B.white} stroke={2} /></div>
        </div>
        {t >= 49.24 ? (
          <div style={{ scale: String(b), display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
            <div style={{ width: 170, height: 170, borderRadius: 85, background: "rgba(16,20,28,0.8)", border: `4px solid ${B.gold}`, boxShadow: "0 0 50px rgba(216,165,40,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name="users" size={96} color={B.gold} stroke={2} /></div>
          </div>
        ) : null}
      </div>
      <Sparks at={49.24} x={540} y={320} n={18} dist={360} />
    </>
  );
};

/** CTA: comment «فكرة» typed, the planning sheet arrives. */
const KEY = "فكرة";
const SHEET = ["الهدف", "لمين الريل", "الفكرة", "شو بدّك يعمل"];
const Cta: React.FC = () => {
  const { t } = useT();
  if (t < 56.0 || t >= 60.7) return null;
  const n = Math.floor(lin(t, 56.82, 57.25) * KEY.length + 0.001);
  const bar = pop(t, 56.1, 0.35), sheet = pop(t, 57.9, 0.4);
  const o = 1 - lin(t, 60.4, 60.7);
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <Punch text="اكتب" at={56.1} top={300} size={100} />
      <Punch text={KEY} at={56.82} top={420} size={230} gold />
      <div style={{ position: "absolute", left: 120, top: 760 + (1 - bar) * 140, width: 840, height: 124, borderRadius: 62, background: "rgba(255,255,255,0.12)", border: "2px solid rgba(255,255,255,0.3)", opacity: Math.min(1, bar * 2), display: "flex", alignItems: "center", direction: "rtl", padding: "0 22px", gap: 24, boxSizing: "border-box" }}>
        <div style={{ width: 82, height: 82, borderRadius: 41, background: `linear-gradient(140deg, ${B.mauve}, ${B.gray})` }} />
        <div style={{ flex: 1, ...font(56, n ? B.white : "rgba(255,255,255,0.4)") }}>{n ? KEY.slice(0, n) : "أضف تعليق"}</div>
        <div style={{ width: 82, height: 82, borderRadius: 41, background: B.gold, display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name="send" size={46} color={B.ink} stroke={2.4} /></div>
      </div>
      {t >= 57.9 ? (
        <div style={{ position: "absolute", left: 540, top: 960, translate: "-50% 0", width: 700, scale: String(sheet), rotate: "-2deg", borderRadius: 24, background: "#fbf7ef", boxShadow: "0 30px 70px rgba(0,0,0,0.55)", padding: "30px 40px 34px", direction: "rtl" }}>
          <div style={{ ...font(46, B.maroon), borderBottom: `3px solid ${B.gold}`, paddingBottom: 12, marginBottom: 14 }}>خطة الريل</div>
          {SHEET.map((s, i) => (
            <div key={s} style={{ display: "flex", alignItems: "center", gap: 18, padding: "10px 0", opacity: lin(t, 58.2 + i * 0.28, 58.45 + i * 0.28) }}>
              <div style={{ width: 52, height: 52, borderRadius: 26, background: B.gold, ...font(30, B.ink), display: "flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</div>
              <div style={font(40, B.ink)}>{s}</div>
            </div>
          ))}
        </div>
      ) : null}
      <CheckBadge at={58.6} x={890} y={980} size={100} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- composition
export const ReelPosting: React.FC = () => {
  const { fps } = useT();
  const s = (sec: number) => Math.round(sec * fps);
  const sfx = (name: string) => staticFile(`sfx/${name}.mp3`);
  const S = (name: string, at: number, vol: number) => <Sequence key={`${name}${at}`} from={Math.max(0, s(at))} name={`sfx ${name} ${at}`}><Audio src={sfx(name)} volume={vol} /></Sequence>;
  return (
    <AbsoluteFill style={{ backgroundColor: B.ink }}>
      <Shake hits={HITS}>
        {/* 1 — the bet (shot / reverse shot, lip-synced) */}
        <Seg src={clip("k1-guy")} at={0} until={0.05} />
        <Seg src={piece("L01")} at={0.05} until={4.05} zoom={[1.03, 1.08]} />
        <Seg src={clip("k2-nova-talk")} at={4.05} until={4.1} from={6.8} />
        <Seg src={piece("L02")} at={4.1} until={5.9} zoom={[1.05, 1.08]} />
        <Seg src={piece("L03")} at={5.9} until={7.65} zoom={[1.08, 1.12]} origin="50% 35%" />
        <Seg src={piece("L04")} at={7.65} until={10.6} zoom={[1.03, 1.09]} />
        <Seg src={clip("k1-guy")} at={10.6} until={10.7} from={9.94} zoom={[1.09, 1.09]} />
        <Seg src={piece("L05")} at={10.7} until={14.24} zoom={[1.04, 1.1]} />
        {/* 2 — the guy's day (POV + grid, nobody's mouth on screen) */}
        <Seg src={clip("k3-nova-write")} at={20.3} until={21.8} from={1.4} zoom={[1.08, 1.12]} />
        {/* 3 — Nova's day */}
        <Seg src={piece("L08")} at={21.8} until={25.8} zoom={[1.03, 1.06]} />
        <Seg src={clip("k3-nova-write")} at={25.8} until={26.9} from={7.0} zoom={[1.06, 1.08]} />
        <Seg src={clip("k3-nova-write")} at={26.9} until={29.35} from={0.0} zoom={[1.25, 1.32]} origin="40% 45%" />
        <Seg src={clip("k4-timelapse")} at={29.35} until={30.69} from={0.0} rate={2.4} />
        <Seg src={clip("k4-timelapse")} at={30.69} until={31.35} from={4.2} rate={1.2} />
        {/* 4 — evening: the guy thinks he won */}
        <Seg src={piece("L10")} at={31.35} until={L10_END} zoom={[1.03, 1.08]} />
        <Seg src={clip("k5-guy-cheer")} at={L10_END} until={33.7} from={1.2 + (L10_END - 31.35)} zoom={[1.08, 1.08]} />
        {/* 5 — the next day */}
        <Seg src={clip("k6-guy-sad")} at={36.25} until={36.35} from={0.5} zoom={[1.03, 1.03]} />
        <Seg src={piece("L12")} at={36.35} until={40.1} zoom={[1.03, 1.1]} />
        <Seg src={clip("k7-twoshot")} at={40.1} until={40.55} from={0.0} zoom={[2.4, 2.6]} origin="51% 74%" />
        <Seg src={piece("L13")} at={40.55} until={43.95} zoom={[1.03, 1.07]} />
        <Seg src={clip("k7-twoshot")} at={43.95} until={44.15} from={4.4} zoom={[1.07, 1.07]} />
        {/* 6 — the reveal */}
        <Seg src={piece("L14")} at={44.15} until={47.44} zoom={[1.04, 1.08]} />
        <Seg src={clip("k2-nova-talk")} at={47.44} until={47.5} from={3.29} zoom={[1.08, 1.08]} />
        <Seg src={piece("L15")} at={47.5} until={50.54} zoom={[1.08, 1.13]} />
        <Seg src={clip("k2-nova-talk")} at={50.54} until={50.75} from={11.64} zoom={[1.1, 1.1]} origin="50% 38%" />
        <Seg src={piece("L16")} at={50.75} until={53.42} zoom={[1.1, 1.22]} origin="50% 38%" />
        <Seg src={clip("k2-nova-talk")} at={53.42} until={53.55} from={14.47} zoom={[1.22, 1.22]} origin="50% 38%" />
        <Seg src={piece("L17")} at={53.55} until={56.0} zoom={[1.03, 1.06]} />
        {/* 7 — CTA background */}
        <Seg src={clip("k2-nova-talk")} at={56.0} until={END} from={13.0} rate={0.5} zoom={[1.1, 1.18]} filter="blur(22px) brightness(0.38)" />

        <Pov />
        <Grid />
        <FreezeCheer />
      </Shake>

      <Grade />
      <BottomScrim />
      <Hook />
      <NameTag at={0.6} until={3.9} x={540} y={1430} name="أبو الريلز" />
      <NameTag at={4.25} until={5.85} x={540} y={1430} name="نوفا" gold />
      <Score />
      <Clock />
      <Inbox />
      <Bubbles />
      <RevealIcons />
      <Cta />
      <DayCard at={14.25} until={15.0} text="اليوم الأول" sub="الرهان بلّش" />
      <DayCard at={35.3} until={36.3} text="تاني يوم" sub="النتيجة" />
      {END - 1.9 > 0 ? <EndCardWrap /> : null}
      <DuoCaptions until={56.0} />
      {[14.25, 15.0, 20.3, 29.35, 31.35, 36.3, 43.98, 56.0].map((c) => <LightSweep key={c} at={c} dur={0.4} />)}
      <Flash at={19.66} />
      <Flash at={52.26} />
      <Pulse at={52.26} x={540} y={700} />
      <FilmLook />
      <Wordmark />
      <Progress end={END} />

      {/* ---------- audio ---------- */}
      <Audio src={staticFile("reel-posting/voice.wav")} volume={0.72} />
      <Audio src={sfx("music-bed")} volume={(f) => interpolate(f / fps, [0, 1, 33.7, 33.75, 35.3, 36.4, 56, 56.5, END - 0.8, END], [0.04, 0.05, 0.05, 0, 0, 0.05, 0.05, 0.08, 0.08, 0], clamp)} />
      {/* hook */}
      {S("pop", 0.0, 0.14)}{S("bass-hit", 0.55, 0.2)}{S("pop", 0.6, 0.14)}{S("pop", 4.25, 0.12)}
      {/* bet */}
      {S("stamp", 10.75, 0.22)}{S("whoosh", 14.05, 0.26)}{S("ding", 14.4, 0.18)}
      {/* POV montage */}
      {S("swipe", 15.0, 0.18)}{S("pop", 15.08, 0.14)}{S("swipe", 15.98, 0.18)}{S("pop", 16.0, 0.14)}{S("glitch", 16.88, 0.12)}
      {[18.62, 18.8, 18.98, 19.12, 19.24, 19.36, 19.46, 19.56].map((c) => S("tick", c, 0.11))}{S("bass-hit", 19.62, 0.22)}{S("whip", 20.22, 0.22)}
      {/* Nova's day + time-lapse */}
      {S("pen", 21.0, 0.16)}{S("timelapse", 29.3, 0.22)}{S("ding", 30.95, 0.24)}
      {/* evening + freeze */}
      {S("whoosh", 31.3, 0.2)}{S("slot", 31.45, 0.16)}
      {/* scratch is 1.8 s long: cut it to a short stab so «استنى… لبكرا» (33.8) stays clean */}
      <Sequence from={s(33.45)} durationInFrames={s(0.45)} name="sfx record-scratch"><Audio src={sfx("record-scratch")} volume={(f) => interpolate(f / fps, [0, 0.22, 0.36], [0.34, 0.34, 0], clamp)} /></Sequence>
      {/* next day */}
      {S("whoosh", 35.25, 0.24)}{S("crickets", 37.5, 0.22)}{S("vibrate", 40.08, 0.26)}
      {[40.12, 40.3, 40.5, 40.75, 41.0].map((c) => S("notif", c, 0.16))}
      {/* reveal */}
      {S("pop", 45.92, 0.14)}{S("ding", 49.24, 0.2)}{S("bass-hit", 52.2, 0.18)}{S("impact", 52.26, 0.1)}
      {/* CTA */}
      {S("whoosh", 55.95, 0.22)}{[56.82, 56.92, 57.02, 57.12].map((c) => S("tick", c, 0.14))}{S("swipe", 57.3, 0.18)}{S("notif", 57.9, 0.22)}{S("whoosh", 60.45, 0.2)}
    </AbsoluteFill>
  );
};

const EndCardWrap: React.FC = () => {
  const { t } = useT();
  if (t < 60.6) return null;
  return <EndCard at={60.6} line1="كل يوم فكرة" line1At={60.85} line2="بهدف" line2At={61.1} />;
};
