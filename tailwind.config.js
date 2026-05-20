/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-plus-jakarta)', 'system-ui', 'sans-serif'],
        body: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'monospace'],
      },
      colors: {
        brand: {
          DEFAULT: '#0066FF',
          dark: '#0052CC',
          light: '#3385FF',
          pale: '#E6F0FF',
        },
        surface: {
          DEFAULT: 'rgb(var(--surface) / <alpha-value>)',
          secondary: 'rgb(var(--surface-secondary) / <alpha-value>)',
          tertiary: 'rgb(var(--surface-tertiary) / <alpha-value>)',
          border: 'rgb(var(--surface-border) / <alpha-value>)',
        },
        text: {
          primary: 'rgb(var(--text-primary) / <alpha-value>)',
          secondary: 'rgb(var(--text-secondary) / <alpha-value>)',
          muted: 'rgb(var(--text-muted) / <alpha-value>)',
          inverse: '#FFFFFF',
        },
        up: '#16A34A',
        down: '#DC2626',
        tag: {
          news: '#EFF6FF',
          guides: '#F0FDF4',
          markets: '#FFF7ED',
          projects: '#FAF5FF',
          sponsored: '#FFFBEB',
        },
        tagText: {
          news: '#1D4ED8',
          guides: '#15803D',
          markets: '#C2410C',
          projects: '#7C3AED',
          sponsored: '#B45309',
        },
      },
      animation: {
        ticker: 'ticker 35s linear infinite',
        fadeUp: 'fadeUp 0.5s ease both',
        fadeIn: 'fadeIn 0.3s ease both',
      },
      keyframes: {
        ticker: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
