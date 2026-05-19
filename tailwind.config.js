/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        linen: '#F8F2EA',
        shell: '#E7D8CC',
        blush: '#D3B79F',
        cocoa: '#6B4F3F',
        aurea: '#C8A977',
        ivory: '#FFFDF9',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 24px 80px rgba(107, 79, 63, 0.12)',
        glow: '0 18px 50px rgba(200, 169, 119, 0.24)',
      },
      backgroundImage: {
        grain:
          'radial-gradient(circle at 20% 20%, rgba(255,255,255,.9) 0 1px, transparent 1px), radial-gradient(circle at 80% 0%, rgba(200,169,119,.2), transparent 28rem)',
      },
    },
  },
  plugins: [],
};
