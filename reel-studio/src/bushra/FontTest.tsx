import React from "react";
import { AbsoluteFill } from "remotion";
import { AR, LAT } from "./fonts";

const ink = "#3A1E29";
const bg = "#F7F0EA";

export const BBFontTest: React.FC = () => (
  <AbsoluteFill style={{ background: bg, padding: 60, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 30, color: ink }}>
    <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
      {Object.entries(LAT).map(([k, f]) => (
        <div key={k}>
          <div style={{ fontFamily: "Arial", fontSize: 16, opacity: 0.5 }}>{k}</div>
          <div style={{ fontFamily: f, fontSize: 64, letterSpacing: 10, fontWeight: 400 }}>BUSHRA BAKIR</div>
          <div style={{ fontFamily: f, fontSize: 30, letterSpacing: 8, fontWeight: 400, opacity: 0.75 }}>BEAUTY STUDIO · BURSA</div>
        </div>
      ))}
    </div>
    <div style={{ display: "flex", flexDirection: "column", gap: 26, direction: "rtl" }}>
      {Object.entries(AR).map(([k, f]) => (
        <div key={k}>
          <div style={{ fontFamily: "Arial", fontSize: 16, opacity: 0.5, direction: "ltr", textAlign: "right" }}>{k}</div>
          <div style={{ fontFamily: f, fontSize: 70, fontWeight: 400 }}>بشرى باكير</div>
          <div style={{ fontFamily: f, fontSize: 34, fontWeight: 400, opacity: 0.75 }}>مركز تجميل · بورصة</div>
        </div>
      ))}
    </div>
  </AbsoluteFill>
);
