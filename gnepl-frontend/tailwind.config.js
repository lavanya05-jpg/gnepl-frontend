/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          mint: "#1de9b6",
          mintdark: "#13b894",
          dark: "#0a0f0d",
          darker: "#060908",
          green: {
            900: "#04201a",
            800: "#0a2e25",
            700: "#0f3d30",
            600: "#155745",
          },
        },
      },
      fontFamily: {
        sans: ["Poppins", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
