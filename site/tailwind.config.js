/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      // Sampled from the academy's own logo and cover artwork.
      colors: {
        ink: '#050B1A',        // cover background, near-black navy
        blue: '#0224FF',       // logo field, electric blue
        sky: '#5B7CFF',        // lighter blue, for text on dark
        flame: '#E05D27',      // the ACADEMY badge orange
        paper: '#F2F4F8',      // cool off-white
        rule: '#D7DCE6',       // hairline on paper
      },
      fontFamily: {
        display: ['var(--font-bebas)', 'Impact', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        arabic: ['var(--font-arabic)', 'Tahoma', 'sans-serif'],
      },
      maxWidth: { reading: '38rem' },
    },
  },
  plugins: [],
}
