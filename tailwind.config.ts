import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/data/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Fredoka', 'Inter', 'sans-serif'],
      },
      colors: {
        lays: {
          yellow: '#FFD100',
          gold: '#F5B800',
          red: '#E31837',
          crimson: '#B81029',
          dark: '#1C1917',
          cream: '#FFFBEB',
          herb: '#15803D',
          bbq: '#9A3412',
          cheese: '#EA580C',
        },
      },
    },
  },
  plugins: [],
};

export default config;
