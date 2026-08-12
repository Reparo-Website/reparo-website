import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: "#7C3AED",
          hover: "#6D28D9",
          light: "#EDE9FE",
          muted: "#A78BFA",
        },
        surface: "#FAFAFA",
        success: "#059669",
        warning: "#D97706",
        danger: "#DC2626",
        // Dark hero tokens
        hero: {
          bg: "#07070F",
          surface: "rgba(255,255,255,0.05)",
          border: "rgba(255,255,255,0.08)",
          muted: "rgba(255,255,255,0.4)",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-instrument-serif)", "Georgia", "serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
        script: ["var(--font-caveat)", "cursive"],
      },
      letterSpacing: {
        tighter: "-0.02em",
      },
      maxWidth: {
        container: "1200px",
      },
    },
  },
  plugins: [],
};
export default config;
