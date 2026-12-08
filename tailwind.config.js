/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#12346B',
          deep: '#0B2047',
        },
        royal: {
          DEFAULT: '#2457D6',
          dark: '#1C46AE',
          tint: '#F0F5FE',
        },
        sky: {
          light: '#EAF3FC',
        },
        mint: '#22A45A',
        ink: '#172033',
        slatebody: '#64748B',
        soft: '#F4F8FD',
      },
      fontFamily: {
        heading: ['Manrope', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(18, 52, 107, 0.05), 0 8px 24px -12px rgba(18, 52, 107, 0.12)',
        'card-hover': '0 2px 4px rgba(18, 52, 107, 0.06), 0 16px 40px -12px rgba(18, 52, 107, 0.2)',
      },
    },
  },
  plugins: [],
};
