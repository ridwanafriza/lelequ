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
        // Ramp: krem hangat (pagi di kolam) + navy dari badge LELEQU + amber pelet
        canvas: "#f4f0e6",
        surface: "#fffdf8",
        band: "#eae4d5",
        ink: "#141a2b",
        "ink-soft": "#414a5e",
        muted: "#656d80",
        accent: {
          DEFAULT: "#a54b08", // pelet amber (kontras 5.1 di krem)
          soft: "#f6e4c4",
          light: "#d97b1f",
        },
      },
      boxShadow: {
        soft: "0 1px 2px rgba(20, 26, 43, 0.04), 0 14px 34px -26px rgba(20, 26, 43, 0.4)",
        lift: "0 2px 4px rgba(20, 26, 43, 0.05), 0 26px 50px -30px rgba(20, 26, 43, 0.5)",
        panel: "0 30px 70px -46px rgba(20, 26, 43, 0.75)",
      },
    },
  },
  plugins: [],
};

export default config;
