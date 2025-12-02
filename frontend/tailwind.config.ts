
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0B5FFF",
          "700": "#0848C2",
        },
        secondary: "#11A37F",
        accent: "#F59E0B",
        danger: "#EF4444",
        neutral: {
          bg: "#F8FAFC",
        },
        surface: "#FFFFFF",
        text: {
          primary: "#0F172A",
          muted: "#64748B",
        },
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      borderRadius: {
        lg: "8px",
      },
      boxShadow: {
        soft: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
      },
    },
  },
  plugins: [],
};
export default config;
