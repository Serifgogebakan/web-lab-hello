/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Manuel dark mode kontrolü için 'class' stratejisi
  theme: {
    extend: {
      colors: {
        primary: '#3b82f6', // Blue-500
      },
    },
  },
  plugins: [],
}