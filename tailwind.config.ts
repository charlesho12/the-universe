import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        universe: {
          bg:          "#040506",
          navy:        "#060B14",
          panel:       "#0A0F1A",
          border:      "#1A2840",
          amber:       "#F59E0B",
          "amber-dim": "#78450A",
          cyan:        "#22D3EE",
          "cyan-dim":  "#0E4F5C",
          green:       "#10B981",
          red:         "#EF4444",
          text:        "#CBD5E1",
          muted:       "#475569",
        },
      },
      fontFamily: {
        mono: ["var(--font-jetbrains)", "JetBrains Mono", "Fira Code", "monospace"],
      },
      keyframes: {
        fadeIn: {
          "0%":   { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulse: {
          "0%, 100%": { opacity: "1" },
          "50%":      { opacity: "0.4" },
        },
        scanline: {
          "0%":   { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
        glowPulse: {
          "0%, 100%": { boxShadow: "0 0 4px rgba(245,158,11,0.3)" },
          "50%":      { boxShadow: "0 0 12px rgba(245,158,11,0.6)" },
        },
      },
      animation: {
        "fade-in":    "fadeIn 0.4s ease-out forwards",
        "pulse-dot":  "pulse 2s ease-in-out infinite",
        "scanline":   "scanline 8s linear infinite",
        "glow-pulse": "glowPulse 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
