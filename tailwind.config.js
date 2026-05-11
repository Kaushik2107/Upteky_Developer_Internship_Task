/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        soft: '0 20px 60px -38px rgba(15, 23, 42, 0.55)',
      },
      colors: {
        ink: '#18181b',
        paper: '#f5f6f8',
      },
    },
  },
  plugins: [],
};
