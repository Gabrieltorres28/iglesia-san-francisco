import type { Config } from 'tailwindcss'
const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        francis: {
          brown: '#6B4F3A',
          olive: '#556B2F',
          gold: '#C9A227',
          cream: '#F7F3E9',
          dark: '#2F2A26'
        }
      },
      boxShadow: {
        soft: '0 8px 30px rgba(0,0,0,.06)'
      },
      borderRadius: {
        xl2: '1.2rem'
      }
    }
  },
  plugins: [],
}
export default config
