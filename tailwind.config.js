/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        near: {
          black: '#080808',
          charcoal: '#11100E',
        },
        cream: '#F4EFE5',
        gold: {
          DEFAULT: '#C9A45C',
          light: '#D8BC7A',
          dark: '#A8853F',
        },
        copper: {
          DEFAULT: '#A9683E',
          light: '#C2824F',
        },
        soft: '#F7F4EE',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.35em',
      },
      maxWidth: {
        editorial: '1320px',
      },
      transitionTimingFunction: {
        luxe: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        pulseRing: {
          '0%': { transform: 'scale(0.9)', opacity: '0.7' },
          '70%': { transform: 'scale(1.6)', opacity: '0' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        scrollHint: {
          '0%': { transform: 'translateY(0)', opacity: '0' },
          '30%': { opacity: '1' },
          '100%': { transform: 'translateY(10px)', opacity: '0' },
        },
      },
      animation: {
        pulseRing: 'pulseRing 2.4s cubic-bezier(0.16, 1, 0.3, 1) infinite',
        floatSlow: 'floatSlow 7s ease-in-out infinite',
        scrollHint: 'scrollHint 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
