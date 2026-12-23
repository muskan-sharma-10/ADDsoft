import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/app/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        sm: "1.75rem",
        lg: "2.5rem",
        xl: "3.5rem",
      },
      screens: {
        "2xl": "1520px",
      },
    },
    extend: {
      colors: {
        charcoal: {
          DEFAULT: "#111210",
          deep: "#0B0C0A",
          soft: "#171816",
          elevated: "#1E201D",
        },
        warm: {
          DEFAULT: "#F4F3EF",
          light: "#FAF9F6",
          muted: "#E8E6DF",
        },
        stonegrey: "#B6B6B0",
        steel: {
          DEFAULT: "#777B7B",
          dark: "#565A5A",
          accent: "#B8C5C9",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-manrope)", "var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-ibm-mono)", "ui-monospace", "monospace"],
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
        cinema: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 48s linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
