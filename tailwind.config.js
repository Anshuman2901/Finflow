/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#eeecff',
          100: '#d5d1ff',
          200: '#b0a9ff',
          400: '#7c73f5',
          500: '#6c63ff',
          600: '#5a50e0',
          700: '#4840b8',
          800: '#342e8a',
          900: '#1e1a5c',
        },
        dark: {
          50:  '#f0f1f6',
          100: '#d4d6e2',
          200: '#9a9eb8',
          800: '#1e2130',
          850: '#181b24',
          900: '#0f1117',
          950: '#090b0f',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'glass-light': '0 8px 32px 0 rgba(31, 38, 135, 0.07)',
        'neon': '0 0 15px rgba(108, 99, 255, 0.5)',
        'neon-red': '0 0 15px rgba(239, 68, 68, 0.5)',
      },
      animation: {
        'slide-up': 'slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        'fade-in': 'fadeIn 0.3s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        slideUp: {
          from: { transform: 'translateY(20px)', opacity: '0' },
          to:   { transform: 'translateY(0)',    opacity: '1' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        }
      },
    },
  },
  plugins: [],
}
