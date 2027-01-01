/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
    // Kept features that are not on the page. Remove this line when you use one again.
    '!./src/components/unused/**',
  ],
  darkMode: 'class',
  theme: {
    screens: {
      sm: '640px',
      md: '761px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        ink: '#111',
        soft: '#5c5e5b',
        line: '#e6e7e5',
        panel: '#f5f6f4',
        navy: '#11151c',
        orange: '#f65200',
        // Used by src/components/unused
        brand: {
          primary: 'var(--brand-primary)',
          'primary-hover': 'var(--brand-primary-hover)',
          'primary-light': 'var(--brand-primary-light)',
          'primary-glow': 'var(--brand-primary-glow)',
          'primary-glow-hover': 'var(--brand-primary-glow-hover)',
          secondary: 'var(--brand-secondary)',
          'secondary-hover': 'var(--brand-secondary-hover)',
        }
      },
      fontFamily: {
        sans: ['Geist', '"Noto Sans Sinhala"', 'system-ui', 'sans-serif'],
        heading: ['SUSE', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
