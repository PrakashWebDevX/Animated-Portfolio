/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#050507',
        obsidian: '#0a0b10',
        charcoal: '#11131a',
        surface: '#161923',
        editorial: '#F1F2F6',
        editorialSurface: '#E6E8F0',
        ink: '#0A0B10',
        electric: '#1D4ED8',
        cyanGlow: '#06B6D4',
        cyanBright: '#22D3EE',
        violetGlow: '#7C3AED',
      },
      fontFamily: {
        display: ['"Inter Tight"', '"Sora"', 'sans-serif'],
        sora: ['"Sora"', 'sans-serif'],
        sans: ['"Manrope"', '"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      animation: {
        'spin-slow': 'spin 28s linear infinite',
        'spin-reverse': 'spin 22s linear infinite reverse',
        float: 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '0.9' },
        },
      },
    },
  },
  plugins: [],
};
