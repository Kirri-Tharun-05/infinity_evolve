/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'neon-blue': '#ffffff',
        'neon-pink': '#a3a3a3',
        'neon-purple': '#525252',
      },
      fontFamily: {
        'orbitron': ['"Space Grotesk"', 'sans-serif'],
        'inter': ['"Outfit"', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite',
      },
      keyframes: {
        glow: {
          '0%, 100%': { textShadow: '0 0 8px #ffffff' },
          '50%': { textShadow: '0 0 20px #ffffff' }
        },
      },
      backdropBlur: {
        'xs': '2px',
      },
      boxShadow: {
        'glow': '0 0 20px rgba(255, 255, 255, 0.5)',
      },
    },
  },
  plugins: [],
} 