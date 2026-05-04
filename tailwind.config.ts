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
        parchment: "#f5f4ed",
        ivory: "#faf9f5",
        brand: "#1B365D",
        "brand-light": "#2D5A8A",
        "near-black": "#141413",
        olive: "#504e49",
        stone: "#6b6a64",
        "warm-sand": "#e8e6dc",
      },
      fontFamily: {
        serif: ['var(--font-source-serif)', 'serif'],
        sans: ['var(--font-source-sans)', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'monospace'],
      },
    },
  },
  plugins: [],
};
export default config;