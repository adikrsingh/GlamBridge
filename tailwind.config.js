/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0d0d0d',
        ivory: '#f8f5ef',
        champagne: '#d8c9ae',
        smoke: '#b7b0a6',
      },
      fontFamily: {
        serifDisplay: ['"Cormorant Garamond"', 'serif'],
        sansBody: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        luxe: '0 24px 60px rgba(0,0,0,0.45)',
      },
      backgroundImage: {
        grain: 'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.08), transparent 35%), radial-gradient(circle at 80% 0%, rgba(216,201,174,0.18), transparent 30%)',
      },
    },
  },
  plugins: [],
};
