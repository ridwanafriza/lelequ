import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      colors: {
        // Ramp warm — dunia kolam pagi: air coklat kehijauan, tepi beton basah, pelet amber
        canvas: "#f7f4ee",
        surface: "#fffdf9",
        ink: "#1c1a17",
        "ink-soft": "#4a463f",
        muted: "#7a746a",
        accent: {
          DEFAULT: "#b45309", // pelet amber
          soft: "#fef3c7",
        },
      },
    },
  },
  plugins: [],
};

export default config;
