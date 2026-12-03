import type { Config } from "tailwindcss";
import { fontFamily } from "tailwindcss/defaultTheme";

const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: token("bg"),
        "bg-subtle": token("bg-subtle"),
        "bg-highlight": token("bg-highlight"),
        fg: token("fg"),
        "text-regular": token("text-regular"),
        "text-subtle": token("text-subtle"),
        "border-bold": token("border-bold"),
        "border-subtle": token("border-subtle"),
        "border-highlight": token("border-highlight"),
        "button-bg": "var(--button-bg)",
        purple: "#584DFF",
        "dark-purple": "#100037",
        "cool-grey": "#EDF1F5",
      },
      fontFamily: {
        serif: ["var(--font-serif)", ...fontFamily.serif],
        sans: ["var(--font-sans)", ...fontFamily.sans],
        mono: ["var(--font-mono)", ...fontFamily.mono],
      },
      fontSize: {
        "display-xl": ["clamp(3.5rem, 2rem + 7.5vw, 9rem)", { lineHeight: "1", letterSpacing: "-0.02em", fontWeight: "260" }],
        "display-l": ["clamp(2.75rem, 2.2rem + 2vw, 4rem)", { lineHeight: "1.15", letterSpacing: "-0.015em", fontWeight: "300" }],
        "display-m": ["clamp(2rem, 1.6rem + 1.4vw, 2.75rem)", { lineHeight: "1.18", letterSpacing: "-0.02em", fontWeight: "240" }],
        "serif-s": ["1.375rem", { lineHeight: "1.2" }],
        "sans-giant": ["clamp(5rem, 2rem + 11vw, 12.5rem)", { lineHeight: "1", letterSpacing: "-0.04em" }],
        "body-l": ["clamp(1.125rem, 1rem + 0.4vw, 1.25rem)", { lineHeight: "1.45" }],
        body: ["1rem", { lineHeight: "1.5" }],
        small: [".8125rem", { lineHeight: "1.4" }],
        label: [".75rem", { lineHeight: "1.3", letterSpacing: ".02em" }],
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.215, 0.61, 0.355, 1)",
      },
      // Prose reads the semantic tokens, so it follows whatever data-theme the article sits in.
      typography: {
        DEFAULT: {
          css: {
            "--tw-prose-body": "rgb(var(--text-regular))",
            "--tw-prose-headings": "rgb(var(--fg))",
            "--tw-prose-links": "rgb(var(--fg))",
            "--tw-prose-bold": "rgb(var(--fg))",
            "--tw-prose-quotes": "rgb(var(--fg))",
            "--tw-prose-code": "rgb(var(--fg))",
            "--tw-prose-pre-code": "rgb(var(--fg))",
            "--tw-prose-pre-bg": "rgb(var(--bg-subtle))",
            "--tw-prose-counters": "rgb(var(--text-subtle))",
            "--tw-prose-captions": "rgb(var(--text-subtle))",
            "--tw-prose-bullets": "rgb(var(--border-subtle))",
            "--tw-prose-hr": "rgb(var(--border-subtle))",
            "h1, h2, h3, h4": { fontFamily: "var(--font-serif)", fontWeight: "300" },
          },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
} satisfies Config;

export default config;
