import type { Config } from "tailwindcss";

/**
 * The palette is taken from the viridis ramp PRAMANA uses in its own exposure figure:
 * perceptually uniform, monotone in lightness, and legible in greyscale. Tying the site to
 * the tool's actual output rather than inventing a brand palette keeps the two consistent.
 */
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#05060a", soft: "#0a0c14", raised: "#11141f" },
        viridis: {
          900: "#440154",
          700: "#3b528b",
          500: "#21918c",
          300: "#5ec962",
          100: "#fde725",
        },
        bone: { DEFAULT: "#e8e9ee", dim: "#9aa1b4", faint: "#5b6478" },
        alarm: "#ff5a4e",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: { tightest: "-0.045em" },
    },
  },
  plugins: [],
} satisfies Config;
