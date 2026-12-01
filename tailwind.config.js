/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // The "orange" accent is remapped to a quiet champagne bronze.
      colors: {
        orange: {
          300: '#e2cfa6',
          400: '#cdb183',
          500: '#b39465',
          600: '#957a50',
        },
        zinc: {
          400: '#a39e95',
          500: '#7d786f',
          800: '#1f1d1a',
          900: '#161513',
          950: '#0d0c0b',
        },
      },
      borderRadius: { xl: '3px', '2xl': '4px', '3xl': '6px' },
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
