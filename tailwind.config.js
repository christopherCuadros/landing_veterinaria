/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        montserrat: ["Montserrat", "sans-serif"],
        baloo: ['Baloo2', 'sans-serif'],
      },
      colors: {
        primary: "#00695c",
        "accent-yellow": "#ffd54f",
        "accent-yellow-light": "#faf3e0",
        "gray-soft": "#8d8d8d",
        dark: "#1a1a1a",
      },
    },
  },
  plugins: [],
}

