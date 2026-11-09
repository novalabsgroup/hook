// Bushra Bakir — social kit (Nova Labs, 7/11): highlight covers, 4 post templates, story, and a
// full Instagram profile preview (the «after» shot for the episode-1 reel).
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { AR, LAT } from "./fonts";
import { BB, MarkMirror } from "./Logo";

const ph = (n: string) => staticFile(`clients/bushra/photos/${n}.png`);
const mk = (n: string) => staticFile(`clients/bushra/mockups/${n}.png`);
const ar = (size: number, color: string, w = 500): React.CSSProperties => ({ fontFamily: AR.messiri, fontWeight: w, fontSize: size, color, direction: "rtl", lineHeight: 1.35 });
const plex = (size: number, color: string, w = 400): React.CSSProperties => ({ fontFamily: AR.plex, fontWeight: w, fontSize: size, color, direction: "rtl", lineHeight: 1.6 });
const lat = (size: number, color: string, ls = 0, w = 500): React.CSSProperties => ({ fontFamily: LAT.cormorant, fontWeight: w, fontSize: size, color, letterSpacing: ls });
const caps = (size: number, color: string, ls = 6): React.CSSProperties => ({ fontFamily: LAT.jost, fontWeight: 400, fontSize: size, color, letterSpacing: ls });

/** Photo inside an arch, with a thin champagne arch offset behind it. */
const ArchPhoto: React.FC<{ src: string; w: number; h: number; x: number; y: number; line?: string }> = ({ src, w, h, x, y, line = BB.champagne }) => (
  <>
    <div style={{ position: "absolute", left: x + 18, top: y - 18, width: w, height: h, borderRadius: `${w / 2}px ${w / 2}px 0 0`, border: `2px solid ${line}` }} />
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: `${w / 2}px ${w / 2}px 0 0`, overflow: "hidden" }}>
      <Img src={src} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
  </>
);

const Signature: React.FC<{ color: string; y: number }> = ({ color, y }) => (
  <div style={{ position: "absolute", top: y, left: 0, right: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 18 }}>
    <MarkMirror size={42} color={color} accent={BB.champagne} />
    <span style={caps(20, color, 7)}>BUSHRA BAKIR</span>
  </div>
);

// ---------- posts (1080×1350) ----------
export type PostKind = "offer" | "service-brow" | "service-skin" | "service-lips" | "tip1" | "tip2" | "quote";

const Offer: React.FC = () => (
  <AbsoluteFill style={{ background: BB.mulberry }}>
    <Signature color={BB.ivory} y={56} />
    <ArchPhoto src={ph("face")} w={600} h={720} x={222} y={170} />
    <div style={{ position: "absolute", top: 940, left: 0, right: 0, textAlign: "center" }}>
      <div style={caps(22, BB.blush, 8)}>THIS MONTH</div>
      <div style={{ ...ar(78, BB.ivory, 600), marginTop: 6 }}>جلسة نضارة كاملة</div>
      <div style={{ ...plex(32, BB.blush), marginTop: 2 }}>تنظيف عميق · ترطيب · إشراقة فورية</div>
    </div>
    <div style={{ position: "absolute", bottom: 64, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ ...ar(32, BB.mulberry, 600), background: BB.champagne, padding: "8px 46px 12px", borderRadius: 40 }}>احجزي موعدك</div>
    </div>
  </AbsoluteFill>
);

const Service: React.FC<{ photo: string; en: string; title: string; points: string[] }> = ({ photo, en, title, points }) => (
  <AbsoluteFill style={{ background: BB.ivory }}>
    <Signature color={BB.mulberry} y={56} />
    <ArchPhoto src={ph(photo)} w={520} h={760} x={480} y={250} />
    <div style={{ position: "absolute", top: 380, left: 70, width: 380, textAlign: "right" }}>
      <div style={caps(20, BB.rosewood, 7)}>{en}</div>
      <div style={{ ...ar(70, BB.mulberry, 600), marginTop: 10 }}>{title}</div>
      <div style={{ height: 2, width: 80, background: BB.champagne, margin: "22px 0 22px auto" }} />
      {points.map((p) => <div key={p} style={plex(30, BB.ink)}>{p}</div>)}
    </div>
    <div style={{ position: "absolute", bottom: 70, left: 0, right: 0, textAlign: "center", ...plex(28, BB.rosewood) }}>للحجز: رسالة على الخاص</div>
  </AbsoluteFill>
);

