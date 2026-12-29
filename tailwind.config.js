/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        white: "#fdfbf7",
        ink: "#2c2420",
        slate: {
          100: "#f5f1e9",
          200: "#d9d0c1",
          300: "#a89a86",
          500: "#6f6357",
          600: "#574c43",
          700: "#40372f",
          900: "#2c2420"
        },
        accent: {
          100: "#eae3d6",
          500: "#7b4f2e",
          600: "#5c3a20"
        },
        espresso: "#2f2621",
        sand: "#d8c9b0"
      },
      fontFamily: {
        sans: ["var(--font-body)", "ui-sans-serif", "system-ui"],
        display: ["var(--font-serif)", "Georgia", "serif"]
      }
    }
  },
  plugins: []
}
