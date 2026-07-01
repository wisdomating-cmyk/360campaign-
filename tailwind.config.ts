/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: '#0A0A0C',
          mid: '#131317',
          surface: '#1C1C22',
          raised: '#24242C',
        },
        cobalt: {
          DEFAULT: '#1A3FD4',
          light: '#2F55F0',
        },
        gold: {
          DEFAULT: '#C9A84C',
          light: '#E2C46A',
        },
        ivory: {
          DEFAULT: '#F0EBE0',
          muted: '#B8B2A4',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
