import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      colors: {
        primary: '#1a3c6b',
        accent: '#f59e0b',
        background: '#ffffff',
        text: '#1a1a1a',
        light: '#f8fafc',
      },
      fontFamily: {
        sans: ["var(--font-dm-sans)"],
        serif: ["var(--font-dm-serif-display)"],
      },
    },
  },
  plugins: [],
};
export default config;
