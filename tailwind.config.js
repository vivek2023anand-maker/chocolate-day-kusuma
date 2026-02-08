/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'chocolate-dark': '#4E342E',
        'chocolate-light': '#6D4C41',
        'soft-pink': '#F8BBD0',
        'cream': '#FFF3E0',
        'gold': '#D4AF37',
      },
      fontFamily: {
        'serif': ['Georgia', 'Garamond', 'serif'],
      },
    },
  },
  plugins: [],
};
