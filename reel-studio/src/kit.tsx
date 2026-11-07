// Nova Labs brand kit for reels (brand/BRAND.md): stone background, olive ornaments,
// slanted tags, element images, captions, wipes. All times are ABSOLUTE seconds in the reel.
import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { B, amin, clamp } from "./brand";

export const useT = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return { frame, fps, t: frame / fps };
};

// spring 0→1 starting at absolute second `at` (use inside a component whose frame is absolute)
export const useSpringAt = (at: number, damping = 13, mass = 0.7) => {
  const { frame, fps } = useT();
  return spring({ frame: frame - Math.round(at * fps), fps, config: { damping, mass } });
};

// wrapper: renders children only between from..to (absolute seconds), frame inside stays ABSOLUTE
export const Span: React.FC<{ from: number; to: number; name?: string; children: React.ReactNode }> = ({
  from,
  to,
  name,
  children,
}) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence from={Math.round(from * fps)} durationInFrames={Math.round((to - from) * fps)} name={name} layout="none">
      <Absolute offset={Math.round(from * fps)}>{children}</Absolute>
    </Sequence>
  );
};

// re-expose absolute time to children of a Sequence
const OffsetContext = React.createContext(0);
const Absolute: React.FC<{ offset: number; children: React.ReactNode }> = ({ offset, children }) => (
  <OffsetContext.Provider value={offset}>{children}</OffsetContext.Provider>
);
export const useAbs = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const offset = React.useContext(OffsetContext);
  return { frame: frame + offset, fps, t: (frame + offset) / fps };
};
const useAbsSpring = (at: number, damping = 13, mass = 0.7) => {
  const { frame, fps } = useAbs();
  return spring({ frame: frame - Math.round(at * fps), fps, config: { damping, mass } });
};

// ---------------- language direction ----------------
// Arabic reels are RTL (default). German reels wrap the composition in <LangDir dir="ltr">:
// tags mirror (badge on the left), tags slide in from the left, captions and words read left-to-right.
const DirContext = React.createContext<"rtl" | "ltr">("rtl");
export const LangDir: React.FC<{ dir: "rtl" | "ltr"; children: React.ReactNode }> = ({ dir, children }) => (
  <DirContext.Provider value={dir}>{children}</DirContext.Provider>
);
export const useDir = () => React.useContext(DirContext);

// ---------------- background ----------------
export const StoneBackground: React.FC<{ dim?: number }> = ({ dim = 0 }) => {
  const { t } = useT();
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 70% 15%, #ddd3c3 0%, ${B.stone} 45%, ${B.stoneDark} 100%)` }}>
      {/* plaster texture */}
      <AbsoluteFill style={{ opacity: 0.35, mixBlendMode: "multiply" }}>
        <svg width="100%" height="100%">
          <filter id="plaster">
            <feTurbulence type="fractalNoise" baseFrequency="0.012 0.02" numOctaves="4" seed="7" />
            <feColorMatrix values="0 0 0 0 0.62  0 0 0 0 0.58  0 0 0 0 0.52  0 0 0 0.55 0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#plaster)" />
        </svg>
      </AbsoluteFill>
      {/* drifting leaf shadows */}
      <AbsoluteFill
        style={{
          translate: `${Math.sin(t / 3) * 40}px ${Math.cos(t / 4) * 25}px`,
          background:
            "radial-gradient(ellipse 55% 14% at 25% 58%, rgba(70,58,45,0.22), transparent 70%), radial-gradient(ellipse 35% 10% at 80% 30%, rgba(70,58,45,0.16), transparent 70%), radial-gradient(ellipse 45% 12% at 65% 88%, rgba(70,58,45,0.18), transparent 70%)",
          filter: "blur(28px)",
          rotate: "-18deg",
          scale: "1.3",
        }}
      />
      <AbsoluteFill style={{ backgroundColor: B.ink, opacity: dim }} />
    </AbsoluteFill>
  );
};

