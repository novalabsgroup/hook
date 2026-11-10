// Demo identity «بُنّ — BUNN COFFEE» (9/11): a Nova CONCEPT used to show the identity process being built on
// screen (font pick, palette, 3 logo concepts, mockups). Not a client — on screen it is labelled «مثال».
// Pure SVG/CSS, 0 credits.
import React from "react";
import { Img, interpolate, staticFile } from "remotion";
import { clamp } from "./brand";
import { FONTS } from "./novafonts";

export const BUNN = { espresso: "#2B1A12", cream: "#F3E5CF", terra: "#C8643B", sage: "#8C9A78", kraft: "#C9A27A" };
export const BUNN_FONT = FONTS.lalezar;
const LAT = FONTS.alexandria;

const dash = (p: number) => ({ pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - p });

/** Coffee-bean mark. draw 0→1 strokes it, fill 0→1 fills it. */
export const BeanMark: React.FC<{ size: number; color?: string; draw?: number; fill?: number; stroke?: number }> = ({ size, color = BUNN.espresso, draw = 1, fill = 1, stroke = 9 }) => (
  <svg width={size} height={size} viewBox="-110 -110 220 220" style={{ overflow: "visible" }}>
    <g transform="rotate(-28)">
      <path d="M0,-92 A62,92 0 1,1 0,92 A62,92 0 1,1 0,-92" fill={color} fillOpacity={fill} stroke={color} strokeWidth={stroke} {...dash(draw)} />
      <path d="M0,-84 C-34,-40 34,40 0,84" fill="none" stroke={fill > 0.5 ? BUNN.cream : color} strokeWidth={stroke * 1.2} strokeLinecap="round" {...dash(draw)} />
    </g>
  </svg>
);

/** Concept B: cup mark. */
export const CupMark: React.FC<{ size: number; color?: string; draw?: number }> = ({ size, color = BUNN.espresso, draw = 1 }) => (
  <svg width={size} height={size} viewBox="-110 -110 220 220" style={{ overflow: "visible" }}>
    <g fill="none" stroke={color} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round">
      <path d="M-62,-28 L62,-28 L50,70 Q47,84 34,84 L-34,84 Q-47,84 -50,70 Z" {...dash(draw)} />
      <path d="M60,-8 Q98,-8 94,22 Q90,46 54,46" {...dash(draw)} />
      <path d="M-22,-48 Q-34,-70 -22,-92" {...dash(draw)} />
      <path d="M12,-48 Q0,-70 12,-92" {...dash(draw)} />
    </g>
  </svg>
);

/** Concept C: «ب» monogram in a ring. */
export const MonoMark: React.FC<{ size: number; color?: string; draw?: number }> = ({ size, color = BUNN.espresso, draw = 1 }) => (
  <svg width={size} height={size} viewBox="-110 -110 220 220" style={{ overflow: "visible" }}>
    <path d="M0,-92 A92,92 0 1,1 0,92 A92,92 0 1,1 0,-92" fill="none" stroke={color} strokeWidth={8} {...dash(draw)} />
    <text x="0" y="40" textAnchor="middle" fontFamily={BUNN_FONT.family} fontSize={130} fill={color} opacity={interpolate(draw, [0.5, 1], [0, 1], clamp)}>ب</text>
  </svg>
);

/** Word mark «بُنّ» + BUNN COFFEE. */
export const BunnWord: React.FC<{ size: number; color?: string; sub?: boolean; font?: { family: string; weight: number; scale: number } }> = ({ size, color = BUNN.espresso, sub = true, font = BUNN_FONT }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", lineHeight: 1 }}>
    <div style={{ fontFamily: font.family, fontWeight: font.weight, fontSize: size * font.scale, color, direction: "rtl", paddingTop: size * 0.12, paddingBottom: size * 0.05 }}>بُنّ</div>
    {sub ? <div style={{ fontFamily: LAT.family, fontWeight: 900, fontSize: size * 0.13, letterSpacing: size * 0.05, color, direction: "ltr", marginTop: size * 0.04 }}>BUNN COFFEE</div> : null}
  </div>
);

