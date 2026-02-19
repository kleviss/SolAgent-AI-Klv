import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#14F195", dark: "#0D9B63" },
        sol: { purple: "#9945FF", green: "#14F195" },
        surface: { DEFAULT: "#0f1117", card: "#161b22", border: "#30363d" },
      },
    },
  },
  plugins: [],
};
export default config;
