/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        void:          '#080808',
        surface:       '#0F0F0F',
        elevated:      '#161616',
        border:        '#1F1F1F',
        'border-light':'#2A2A2A',
        paper:         '#F7F4EF',
        'paper-dark':  '#EDE9E2',
        gold:          '#C4A962',
        'gold-light':  '#D4BC80',
        'gold-muted':  '#8A7444',
        'text-primary':    '#F0EDE8',
        'text-secondary':  '#8A8580',
        'text-muted':      '#4A4845',
        'text-dark':       '#1A1815',
        'text-dark-muted': '#6B6560',
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body:    ['var(--font-body)', 'sans-serif'],
        mono:    ['var(--font-mono)', 'monospace'],
      },
      maxWidth: { site: '1320px' },
    },
  },
  plugins: [],
}