export const OliveSprig: React.FC<{ size?: number; grow?: number }> = ({ size = 110, grow = 1 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <path d="M6 94 Q 40 62 92 10" stroke={B.olive} strokeWidth="4" fill="none" strokeLinecap="round" strokeDasharray="140" strokeDashoffset={140 * (1 - grow)} />
    {[
      [26, 72, -50], [36, 60, 30], [50, 50, -45], [60, 38, 35], [74, 28, -35], [84, 18, 30],
    ].map(([x, y, r], i) => (
      <ellipse
        key={i}
        cx={x}
        cy={y}
        rx={12 * Math.min(1, Math.max(0, grow * 6 - i))}
        ry={4.5 * Math.min(1, Math.max(0, grow * 6 - i))}
        fill={B.olive}
        transform={`rotate(${r} ${x} ${y})`}
      />
    ))}
  </svg>
);

export const OliveLines: React.FC<{ color?: string }> = ({ color = B.olive }) => {
  const { frame } = useT();
  const grow = interpolate(frame, [0, 24], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <>
      <div style={{ position: "absolute", top: 150, right: 70, display: "flex", alignItems: "center", direction: "ltr" }}>
        <div style={{ width: 460 * grow, height: 5, background: color, borderRadius: 3 }} />
        <OliveSprig grow={grow} />
      </div>
      <div style={{ position: "absolute", bottom: 210, left: 50, display: "flex", alignItems: "center", direction: "ltr" }}>
        <div style={{ scale: "-1 -1" }}>
          <OliveSprig grow={grow} />
        </div>
        <div style={{ width: 460 * grow, height: 5, background: color, borderRadius: 3 }} />
      </div>
    </>
  );
};

export const ProgressBar: React.FC = () => {
  const { frame } = useT();
  const { durationInFrames } = useVideoConfig();
  return (
    <div style={{ position: "absolute", top: 0, right: 0, height: 10, width: `${(frame / durationInFrames) * 100}%`, background: B.olive }} />
  );
};

// ---------------- tags & text ----------------
// slanted tag (brand palette capsule): solid colored head on the right (RTL), outline body
export const Tag: React.FC<{ color: string; text: string; width?: number; height?: number; fontSize?: number; badge?: string; textColor?: string }> = ({
  color,
  text,
  width = 780,
  height = 170,
  fontSize = 92,
  badge,
  textColor = B.ink,
}) => {
  const head = 250;
  const dir = useDir();
  const ltr = dir === "ltr";
  return (
    <div style={{ position: "relative", width, height, direction: "ltr" }}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ position: "absolute", inset: 0, overflow: "visible", transform: ltr ? "scaleX(-1)" : undefined }}>
        <path
          d={`M${width - 40} 8 H120 Q20 8 10 ${height - 8} H${width - 140} Q${width - 60} ${height - 8} ${width - 40} 8 Z`}
          fill="rgba(255,255,255,0.55)"
          stroke={color}
          strokeWidth="9"
        />
        <path d={`M${width - 40} 8 H${width - head} L${width - head - 90} ${height - 8} H${width - 140} Q${width - 60} ${height - 8} ${width - 40} 8 Z`} fill={color} />
      </svg>
      {badge ? (
        <div
          style={{
            position: "absolute",
            ...(ltr ? { left: 70 } : { right: 70 }),
            top: 0,
            height,
            width: head - 100,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: amin,
            fontSize: 130,
            color: B.white,
            paddingBottom: 10,
          }}
        >
          {badge}
        </div>
      ) : null}
      <div
        style={{
          position: "absolute",
          inset: 0,
          left: ltr ? head - 30 : 30,
          right: ltr ? 30 : head - 30,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          whiteSpace: "nowrap",
          fontFamily: amin,
          fontSize: text.length > 11 ? Math.min(fontSize, 64) : text.length > 8 ? Math.min(fontSize, 76) : fontSize,
          color: textColor,
          direction: dir,
          paddingBottom: 8,
        }}
      >
        {text}
      </div>
    </div>
  );
};

