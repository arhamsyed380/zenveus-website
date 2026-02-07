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
        primary: "var(--primary)",
        hover: "var(--hover)",
        gray: "var(--gray)",
        dark: "var(--dark)",
        background: "var(--background)",
        foreground: "var(--foreground)",
        "secondary-gray": "var(--secondary-gray)",
        "primary-gray": "var(--primary-gray)",
        slider: "var(--slider-shadow)",
        blue: "#263571",
        star: {
          fill: "var(--star-fill)",
        },
        "gray-fill": "var(--gray-fill)",
      },
      dropShadow: {
        'card': '-37px 23px 80px rgba(0, 0, 0, 0.25)',
      }
    },
  },
  plugins: [],
};
export default config;
