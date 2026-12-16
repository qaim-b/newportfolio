import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: '#16233B', // name, headings, strong text
        ink: '#2F3A4C', // body text
        muted: '#556274', // dates, captions, stacks (6.2:1 on white)
        link: '#2350C8', // links (6.9:1 on white)
        rule: '#D9DFE8', // section dividers
        slot: '#EEF2F8', // behind project photos
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'Arial', 'sans-serif'],
      },
      maxWidth: {
        page: '1060px',
        measure: '680px',
      },
    },
  },
  plugins: [],
}
export default config
