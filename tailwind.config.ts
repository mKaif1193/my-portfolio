import type { Config } from "tailwindcss";
import { night, paper } from "./src/lib/tokens";

const config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        tight: ["var(--font-inter-tight)", "var(--font-inter)", "sans-serif"],
        grotesk: ["var(--font-space-grotesk)", "var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        paper: "1120px",
        night: "1160px",
      },
      colors: {
        // Design tokens from DESIGN.md section 1, defined in src/lib/tokens.ts
        paper,
        night,
      },
    },
  },
  plugins: [],
} satisfies Config;

export default config;
