import React from "react";
import {
  AbsoluteFill,
  Easing,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Video } from "@remotion/media";
import { C, clamp, fontFamily, textShadow } from "./brand";

// ---------- footage with punch-in + slow zoom + flash on cut ----------
export const Footage: React.FC<{
  src: string;
  from: number; // seconds
  dur: number; // seconds
  filter?: string;
  playbackRate?: number;
  flash?: boolean;
  clipPath?: string;
}> = ({ src, from, dur, filter, playbackRate = 1, flash = true, clipPath }) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence
      from={Math.round(from * fps)}
      durationInFrames={Math.round(dur * fps)}
      premountFor={fps}
      name={src}
    >
      <FootageInner src={src} dur={dur} filter={filter} playbackRate={playbackRate} flash={flash} clipPath={clipPath} />
    </Sequence>
  );
};

const FootageInner: React.FC<{
  src: string;
  dur: number;
  filter?: string;
  playbackRate: number;
  flash: boolean;
  clipPath?: string;
}> = ({ src, dur, filter, playbackRate, flash, clipPath }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const end = Math.max(9, dur * fps);
  return (
    <AbsoluteFill style={{ clipPath }}>
      <AbsoluteFill
        style={{
          filter,
          scale: interpolate(frame, [0, 8, end], [1.22, 1.08, 1.0], {
            ...clamp,
            easing: Easing.out(Easing.cubic),
          }),
        }}
      >
        <Video
          src={src}
          muted
          objectFit="cover"
          playbackRate={playbackRate}
          style={{ width: "100%", height: "100%" }}
        />
      </AbsoluteFill>
      {flash ? (
        <AbsoluteFill
          style={{
            backgroundColor: "white",
            opacity: interpolate(frame, [0, 4], [0.55, 0], clamp),
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};

// ---------- overlays ----------
export const Vignette: React.FC = () => (
  <AbsoluteFill
    style={{
      background:
        "radial-gradient(ellipse at center, rgba(0,0,0,0) 45%, rgba(0,0,0,0.55) 100%)",
    }}
  />
);

export const ProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        right: 0,
        height: 12,
        width: `${(frame / durationInFrames) * 100}%`,
        background: `linear-gradient(270deg, ${C.red}, ${C.gold})`,
        boxShadow: `0 0 18px ${C.red}`,
      }}
    />
  );
};

// pop-in helper: spring scale starting at `at` (seconds, relative to parent)
export const usePop = (at: number, damping = 11) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - Math.round(at * fps), fps, config: { damping, mass: 0.7 } });
};

// ---------- hook: headline + countdown ring ----------
export const HookHeadline: React.FC = () => {
  const s1 = usePop(0.05);
  const s2 = usePop(1.5);
  return (
    <div
      style={{
        position: "absolute",
        top: 230,
        width: "100%",
        textAlign: "center",
        fontFamily,
        fontWeight: 900,
        color: C.white,
        textShadow,
        direction: "rtl",
      }}
    >
      <div style={{ fontSize: 96, lineHeight: 1.1, scale: String(s1), opacity: s1 }}>
        زبونك فات… وطلع
      </div>
      <div
        style={{
          marginTop: 18,
          display: "inline-block",
          fontSize: 150,
          lineHeight: 1.05,
          color: C.white,
          background: C.red,
          padding: "0 44px 14px",
          borderRadius: 26,
          rotate: "-3deg",
          scale: String(s2),
          boxShadow: `0 18px 50px rgba(227,23,45,0.55)`,
        }}
      >
        بعد 8 ثواني
      </div>
    </div>
  );
};

export const Countdown: React.FC<{ start: number; end: number }> = ({ start, end }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const p = interpolate(t, [start, end], [0, 1], clamp);
  const n = Math.max(0, 8 - Math.floor(p * 8));
  const appear = usePop(start - 0.1, 14);
  const r = 120;
  const circ = 2 * Math.PI * r;
  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: 1080,
        width: 300,
        height: 300,
        marginLeft: -150,
        scale: String(appear),
        opacity: interpolate(t, [end + 0.05, end + 0.25], [1, 0], clamp),
      }}
    >
      <svg width={300} height={300} viewBox="0 0 300 300">
        <circle cx={150} cy={150} r={r} fill="rgba(7,11,22,0.75)" stroke="rgba(255,255,255,0.18)" strokeWidth={18} />
        <circle
          cx={150}
          cy={150}
          r={r}
          fill="none"
          stroke={n <= 3 ? C.red : C.gold}
          strokeWidth={18}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={circ * p}
          transform="rotate(-90 150 150)"
        />
      </svg>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily,
          fontWeight: 900,
          fontSize: 150,
          color: n <= 3 ? C.red : C.white,
          textShadow,
        }}
      >
        {n}
      </div>
    </div>
  );
};

