import type { Config } from "tailwindcss";
import { fontFamily } from "tailwindcss/defaultTheme";

const config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      // Flat, saturated card colours; everything sits on black with black outlines.
      colors: {
        sky: "#D4EAFF",
        blue: "#4DA2FF",
        yellow: "#FFD731",
        green: "#55DB9C",
        orange: "#FF5A1F",
        lilac: "#E9CCFF",
        violet: "#5240E0",
      },
      fontFamily: {
        sans: ["var(--font-sans)", ...fontFamily.sans],
        mono: ["var(--font-mono)", ...fontFamily.mono],
      },
      keyframes: {
        marquee: { to: { transform: "translateX(-50%)" } },
        "marquee-y": { to: { transform: "translateY(-50%)" } },
        bob: { "50%": { transform: "translateY(-10px)" } },
      },
      animation: {
        marquee: "marquee var(--marquee, 40s) linear infinite",
        "marquee-y": "marquee-y var(--marquee, 60s) linear infinite",
        bob: "bob 4s ease-in-out infinite",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
} satisfies Config;

export default config;
