/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'teal-primary': '#086b6a',
        'teal-secondary': '#044e4d',
        'teal-accent': '#f0fafa'
      }
    },
  },
  plugins: [],
}
