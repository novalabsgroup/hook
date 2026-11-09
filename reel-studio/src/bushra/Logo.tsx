// Bushra Bakir — identity v1 (Nova Labs, 7/11). Three logo concepts + palette.
// Type: Cormorant Garamond (Latin display) + Jost (Latin small caps text) + El Messiri (Arabic) + IBM Plex Sans Arabic (Arabic text).
import React from "react";
import { AbsoluteFill } from "remotion";
import { AR, LAT } from "./fonts";

export const BB = {
  mulberry: "#4B2335",
  rosewood: "#A8676F",
  blush: "#E8C9C1",
  ivory: "#F8F2EC",
  champagne: "#BF9F76",
  ink: "#2B1720",
};

/** Concept A — «Mirror»: a B and its reflection share one stem (BB = Bushra Bakir), inside an arch mirror. */
export const MarkMirror: React.FC<{ size: number; color: string; accent?: string; arch?: boolean }> = ({ size, color, accent, arch = true }) => {
  const s = size;
  return (
    <svg width={s} height={s * 1.25} viewBox="0 0 200 250">
      {arch ? <path d="M30 240 V100 A70 70 0 0 1 170 100 V240" fill="none" stroke={accent ?? color} strokeWidth="1.6" /> : null}
      <g fontFamily={LAT.cormorant} fontWeight={300} fontSize="150" fill={color}>
        <text x="100" y="205" textAnchor="start" dx="-17">B</text>
        <text x="100" y="205" textAnchor="start" dx="-17" transform="translate(200 0) scale(-1 1)">B</text>
      </g>
      {/* sparkle */}
      <path d="M100 52 l3 9 l9 3 l-9 3 l-3 9 l-3 -9 l-9 -3 l9 -3 z" fill={accent ?? color} />
    </svg>
  );
};

/** Concept B — «Arch»: one serif B with a fine leaf stroke (evolves her current leaf), in an arch. */
export const MarkArch: React.FC<{ size: number; color: string; accent?: string }> = ({ size, color, accent }) => (
  <svg width={size} height={size * 1.25} viewBox="0 0 200 250">
    <path d="M40 240 V105 A60 60 0 0 1 160 105 V240" fill="none" stroke={color} strokeWidth="1.6" />
    <path d="M47 240 V107 A53 53 0 0 1 153 107 V240" fill="none" stroke={accent ?? color} strokeWidth="0.8" opacity="0.7" />
    <text x="100" y="208" textAnchor="middle" fontFamily={LAT.cormorant} fontWeight={300} fontSize="140" fill={color}>B</text>
    <path d="M128 92 C 150 70, 168 74, 172 58 C 152 58, 136 66, 128 92 Z" fill={accent ?? color} />
    <path d="M128 92 C 140 76, 152 68, 166 62" stroke={color} strokeWidth="0.8" fill="none" opacity="0.6" />
  </svg>
);

/** Concept C — «Pearl»: Arabic-first. The letter ب drawn as one soft curve (a smile / a lash line), its dot a pearl. */
export const MarkPearl: React.FC<{ size: number; color: string; accent?: string }> = ({ size, color, accent }) => (
  <svg width={size} height={size} viewBox="0 0 200 200">
    <circle cx="100" cy="100" r="92" fill="none" stroke={color} strokeWidth="1.6" />
    <g transform="translate(0 -14)">
    {/* tapered calligraphic ب: thin at both ends, full in the bowl; the right end lifts like the real letter */}
    <path d="M156 70 C 156 116, 134 134, 100 134 C 70 134, 50 124, 42 100 C 54 116, 74 121, 100 121 C 128 121, 147 108, 151 72 Z" fill={color} />
    <circle cx="100" cy="158" r="9.5" fill={accent ?? color} />
    <circle cx="97" cy="155" r="2.6" fill="#fff" opacity="0.75" />
    </g>
  </svg>
);

const Word: React.FC<{ color: string; sub: string; scale?: number; ar?: boolean }> = ({ color, sub, scale = 1, ar = true }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 * scale, color }}>
    <div style={{ fontFamily: LAT.cormorant, fontWeight: 500, fontSize: 64 * scale, letterSpacing: 12 * scale, lineHeight: 1, paddingLeft: 12 * scale }}>BUSHRA BAKIR</div>
    <div style={{ height: 1, width: 70 * scale, background: sub, margin: `${4 * scale}px 0` }} />
    <div style={{ fontFamily: LAT.jost, fontWeight: 400, fontSize: 17 * scale, letterSpacing: 7 * scale, paddingLeft: 7 * scale, color: sub }}>BEAUTY STUDIO · BURSA</div>
    {ar ? <div style={{ fontFamily: AR.messiri, fontWeight: 500, fontSize: 34 * scale, direction: "rtl", marginTop: 6 * scale }}>بشرى باكير</div> : null}
  </div>
);

