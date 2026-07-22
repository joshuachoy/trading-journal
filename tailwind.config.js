/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        trading: {
          dark: '#0a0e27',
          darker: '#050812',
          green: '#00ff41',
          red: '#ff3333',
          gold: '#ffd700',
          gray: '#1a1f3a',
        }
      },
      fontFamily: {
        mono: ['Courier New', 'monospace'],
      }
    },
  },
  plugins: [],
}
