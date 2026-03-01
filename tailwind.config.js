/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        palette: {
          navy: '#25303d',
          'navy-dark': '#1e2730',
          dusty: '#6b8294',
          'dusty-light': '#8a9baa',
          beige: '#d9c9b4',
          'beige-light': '#e8ddd0',
          cream: '#f8f6f2',
        },
      },
      fontFamily: {
        sans: ['Outfit', 'system-ui', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      boxShadow: {
        'premium': '0 25px 50px -12px rgba(37, 48, 61, 0.15)',
        'card': '0 4px 20px rgba(37, 48, 61, 0.08)',
      },
    },
  },
  plugins: [],
}
