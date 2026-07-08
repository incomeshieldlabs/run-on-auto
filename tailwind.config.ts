import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#08111f",
        mist: "#eef3f8",
        steel: "#465973",
        cyan: "#7dd3fc",
        gold: "#d7b36a",
        slateblue: "#19304e",
        panel: "rgba(11, 19, 33, 0.72)",
      },
      boxShadow: {
        halo: "0 20px 80px rgba(27, 99, 165, 0.18)",
      },
      backgroundImage: {
        mesh:
          "radial-gradient(circle at top left, rgba(125, 211, 252, 0.22), transparent 32%), radial-gradient(circle at top right, rgba(215, 179, 106, 0.14), transparent 24%), linear-gradient(180deg, #08111f 0%, #0a1526 45%, #edf3f8 45%, #edf3f8 100%)",
      },
      fontFamily: {
        sans: ["Inter", "Aptos", "Segoe UI Variable Text", "Segoe UI", "Arial", "sans-serif"],
        display: ["Sora", "Inter", "Aptos Display", "Segoe UI Variable Display", "Segoe UI", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
