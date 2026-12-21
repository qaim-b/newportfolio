import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        page: 'var(--page)', // the page itself: a soft grey, easier on the eyes than white
        navy: '#16233B', // name, headings, strong text
        ink: '#1D2738', // body text
        muted: '#3D4757', // dates, captions, stacks
        link: '#1C44AE', // links
        rule: '#B3BBC5', // section dividers
        slot: '#CBD1D8', // behind project photos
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