const Mark: React.FC<{ c: string; size: number; color: string; accent?: string }> = ({ c, ...p }) =>
  c === "mirror" ? <MarkMirror {...p} /> : c === "arch" ? <MarkArch {...p} /> : <MarkPearl {...p} />;

/** Presentation board for one concept: primary lockup on ivory, reversed on mulberry, avatar sizes. */
export const BBConcept: React.FC<{ concept: "mirror" | "arch" | "pearl"; title: string; idea: string }> = ({ concept, title, idea }) => (
  <AbsoluteFill style={{ background: BB.ivory, fontFamily: LAT.jost }}>
    <div style={{ position: "absolute", top: 50, left: 70, right: 70, display: "flex", justifyContent: "space-between", color: BB.rosewood, fontSize: 20, letterSpacing: 5 }}>
      <span>BUSHRA BAKIR — IDENTITY</span><span>NOVA LABS</span>
    </div>
    <div style={{ position: "absolute", top: 100, left: 70, right: 70, direction: "rtl", fontFamily: AR.plex, color: BB.ink }}>
      <div style={{ fontSize: 46, fontWeight: 500 }}>{title}</div>
      <div style={{ fontSize: 26, opacity: 0.75, marginTop: 6 }}>{idea}</div>
    </div>
    {/* primary on ivory */}
    <div style={{ position: "absolute", top: 260, left: 0, width: 1000, height: 900, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 30 }}>
      <Mark c={concept} size={260} color={BB.mulberry} accent={BB.champagne} />
      <Word color={BB.mulberry} sub={BB.rosewood} />
    </div>
    {/* reversed on mulberry */}
    <div style={{ position: "absolute", top: 260, left: 1000, width: 920, height: 560, background: BB.mulberry, display: "flex", alignItems: "center", justifyContent: "center", gap: 46 }}>
      <Mark c={concept} size={170} color={BB.ivory} accent={BB.champagne} />
      <Word color={BB.ivory} sub={BB.blush} scale={0.62} />
    </div>
    {/* avatars + small */}
    <div style={{ position: "absolute", top: 860, left: 1000, width: 920, height: 300, display: "flex", alignItems: "center", justifyContent: "space-around" }}>
      {[{ bg: BB.blush, fg: BB.mulberry, d: 190 }, { bg: BB.mulberry, fg: BB.ivory, d: 110 }, { bg: BB.ivory, fg: BB.mulberry, d: 56 }].map((a, i) => (
        <div key={i} style={{ width: a.d, height: a.d, borderRadius: "50%", background: a.bg, border: `1px solid ${BB.blush}`, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
          <Mark c={concept} size={a.d * (concept === "pearl" ? 0.8 : 0.62)} color={a.fg} accent={BB.champagne} />
        </div>
      ))}
    </div>
    {/* palette */}
    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 80, display: "flex" }}>
      {Object.entries(BB).map(([k, v]) => (
        <div key={k} style={{ flex: 1, background: v, color: k === "ivory" || k === "blush" ? BB.ink : BB.ivory, fontSize: 16, letterSpacing: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>{k.toUpperCase()} {v}</div>
      ))}
    </div>
  </AbsoluteFill>
);

/** All three concepts side by side (for Salah). */
export const BBOverview: React.FC = () => (
  <AbsoluteFill style={{ background: BB.ivory }}>
    <div style={{ position: "absolute", top: 50, left: 70, right: 70, display: "flex", justifyContent: "space-between", color: BB.rosewood, fontFamily: LAT.jost, fontSize: 20, letterSpacing: 5 }}>
      <span>BUSHRA BAKIR — LOGO CONCEPTS</span><span>NOVA LABS</span>
    </div>
    <div style={{ position: "absolute", top: 210, left: 0, right: 0, display: "flex" }}>
      {(["mirror", "arch", "pearl"] as const).map((c, i) => (
        <div key={c} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 26, borderLeft: i ? `1px solid ${BB.blush}` : "none", padding: "20px 0" }}>
          <div style={{ fontFamily: AR.plex, fontSize: 34, fontWeight: 500, color: BB.rosewood }}>{["A · المراية", "B · القوس والورقة", "C · اللؤلؤة"][i]}</div>
          <div style={{ height: 330, display: "flex", alignItems: "flex-end" }}><Mark c={c} size={c === "pearl" ? 290 : 250} color={BB.mulberry} accent={BB.champagne} /></div>
          <Word color={BB.mulberry} sub={BB.rosewood} scale={0.72} />
        </div>
      ))}
    </div>
    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 70, display: "flex" }}>
      {Object.entries(BB).map(([k, v]) => <div key={k} style={{ flex: 1, background: v }} />)}
    </div>
  </AbsoluteFill>
);
