/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: '#8aa7a1',
          50: '#f0f4f3',
          100: '#dbe7e4',
          200: '#b8cfc9',
          300: '#8aa7a1',
          400: '#7a9791',
          500: '#6a8680',
          600: '#5d766f',
          700: '#4f655e',
          800: '#40544d',
          900: '#32423c',
        },
        background: {
          DEFAULT: '#363636',
          light: '#ffffff',
        },
        text: {
          main: '#e6e6e6',
          'main-light': '#212529',
          muted: '#b0b0b0',
          'muted-light': '#6c757d',
        },
        border: {
          DEFAULT: '#404040',
          light: '#dee2e6',
        }
      },
      fontFamily: {
        sans: ['Source Serif 4', 'Georgia', 'Times New Roman', 'serif'],
        serif: ['Source Serif 4', 'Georgia', 'Times New Roman', 'serif'],
      },
    },
  },
  plugins: [],
}