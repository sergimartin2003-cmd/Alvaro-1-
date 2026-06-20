import type { Tone } from './menu';

export interface Zone {
  id: string;
  name: string;
  emoji: string;
  description: string;
  capacity: string;
  tone: Tone;
  badge?: string;
}

export const zones: Zone[] = [
  {
    id: 'lounge',
    name: 'Lounge Principal',
    emoji: '🛋️',
    description: 'El corazón de Oblivion. Sofás bajos, luz cálida y ambiente vibrante.',
    capacity: '2 — 6 pers.',
    tone: 'gold',
  },
  {
    id: 'vip',
    name: 'Reservado VIP',
    emoji: '👑',
    description: 'Espacio privado con servicio dedicado y botellero. La experiencia completa.',
    capacity: '6 — 12 pers.',
    tone: 'violet',
    badge: 'PREMIUM',
  },
  {
    id: 'terrace',
    name: 'Terraza Skyline',
    emoji: '🌙',
    description: 'Al aire libre, bajo las estrellas. Perfecta para noches de humo y cielo.',
    capacity: '2 — 8 pers.',
    tone: 'ice',
  },
  {
    id: 'bar',
    name: 'Barra Premium',
    emoji: '🍸',
    description: 'En primera fila viendo a los bartenders crear. Pura coctelería en vivo.',
    capacity: '1 — 4 pers.',
    tone: 'rose',
  },
];

export const reservationExtras = [
  { id: 'shisha', label: 'Cachimba premium', emoji: '💨', price: 28 },
  { id: 'bottle', label: 'Botella + mixers', emoji: '🍾', price: 90 },
  { id: 'cocktails', label: 'Welcome cocktails', emoji: '🍸', price: 14 },
  { id: 'cake', label: 'Celebración / tarta', emoji: '🎂', price: 35 },
  { id: 'photographer', label: 'Fotógrafo de mesa', emoji: '📸', price: 50 },
  { id: 'decor', label: 'Decoración especial', emoji: '✨', price: 40 },
];

export const timeSlots = [
  '18:00', '19:00', '20:00', '21:00', '22:00',
  '23:00', '00:00', '01:00', '02:00',
];
