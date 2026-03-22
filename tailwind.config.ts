import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sky: "#C3D7EA",
        captain: "#4173B0",
        navy: "#2B4C6D",
        rose: "#EABCB5",
        poppy: "#EB8861",
        sunshine: "#EDCE7A",
        muted: "#7A8FA3",
      },
      fontFamily: {
        display: ["Cormorant Garamond", "Georgia", "serif"],
        sans: ["DM Sans", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 2px 16px rgba(43,76,109,0.10)",
      },
    },
  },
  plugins: [],
};

export default config;