// ---------- red stamp ----------
export const Stamp: React.FC<{ text: string; top: number }> = ({ text, top }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 9, mass: 0.6 } });
  return (
    <div
      style={{
        position: "absolute",
        top,
        width: "100%",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          fontFamily,
          fontWeight: 900,
          fontSize: 120,
          color: C.red,
          border: `14px solid ${C.red}`,
          borderRadius: 28,
          padding: "0 46px 12px",
          background: "rgba(255,255,255,0.92)",
          rotate: "-8deg",
          scale: String(interpolate(s, [0, 1], [2.4, 1])),
          opacity: interpolate(frame, [0, 3], [0, 1], clamp),
          direction: "rtl",
          boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
        }}
      >
        {text}
      </div>
    </div>
  );
};

// ---------- "ليش؟" + crossed chips ----------
export const WhyBlock: React.FC<{ chip1At: number; chip2At: number }> = ({ chip1At, chip2At }) => {
  const q = usePop(0.1, 8);
  return (
    <AbsoluteFill style={{ fontFamily, direction: "rtl" }}>
      <div
        style={{
          position: "absolute",
          top: 230,
          width: "100%",
          textAlign: "center",
          fontWeight: 900,
          fontSize: 260,
          color: C.gold,
          textShadow: `0 0 60px rgba(242,184,75,0.6), ${textShadow}`,
          scale: String(q),
          rotate: `${interpolate(q, [0, 1], [-20, 0])}deg`,
        }}
      >
        ليش؟
      </div>
      <CrossChip text="السعر" at={chip1At} top={1130} />
      <CrossChip text="البضاعة" at={chip2At} top={1330} />
    </AbsoluteFill>
  );
};

const CrossChip: React.FC<{ text: string; at: number; top: number }> = ({ text, at, top }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = usePop(at, 12);
  const strike = interpolate(frame, [Math.round((at + 0.15) * fps), Math.round((at + 0.4) * fps)], [0, 100], clamp);
  return (
    <div style={{ position: "absolute", top, width: "100%", display: "flex", justifyContent: "center" }}>
      <div
        style={{
          position: "relative",
          fontWeight: 900,
          fontSize: 104,
          color: C.white,
          background: C.glass,
          border: "4px solid rgba(255,255,255,0.25)",
          borderRadius: 30,
          padding: "0 60px 12px",
          scale: String(s),
          opacity: s,
          textShadow,
        }}
      >
        مو {text}
        <div
          style={{
            position: "absolute",
            right: 30,
            top: "52%",
            height: 14,
            width: `calc(${strike}% - 60px)`,
            background: C.red,
            borderRadius: 7,
            rotate: "-4deg",
            boxShadow: `0 0 20px ${C.red}`,
          }}
        />
      </div>
    </div>
  );
};

