/** @type {import('tailwindcss').Config} */
export default {
 content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
 theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2563eb',       // Professional blue
          dark: '#1d4ed8',
          light: '#3b82f6',
        },
        secondary: {
          DEFAULT: '#10b981',      // Complementary teal
          dark: '#0d9488',
          light: '#34d399',
        },
        accent: {
          DEFAULT: '#f59e0b',      // Accent amber
          dark: '#d97706',
          light: '#fbbf24',
        },
        dark: {
          DEFAULT: '#1e293b',
          light: '#334155',
        },
        light: {
          DEFAULT: '#f8fafc',
          dark: '#e2e8f0',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

