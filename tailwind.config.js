/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#2E7D32',
        secondary: '#81C784',
        accent: '#C8E6C9',
        background: '#F8FFF8',
        surface: '#FFFFFF',
        textPrimary: '#1F2937',
        textSecondary: '#4B5563',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
      },
      backdropBlur: {
        'glass': '4px',
      }
    },
  },
  plugins: [],
}
