import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          500: '#2563eb',
          600: '#1d4ed8',
          700: '#1e40af',
        },
      },
      borderRadius: {
        '2xl': '1.5rem',
      },
      boxShadow: {
        'soft-lg': '0 18px 45px rgba(15,23,42,0.45)',
      },
    },
  },
  plugins: [],
};

export default config;

