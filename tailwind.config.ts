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
        sm: "1.5rem",
        lg: "2rem",
        xl: "2.5rem",
      },
      screens: {
        "2xl": "1360px",
      },
    },
    extend: {
      colors: {
        navy: {
          DEFAULT: "#080F20",
          950: "#050A16",
          900: "#080F20",
          800: "#0D1A33",
          700: "#142B4D",
          600: "#1E3A66",
        },
        electric: {
          DEFAULT: "#526FFF",
          50: "#EEF2FF",
          100: "#E0E7FF",
          200: "#C7D2FE",
          300: "#A5B4FC",
          400: "#7B93FF",
          500: "#526FFF",
          600: "#3B55E6",
          700: "#2E43C2",
        },
        violet: {
          DEFAULT: "#8B5CF6",
          400: "#A78BFA",
          500: "#8B5CF6",
          600: "#7C3AED",
        },
        cloud: "#F5F7FB",
        ink: {
          DEFAULT: "#0B1221",
          muted: "#4A5568",
          subtle: "#6B788E",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-plus-jakarta)", "var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 4px 24px -4px rgba(8, 15, 32, 0.06)",
        card: "0 10px 40px -10px rgba(8, 15, 32, 0.08)",
        elevated: "0 20px 60px -15px rgba(8, 15, 32, 0.14)",
        glow: "0 0 40px -10px rgba(82, 111, 255, 0.45)",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
      keyframes: {
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "pulse-subtle": {
          "0%, 100%": { opacity: "0.45" },
          "50%": { opacity: "0.75" },
        },
        "marquee": {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.5s ease-out forwards",
        "float-slow": "float-slow 6s ease-in-out infinite",
        "pulse-subtle": "pulse-subtle 5s ease-in-out infinite",
        "marquee": "marquee 36s linear infinite",
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #526FFF 0%, #8B5CF6 100%)",
        "navy-gradient": "linear-gradient(160deg, #080F20 0%, #0F203E 55%, #142B4D 100%)",
        "subtle-grid":
          "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
        "light-grid":
          "linear-gradient(to right, rgba(8,15,32,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(8,15,32,0.035) 1px, transparent 1px)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
