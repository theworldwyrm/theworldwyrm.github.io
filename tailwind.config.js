/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Taken from Sentinel-1 radar tiles of lake ice: ice-white ground, deep-lake ink, cold blue signal.
        paper: '#F2F4F5',
        ink: '#0F1B24',
        muted: '#56656F',
        line: '#D6DCE0',
        accent: '#1E5F8C',
      },
      fontFamily: {
        sans: ['"Schibsted Grotesk"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
