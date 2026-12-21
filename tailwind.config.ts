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
        ink: '#1D2738', // body text
        muted: '#465163', // dates, captions, stacks (8:1 on white)
        link: '#2350C8', // links (6.9:1 on white)
        rule: '#D9DFE8', // section dividers
        slot: '#EEF2F8', // behind project photos
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'Arial', 'sans-serif'],
        display: ['var(--font-display)', 'Georgia', 'serif'],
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
