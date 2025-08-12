/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Включаем поддержку темной темы через класс
  theme: {
    extend: {
      colors: {
        // Кастомные цвета для темной темы
        dark: {
          bg: '#1a1a1a',
          card: '#2a2a2a',
          border: '#404040',
          text: '#ffffff',
          'text-secondary': '#cccccc',
        }
      }
    },
  },
  plugins: [],
}


