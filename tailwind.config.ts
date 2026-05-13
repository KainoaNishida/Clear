import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#242320",
        paper: "#f7f4ee",
        "paper-soft": "#fbfaf7",
        line: "#ded7cb",
        moss: "#596b53",
        clay: "#9b6a4f",
        "quiet-blue": "#526a78",
        oat: "#e8dccb"
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"]
      },
      boxShadow: {
        soft: "0 18px 50px rgba(36, 35, 32, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
