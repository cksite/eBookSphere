/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Outfit', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: '#1c1915',
        paper: '#f6f1e8',
        clay: '#c45c26',
        pine: '#1f4d3a',
        mist: '#e7e0d4',
        night: '#1c2430',
      },
      boxShadow: {
        card: '0 18px 40px -28px rgba(28, 25, 21, 0.45)',
      },
    },
  },
  plugins: [],
}
