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
        leai: {
          bg: "#0a0a0b",
          card: "#111113",
          border: "#1f1f23",
          accent: "#3b82f6",
          accentHover: "#2563eb",
          text: "#f4f4f5",
          muted: "#a1a1aa",
        },
      },
    },
  },
  plugins: [],
};
export default config;
