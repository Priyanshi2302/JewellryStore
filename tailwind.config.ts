import type { Config } from "tailwindcss";

export const rajatTokens = {
  colors: {
    ink: "#211b17",
    espresso: "#3a2921",
    cocoa: "#6f5547",
    taupe: "#9d8576",
    pearl: "#fbf7f0",
    porcelain: "#fffdf8",
    linen: "#eee3d6",
    mint: "#d7ece7",
    sage: "#8da79d",
    blush: "#ead0c8",
    garnet: "#7d2636",
    gold: "#b8945d",
    champagne: "#e7cfaa",
  },
  fontFamily: {
    display: ["Cormorant Garamond", "Georgia", "serif"],
    sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
  },
};

const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: rajatTokens.colors,
      fontFamily: rajatTokens.fontFamily,
      boxShadow: {
        soft: "0 24px 80px rgba(58, 41, 33, 0.14)",
      },
      letterSpacing: {
        label: "0.14em",
      },
      maxWidth: {
        page: "1440px",
      },
    },
  },
  plugins: [],
};

export default config;