const Tip: React.FC<{ n: string; title: string; body: string }> = ({ n, title, body }) => (
  <AbsoluteFill style={{ background: BB.blush }}>
    <Signature color={BB.mulberry} y={56} />
    <div style={{ position: "absolute", top: 230, left: 0, right: 0, textAlign: "center" }}>
      <div style={caps(24, BB.rosewood, 9)}>BEAUTY TIP</div>
      <div style={{ ...lat(300, BB.mulberry, 0, 300), lineHeight: 1 }}>{n}</div>
      <div style={{ height: 2, width: 90, background: BB.champagne, margin: "30px auto" }} />
      <div style={ar(76, BB.mulberry, 600)}>{title}</div>
      <div style={{ ...plex(36, BB.ink), marginTop: 20, padding: "0 140px" }}>{body}</div>
    </div>
  </AbsoluteFill>
);

const Quote: React.FC = () => (
  <AbsoluteFill style={{ background: BB.ivory, display: "flex", alignItems: "center", justifyContent: "center" }}>
    <div style={{ position: "absolute", inset: 60, border: `2px solid ${BB.champagne}`, borderRadius: "460px 460px 0 0" }} />
    <div style={{ textAlign: "center", padding: "0 150px" }}>
      <MarkMirror size={120} color={BB.mulberry} accent={BB.champagne} />
      <div style={{ ...ar(72, BB.mulberry, 600), marginTop: 40 }}>الجمال الطبيعي</div>
      <div style={ar(72, BB.rosewood, 500)}>ما بيحتاج مبالغة</div>
      <div style={{ ...caps(22, BB.rosewood, 8), marginTop: 40 }}>BUSHRA BAKIR · BURSA</div>
    </div>
  </AbsoluteFill>
);

export const BBPost: React.FC<{ kind: PostKind }> = ({ kind }) => {
  switch (kind) {
    case "offer": return <Offer />;
    case "service-brow": return <Service photo="brow" en="MICROBLADING" title="حواجب طبيعية" points={["شعرة بشعرة", "شكل بيناسب وجهك", "نتيجة ناعمة وطبيعية"]} />;
    case "service-skin": return <Service photo="treat" en="SKIN CARE" title="عناية بالبشرة" points={["تنظيف عميق", "ميزوثيرابي", "نضارة بتبين من أول جلسة"]} />;
    case "service-lips": return <Service photo="lips" en="SOFT LIPS" title="شفايف ناعمة" points={["حجم طبيعي", "بدون مبالغة", "استشارة قبل كل جلسة"]} />;
    case "tip1": return <Tip n="01" title="قبل جلسة الليزر" body="بأسبوع: لا تقشير، ولا شمس مباشرة على المنطقة." />;
    case "tip2": return <Tip n="02" title="بشرتك بتحكي عنك" body="الترطيب كل يوم أهم من أي كريم غالي." />;
    default: return <Quote />;
  }
};

// ---------- highlight covers (1080×1080) ----------
const ICONS: Record<string, React.ReactNode> = {
  laser: <><path d="M540 300 V560" /><path d="M430 420 L540 560 L650 420" /><circle cx="540" cy="680" r="70" /><path d="M420 680 H340 M740 680 H660" /></>,
  skin: <path d="M540 300 C 640 440, 690 520, 690 600 A150 150 0 0 1 390 600 C 390 520, 440 440, 540 300 Z" />,
  brows: <><path d="M330 520 C 420 420, 600 400, 760 470" /><path d="M380 640 C 460 600, 620 600, 700 640 C 620 700, 460 700, 380 640 Z" /><circle cx="540" cy="642" r="30" /></>,
  lips: <path d="M330 560 C 400 470, 480 480, 540 520 C 600 480, 680 470, 750 560 C 680 680, 400 680, 330 560 Z M330 560 C 450 590, 630 590, 750 560" />,
  offers: <><path d="M360 470 H720 V760 H360 Z" /><path d="M330 400 H750 V470 H330 Z" /><path d="M540 400 V760" /><path d="M540 400 C 480 330, 400 340, 430 400 M540 400 C 600 330, 680 340, 650 400" /></>,
  results: <><path d="M540 300 V780" strokeDasharray="20 18" /><path d="M370 360 A170 230 0 0 0 370 720" /><path d="M710 360 A170 230 0 0 1 710 720" /></>,
};
export const BBHighlight: React.FC<{ icon: keyof typeof ICONS }> = ({ icon }) => (
  <AbsoluteFill style={{ background: BB.blush }}>
    <svg viewBox="0 0 1080 1080" width="1080" height="1080">
      <circle cx="540" cy="540" r="430" fill="none" stroke={BB.champagne} strokeWidth="6" />
      <g fill="none" stroke={BB.mulberry} strokeWidth="18" strokeLinecap="round" strokeLinejoin="round">{ICONS[icon]}</g>
    </svg>
  </AbsoluteFill>
);
const HL_NAMES: [keyof typeof ICONS, string][] = [["laser", "ليزر"], ["skin", "البشرة"], ["brows", "حواجب"], ["lips", "شفايف"], ["offers", "العروض"], ["results", "النتائج"]];

