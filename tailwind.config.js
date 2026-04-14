/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: '#fbf9f8',
        ink: '#002550',
        inkSoft: '#434750',
        slate: '#737781',
        navy: '#073b75',
        navyDeep: '#172554',
        accent: '#ffddb9',
        mint: '#c0eac2',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        site: ['Poppins', 'sans-serif'],
      },
      boxShadow: {
        hero: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      },
      backdropBlur: {
        soft: '10px',
      },
    },
  },
  plugins: [],
}
