import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { ivory: "#f6f0e5", forest: "#203d32", gold: "#ad8a50", wine: "#713d43" } } },
  plugins: [],
};

export default config;
