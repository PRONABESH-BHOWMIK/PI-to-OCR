module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: 'rgb(var(--c-paper) / <alpha-value>)',
        ink: 'rgb(var(--c-ink) / <alpha-value>)',
        mute: 'rgb(var(--c-mute) / <alpha-value>)',
        line: 'rgb(var(--c-line) / <alpha-value>)',
        petrol: {
          DEFAULT: 'rgb(var(--c-petrol) / <alpha-value>)',
          dark: 'rgb(var(--c-petrol-dark) / <alpha-value>)',
          end: 'rgb(var(--c-petrol-end) / <alpha-value>)',
          soft: 'rgb(var(--c-petrol-soft) / <alpha-value>)',
          border: 'rgb(var(--c-petrol-border) / <alpha-value>)',
        },
        ember: {
          DEFAULT: 'rgb(var(--c-ember) / <alpha-value>)',
          dark: 'rgb(var(--c-ember-dark) / <alpha-value>)',
          soft: 'rgb(var(--c-ember-soft) / <alpha-value>)',
          border: 'rgb(var(--c-ember-border) / <alpha-value>)',
          tint: 'rgb(var(--c-ember-tint) / <alpha-value>)',
        },
      },
      fontFamily: {
        sans: ['"DM Sans"', '"Hind Siliguri"', 'system-ui', 'sans-serif'],
        display: ['"DM Sans"', '"Hind Siliguri"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};
