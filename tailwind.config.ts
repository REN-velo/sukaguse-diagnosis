import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      boxShadow: {
        soft: "0 12px 30px rgba(33, 24, 15, 0.10)",
      },
      borderRadius: {
        blob: "36px",
      },
    },
  },
  plugins: [],
};
export default config;