// tag that slides in from the right at `at`
export const TopTag: React.FC<{ at: number; color: string; text: string; badge?: string; top?: number; textColor?: string; width?: number }> = ({
  at,
  color,
  text,
  badge,
  top = 270,
  textColor,
  width,
}) => {
  const s = useAbsSpring(at, 15);
  const side = useDir() === "ltr" ? -1 : 1;
  return (
    <div style={{ position: "absolute", top, width: "100%", display: "flex", justifyContent: "center", translate: `${(1 - s) * 1100 * side}px 0px`, opacity: s }}>
      <Tag color={color} text={text} badge={badge} textColor={textColor} width={width} />
    </div>
  );
};

// soft ground under standing elements so they don't float
export const Floor: React.FC<{ top: number }> = ({ top }) => (
  <div
    style={{
      position: "absolute",
      top,
      left: 0,
      right: 0,
      height: 280,
      background: "linear-gradient(180deg, rgba(95,78,60,0.22), rgba(95,78,60,0) 85%)",
      borderTop: "3px solid rgba(91,24,23,0.18)",
    }}
  />
);

export const BigWord: React.FC<{ at: number; text: string; top: number; size?: number; color?: string; underline?: string }> = ({
  at,
  text,
  top,
  size = 230,
  color = B.maroon,
  underline,
}) => {
  const s = useAbsSpring(at, 9, 0.6);
  const { frame, fps } = useAbs();
  const u = interpolate(frame, [Math.round((at + 0.15) * fps), Math.round((at + 0.45) * fps)], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", top, width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ fontFamily: amin, fontSize: size, color, lineHeight: 1.1, scale: String(s), direction: useDir(), textShadow: "0 8px 24px rgba(91,24,23,0.25)" }}>
        {text}
      </div>
      {underline ? <div style={{ marginTop: 6, height: 14, width: 420 * u, background: underline, borderRadius: 7 }} /> : null}
    </div>
  );
};

// ---------------- element images ----------------
export const El: React.FC<{
  src: string;
  at: number;
  x: number;
  y: number;
  w: number;
  out?: number; // absolute second to leave
  from?: "pop" | "up" | "right" | "left";
  float?: boolean;
  shadow?: boolean;
  style?: React.CSSProperties;
  imgStyle?: React.CSSProperties;
  children?: React.ReactNode;
}> = ({ src, at, x, y, w, out, from = "pop", float = true, shadow = true, style, imgStyle, children }) => {
  const { t, frame, fps } = useAbs();
  const s = useAbsSpring(at, 12);
  const leave = out ? interpolate(t, [out - 0.2, out], [1, 0], { ...clamp, easing: Easing.in(Easing.cubic) }) : 1;
  const k = Math.min(s, leave);
  const dx = from === "right" ? (1 - s) * 900 : from === "left" ? (s - 1) * 900 : 0;
  const dy = (from === "up" ? (1 - s) * 500 : 0) + (float ? Math.sin(frame / fps * 2.2 + x) * 10 : 0);
  return (
    <div
      style={{
        position: "absolute",
        left: x - w / 2,
        top: y - w / 2,
        width: w,
        height: w,
        translate: `${dx}px ${dy}px`,
        scale: String(from === "pop" ? k : leave),
        opacity: from === "pop" ? 1 : Math.min(1, s * 1.5) * leave,
        ...style,
      }}
    >
      <Img
        src={staticFile(`elements/${src}.png`)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
          filter: shadow ? "drop-shadow(0 30px 30px rgba(40,30,20,0.35))" : undefined,
          ...imgStyle,
        }}
      />
      {children}
    </div>
  );
};

// red X drawn over something
export const StrikeX: React.FC<{ at: number; size: number; color?: string }> = ({ at, size, color = B.crimson }) => {
  const { frame, fps } = useAbs();
  const a = interpolate(frame, [Math.round(at * fps), Math.round((at + 0.18) * fps)], [0, 1], clamp);
  const b = interpolate(frame, [Math.round((at + 0.12) * fps), Math.round((at + 0.3) * fps)], [0, 1], clamp);
  const len = size * 1.42;
  return (
    <svg width={size} height={size} style={{ position: "absolute", left: "50%", top: "50%", marginLeft: -size / 2, marginTop: -size / 2, overflow: "visible" }}>
      <line x1={size * 0.1} y1={size * 0.1} x2={size * 0.9} y2={size * 0.9} stroke={color} strokeWidth={26} strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - a)} />
      <line x1={size * 0.9} y1={size * 0.1} x2={size * 0.1} y2={size * 0.9} stroke={color} strokeWidth={26} strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - b)} />
    </svg>
  );
};

