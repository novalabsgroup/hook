import { loadFont } from "@remotion/google-fonts/Cairo";

// Nova Labs look: dark navy/black + Nova red + gold touches
export const C = {
  bg: "#070b16",
  navy: "#0d1430",
  red: "#e3172d",
  gold: "#f2b84b",
  white: "#ffffff",
  glass: "rgba(7, 11, 22, 0.72)",
};

export const { fontFamily } = loadFont("normal", {
  weights: ["700", "900"],
  subsets: ["arabic", "latin"],
});

export const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

export const textShadow =
  "0 4px 0 rgba(0,0,0,0.55), 0 0 24px rgba(0,0,0,0.65)";
