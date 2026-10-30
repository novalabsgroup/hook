/** Nova Labs tokens (brand/BRAND.md). Surfaces switch with the .dark class via CSS variables. */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        maroon: "#5B1817",
        crimson: "#660B15",
        ink: "#10141C",
        olive: "#B8B441",
        gold: "#D8A528",
        slate: "#5B5E5C",
        mauve: "#B7AAB1",
        stone: "#C0B3A0",
        bg: "rgb(var(--bg) / <alpha-value>)",
        panel: "rgb(var(--panel) / <alpha-value>)",
        raised: "rgb(var(--raised) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        fg: "rgb(var(--fg) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
      },
      fontFamily: {
        display: ["Amin", "IBM Plex Sans Arabic", "sans-serif"],
        sans: ["IBM Plex Sans Arabic", "Segoe UI", "Tahoma", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgb(0 0 0 / 0.04), 0 8px 24px -12px rgb(0 0 0 / 0.18)",
        lift: "0 24px 60px -20px rgb(0 0 0 / 0.45)",
      },
    },
  },
  plugins: [],
};
