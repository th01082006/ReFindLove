/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        galaxy: {
          950: '#07030f',
          900: '#0c0618',
          800: '#160b2d',
        },
        blush: {
          300: '#fda4c7',
          400: '#fb71a8',
          500: '#f43f83',
        },
      },
      fontFamily: {
        sans: ['"Be Vietnam Pro"', 'sans-serif'],
        handwriting: ['"Dancing Script"', 'cursive'],
      },
      boxShadow: {
        glow: '0 0 18px rgba(244, 63, 131, .5), 0 0 48px rgba(168, 85, 247, .22)',
      },
    },
  },
  plugins: [],
}
