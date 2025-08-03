/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // React files
    "./public/**/*.html"          // routine.html template
  ],
  theme: {
    extend: {
      colors: {
        brick: "#8B2C2C",
        offwhite: "#FDF6F0",
        gold: "#D4A373",
        charcoal: "#2E2E2E",
      },
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
      },
      screens: {
          sm: '640px',
          md: '768px',
          lg: '1024px',
          xl: '1280px',
          '3xs': '16rem',
          '2xs': '18rem',
          'xs': '20rem',
          '2xl': '42rem',
          '3xl': '48rem',
          '4xl': '56rem',
          '5xl': '64rem',
          '6xl': '72rem',
          '7xl': '80rem',
        },
    },
  },
  plugins: [
    require('@tailwindcss/container-queries'),
  ],
};