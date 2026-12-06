import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#172a33",
        paper: "#faf9f6",
        teal: {
          DEFAULT: "#174f55",
          50: "#eff7f4",
          100: "#dcece6",
        },
        coral: {
          DEFAULT: "#a5432e",
          50: "#fae7dc",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        display: ["var(--font-source-serif)", "Georgia", "serif"],
      },
      boxShadow: {
        soft: "0 12px 32px rgb(23 42 51 / 7%)",
      },
      maxWidth: {
        site: "72rem",
      },
    },
  },
  plugins: [],
};

export default config;
