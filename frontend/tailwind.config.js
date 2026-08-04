/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0A0A0C',
          900: '#101014',
          800: '#17171C',
          700: '#1F1F26',
        },
        cream: '#F5F0E6',
        sblue: '#8EB5C9',
        teal2: '#4F7B82',
        gold: '#C2A77D',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        sans: ['Outfit', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.04em',
        widest2: '0.32em',
      },
    },
  },
  plugins: [],
}
