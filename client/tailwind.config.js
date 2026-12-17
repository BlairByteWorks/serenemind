/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'sm-bg': 'var(--sm-bg)',
        'sm-bg-subtle': 'var(--sm-bg-subtle)',
        'sm-bg-glass': 'var(--sm-bg-glass)',
        'sm-surface': 'var(--sm-surface)',
        'sm-surface-muted': 'var(--sm-surface-muted)',
        'sm-surface-tint': 'var(--sm-surface-tint)',
        'sm-ink': 'var(--sm-ink)',
        'sm-ink-secondary': 'var(--sm-ink-secondary)',
        'sm-ink-muted': 'var(--sm-ink-muted)',
        'sm-primary': 'var(--sm-primary)',
        'sm-primary-hover': 'var(--sm-primary-hover)',
        'sm-primary-soft': 'var(--sm-primary-soft)',
        'sm-primary-ink': 'var(--sm-primary-ink)',
        'sm-sage': 'var(--sm-sage)',
        'sm-clay': 'var(--sm-clay)',
        'sm-clay-soft': 'var(--sm-clay-soft)',
        'sm-border': 'var(--sm-border)',
        'sm-border-strong': 'var(--sm-border-strong)',
        'sm-crisis-bg': 'var(--sm-crisis-bg)',
        'sm-crisis-border': 'var(--sm-crisis-border)',
        'sm-crisis-ink': 'var(--sm-crisis-ink)',
      },
      fontFamily: {
        editorial: ['var(--sm-font-serif)'],
        display: ['var(--sm-font-display)'],
        sans: ['var(--sm-font-sans)'],
        mono: ['var(--sm-font-mono)'],
      },
      boxShadow: {
        'sm-sm': 'var(--sm-shadow-sm)',
        'sm-md': 'var(--sm-shadow-md)',
        'sm-lg': 'var(--sm-shadow-lg)',
      },
    },
  },
  plugins: [],
};
