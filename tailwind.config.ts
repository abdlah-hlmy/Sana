import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './data/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        sana: {
          navy: '#0A2540',
          'navy-soft': '#133252',
          offwhite: '#F6F9FB',
          aqua: '#2EC4D6',
          'aqua-dark': '#1B9AAA',
          mint: '#DFF4F1',
          indigo: '#6C7CFF',
          braces: '#3DD6A5',
          rosegold: '#F2A7A0',
        },
      },
      fontFamily: {
        arabic: ['var(--font-ibm-plex-arabic)', 'sans-serif'],
        display: ['var(--font-outfit)', 'var(--font-ibm-plex-arabic)', 'sans-serif'],
        sans: ['var(--font-plus-jakarta)', 'var(--font-ibm-plex-arabic)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
