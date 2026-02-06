/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: {
          1: '#A5D8FF',
          2: '#D0BCFF',
          3: '#B197FC',
        },
      },
    },
  },
  plugins: [],
}
