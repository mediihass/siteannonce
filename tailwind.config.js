/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class', // IMPORTANT: Utiliser 'class' au lieu de 'media'
  theme: {
    extend: {
      colors: {
        primary: '#16a34a',
        secondary: '#1e3a8a',
      },
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
        'roboto': ['Roboto', 'sans-serif'],
        'sans': ['Open Sans', 'system-ui', 'sans-serif'],
      },
      transitionProperty: {
        'colors': 'colors, background-color, border-color, text-color, fill, stroke',
      }
    },
  },
  plugins: [],
}