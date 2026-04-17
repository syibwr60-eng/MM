/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#f4eee7',
        zincsoft: '#7e756d',
        acid: '#8f2231',
      },
      fontFamily: {
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
      },
      letterSpacing: {
        poster: '-0.06em',
      },
      boxShadow: {
        glow: '0 22px 70px rgba(79, 53, 43, 0.12)',
      },
      backgroundImage: {
        radial:
          'radial-gradient(circle at top, rgba(143,34,49,0.08), transparent 42%)',
      },
    },
  },
  plugins: [],
}
