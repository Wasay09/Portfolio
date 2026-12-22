/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,jsx}',
    './src/components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-fraunces)', 'Georgia', 'serif'],
        sans: ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'ui-monospace', 'monospace'],
      },
      colors: {
        paper:            '#F7F4EE',
        surface:          '#FFFCF7',
        linen:            '#EFEAE0',
        sand:             '#E2DACB',
        'sand-dark':      '#CFC5B2',
        ink:              '#1C1B18',
        stone:            '#565148',
        taupe:            '#7E776B',
        forest:           '#1E4D3B',
        'forest-dark':    '#15392B',
        'forest-light':   '#2B6951',
        'forest-soft':    '#E5EFEA',
        terracotta:       '#C05A37',
        'terracotta-soft':'#F6E8E2',
        ochre:            '#A87B24',
        'ochre-soft':     '#F7EFE0',
        crimson:          '#A63632',
        'crimson-soft':   '#F6E4E3',
        sage:             '#3E6B55',
      },
      boxShadow: {
        editorial: '0 1px 2px rgba(28, 27, 24, 0.04), 0 8px 28px rgba(28, 27, 24, 0.06)',
        'editorial-lg': '0 4px 12px rgba(28, 27, 24, 0.05), 0 24px 56px rgba(28, 27, 24, 0.08)',
        'card-hover': '0 6px 16px rgba(30, 77, 59, 0.07), 0 20px 44px rgba(28, 27, 24, 0.08)',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-6px)' },
        },
        pulseDot: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%':      { opacity: '0.5', transform: 'scale(1.25)' },
        },
      },
      animation: {
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'pulse-dot':  'pulseDot 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
