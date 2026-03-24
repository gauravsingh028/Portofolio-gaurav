/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        display: ["'Clash Display'", "sans-serif"],
        body: ["'Cabinet Grotesk'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      colors: {
        accent: {
          50:  "#fff1f0",
          100: "#ffe4e1",
          200: "#ffcdc8",
          300: "#ffa89f",
          400: "#ff7264",
          500: "#ff4433",
          600: "#ed2211",
          700: "#c8180a",
          800: "#a5180d",
          900: "#881b12",
        },
        ink: {
          50:  "#f5f5f7",
          100: "#ebebef",
          200: "#d4d4de",
          300: "#ababc2",
          400: "#7c7c9d",
          500: "#5e5e80",
          600: "#4b4b6a",
          700: "#3d3d57",
          800: "#25253a",
          900: "#13131f",
          950: "#0a0a12",
        }
      },
      backgroundImage: {
        "grid-pattern": "linear-gradient(rgba(255,68,51,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,68,51,0.06) 1px, transparent 1px)",
      },
      backgroundSize: {
        "grid": "40px 40px",
      },
    },
  },
  plugins: [],
}
