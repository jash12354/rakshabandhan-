/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        plum: {
          950: '#0f0514',
          900: '#1a0924',
          800: '#2b103c',
          700: '#3e1656',
        },
        burgundy: {
          900: '#2a0412',
          800: '#42081d',
          700: '#5c0f2b',
        },
        royal: {
          900: '#1a0636',
          800: '#2d0a5e',
          700: '#431287',
        },
        gold: {
          light: '#ffe599',
          DEFAULT: '#d4af37',
          dark: '#997a15',
          amber: '#f59e0b'
        },
        ivory: {
          DEFAULT: '#fdfbf7',
          warm: '#f7f1e5',
        }
      },
      fontFamily: {
        serif: ['Cinzel', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        cursive: ['Great Vibes', 'cursive']
      },
      boxShadow: {
        'gold-glow': '0 0 25px rgba(212, 175, 55, 0.4)',
        'gold-glow-lg': '0 0 50px rgba(212, 175, 55, 0.6)',
        'plum-glow': '0 0 35px rgba(62, 22, 86, 0.7)',
      }
    },
  },
  plugins: [],
}
