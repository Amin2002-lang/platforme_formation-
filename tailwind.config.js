/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: {
            light: '#4169a8',
            DEFAULT: '#2d5aa0',
            dark: '#1e3a6d',
          },
          grey: {
            light: '#f9fafb',
            DEFAULT: '#6b7280',
            dark: '#374151',
          }
        }
      }
    },
  },
  plugins: [],
}