export const Label: React.FC<{ at: number; text: string; x: number; y: number; color?: string; size?: number }> = ({ at, text, x, y, color = B.maroon, size = 78 }) => {
  const s = useAbsSpring(at, 14);
  return (
    <div style={{ position: "absolute", left: x - 300, top: y, width: 600, textAlign: "center", fontFamily: amin, fontSize: size, color, scale: String(s), direction: useDir() }}>
      {text}
    </div>
  );
};

// crimson stamp
export const Stamp: React.FC<{ at: number; text: string; top: number }> = ({ at, text, top }) => {
  const { frame, fps } = useAbs();
  const s = useAbsSpring(at, 9, 0.6);
  return (
    <div style={{ position: "absolute", top, width: "100%", display: "flex", justifyContent: "center" }}>
      <div
        style={{
          fontFamily: amin,
          fontSize: 120,
          color: B.crimson,
          border: `12px solid ${B.crimson}`,
          borderRadius: 24,
          padding: "0 46px 14px",
          background: "rgba(255,255,255,0.88)",
          rotate: "-7deg",
          scale: String(interpolate(s, [0, 1], [2.3, 1])),
          opacity: interpolate(frame, [Math.round(at * fps), Math.round(at * fps) + 3], [0, 1], clamp),
          direction: useDir(),
          boxShadow: "0 20px 50px rgba(40,20,20,0.35)",
        }}
      >
        {text}
      </div>
    </div>
  );
};

// countdown ring drawn on top of the stopwatch element
export const CountdownRing: React.FC<{ start: number; end: number; size: number }> = ({ start, end, size }) => {
  const { t } = useAbs();
  const p = interpolate(t, [start, end], [0, 1], clamp);
  const n = Math.max(0, 8 - Math.floor(p * 8));
  const r = size * 0.3;
  const c = 2 * Math.PI * r;
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", paddingTop: size * 0.1 }}>
      <svg width={size} height={size} style={{ position: "absolute", top: size * 0.05 }} viewBox={`0 0 ${size} ${size}`}>
        <circle cx={size / 2} cy={size * 0.555} r={r} fill="none" stroke={n <= 3 ? B.crimson : B.maroon} strokeWidth={16} strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c * p} transform={`rotate(-90 ${size / 2} ${size * 0.555})`} opacity={0.9} />
      </svg>
      <div style={{ fontFamily: amin, fontSize: size * 0.3, color: n <= 3 ? B.crimson : B.maroon, marginTop: size * 0.06 }}>{n}</div>
    </div>
  );
};

// speech bubble with "..." that ends empty ("your facade says nothing")
export const EmptyBubble: React.FC<{ at: number; x: number; y: number }> = ({ at, x, y }) => {
  const { t } = useAbs();
  const s = useAbsSpring(at, 10);
  const dots = t < at + 0.9 ? Math.floor(((t - at) * 6) % 4) : 0;
  return (
    <div style={{ position: "absolute", left: x, top: y, scale: String(s), transformOrigin: "0% 100%" }}>
      <svg width={300} height={220} viewBox="0 0 300 220">
        <path d="M30 20 H270 Q290 20 290 40 V140 Q290 160 270 160 H110 L60 205 L70 160 H30 Q10 160 10 140 V40 Q10 20 30 20 Z" fill={B.white} stroke={B.maroon} strokeWidth="7" />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={100 + i * 50} cy={90} r={14} fill={B.maroon} opacity={i < dots ? 1 : 0.15} />
        ))}
      </svg>
    </div>
  );
};

