// Story image (2/12, Salah: about people who copy him and use AI for everything with no goal, just to post —
// indirect, comedic, with a point). 1080×1920, IG story safe area ≈ 250…1650. 0 credits: code + the shared host pose.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { B } from "./brand";
import { SHADOW } from "./novapro";
import { FONTS } from "./novafonts";

const F = FONTS.alexandria;
const MAROON = "#7A1A1C";

const Bubble: React.FC<{ me?: boolean; children: React.ReactNode; muted?: boolean }> = ({ me, children, muted }) => (
  <div style={{ alignSelf: me ? "flex-end" : "flex-start", maxWidth: 860, display: "flex", flexDirection: me ? "row-reverse" : "row", alignItems: "flex-end", gap: 18 }}>
    {!me && <Bot />}
    <div style={{ fontFamily: F.family, fontWeight: 700, fontSize: 44, lineHeight: 1.45, direction: "rtl", color: B.white, padding: "24px 34px",
      borderRadius: me ? "38px 38px 10px 38px" : "38px 38px 38px 10px",
      background: me ? `linear-gradient(160deg, ${MAROON}, #4A0E10)` : "rgba(255,255,255,0.09)",
      border: me ? "none" : "1.5px solid rgba(255,255,255,0.16)", boxShadow: "0 18px 40px rgba(0,0,0,0.35)", opacity: muted ? 0.92 : 1 }}>{children}</div>
  </div>
);

/** Generic AI avatar: a gold four-point sparkle in a dark circle (no brand mark). */
const Bot: React.FC = () => (
  <div style={{ width: 84, height: 84, borderRadius: 42, flex: "0 0 84px", background: "#1B1712", border: `2px solid ${B.gold}`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 24px rgba(216,165,40,0.35)" }}>
    <svg width="48" height="48" viewBox="0 0 24 24"><path d="M12 1.5 C12.8 7.5 16.5 11.2 22.5 12 C16.5 12.8 12.8 16.5 12 22.5 C11.2 16.5 7.5 12.8 1.5 12 C7.5 11.2 11.2 7.5 12 1.5Z" fill={B.gold} /></svg>
  </div>
);

const Tick: React.FC<{ ok: boolean }> = ({ ok }) => (
  <svg width="44" height="44" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="11" fill={ok ? "rgba(120,190,110,0.18)" : "rgba(220,60,50,0.2)"} stroke={ok ? "#7CC46E" : "#E0483C"} strokeWidth="1.6" />
    {ok ? <path d="M6.5 12.5 L10.3 16 L17.5 8.5" fill="none" stroke="#7CC46E" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      : <path d="M8 8 L16 16 M16 8 L8 16" fill="none" stroke="#E0483C" strokeWidth="2.4" strokeLinecap="round" />}
  </svg>
);

const Row: React.FC<{ label: string; ok: boolean; note?: string }> = ({ label, ok, note }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 18, direction: "rtl", fontFamily: F.family, fontWeight: 900, fontSize: 44, color: ok ? B.white : "#FF6A5C" }}>
    <Tick ok={ok} /><span>{label}</span>{note && <span style={{ fontWeight: 700, fontSize: 32, color: "rgba(255,255,255,0.55)" }}>{note}</span>}
  </div>
);

export const StoryNoGoal: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 30%, #2A1210 0%, #120C0B 55%, #0A0807 100%)", overflow: "hidden" }}>
    {/* faint grain of light */}
    <AbsoluteFill style={{ background: "radial-gradient(circle at 85% 8%, rgba(216,165,40,0.12), transparent 35%), radial-gradient(circle at 10% 70%, rgba(122,26,28,0.35), transparent 45%)" }} />

    <div style={{ position: "absolute", top: 260, width: "100%", textAlign: "center", fontFamily: F.family, fontWeight: 900, fontSize: 58, color: B.gold, textShadow: SHADOW, direction: "rtl" }}>
      صناعة المحتوى هالأيام:
    </div>

    <div style={{ position: "absolute", top: 380, left: 60, right: 60, display: "flex", flexDirection: "column", gap: 28 }}>
      <Bubble me>اعملّي فيديو متل هداك اللي ضرب</Bubble>
      <Bubble>أكيد! بس شو الهدف منه؟</Bubble>
      <Bubble me>هدف؟ لا لا… المهم ننزّل شي</Bubble>
      <Bubble>تمام. جهّزتلك 47 فيديو…<br />وما حدا رح يتذكّر ولا واحد</Bubble>
    </div>

    {/* the checklist */}
    <div style={{ position: "absolute", top: 1110, right: 90, display: "flex", flexDirection: "column", gap: 22 }}>
      <Row label="نسخ" ok />
      <Row label="توليد بالذكاء" ok />
      <Row label="نشر" ok />
      <Row label="هدف" ok={false} note="(مو موجود)" />
    </div>

    {/* Nova host: facepalm */}
    <Img src={staticFile("elements/host/m8-facepalm.png")} style={{ position: "absolute", left: -30, top: 1060, height: 620, filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.55))" }} />

    {/* the point */}
    <div style={{ position: "absolute", top: 1470, left: 300, right: 60, textAlign: "right", direction: "rtl", fontFamily: F.family, fontWeight: 900, fontSize: 50, lineHeight: 1.35, color: B.white, textShadow: SHADOW }}>
      الذكاء بيعرف <span style={{ color: B.gold }}>كيف</span>…<br />بس ما بيعرف <span style={{ color: B.gold }}>ليش.</span>
    </div>
    <div style={{ position: "absolute", top: 1622, left: 300, right: 60, height: 3, background: `linear-gradient(270deg, ${B.gold}, transparent)` }} />
  </AbsoluteFill>
);
