export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#07080d',
        bg2: '#0f1118',
        bg3: '#161a24',
        bg4: '#1c2030',
        text: '#eeeae0',
        text2: '#8a8680',
        text3: '#4a4845',
        gold: '#d4a843',
        gold2: '#f0c75a',
        'gold-dim': 'rgba(212, 168, 67, 0.1)',
        blue: '#4a8fe8',
        purple: '#9b6de8',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'sans-serif'],
        display: ['Syne', 'sans-serif'],
      },
      animation: {
        fadeUp: 'fadeUp 0.5s ease both',
        float: 'float 3s ease-in-out infinite',
        ripple: 'ripple 0.5s ease-out forwards',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        ripple: {
          '0%': { transform: 'scale(0)', opacity: '1' },
          '100%': { transform: 'scale(4)', opacity: '0' },
        }
      }
    },
  },
  plugins: [],
}