// dashed "missing logo" circle with "?"
export const MissingLogo: React.FC<{ at: number; x: number; y: number; size?: number }> = ({ at, x, y, size = 220 }) => {
  const { frame } = useAbs();
  const s = useAbsSpring(at, 10);
  return (
    <div style={{ position: "absolute", left: x - size / 2, top: y - size / 2, width: size, height: size, scale: String(s) }}>
      <svg width={size} height={size} viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="44" fill="rgba(255,255,255,0.6)" stroke={B.ink} strokeWidth="4" strokeDasharray="10 8" transform={`rotate(${frame * 2} 50 50)`} />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: amin, fontSize: size * 0.55, color: B.crimson, paddingBottom: size * 0.08 }}>
        ؟
      </div>
    </div>
  );
};

// gold/olive burst for the "brand" moment
export const Burst: React.FC<{ at: number; x: number; y: number }> = ({ at, x, y }) => {
  const { frame, fps } = useAbs();
  const f = frame - Math.round(at * fps);
  if (f < 0 || f > 30) return null;
  return (
    <>
      {Array.from({ length: 16 }, (_, i) => {
        const a = (i / 16) * Math.PI * 2;
        const d = interpolate(f, [0, 24], [30, 460], { ...clamp, easing: Easing.out(Easing.cubic) });
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x + Math.cos(a) * d - 14,
              top: y + Math.sin(a) * d - 6,
              width: 28,
              height: 12,
              borderRadius: 6,
              background: i % 2 ? B.gold : B.olive,
              rotate: `${(a * 180) / Math.PI}deg`,
              opacity: interpolate(f, [0, 4, 26], [0, 1, 0], clamp),
            }}
          />
        );
      })}
    </>
  );
};

// full-screen slanted tag wipe used as the cut between scenes (covers the screen at `at`)
export const TagWipe: React.FC<{ at: number; color: string }> = ({ at, color }) => {
  const { t } = useT();
  const p = interpolate(t, [at - 0.22, at + 0.22], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  if (p <= 0 || p >= 1) return null;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          top: -200,
          height: 2400,
          width: 1900,
          left: interpolate(p, [0, 1], [1150, -2100]),
          background: color,
          transform: "skewX(-18deg)",
          boxShadow: `0 0 0 40px ${B.olive}`,
        }}
      />
    </AbsoluteFill>
  );
};

// ---------------- captions ----------------
export type Word = { text: string; start: number; end: number };
const PUNCT = /[…\.،,:!؟?]+$/;
const pagesOf = (words: Word[]) => {
  const pages: Word[][] = [];
  let cur: Word[] = [];
  for (const w of words) {
    cur.push(w);
    if (PUNCT.test(w.text) || cur.length === 4) {
      pages.push(cur);
      cur = [];
    }
  }
  if (cur.length) pages.push(cur);
  return pages;
};

export const BrandCaptions: React.FC<{ words: Word[]; until: number; top?: number }> = ({ words, until, top = 1470 }) => {
  const { t, frame, fps } = useT();
  const dir = useDir(); // before the early returns (hook order)
  if (t >= until) return null;
  const pages = pagesOf(words);
  const idx = pages.findIndex((p, i) => {
    const next = pages[i + 1];
    return t >= p[0].start - 0.05 && (next ? t < next[0].start - 0.05 : t < p[p.length - 1].end + 0.6);
  });
  if (idx === -1) return null;
  const page = pages[idx];
  const enter = spring({ frame: frame - Math.round((page[0].start - 0.05) * fps), fps, config: { damping: 15, mass: 0.5 } });
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 50,
        right: 50,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "8px 14px",
        direction: dir,
        fontFamily: amin,
        fontSize: 84,
        lineHeight: 1.3,
        translate: `0px ${(1 - enter) * 30}px`,
        opacity: enter,
      }}
    >
      {page.map((w, i) => {
        const active = t >= w.start - 0.03 && t < w.end + 0.08;
        const spoken = t >= w.start - 0.03;
        return (
          <span
            key={i}
            style={{
              padding: "0 18px 10px",
              borderRadius: 18,
              background: active ? B.maroon : "transparent",
              color: active ? B.white : spoken ? B.ink : "rgba(16,20,28,0.4)",
              scale: active ? String(interpolate(t, [w.start - 0.03, w.start + 0.1], [1.1, 1], clamp)) : "1",
            }}
          >
            {w.text.replace(PUNCT, "")}
          </span>
        );
      })}
    </div>
  );
};
