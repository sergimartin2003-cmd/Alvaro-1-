import type { Tone } from './menu';

/* ──────────────────────────────────────────────────────────────────────────
   AI RECOMMENDER — "¿Qué te apetece hoy?"
   Each mood maps to product tags. The recommender scores products by how many
   selected moods they match and surfaces the best across categories.
   ────────────────────────────────────────────────────────────────────────── */

export interface Mood {
  id: string;
  label: string;
  emoji: string;
  /** tags (see Product.tags) this mood favours. */
  tags: string[];
  tone: Tone;
}

export const moods: Mood[] = [
  { id: 'dulce', label: 'Dulce', emoji: '🍯', tags: ['dulce'], tone: 'rose' },
  { id: 'fresco', label: 'Fresco', emoji: '❄️', tags: ['fresco', 'mentolado'], tone: 'ice' },
  { id: 'intenso', label: 'Intenso', emoji: '🔥', tags: ['intenso'], tone: 'ember' },
  { id: 'afrutado', label: 'Afrutado', emoji: '🍓', tags: ['afrutado'], tone: 'rose' },
  { id: 'exotico', label: 'Exótico', emoji: '🌴', tags: ['exótico'], tone: 'violet' },
  { id: 'citrico', label: 'Cítrico', emoji: '🍋', tags: ['cítrico'], tone: 'gold' },
  { id: 'mentolado', label: 'Mentolado', emoji: '🌿', tags: ['mentolado'], tone: 'emerald' },
];
