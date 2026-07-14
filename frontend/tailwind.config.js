/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      colors: {
        ink: {
          50: "#f8fafc",
          100: "#eef2f6",
          200: "#dbe3ee",
          300: "#b8c6d8",
          400: "#8aa0b8",
          500: "#637b95",
          600: "#4e6279",
          700: "#405064",
          800: "#2d3746",
          900: "#1d2530",
          950: "#101620"
        },
        civic: {
          50: "#eefdf8",
          100: "#d5f8ec",
          200: "#aef0db",
          300: "#78e2c3",
          400: "#3dcaa2",
          500: "#20ad87",
          600: "#158b6e",
          700: "#136f5a",
          800: "#125948",
          900: "#104a3d"
        },
        brass: {
          50: "#fff8e6",
          100: "#ffefbf",
          200: "#ffe28a",
          300: "#ffd050",
          400: "#fabc18",
          500: "#daa00b",
          600: "#b37a07",
          700: "#905b0c",
          800: "#764912",
          900: "#643d14"
        }
      },
      boxShadow: {
        soft: "0 18px 45px rgba(16, 22, 32, 0.12)"
      }
    }
  },
  plugins: []
};
