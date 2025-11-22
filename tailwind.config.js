/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neon: {
          cyan: '#00f3ff',
          magenta: '#ff00ff',
          green: '#0aff00',
        }
      },
      fontFamily: {
        mono: ['"Share Tech Mono"', 'monospace'],
      }
    },
  },
  plugins: [],
}