// ---------- numbered reason card (sits at top, covers the sign in scene 3) ----------
export const ReasonCard: React.FC<{ n: string; title: string; icon: React.ReactNode }> = ({ n, title, icon }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 13, mass: 0.7 } });
  return (
    <div
      style={{
        position: "absolute",
        top: 250,
        left: 70,
        right: 70,
        height: 360,
        borderRadius: 44,
        background: C.glass,
        border: "3px solid rgba(255,255,255,0.14)",
        boxShadow: "0 30px 80px rgba(0,0,0,0.55)",
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: 40,
        padding: "0 50px",
        direction: "rtl",
        fontFamily,
        translate: `0px ${interpolate(s, [0, 1], [-520, 0])}px`,
      }}
    >
      <div
        style={{
          width: 220,
          height: 220,
          borderRadius: "50%",
          background: `linear-gradient(160deg, ${C.red}, #8d0716)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 170,
          fontWeight: 900,
          color: C.white,
          lineHeight: 1,
          paddingBottom: 18,
          boxShadow: `0 0 50px rgba(227,23,45,0.55)`,
          flexShrink: 0,
        }}
      >
        {n}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: title.length > 7 ? 90 : 112, fontWeight: 900, color: C.white, lineHeight: 1.15, textShadow, whiteSpace: "nowrap" }}>{title}</div>
      </div>
      <div style={{ width: 150, height: 150, flexShrink: 0 }}>{icon}</div>
    </div>
  );
};

// ---------- icons ----------
export const StoreIcon: React.FC = () => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <path d="M12 38 L20 14 H80 L88 38 Z" fill={C.gold} />
    <rect x="16" y="38" width="68" height="48" rx="4" fill="none" stroke={C.white} strokeWidth="6" />
    <rect x="40" y="56" width="20" height="30" fill={C.white} />
  </svg>
);

export const BulbIcon: React.FC = () => {
  const frame = useCurrentFrame();
  // dying-bulb flicker
  const on = [0, 1, 1, 0, 1, 1, 1, 0, 0, 1][Math.floor(frame / 3) % 10];
  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <circle cx="50" cy="40" r="26" fill={on ? "#f7d774" : "#5a5030"} style={{ filter: on ? "drop-shadow(0 0 14px #f7d774)" : "none" }} />
      <rect x="38" y="64" width="24" height="18" rx="4" fill={C.white} />
      <rect x="42" y="84" width="16" height="6" rx="3" fill={C.white} />
    </svg>
  );
};

export const LogoMissingIcon: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <circle
        cx="50"
        cy="50"
        r="40"
        fill="none"
        stroke={C.white}
        strokeWidth="6"
        strokeDasharray="12 10"
        transform={`rotate(${frame * 3} 50 50)`}
      />
      <text x="50" y="66" textAnchor="middle" fontSize="48" fontWeight="900" fill={C.red} fontFamily={fontFamily}>
        ?
      </text>
    </svg>
  );
};

// ---------- swinging "cheap" price tag ----------
export const CheapTag: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 10 } });
  return (
    <div
      style={{
        position: "absolute",
        top: 760,
        right: 90,
        transformOrigin: "50% 0%",
        rotate: `${Math.sin(frame / 5) * 10 * Math.max(0.2, 1 - frame / 60)}deg`,
        scale: String(s),
      }}
    >
      <div
        style={{
          fontFamily,
          fontWeight: 900,
          fontSize: 90,
          color: C.white,
          background: C.red,
          padding: "6px 50px 20px",
          borderRadius: "22px 22px 22px 22px",
          direction: "rtl",
          boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
          border: "6px dashed rgba(255,255,255,0.7)",
        }}
      >
        رخيصة؟!
      </div>
    </div>
  );
};

// ---------- before / after ----------
export const BeforeAfterLabel: React.FC<{ wipeAt: number }> = ({ wipeAt }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const after = frame >= Math.round(wipeAt * fps);
  const s = usePop(after ? wipeAt : 0.05, 12);
  return (
    <div style={{ position: "absolute", top: 250, width: "100%", display: "flex", justifyContent: "center" }}>
      <div
        style={{
          fontFamily,
          fontWeight: 900,
          fontSize: 92,
          padding: "0 54px 12px",
          borderRadius: 999,
          color: after ? C.bg : C.white,
          background: after ? C.gold : "rgba(60,60,60,0.85)",
          scale: String(s),
          direction: "rtl",
          boxShadow: after ? `0 0 60px rgba(242,184,75,0.6)` : "0 10px 40px rgba(0,0,0,0.5)",
        }}
      >
        {after ? "بعد ✓" : "قبل ✗"}
      </div>
    </div>
  );
};

export const WipeLine: React.FC<{ progress: number }> = ({ progress }) => (
  <div
    style={{
      position: "absolute",
      top: 0,
      bottom: 0,
      left: `${progress}%`,
      width: 14,
      marginLeft: -7,
      background: C.gold,
      boxShadow: `0 0 40px 10px rgba(242,184,75,0.75)`,
      opacity: progress > 0.5 && progress < 99.5 ? 1 : 0,
    }}
  />
);

export const BrandWord: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 8, mass: 0.6 } });
  const sparks = Array.from({ length: 14 }, (_, i) => i);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
      {sparks.map((i) => {
        const a = (i / sparks.length) * Math.PI * 2;
        const d = interpolate(frame, [0, 22], [40, 420], { ...clamp, easing: Easing.out(Easing.cubic) });
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              width: 18,
              height: 18,
              borderRadius: 9,
              background: i % 2 ? C.gold : C.white,
              translate: `${Math.cos(a) * d}px ${Math.sin(a) * d + 60}px`,
              opacity: interpolate(frame, [0, 6, 22], [0, 1, 0], clamp),
            }}
          />
        );
      })}
      <div
        style={{
          marginTop: 120,
          fontFamily,
          fontWeight: 900,
          fontSize: 230,
          color: C.gold,
          scale: String(s),
          textShadow: `0 0 70px rgba(242,184,75,0.85), ${textShadow}`,
        }}
      >
        براند
      </div>
    </AbsoluteFill>
  );
};

// ---------- end card ----------
export const EndCard: React.FC<{ base: number }> = ({ base }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  // all `at` values are absolute seconds in the reel, converted to local
  const at = (s: number) => s - base;
  const chip = usePop(at(20.45), 12);
  const l1 = usePop(at(20.95), 12);
  const l2 = usePop(at(22.1), 12);
  const l3 = usePop(at(22.66), 12);
  const btn = usePop(at(24.15), 9);
  const pulse = 1 + Math.max(0, Math.sin((frame - at(24.4) * fps) / 4)) * 0.05 * (frame > at(24.4) * fps ? 1 : 0);
  const gridShift = (frame * 2) % 120;
  return (
    <AbsoluteFill style={{ fontFamily, direction: "rtl" }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 35%, rgba(227,23,45,0.35), rgba(7,11,22,0.92) 55%), ${C.bg}`,
          opacity: 0.88,
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.06) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,0.06) 2px, transparent 2px)",
          backgroundSize: "120px 120px",
          backgroundPosition: `0px ${gridShift}px`,
        }}
      />
      <div style={{ position: "absolute", top: 380, width: "100%", textAlign: "center" }}>
        <div
          style={{
            display: "inline-block",
            fontWeight: 900,
            fontSize: 64,
            color: C.bg,
            background: C.gold,
            borderRadius: 999,
            padding: "4px 48px 14px",
            scale: String(chip),
          }}
        >
          كل سبت
        </div>
        <div style={{ marginTop: 30, fontWeight: 900, fontSize: 124, color: C.white, textShadow, scale: String(l1), opacity: l1 }}>
          بشرّح <span style={{ color: C.red }}>مشروع</span>
        </div>
        <div style={{ marginTop: 90, fontWeight: 700, fontSize: 80, color: C.white, opacity: l2, translate: `0px ${(1 - l2) * 40}px` }}>
          وإذا بدك مشروعك
        </div>
        <div style={{ fontWeight: 900, fontSize: 112, color: C.gold, textShadow, scale: String(l3), opacity: l3 }}>
          يكون الجاي…
        </div>
      </div>
      <div style={{ position: "absolute", top: 1240, width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div
          style={{
            fontWeight: 900,
            fontSize: 120,
            color: C.white,
            background: `linear-gradient(160deg, ${C.red}, #a50a1b)`,
            borderRadius: 999,
            padding: "6px 110px 26px",
            scale: String(btn * pulse),
            boxShadow: `0 0 ${60 * btn}px rgba(227,23,45,0.8)`,
          }}
        >
          تابعني
        </div>
        <div style={{ marginTop: 30, fontWeight: 700, fontSize: 58, color: C.white, opacity: btn, direction: "ltr" }}>
          @salahhammal1
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          top: 250,
          width: "100%",
          textAlign: "center",
          fontWeight: 900,
          fontSize: 44,
          letterSpacing: 18,
          color: "rgba(255,255,255,0.75)",
          direction: "ltr",
          opacity: chip,
        }}
      >
        NOVA LABS GROUP
      </div>
    </AbsoluteFill>
  );
};
