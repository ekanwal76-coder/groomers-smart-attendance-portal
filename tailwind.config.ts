import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#0057B8",
          cyan: "#00AEEF",
          ink: "#0F172A",
          canvas: "#F8FAFC",
        },
        success: "#22C55E",
        warning: "#F59E0B",
        danger: "#EF4444",
        gold: "#FBBF24",
      },
      fontFamily: {
        display: ["var(--font-space)", "sans-serif"],
        sans: ["var(--font-inter)", "sans-serif"],
        quote: ["var(--font-playfair)", "serif"],
      },
      boxShadow: {
        soft: "0 18px 48px -30px rgba(15, 23, 42, .24)",
        card: "0 1px 2px rgba(15, 23, 42, .04), 0 10px 30px -20px rgba(15, 23, 42, .2)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
    },
  },
  plugins: [],
};

export default config;
