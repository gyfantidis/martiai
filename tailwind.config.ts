import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-body)", "sans-serif"],
      },
      colors: {
        ink: "#0b0b0c",
        mat: "#141416",
        blood: { DEFAULT: "#dc2626", light: "#ef4444", dark: "#991b1b" },
        bone: "#f5f1ea",
      },
    },
  },
  plugins: [],
} satisfies Config;
