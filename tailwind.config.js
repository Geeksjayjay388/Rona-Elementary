/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'serif': ['Playfair Display', 'serif'],
        'sans': ['Inter', 'sans-serif'],
      },
      colors: {
        'rona-purple': '#8B5FBF',
        'rona-pink': '#FF6B8B',
        'rona-teal': '#00C9B7',
        'rona-navy': '#2D3047',
        'rona-light': '#F8F5FF',
        'rona-gray': '#E8E6F0',
      },
      animation: {
        'fadeIn': 'fadeIn 0.3s ease-in-out',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}