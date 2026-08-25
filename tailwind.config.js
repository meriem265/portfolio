/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        oxblood: {
          950: '#130508',
          900: '#1b080d',
          850: '#220b12',
          800: '#2c0e17',
          750: '#38121e',
          700: '#461726',
        },
        burgundy: {
          950: '#15060a',
          900: '#1f0910',
          800: '#2f0c19',
          700: '#451225',
          600: '#5e1933',
        },
        sienna: {
          900: '#2e1008',
          800: '#4d1b0d',
          700: '#752a14',
          600: '#a33c1d',
          500: '#c95329',
          400: '#d97746',
          300: '#e28755',
          200: '#ea9f74',
        },
        ember: {
          500: '#e25b28',
          400: '#ea733f',
          300: '#f39462',
        },
        ivory: {
          50: '#fdfbf7',
          100: '#f4ede2',
          200: '#e7dcce',
          300: '#c8baa9',
          400: '#9d8e7d',
          500: '#706456',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Playfair Display', 'Georgia', 'serif'],
        display: ['"Cormorant Garamond"', '"Cinzel"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
      letterSpacing: {
        'cinematic': '0.25em',
        'ultra-wide': '0.35em',
        'epic': '0.5em',
      },
      animation: {
        'walk-bob': 'walkBob 4s ease-in-out infinite',
        'walk-sway': 'walkSway 6s ease-in-out infinite',
        'shadow-breathe': 'shadowBreathe 4s ease-in-out infinite',
        'marquee-left': 'marqueeLeft 30s linear infinite',
        'marquee-right': 'marqueeRight 30s linear infinite',
      },
      keyframes: {
        walkBob: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        walkSway: {
          '0%, 100%': { transform: 'rotate(0deg) translateX(0px)' },
          '25%': { transform: 'rotate(0.5deg) translateX(2px)' },
          '75%': { transform: 'rotate(-0.5deg) translateX(-2px)' },
        },
        shadowBreathe: {
          '0%, 100%': { transform: 'scaleX(1) scaleY(1)', opacity: '0.65' },
          '50%': { transform: 'scaleX(1.15) scaleY(0.85)', opacity: '0.85' },
        },
        marqueeLeft: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        marqueeRight: {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
      }
    },
  },
  plugins: [],
}
