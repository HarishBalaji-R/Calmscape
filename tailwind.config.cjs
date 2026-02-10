/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
    extend: {
      colors: {
        calm: {
          sky: "#0f172a",
          dusk: "#1e293b",
          forest: "#022c22"
        }
      }
    }
  },
  plugins: []
};
