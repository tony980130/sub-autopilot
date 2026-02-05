import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        base: "#0a0a0a",
        surface: "#111111",
        "surface-strong": "#161616",
        green: "#22c55e",
        red: "#ef4444",
      },
    },
  },
  plugins: [],
};

export default config;
