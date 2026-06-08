import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        grade: {
          ink: "oklch(13.5% 0.018 260)",
          panel: "oklch(19% 0.022 260)",
          line: "oklch(100% 0 0 / 0.08)",
          mist: "oklch(96% 0.01 255 / 0.72)",
          dim: "oklch(76% 0.018 255 / 0.64)",
          accent: "oklch(88% 0.008 250)",
          warm: "oklch(78% 0.11 58)",
        },
      },
      boxShadow: {
        glass: "0 18px 55px oklch(8% 0.02 260 / 0.45), inset 0 1px 0 oklch(100% 0 0 / 0.08)",
        glow: "0 0 36px oklch(72% 0.14 198 / 0.22)",
      },
      transitionTimingFunction: {
        expo: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
} satisfies Config;
