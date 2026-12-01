/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./App.tsx"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Jost"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        terminal: {
          bg: '#050505',
          card: '#0c0c0c',
          border: '#2a2a2a',
          text: '#e5e5e5',
          green: '#4CAF50',
          dim: '#888888',
        }
      }
    }
  },
  plugins: [],
}