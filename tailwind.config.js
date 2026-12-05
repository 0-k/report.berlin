/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Paper, ink and two signal colours borrowed from German road signs
        // (RAL 1023 traffic yellow, RAL 3020 traffic red). Yellow is the accent,
        // red is only for emergencies.
        paper: '#f2efe6',
        ink: '#15171c',
        muted: '#555a66',
        signal: '#f7c600',
        alarm: '#c8141c',
      },
      fontFamily: {
        display: ['"Barlow Condensed"', '"Arial Narrow"', 'sans-serif'],
        sans: ['Barlow', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
