/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        mcRed: '#DA291C',
        mcYellow: '#FFC72C',
        mcDark: '#27251F',
        mcCream: '#FFF8E7',
      },
      fontFamily: {
        hebrew: ['Assistant', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
