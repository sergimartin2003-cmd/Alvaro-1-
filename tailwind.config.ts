import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './data/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Core obsidian scale
        void: '#050505',
        obsidian: '#0F0F0F',
        graphite: '#151515',
        slate: '#1C1C1C',
        ash: '#2A2A2A',
        // Signature gold
        gold: {
          DEFAULT: '#D4AF37',
          soft: '#E8C766',
          deep: '#B8860B',
          bright: '#F4D77F',
        },
        // Soft neon support (used sparingly for product accents)
        neon: {
          rose: '#FF6B9D',
          ice: '#7DD3FC',
          violet: '#A78BFA',
          ember: '#FF8A5B',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        luxe: '0.32em',
        wide2: '0.18em',
      },
      // Fine-grained opacity steps used across the glass/border system.
      opacity: {
        2: '0.02',
        3: '0.03',
        4: '0.04',
        6: '0.06',
        7: '0.07',
        8: '0.08',
        12: '0.12',
        15: '0.15',
        16: '0.16',
        18: '0.18',
        35: '0.35',
        45: '0.45',
        55: '0.55',
        65: '0.65',
        85: '0.85',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      backdropBlur: {
        xs: '2px',
        '4xl': '72px',
      },
      boxShadow: {
        glow: '0 0 40px -8px rgba(212, 175, 55, 0.45)',
        'glow-lg': '0 0 80px -10px rgba(212, 175, 55, 0.5)',
        'glow-soft': '0 0 120px -20px rgba(212, 175, 55, 0.35)',
        cinematic: '0 40px 120px -30px rgba(0, 0, 0, 0.9)',
        'inner-glow': 'inset 0 1px 0 0 rgba(255, 255, 255, 0.06)',
        float: '0 24px 70px -20px rgba(0, 0, 0, 0.8)',
      },
      backgroundImage: {
        'gold-gradient':
          'linear-gradient(135deg, #B8860B 0%, #D4AF37 35%, #F4D77F 50%, #D4AF37 65%, #B8860B 100%)',
        'gold-line':
          'linear-gradient(90deg, transparent, rgba(212,175,55,0.6), transparent)',
        'radial-glow':
          'radial-gradient(circle at center, rgba(212,175,55,0.18), transparent 60%)',
        'noise':
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.5', transform: 'scale(1)' },
          '50%': { opacity: '0.9', transform: 'scale(1.08)' },
        },
        'spin-slow': {
          to: { transform: 'rotate(360deg)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        shimmer: 'shimmer 6s linear infinite',
        'float-slow': 'float-slow 7s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 5s ease-in-out infinite',
        'spin-slow': 'spin-slow 22s linear infinite',
        'fade-up': 'fade-up 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        marquee: 'marquee 38s linear infinite',
      },
      transitionTimingFunction: {
        luxe: 'cubic-bezier(0.22, 1, 0.36, 1)',
        magnetic: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
