/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/blocks/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Palette I-Dialogos
        'idialogos-rouge': '#E8221A',
        'idialogos-vert': '#2EA84A',
        'idialogos-bleu': '#045174',
        'idialogos-noir': '#1A1A1A',
        'idialogos-creme': '#F5F1EB',
        'idialogos-beige': '#EDE8E0',
        'idialogos-border': '#C8BFB0',
        'idialogos-gris': '#6B6B68',
        'idialogos-gris-clair': '#9A9790',
      },
      fontFamily: {
        'playfair': ['Playfair Display', 'serif'],
        'source': ['Source Sans Pro', 'sans-serif'],
        'mono': ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'h1': ['2.625rem', { lineHeight: '1.15', fontWeight: '400' }],
        'h2': ['1.875rem', { lineHeight: '1.25', fontWeight: '400' }],
        'h3': ['1.375rem', { lineHeight: '1.3', fontWeight: '400' }],
        'body': ['1.0625rem', { lineHeight: '1.75', fontWeight: '400' }],
        'small': ['0.8125rem', { lineHeight: '1.4' }],
        'caption': ['0.6875rem', { lineHeight: '1.3', letterSpacing: '0.08em' }],
      },
      spacing: {
        'gutter': 'var(--gutter, 1.5rem)',
      },
      typography: {
        DEFAULT: {
          css: [
            {
              '--tw-prose-body': 'var(--text)',
              '--tw-prose-headings': 'var(--text)',
              h1: {
                fontWeight: 'normal',
                marginBottom: '0.25em',
              },
            },
          ],
        },
        base: {
          css: [
            {
              h1: {
                fontSize: '2.5rem',
              },
              h2: {
                fontSize: '1.25rem',
                fontWeight: 600,
              },
            },
          ],
        },
        md: {
          css: [
            {
              h1: {
                fontSize: '3.5rem',
              },
              h2: {
                fontSize: '1.5rem',
              },
            },
          ],
        },
      },
    },
  },
  plugins: [],
}

export default config
