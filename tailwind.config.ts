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
        bg: "#0B0F0E",
        panel: "#11181E",
        "panel-2": "#161E26",
        surface: "#1C2530",
        border: "#243040",
        text: "#E7ECE9",
        "text-muted": "#7A8B8E",
        "text-dim": "#4A5A5E",
        green: "#3DDC84",
        amber: "#F4B740",
        red: "#FF5C5C",
        blue: "#5B9CF6",
        purple: "#A78BFA",
      },
      fontFamily: {
        mono: ["var(--font-jetbrains)", "JetBrains Mono", "monospace"],
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
      },
      animation: {
        "cursor-blink": "cursor-blink 1s step-end infinite",
        "scan-line": "scan-line 3s linear infinite",
        "fade-up": "fade-up 0.6s ease forwards",
        "progress-fill": "progress-fill 0.4s ease forwards",
        "pulse-green": "pulse-green 2s ease-in-out infinite",
      },
      keyframes: {
        "cursor-blink": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        "scan-line": {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "progress-fill": {
          "0%": { width: "0%" },
          "100%": { width: "100%" },
        },
        "pulse-green": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(61,220,132,0.3)" },
          "50%": { boxShadow: "0 0 0 8px rgba(61,220,132,0)" },
        },
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(rgba(36,48,64,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(36,48,64,0.4) 1px, transparent 1px)",
        "noise": "url('/noise.svg')",
      },
      backgroundSize: {
        "grid": "32px 32px",
      },
    },
  },
  plugins: [],
};

export default config;
