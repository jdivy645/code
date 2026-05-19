/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#06402B',
          deep: '#06402B',
          dark: '#071C14',
        },
        sage: '#C3CC9B',
        sand: '#E4DFB5',
        cream: '#FFFDF1',
        sageBorder: '#A7B77A',
        successGreen: '#2F7D32',
        warningAmber: '#D9A441',
        textDark: '#10251A',
        textMuted: '#5E6B60',
      },
      fontFamily: {
        sans: ['Inter', 'Manrope', 'Poppins', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 6px 20px rgba(6, 64, 43, 0.08)',
        card: '0 4px 16px rgba(6, 64, 43, 0.06)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
    },
  },
  plugins: [],
};
