/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#6F4E37', // Coffee Brown
        secondary: '#A0522D', // Sienna/Terracotta
        accent: '#D4AF37', // Muted Gold
        background: '#F5F5DC', // Beige/Cream
        text: '#333333', // Dark Grey
        lightText: '#666666', // Medium Grey
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Modern sans-serif
        serif: ['Merriweather', 'serif'], // Elegant serif for headings
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(to right, #6F4E37, #A0522D)',
      },
    },
  },
  plugins: [],
}