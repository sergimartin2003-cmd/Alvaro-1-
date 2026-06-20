import type { Tone, Badge } from '@/data/menu';

/* ──────────────────────────────────────────────────────────────────────────
   VISUAL SYSTEM
   Tones become layered, cinematic CSS gradients so the whole experience looks
   like editorial photography even before real assets are dropped in. Swap any
   product's render for a real <Image> later — the data model already supports it.
   ────────────────────────────────────────────────────────────────────────── */

interface ToneVisual {
  /** rich layered background (the "photo"). */
  bg: string;
  /** dominant accent for glows / bars / text. */
  accent: string;
  /** soft glow color (rgba). */
  glow: string;
}

export const toneVisuals: Record<Tone, ToneVisual> = {
  gold: {
    bg: 'radial-gradient(120% 120% at 20% 10%, rgba(244,215,127,0.42), transparent 55%), radial-gradient(100% 100% at 90% 90%, rgba(184,134,11,0.5), transparent 60%), linear-gradient(135deg, #1a1405, #0a0a0a 70%)',
    accent: '#F4D77F',
    glow: 'rgba(212,175,55,0.45)',
  },
  amber: {
    bg: 'radial-gradient(120% 120% at 15% 15%, rgba(255,176,89,0.4), transparent 55%), radial-gradient(100% 120% at 85% 90%, rgba(120,60,10,0.55), transparent 60%), linear-gradient(135deg, #1c1206, #0a0a0a 72%)',
    accent: '#FFB059',
    glow: 'rgba(255,138,91,0.4)',
  },
  rose: {
    bg: 'radial-gradient(120% 120% at 20% 10%, rgba(255,107,157,0.42), transparent 55%), radial-gradient(110% 110% at 90% 95%, rgba(120,20,60,0.55), transparent 60%), linear-gradient(135deg, #1a0a12, #0a0a0a 72%)',
    accent: '#FF6B9D',
    glow: 'rgba(255,107,157,0.4)',
  },
  violet: {
    bg: 'radial-gradient(120% 120% at 18% 12%, rgba(167,139,250,0.42), transparent 55%), radial-gradient(110% 110% at 88% 92%, rgba(60,30,110,0.6), transparent 62%), linear-gradient(135deg, #120a1c, #0a0a0a 72%)',
    accent: '#A78BFA',
    glow: 'rgba(167,139,250,0.42)',
  },
  ice: {
    bg: 'radial-gradient(120% 120% at 22% 12%, rgba(125,211,252,0.4), transparent 55%), radial-gradient(110% 110% at 88% 92%, rgba(20,60,90,0.6), transparent 62%), linear-gradient(135deg, #061018, #0a0a0a 72%)',
    accent: '#7DD3FC',
    glow: 'rgba(125,211,252,0.4)',
  },
  ember: {
    bg: 'radial-gradient(120% 120% at 18% 12%, rgba(255,138,91,0.45), transparent 55%), radial-gradient(110% 110% at 88% 92%, rgba(130,30,20,0.55), transparent 60%), linear-gradient(135deg, #1c0e08, #0a0a0a 72%)',
    accent: '#FF8A5B',
    glow: 'rgba(255,138,91,0.45)',
  },
  emerald: {
    bg: 'radial-gradient(120% 120% at 20% 12%, rgba(52,211,153,0.4), transparent 55%), radial-gradient(110% 110% at 88% 92%, rgba(10,70,50,0.6), transparent 62%), linear-gradient(135deg, #06140e, #0a0a0a 72%)',
    accent: '#34D399',
    glow: 'rgba(52,211,153,0.38)',
  },
  smoke: {
    bg: 'radial-gradient(120% 120% at 25% 15%, rgba(180,180,190,0.22), transparent 55%), radial-gradient(110% 110% at 85% 90%, rgba(40,40,46,0.7), transparent 62%), linear-gradient(135deg, #141416, #0a0a0a 72%)',
    accent: '#C9C9D2',
    glow: 'rgba(200,200,210,0.25)',
  },
};

export const getToneVisual = (tone: Tone) => toneVisuals[tone];

/* Badge styling — each badge type carries its own meaning and color. */
export const badgeStyles: Record<Badge, string> = {
  'BEST SELLER': 'bg-gold/15 text-gold border-gold/30',
  SIGNATURE: 'bg-white/10 text-white border-white/25',
  PREMIUM:
    'bg-gradient-to-r from-gold/25 to-gold-deep/20 text-gold-bright border-gold/40',
  TRENDING: 'bg-neon-rose/15 text-neon-rose border-neon-rose/30',
  NEW: 'bg-neon-ice/15 text-neon-ice border-neon-ice/30',
};
