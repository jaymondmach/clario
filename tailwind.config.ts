import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Clario base colors
        background: "#000000",
        foreground: "#FFFFFF",
        clario: {
          orange: "#FFA62E",
          red: "#F71B3D",
        },
      },
      fontFamily: {
        // Albert Sans via next/font in layout.tsx
        sans: ["var(--font-albert-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
