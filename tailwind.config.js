/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cinzel Decorative"', 'serif'],
        heading: ['"Cinzel"', 'serif'],
        body: ['"Cormorant Garamond"', 'serif'],
      },
      colors: {
        crimson: {
          950: '#020B18',
          900: '#041225',
          800: '#071e3d',
          700: '#0a2b55',
          600: '#0e3d75',
          500: '#003a5c',
          400: '#005f8a',
          300: '#0080b3',
        },
        gold: {
          300: '#E8F8FF',
          400: '#00D4FF',
          500: '#00AADD',
          600: '#0099CC',
          700: '#0077AA',
          800: '#A0D8EF',
        }
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-gold': 'pulseGold 3s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-12px)' } },
        pulseGold: {
          '0%,100%': { filter: 'drop-shadow(0 0 12px rgba(255,215,0,0.5))' },
          '50%': { filter: 'drop-shadow(0 0 28px rgba(255,140,0,0.8))' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      }
    }
  },
  plugins: []
}
