/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'chip-green': '#253D2C',
        'chip-gray': '#D3D3D3',
        'chip-dark-gray': '#A9A9A9',
      },
    },
  },
  plugins: [],
} 