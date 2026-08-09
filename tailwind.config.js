/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Coinbase-style vivid blue ramp (#0052FF primary) — confident fintech accent.
        blue: {
          50: "#EBF0FF",
          100: "#C9D9FF",
          200: "#97B4FF",
          300: "#5C8BFF",
          400: "#2E66FF",
          500: "#0052FF",
          600: "#0046DB",
          700: "#0038AE",
          800: "#002A82",
          900: "#001A52",
        },
        // Light neutral page surface (Coinbase-style cool gray) replacing warm cream.
        cream: {
          DEFAULT: "#F7F8F9",
          pill: "#EEF1F5",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "system-ui",
          "-apple-system",
          '"PingFang SC"',
          '"HarmonyOS Sans"',
          '"Microsoft YaHei"',
          "sans-serif",
        ],
        // Coinbase-equivalent monospace — used for every numeric display.
        mono: [
          "DM Mono",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Consolas",
          "monospace",
        ],
      },
      boxShadow: {
        // Neutral, near-black shadows (Coinbase minimal-depth philosophy).
        soft: "0 2px 8px -2px rgb(10 11 13 / 0.06), 0 1px 3px 0 rgb(0 0 0 / 0.04)",
        lift: "0 8px 24px -4px rgb(10 11 13 / 0.10), 0 2px 6px -2px rgb(0 0 0 / 0.05)",
      },
      borderRadius: {
        card: "10px",
      },
    },
  },
  plugins: [],
};
