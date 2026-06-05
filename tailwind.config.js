/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Warm editorial palette
        cream: '#FAF6EE', // page background
        paper: '#F1E9DA', // raised surfaces / alternating sections
        ink: '#211C16', // primary text
        muted: '#6F6657', // secondary text
        line: '#E3D9C6', // hairline borders
        accent: '#B4541E', // terracotta accent
        'accent-dark': '#8E3F14',
      },
      fontFamily: {
        serif: ['var(--font-fraunces)', 'Georgia', 'Cambria', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        content: '72rem',
      },
    },
  },
  plugins: [],
}
