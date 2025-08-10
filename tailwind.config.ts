import type { Config } from 'tailwindcss'

export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      container: { center: true, padding: '1rem' },
      colors: { brand: { DEFAULT: '#0a0a0a', accent: '#ffffff' } },
    },
  },
  plugins: [],
} satisfies Config
