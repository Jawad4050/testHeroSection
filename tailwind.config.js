export default {
    content: [
      './app/**/*.{js,ts,jsx,tsx}',
      './pages/**/*.{js,ts,jsx,tsx}',
      './components/**/*.{js,ts,jsx,tsx}',
    ],
    theme: {
      extend: {
        fontFamily: {
          inter: ['var(--font-inter)'],
          poppins: ['var(--font-poppins)'],
          madimi: ['var(--font-madimi)'], // <- make sure this line exists
        },
      },
    },
    plugins: [],
  }