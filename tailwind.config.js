/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#101D35",
        rust: "#B85C38",
        paper: "#F7F7F5",
        ink: "#18243A",
        muted: "#697386"
      },
      fontFamily: {
        sans: ["Manrope", "sans-serif"],
        mono: ["DM Mono", "monospace"]
      },
      boxShadow: {
        soft: "0 18px 60px rgba(16, 29, 53, 0.08)"
      }
    }
  },
  plugins: []
};
