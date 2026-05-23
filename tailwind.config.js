/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        teal: {
          primary: '#1B6CA8',
          light: '#2980B9',
          dark: '#145A8C',
        },
        green: {
          accent: '#4CAF50',
          light: '#66BB6A',
          dark: '#388E3C',
        },
        dark: '#0D1B2A',
        light: '#F4F9FF',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        body: ['"DM Sans"', 'sans-serif'],
      },
      backgroundImage: {
        'teal-mesh': 'radial-gradient(at 40% 20%, #1B6CA820 0px, transparent 50%), radial-gradient(at 80% 0%, #4CAF5015 0px, transparent 50%), radial-gradient(at 0% 50%, #1B6CA815 0px, transparent 50%)',
      },
    },
  },
  plugins: [],
}
