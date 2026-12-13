import type { Config } from "tailwindcss"

const config: Config = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#ffffff",
        mist: "#f7f8fa",
        ink: "#16202e",
        "ink-soft": "#344054",
        muted: "#667085",
        line: "#e6e9ef",
        brand: {
          DEFAULT: "#1f5a9e",
          deep: "#173f73",
          light: "#7db2ea",
          tint: "#eff5fc",
        },
      },
      fontFamily: {
        display: ["'Noto Serif SC'", "serif"],
        serif: ["'Cormorant Garamond'", "serif"],
        sans: ["'Noto Sans SC'", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      boxShadow: {
        card: "0 1px 3px rgba(16,24,40,0.06), 0 1px 2px rgba(16,24,40,0.04)",
        lift: "0 12px 32px rgba(16,24,40,0.10)",
      },
    },
  },
  plugins: [],
}

export default config
