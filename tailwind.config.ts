import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["'Plus Jakarta Sans'", "Outfit", "sans-serif"],
        script: ["'Dancing Script'", "Caveat", "cursive"],
        urdu: ["'Noto Nastaliq Urdu'", "serif"],
        hindi: ["'Noto Sans Devanagari'", "sans-serif"],
      },
      colors: {
        sufi: {
          cream: "#FDFBF7",
          navy: "#111827",
          terracotta: "#C26D2D",
          peach: "#FFE4C4",
          sky: "#DBEAFE",
          gold: "#D97706",
          amber: "#F59E0B",
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