// ---------- story (1080×1920) ----------
export const BBStory: React.FC = () => (
  <AbsoluteFill style={{ background: BB.mulberry }}>
    <ArchPhoto src={ph("face")} w={760} h={1000} x={160} y={300} />
    <div style={{ position: "absolute", top: 120, left: 0, right: 0, display: "flex", justifyContent: "center" }}><MarkMirror size={110} color={BB.ivory} accent={BB.champagne} /></div>
    <div style={{ position: "absolute", top: 1360, left: 0, right: 0, textAlign: "center" }}>
      <div style={ar(84, BB.ivory, 600)}>مواعيد هالأسبوع</div>
      <div style={{ ...plex(40, BB.blush), marginTop: 6 }}>ابعتيلنا رسالة واحجزي مكانك</div>
      <div style={{ ...caps(24, BB.champagne, 9), marginTop: 70 }}>BUSHRA BAKIR · BEAUTY STUDIO · BURSA</div>
    </div>
  </AbsoluteFill>
);

// ---------- Instagram profile preview (1080×1920) ----------
const FEED: (PostKind | string)[] = ["offer", "service-brow", "tip1", "quote", "mk:02-reception", "service-skin", "tip2", "service-lips", "mk:06-mirror"];
const Tile: React.FC<{ k: PostKind | string; w: number }> = ({ k, w }) => (
  <div style={{ width: w, height: w * 1.25, overflow: "hidden", position: "relative", direction: "ltr" }}>
    {k.startsWith("mk:") ? <Img src={mk(k.slice(3))} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : (
      <div style={{ position: "relative", width: 1080, height: 1350, transform: `scale(${w / 1080})`, transformOrigin: "0 0" }}><BBPost kind={k as PostKind} /></div>
    )}
  </div>
);

export const BBProfile: React.FC = () => {
  const tw = (1080 - 6) / 3;
  return (
    <AbsoluteFill style={{ background: "#FFFFFF", color: "#111", fontFamily: AR.plex }}>
      <div style={{ height: 120, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Arial", fontWeight: 700, fontSize: 38 }}>boshra_bekir_guzellik_bursa</div>
      <div style={{ display: "flex", alignItems: "center", padding: "10px 50px", gap: 60, direction: "ltr" }}>
        <div style={{ width: 230, height: 230, borderRadius: "50%", padding: 8, background: `conic-gradient(${BB.champagne}, ${BB.rosewood}, ${BB.champagne})` }}>
          <div style={{ width: "100%", height: "100%", borderRadius: "50%", overflow: "hidden", border: "6px solid #fff" }}>
            <Img src={staticFile("clients/bushra/logo/bb-avatar-blush.svg")} style={{ width: "100%", height: "100%" }} />
          </div>
        </div>
        <div style={{ flex: 1, display: "flex", justifyContent: "space-around", textAlign: "center", fontFamily: "Arial" }}>
          {[["…", "posts"], ["7,466", "followers"], ["4,427", "following"]].map(([a, b]) => <div key={b}><div style={{ fontSize: 40, fontWeight: 700 }}>{a}</div><div style={{ fontSize: 30 }}>{b}</div></div>)}
        </div>
      </div>
      <div style={{ padding: "18px 50px 0", direction: "rtl" }}>
        <div style={{ fontSize: 34, fontWeight: 600 }}>Bushra Bakir · بشرى باكير</div>
        <div style={{ fontSize: 31, lineHeight: 1.55, color: "#222" }}>خبيرة تجميل | ليزر · عناية بالبشرة · مايكروبليدنغ<br />بورصة — الحجز برسالة على الخاص</div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", padding: "40px 40px 30px", direction: "rtl" }}>
        {HL_NAMES.map(([k, n]) => (
          <div key={k} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
            <div style={{ width: 140, height: 140, borderRadius: "50%", overflow: "hidden", border: "3px solid #ddd", direction: "ltr" }}>
              <div style={{ position: "relative", width: 1080, height: 1080, transform: "scale(0.1296)", transformOrigin: "0 0" }}><BBHighlight icon={k} /></div>
            </div>
            <div style={{ fontSize: 26 }}>{n}</div>
          </div>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(3, ${tw}px)`, gap: 3, direction: "rtl" }}>
        {FEED.map((k, i) => <Tile key={i} k={k} w={tw} />)}
      </div>
    </AbsoluteFill>
  );
};