/** Horizontal lockup: bean + word. */
export const BunnLockup: React.FC<{ size: number; color?: string; markColor?: string }> = ({ size, color = BUNN.espresso, markColor }) => (
  <div style={{ display: "flex", alignItems: "center", gap: size * 0.12, direction: "rtl" }}>
    <BeanMark size={size * 0.9} color={markColor ?? color} />
    <BunnWord size={size} color={color} />
  </div>
);

// ---------------- mockups ----------------
const paper = (base: string) => `linear-gradient(135deg, rgba(255,255,255,0.18), rgba(0,0,0,0.08)), ${base}`;

/** Business card, 3D flip: flip 0 = back (terracotta mark) facing, 1 = front (lockup). */
export const BizCard: React.FC<{ w?: number; flip: number; tilt?: number }> = ({ w = 640, flip, tilt = 10 }) => {
  const h = w * 0.58;
  const face: React.CSSProperties = { position: "absolute", inset: 0, borderRadius: 18, backfaceVisibility: "hidden", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 40px 80px rgba(0,0,0,0.6)" };
  return (
    <div style={{ width: w, height: h, perspective: 1800 }}>
      <div style={{ position: "relative", width: "100%", height: "100%", transformStyle: "preserve-3d", transform: `rotateX(${tilt}deg) rotateY(${180 - flip * 180}deg)` }}>
        <div style={{ ...face, background: paper(BUNN.cream) }}><BunnLockup size={w * 0.3} /></div>
        <div style={{ ...face, background: paper(BUNN.terra), transform: "rotateY(180deg)" }}><BeanMark size={w * 0.3} color={BUNN.cream} /></div>
      </div>
    </div>
  );
};

/** Take-away cup with a terracotta sleeve and the bean mark. */
export const Cup: React.FC<{ h?: number }> = ({ h = 360 }) => (
  <svg width={h * 0.7} height={h} viewBox="0 0 140 200" style={{ overflow: "visible", filter: "drop-shadow(0 30px 40px rgba(0,0,0,0.55))" }}>
    <defs><linearGradient id="cupG" x1="0" x2="1"><stop offset="0" stopColor="#d9cbb4" /><stop offset="0.45" stopColor={BUNN.cream} /><stop offset="1" stopColor="#cdbda5" /></linearGradient></defs>
    <rect x="12" y="8" width="116" height="16" rx="6" fill={BUNN.espresso} />
    <path d="M18 24 L122 24 L110 196 L30 196 Z" fill="url(#cupG)" />
    <path d="M22 70 L118 70 L113 140 L27 140 Z" fill={BUNN.terra} />
    <g transform="translate(70 105) scale(0.27)"><path transform="rotate(-28)" d="M0,-92 A62,92 0 1,1 0,92 A62,92 0 1,1 0,-92" fill={BUNN.cream} /><path transform="rotate(-28)" d="M0,-84 C-34,-40 34,40 0,84" fill="none" stroke={BUNN.terra} strokeWidth={11} /></g>
  </svg>
);

/** Kraft paper bag with the lockup. */
export const Bag: React.FC<{ h?: number }> = ({ h = 380 }) => (
  <div style={{ position: "relative", width: h * 0.72, height: h, filter: "drop-shadow(0 30px 40px rgba(0,0,0,0.55))" }}>
    <svg width="100%" height="100%" viewBox="0 0 144 200" style={{ position: "absolute", inset: 0 }}>
      <path d="M44 40 Q44 8 72 8 Q100 8 100 40" fill="none" stroke="#6b4a33" strokeWidth={6} />
      <path d="M10 40 L134 40 L138 196 L6 196 Z" fill={BUNN.kraft} />
      <path d="M10 40 L134 40 L132 52 L12 52 Z" fill="rgba(0,0,0,0.12)" />
    </svg>
    <div style={{ position: "absolute", top: "38%", left: 0, right: 0, display: "flex", justifyContent: "center" }}><BunnWord size={h * 0.22} color={BUNN.espresso} /></div>
  </div>
);

/** Shop front: awning + neon sign (light 0→1 flickers on) + warm window. */
export const Storefront: React.FC<{ light: number; flicker: number }> = ({ light, flicker }) => {
  const on = light * flicker;
  return (
    <div style={{ position: "relative", width: 1080, height: 1000 }}>
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, ${BUNN.espresso}, #1a0f0a)` }} />
      {/* sign board */}
      <div style={{ position: "absolute", top: 60, left: 150, right: 150, height: 230, borderRadius: 20, background: "#20140e", border: `4px solid rgba(201,162,122,0.5)`, display: "flex", alignItems: "center", justifyContent: "center", gap: 40, direction: "rtl", boxShadow: `0 0 ${120 * on}px rgba(243,229,207,${0.35 * on})` }}>
        <div style={{ filter: `drop-shadow(0 0 ${22 * on}px rgba(255,200,140,${on}))`, opacity: 0.35 + 0.65 * on }}><BeanMark size={150} color={BUNN.cream} fill={0} stroke={8} /></div>
        <div style={{ fontFamily: BUNN_FONT.family, fontSize: 170 * BUNN_FONT.scale, color: on > 0.5 ? "#FFF4E2" : "#6b5a4a", textShadow: `0 0 ${14 * on}px #fff, 0 0 ${40 * on}px rgba(255,190,120,0.9), 0 0 ${90 * on}px rgba(200,100,59,0.8)`, paddingTop: 30 }}>بُنّ</div>
      </div>
      {/* awning */}
      <svg width="1080" height="190" viewBox="0 0 1080 190" style={{ position: "absolute", top: 330 }}>
        {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${i * 90} 0 h90 v140 q-45 50 -90 0 z`} fill={i % 2 ? BUNN.cream : BUNN.terra} />)}
      </svg>
      {/* window + door */}
      <div style={{ position: "absolute", top: 540, left: 90, width: 560, height: 420, borderRadius: 10, background: `radial-gradient(ellipse at 50% 30%, rgba(255,196,120,${0.25 + 0.6 * on}), rgba(80,40,20,0.9))`, border: "10px solid #120a06" }}>
        <div style={{ position: "absolute", top: 120, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: 0.85 }}><BeanMark size={150} color={BUNN.cream} fill={0} stroke={7} /></div>
      </div>
      <div style={{ position: "absolute", top: 540, left: 700, width: 290, height: 460, borderRadius: "10px 10px 0 0", background: "#3a2418", border: "10px solid #120a06" }}>
        <div style={{ position: "absolute", top: 210, left: 30, width: 14, height: 60, borderRadius: 7, background: "#D8A528" }} />
      </div>
    </div>
  );
};

/** The «before»: a cheap clip-art logo (default fonts, clashing colours) — what we fix. */
export const OldLogo: React.FC<{ w?: number }> = ({ w = 560 }) => (
  <div style={{ width: w, height: w * 0.56, background: "#ffffff", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", gap: 18, boxShadow: "0 30px 60px rgba(0,0,0,0.6)", rotate: "-3deg" }}>
    <svg width={w * 0.24} height={w * 0.24} viewBox="0 0 100 100">
      <rect x="18" y="35" width="50" height="50" rx="4" fill="#2ecc40" stroke="#ff00aa" strokeWidth="4" />
      <path d="M68 45 q22 0 18 18 q-3 12 -18 10" fill="none" stroke="#ff00aa" strokeWidth="6" />
      <path d="M30 28 q-6 -10 0 -20 M45 28 q-6 -10 0 -20" stroke="#3b82f6" strokeWidth="5" fill="none" />
    </svg>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", lineHeight: 1 }}>
      <div style={{ fontFamily: "'Comic Sans MS', 'Comic Sans', cursive", fontSize: w * 0.105, fontWeight: 700, background: "linear-gradient(180deg,#ff3b3b,#ffd400)", WebkitBackgroundClip: "text", color: "transparent", WebkitTextStroke: "1.5px #1b3cff" }}>Coffee Shop</div>
      <div style={{ fontFamily: "'Times New Roman', serif", fontSize: w * 0.05, color: "#7a00ff", marginTop: 8 }}>Best Coffee in Town!!!</div>
    </div>
  </div>
);

// ---------------- photoreal mockups (9/11, Salah: «لو مستخدم higgsfield كانت طلعت أكثر واقعية») ----------------
// Blank cut-out objects from gpt_image_2_6 (public/elements/process2) + OUR exact logo on top (AI garbles Arabic).
const el = (n: string) => staticFile(`elements/process2/${n}.png`);

/** Real card, 3D flip: flip 0 = terracotta back facing, 1 = cream front with the lockup. */
export const BizCardReal: React.FC<{ w?: number; flip: number; tilt?: number }> = ({ w = 660, flip, tilt = 10 }) => {
  const h = w * 0.58;
  const face: React.CSSProperties = { position: "absolute", inset: 0, backfaceVisibility: "hidden", display: "flex", alignItems: "center", justifyContent: "center", filter: "drop-shadow(0 40px 50px rgba(0,0,0,0.6))" };
  return (
    <div style={{ width: w, height: h, perspective: 1800 }}>
      <div style={{ position: "relative", width: "100%", height: "100%", transformStyle: "preserve-3d", transform: `rotateX(${tilt}deg) rotateY(${180 - flip * 180}deg)` }}>
        <div style={face}><Img src={el("card-front")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} /><div style={{ position: "relative", mixBlendMode: "multiply" }}><BunnLockup size={w * 0.3} /></div></div>
        <div style={{ ...face, transform: "rotateY(180deg)" }}><Img src={el("card-back")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} /><div style={{ position: "relative", opacity: 0.92 }}><BeanMark size={w * 0.3} color={BUNN.cream} /></div></div>
      </div>
    </div>
  );
};

/** Real take-away cup, bean mark printed on the terracotta sleeve. */
export const CupReal: React.FC<{ h?: number }> = ({ h = 430 }) => (
  <div style={{ position: "relative", width: h * 0.672, height: h, filter: "drop-shadow(0 30px 36px rgba(0,0,0,0.55))" }}>
    <Img src={el("cup")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
    <div style={{ position: "absolute", top: h * 0.547 - h * 0.11, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: 0.9 }}><BeanMark size={h * 0.22} color={BUNN.cream} /></div>
  </div>
);

/** Real kraft bag, word mark printed (multiply) on the front panel. */
export const BagReal: React.FC<{ h?: number }> = ({ h = 450 }) => (
  <div style={{ position: "relative", width: h * 0.672, height: h, filter: "drop-shadow(0 30px 36px rgba(0,0,0,0.55))" }}>
    <Img src={el("bag")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
    <div style={{ position: "absolute", top: h * 0.47, left: 0, right: h * 0.03, display: "flex", justifyContent: "center", mixBlendMode: "multiply", opacity: 0.92 }}><BunnWord size={h * 0.2} color={BUNN.espresso} /></div>
  </div>
);

/** Real shop front at night; the empty sign board (y 90–232 at 1080 px) gets our neon «بُنّ» that flickers on. */
export const StorefrontReal: React.FC<{ light: number; flicker: number }> = ({ light, flicker }) => {
  const on = light * flicker;
  return (
    <div style={{ position: "relative", width: 1080, height: 1080 }}>
      <Img src={el("storefront")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", filter: `brightness(${0.55 + 0.45 * light})` }} />
      <div style={{ position: "absolute", top: 92, left: 80, width: 940, height: 138, display: "flex", alignItems: "center", justifyContent: "center", gap: 34, direction: "rtl" }}>
        <div style={{ filter: `drop-shadow(0 0 ${18 * on}px rgba(255,200,140,${on}))`, opacity: 0.3 + 0.7 * on }}><BeanMark size={112} color="#FFF1DC" fill={0} stroke={9} /></div>
        <div style={{ fontFamily: BUNN_FONT.family, fontSize: 140 * BUNN_FONT.scale, color: on > 0.5 ? "#FFF4E2" : "#5e4a3a", textShadow: `0 0 ${12 * on}px #fff, 0 0 ${34 * on}px rgba(255,190,120,0.95), 0 0 ${80 * on}px rgba(200,100,59,0.85)`, paddingTop: 26 }}>بُنّ</div>
      </div>
    </div>
  );
};
