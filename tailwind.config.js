/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        accent: '#FF6B6B',
        trust: '#1E3A8A',
        ink: '#111827',
        paper: '#FFFFFF',
      },
      boxShadow: {
        soft: '0 18px 50px rgba(17, 24, 39, 0.08)',
      },
    },
  },
  plugins: [],
}
