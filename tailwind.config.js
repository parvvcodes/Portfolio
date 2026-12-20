/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: '#23533D',
          hover: '#1B4130',
          dark: '#68B98E',
          'dark-hover': '#7EC6A0',
        },
        light: {
          bg: '#F7F5F0',
          surface: '#FDFCF9',
          elevated: '#EFECE4',
          border: 'rgba(24, 27, 24, 0.09)',
          'border-strong': 'rgba(24, 27, 24, 0.18)',
        },
        dark: {
          bg: '#0E1110',
          surface: '#141816',
          elevated: '#1C211E',
          border: 'rgba(236, 238, 235, 0.09)',
          'border-strong': 'rgba(236, 238, 235, 0.18)',
        },
        ink: {
          primary: '#181B18',
          secondary: '#4E544E',
          muted: '#6B726B',
          'dark-primary': '#ECEEEB',
          'dark-secondary': '#A6ACA7',
          'dark-muted': '#7F8681',
        },
      },
      fontFamily: {
        sans: ['"Instrument Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      transitionTimingFunction: {
        craft: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
