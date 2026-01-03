/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'crypto-blue': '#3B82F6',
        'crypto-purple': '#8B5CF6',
        'crypto-pink': '#EC4899',
        'crypto-orange': '#F97316',
        'crypto-green': '#10B981',
      },
    },
  },
  plugins: [],
}



