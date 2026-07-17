import type { Config } from "tailwindcss";

// Les Terrasses Du Beldi — token architecture named after the venue's own
// materials (see BRAND.md §3). Canvas IS the sun-baked ochre plaster; terracotta
// is the dominant/primary; evening indigo carries the night sections. Deliberately
// NOT the riad cream/oat/sand skeleton — every value traces to a real photo.
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        plaster: "#F3E4C6", // base canvas — sun-baked ochre facade plaster
        "plaster-deep": "#EAD6AF", // slightly deeper plaster for section banding
        straw: "#EBDCB9", // rattan / woven / bread — card & surface tint
        clay: "#2E1D12", // roasted clay brown — primary ink (not black)
        "clay-soft": "#5A4230", // muted brown for secondary text
        terracotta: "#B14A2A", // clay tagine / medina brick — PRIMARY / CTA
        "terracotta-deep": "#8F3A20", // hover / pressed
        saffron: "#DE9A38", // turmeric / golden-hour sky / menu gold
        zellij: "#4E7A5C", // green-and-white floor tiles / mint — secondary accent
        "zellij-deep": "#3C6248",
        rose: "#D68A8B", // the house rose-tinted couscous — small pop accent
        indigo: "#20304A", // twilight rooftop — deep sections / footer
        "indigo-deep": "#17233A",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      maxWidth: {
        shell: "1180px", // container width (distinct from riad 1240px)
      },
      letterSpacing: {
        eyebrow: "0.22em", // kicker tracking (distinct from riad 0.32em)
      },
      boxShadow: {
        lift: "0 18px 40px -24px rgba(46,29,18,0.45)", // warm clay lift
        "lift-lg": "0 30px 70px -30px rgba(46,29,18,0.55)",
        inset: "inset 0 0 0 1px rgba(46,29,18,0.08)",
      },
      borderRadius: {
        arch: "1.6rem",
      },
      backgroundImage: {
        "sunset-wash":
          "linear-gradient(180deg, rgba(222,154,56,0.00) 0%, rgba(222,154,56,0.10) 45%, rgba(177,74,42,0.14) 100%)",
      },
      transitionTimingFunction: {
        // Beldi signature: a brisk, strong ease-out-quint deceleration (lively
        // via timing + travel, not via bounce).
        buoyant: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        drift: {
          "0%": { transform: "scale(1.06) translateY(0)" },
          "100%": { transform: "scale(1.12) translateY(-2%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
