/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#0c0f17',
        aurora: '#f97316',
        prism: '#14b8a6',
        haze: '#111827',
        frost: 'rgba(255, 255, 255, 0.08)',
      },
      fontFamily: {
        display: ['"Outfit"', 'ui-sans-serif', 'system-ui'],
        body: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui'],
      },
      boxShadow: {
        glow: '0 0 60px rgba(249, 115, 22, 0.25)',
        card: '0 30px 80px -40px rgba(12, 15, 23, 0.9)',
      },
      backdropBlur: {
        glass: '18px',
      },
    },
  },
  plugins: [],
}
