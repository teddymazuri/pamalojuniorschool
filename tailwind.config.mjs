/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'sans-serif'],
      },
      colors: {
        pamalo: {
          navy: '#0B2C78',
          blue: '#0047AB',
          sky: '#0095D9',
          yellow: '#FACC15',
          gold: '#EAB308',
          red: '#DC2626',
          green: '#16A34A',
        },
      },
    },
  },
  plugins: [],
};