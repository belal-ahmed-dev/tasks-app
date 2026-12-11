/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#f6f7fb",
        night: { DEFAULT: "#0f1621", soft: "#18212f", line: "#243044" },
        accent: { 50: "#eef0ff", 500: "#4f46e5", 600: "#4338ca" }
      },
      fontFamily: {
        sans: ["Rubik", "Segoe UI", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};
