/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: '#0B1120',
          light: '#111A2E',
          lighter: '#18243E',
          border: '#1E2D4A',
        },
        alabaster: {
          DEFAULT: '#F8FAFC',
          warm: '#F3F1EC',
          card: '#FFFFFF',
        },
        gold: {
          DEFAULT: '#C5A059',
          light: '#D9BC7E',
          dark: '#A6833E',
          muted: 'rgba(197, 160, 89, 0.14)',
        },
        ink: {
          DEFAULT: '#0F172A',
          muted: '#475569',
          subtle: '#64748B',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        display: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        prestige: '0 20px 50px -15px rgba(11, 17, 32, 0.14)',
        'prestige-lg': '0 30px 70px -20px rgba(11, 17, 32, 0.22)',
        gold: '0 10px 30px -10px rgba(197, 160, 89, 0.4)',
        'glass-dark': '0 8px 32px 0 rgba(0, 0, 0, 0.35)',
      },
      backgroundImage: {
        'radial-gold': 'radial-gradient(circle, rgba(197, 160, 89, 0.18) 0%, rgba(197, 160, 89, 0.04) 45%, transparent 70%)',
        'radial-navy': 'radial-gradient(circle, rgba(30, 45, 74, 0.6) 0%, rgba(11, 17, 32, 0) 70%)',
      },
      animation: {
        'pulse-ring': 'pulse-ring 2.6s cubic-bezier(0.215, 0.61, 0.355, 1) infinite',
        'marquee-slow': 'marquee 38s linear infinite',
        'float-gentle': 'float-gentle 7s ease-in-out infinite',
      },
      keyframes: {
        'pulse-ring': {
          '0%': { transform: 'scale(0.95)', opacity: '0.75' },
          '70%': { transform: 'scale(1.45)', opacity: '0' },
          '100%': { transform: 'scale(1.45)', opacity: '0' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'float-gentle': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
