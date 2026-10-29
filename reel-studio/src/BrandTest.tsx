// Still frame to check the Amin font + brand look before building reels
import React from "react";
import { AbsoluteFill } from "remotion";
import { B, amin } from "./brand";

export const OliveSprig: React.FC<{ size?: number; flip?: boolean }> = ({ size = 90, flip }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ scale: flip ? "-1 1" : undefined }}>
    <path d="M10 90 Q 45 60 88 14" stroke={B.olive} strokeWidth="4" fill="none" strokeLinecap="round" />
    {[
      [30, 70, -40], [45, 55, 25], [58, 44, -35], [70, 32, 30], [80, 22, -20],
    ].map(([x, y, r], i) => (
      <ellipse key={i} cx={x} cy={y} rx="13" ry="5" fill={B.olive} transform={`rotate(${r} ${x} ${y})`} />
    ))}
  </svg>
);

export const StoneBackground: React.FC = () => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(ellipse at 70% 20%, #d9cfbf 0%, ${B.stone} 45%, ${B.stoneDark} 100%)`,
    }}
  >
    {/* soft leaf shadow */}
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse 60% 25% at 30% 60%, rgba(60,50,40,0.18), transparent 70%), radial-gradient(ellipse 40% 18% at 75% 80%, rgba(60,50,40,0.14), transparent 70%)",
        filter: "blur(30px)",
      }}
    />
  </AbsoluteFill>
);

export const OliveLines: React.FC = () => (
  <>
    <div style={{ position: "absolute", top: 120, right: 90, display: "flex", alignItems: "center", gap: 0 }}>
      <div style={{ width: 520, height: 5, background: B.olive, borderRadius: 3 }} />
      <OliveSprig />
    </div>
    <div style={{ position: "absolute", bottom: 120, left: 60, display: "flex", alignItems: "center" }}>
      <div style={{ scale: "-1 1" }}>
        <OliveSprig />
      </div>
      <div style={{ width: 520, height: 5, background: B.olive, borderRadius: 3 }} />
    </div>
  </>
);

export const TagShape: React.FC<{ color: string; text: string; width?: number }> = ({ color, text, width = 760 }) => (
  <div style={{ position: "relative", width, height: 170 }}>
    <svg width={width} height={170} viewBox={`0 0 ${width} 170`} style={{ position: "absolute", inset: 0 }}>
      <path
        d={`M40 10 H${width - 120} Q${width - 20} 10 ${width - 10} 160 H140 Q60 160 40 10 Z`}
        fill="none"
        stroke={color}
        strokeWidth="10"
      />
      <path d={`M40 10 H230 L330 160 H140 Q60 160 40 10 Z`} fill={color} />
    </svg>
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        paddingLeft: 220,
        fontFamily: amin,
        fontSize: 86,
        color: B.white,
        direction: "rtl",
        textShadow: "0 4px 10px rgba(0,0,0,0.35)",
      }}
    >
      {text}
    </div>
  </div>
);

export const BrandTest: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: amin, direction: "rtl" }}>
    <StoneBackground />
    <OliveLines />
    <div style={{ position: "absolute", top: 300, width: "100%", textAlign: "center", fontSize: 130, color: B.maroon, lineHeight: 1.2 }}>
      زبونك فات ع محلك
      <br />
      <span style={{ color: B.crimson }}>وطلع بعد 8 ثواني</span>
    </div>
    <div style={{ position: "absolute", top: 760, width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: 40 }}>
      <TagShape color={B.maroon} text="الواجهة" />
      <TagShape color={B.olive} text="الإضاءة" />
      <TagShape color={B.ink} text="ما في هوية" />
    </div>
    <div style={{ position: "absolute", top: 1500, width: "100%", textAlign: "center", fontSize: 92, color: B.white, textShadow: "0 5px 0 rgba(91,24,23,0.9)" }}>
      نفس المحل <span style={{ color: B.gold }}>صار براند</span>
    </div>
    <div style={{ position: "absolute", top: 1650, width: "100%", textAlign: "center", fontSize: 54, color: B.gray, direction: "ltr" }}>
      @salahhammal1 · NOVA LABS GROUP · ١٢٣ 123
    </div>
  </AbsoluteFill>
);
