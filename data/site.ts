export const site = {
  name: 'Oblivion',
  fullName: 'Oblivion Lounge',
  tagline: 'Lounge · Shisha · Cocktails',
  headline: 'Experience Oblivion',
  subheadline: 'No es una cachimba. No es un cóctel. Es una experiencia.',
  description:
    'Oblivion Lounge — el club privado donde el humo, el cristal y la luz se convierten en una experiencia sensorial. Cócteles de autor, cachimbas premium y noches que no se olvidan.',
  city: 'Madrid',
  address: 'Calle de la Reina, 12 · Madrid',
  phone: '+34 600 000 000',
  whatsapp: '34600000000',
  email: 'reservas@oblivionlounge.es',
  hours: [
    { day: 'Mar — Jue', value: '18:00 — 02:00' },
    { day: 'Vie — Sáb', value: '18:00 — 03:30' },
    { day: 'Dom', value: '18:00 — 01:00' },
    { day: 'Lun', value: 'Privado · solo eventos' },
  ],
  social: {
    instagram: 'https://instagram.com',
    tiktok: 'https://tiktok.com',
    maps: 'https://maps.google.com',
  },
  stats: [
    { value: '4.9', label: 'Valoración media', suffix: '★' },
    { value: '120', label: 'Sabores de autor', suffix: '+' },
    { value: '38', label: 'Cócteles signature', suffix: '' },
    { value: '15K', label: 'Noches vividas', suffix: '+' },
  ],
} as const;

export const nav = [
  { label: 'Inicio', href: '/' },
  { label: 'Carta', href: '/carta' },
  { label: 'Shishas', href: '/carta#shishas' },
  { label: 'Galería', href: '/#galeria' },
  { label: 'Reservar', href: '/reservar' },
] as const;
