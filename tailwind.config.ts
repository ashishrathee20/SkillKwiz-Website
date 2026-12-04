import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#00418d",
          dark: "#042578",
          light: "#335f92",
          lighter: "#c3dfff",
          red: "#f73e5d",
          yellow: "#f6c648",
          purple: "#69226f",
          ink: "#272727",
        },
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "pop-in": {
          from: { opacity: "0", transform: "translateY(12px) scale(0.96)" },
          to: { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        "slide-down": {
          from: { opacity: "0", transform: "translateY(-8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        progress: {
          from: { transform: "scaleX(0)" },
          to: { transform: "scaleX(1)" },
        },
      },
      animation: {
        float: "float 4s ease-in-out infinite",
        "float-delay-1": "float 4s ease-in-out 1s infinite",
        "float-delay-2": "float 4s ease-in-out 2s infinite",
        "fade-in": "fade-in 200ms ease-out both",
        "pop-in": "pop-in 250ms cubic-bezier(0.2, 0.8, 0.3, 1) both",
        "slide-down": "slide-down 200ms ease-out both",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
