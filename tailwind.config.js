/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['selector', '[data-theme="dark"]'],
  // `components/` contient l'ancien site, qui n'est plus affiché.
  content: ['./src/**/*.{html,ts}', '!./src/app/components/**'],
  theme: {
    extend: {
      // Valeurs dans src/styles/tokens.css.
      colors: {
        field: { DEFAULT: 'var(--field)', hover: 'var(--field-hover)', on: 'var(--on-field)' },
        accent: 'var(--accent)',
        canvas: 'var(--bg)',
        ink: { DEFAULT: 'var(--ink)', soft: 'var(--ink-soft)' },
        lamp: 'var(--lamp)',
      },
      fontFamily: { display: 'var(--sc-font-display)', sans: 'var(--sc-font-text)' },
    },
  },
  plugins: [],
};
