import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy:     "#0A0F1E",
        silver:   "#C0C0C0",
        gold:     "#B8973A",
        cream:    "#F5F0E8",
        charcoal: "#1C1C2E",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "Cambria", "serif"],
        sans:  ["var(--font-sans)",  "'Helvetica Neue'", "Arial", "sans-serif"],
        mono:  ["'Courier New'", "Courier", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
