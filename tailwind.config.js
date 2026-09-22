/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0e1015',
        foreground: '#f9fafb',
        gold: {
          DEFAULT: '#e58e26',
          vibrant: '#f59e0b',
          light: '#fbbf24',
          champagne: '#fde68a',
          muted: '#b45309',
        },
      },
      fontFamily: {
        cinematic: ['Bebas Neue', 'Cinzel', 'sans-serif'],
        sans: ['Outfit', 'Inter', 'sans-serif'],
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
