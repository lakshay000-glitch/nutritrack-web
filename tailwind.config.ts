import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./types/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        bg: "#f5f4ee",
        ink: "#12211b",
        brand: {
          50: "#eef9ef",
          100: "#d8f1dc",
          500: "#1e8f57",
          600: "#167145",
          700: "#125537"
        },
        sky: "#2678d8",
        accent: "#f28b30",
        shell: "#fffdf7",
        line: "#d9ddd4"
      },
      boxShadow: {
        soft: "0 12px 32px rgba(18, 33, 27, 0.08)"
      },
      borderRadius: {
        xl2: "1.5rem"
      },
      fontFamily: {
        sans: ["Poppins", "ui-sans-serif", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
