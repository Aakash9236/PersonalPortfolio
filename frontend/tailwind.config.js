/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        obsidian: {
          950: '#05060A',
          900: '#090B11',
          850: '#0E111A',
          800: '#131722',
        },
        brand: {
          primary: 'rgb(var(--color-primary) / <alpha-value>)',
          secondary: 'rgb(var(--color-secondary) / <alpha-value>)',
          accent: 'rgb(var(--color-accent) / <alpha-value>)',
          aurora: 'rgb(var(--color-aurora) / <alpha-value>)',
        },
        semantic: {
          success: '#10B981',
          warning: '#F59E0B',
          error: '#EF4444',
        },
      },
      animation: {
        'aurora-slow': 'auroraDrift 18s ease-in-out infinite alternate',
        'pulse-ring': 'pulseRing 2.6s cubic-bezier(0.24, 0, 0.38, 1) infinite',
      },
      keyframes: {
        auroraDrift: {
          '0%': { transform: 'translate3d(-4%, -3%, 0) scale(1)' },
          '50%': { transform: 'translate3d(4%, 2%, 0) scale(1.07)' },
          '100%': { transform: 'translate3d(-2%, 5%, 0) scale(0.98)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.9)', opacity: '0.8' },
          '70%': { transform: 'scale(1.8)', opacity: '0' },
          '100%': { transform: 'scale(1.8)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
};
