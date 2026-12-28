import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      screens: { "3xl": "1920px" },
      colors: {
        brand: "#275EED",
        spark: "#F17730",
        navy: "#0B1B4D",
        gold: "#E0A100",
        surface: "var(--surface)",
        ink: "var(--ink)",
        panel: "var(--panel)",
        line: "var(--line)",
        tint: "var(--tint)",
        muted: "var(--muted)",
      },
      fontFamily: { display: ["Sora", "sans-serif"], body: ["Manrope", "sans-serif"] },
    },
  },
  plugins: [],
};
export default config;
