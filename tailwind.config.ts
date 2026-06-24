import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { 50:"#EEF2FF", 100:"#E0E7FF", 500:"#4F46E5", 600:"#4338CA", 700:"#3730A3" },
      },
    },
  },
  plugins: [],
} satisfies Config;
