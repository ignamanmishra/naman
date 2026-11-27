/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#edf2ee',
        'canvas-soft': '#e4ebe6',
        'canvas-card': '#f5f8f6',
        terracotta: {
          DEFAULT: '#e85429',
          50: '#fff3ef',
          100: '#ffe4db',
          200: '#ffcbba',
          300: '#ffa78e',
          400: '#ff7754',
          500: '#e85429',
          600: '#d53d15',
          700: '#b12d0c',
          800: '#8f260d',
          900: '#75240f',
        },
        sage: {
          DEFAULT: '#44584d',
          50: '#f4f7f5',
          100: '#e5ede8',
          200: '#cddcd3',
          300: '#a7c2b3',
          400: '#7a9f8c',
          500: '#56806d',
          600: '#44584d',
          700: '#34453c',
          800: '#2a3730',
          900: '#1b2621',
          950: '#111915',
        },
        forest: {
          DEFAULT: '#16221b',
          deep: '#0f1712',
          card: '#1e2c24',
          panel: '#27392e',
        },
        cream: '#fafcfb',
        warm: '#fff8f5',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      animation: {
        'spin-slow': 'spin 20s linear infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
        'swirl': 'swirl 12s ease-in-out infinite',
        'float': 'float 5s ease-in-out infinite',
      },
      keyframes: {
        swirl: {
          '0%, 100%': { transform: 'rotate(0deg) scale(1)' },
          '50%': { transform: 'rotate(180deg) scale(1.05)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      borderRadius: {
        '2.5xl': '20px',
        '3xl': '28px',
        '4xl': '36px',
        '5xl': '44px',
      },
    },
  },
  plugins: [],
}
