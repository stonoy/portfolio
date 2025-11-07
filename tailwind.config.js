/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#282f37",
        primary: "#a9b1bf",
        secondary: "#bf74da",
        white: "#fcfcfc",
      },
      fontFamily: {
        sans: ["Poppins", "sans-serif"],
        heading: ["Roboto", "serif"],
      },
    },
  },
  plugins: [
    require('daisyui'),
  ],
}