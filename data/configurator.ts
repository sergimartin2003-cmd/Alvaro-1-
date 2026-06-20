import type { Tone } from './menu';

/* ──────────────────────────────────────────────────────────────────────────
   SHISHA CONFIGURATOR — a Tesla-style, step-by-step builder.
   Each step adds to the final price and shapes the live preview.
   ────────────────────────────────────────────────────────────────────────── */

export interface ConfigOption {
  id: string;
  name: string;
  description: string;
  price: number;
  tone?: Tone;
  badge?: string;
}

export interface ConfigStep {
  id: 'base' | 'flavor' | 'mix' | 'intensity' | 'extras';
  title: string;
  subtitle: string;
  /** allow choosing more than one (extras). */
  multi?: boolean;
  options: ConfigOption[];
}

export const basePrice = 18;

export const configSteps: ConfigStep[] = [
  {
    id: 'base',
    title: 'Elige tu base',
    subtitle: 'El cabezal define la densidad y la duración del humo.',
    options: [
      {
        id: 'ceramic',
        name: 'Cabezal Cerámica',
        description: 'Calor uniforme y sabor limpio. La base de la casa.',
        price: 0,
        tone: 'smoke',
      },
      {
        id: 'phunnel',
        name: 'Phunnel Premium',
        description: 'Conserva la melaza, sesiones largas y humo denso.',
        price: 3,
        tone: 'violet',
        badge: 'PREMIUM',
      },
      {
        id: 'vortex',
        name: 'Vortex',
        description: 'Flujo de aire optimizado, caladas más suaves.',
        price: 2,
        tone: 'ice',
      },
      {
        id: 'killer',
        name: 'Killer Bowl',
        description: 'Máxima potencia y densidad. Solo para expertos.',
        price: 5,
        tone: 'ember',
        badge: 'PRO',
      },
    ],
  },
  {
    id: 'flavor',
    title: 'Elige tu sabor',
    subtitle: 'El alma de tu cachimba. Más de 120 disponibles en sala.',
    options: [
      {
        id: 'grape',
        name: 'Uva Negra',
        description: 'Dulce, jugosa y envolvente.',
        price: 0,
        tone: 'violet',
      },
      {
        id: 'watermelon',
        name: 'Sandía',
        description: 'Fresca, ligera y muy social.',
        price: 0,
        tone: 'rose',
      },
      {
        id: 'mint',
        name: 'Menta Glacial',
        description: 'Frescor polar que limpia el paladar.',
        price: 0,
        tone: 'ice',
      },
      {
        id: 'passion',
        name: 'Maracuyá',
        description: 'Tropical, ácida y aromática.',
        price: 1,
        tone: 'ember',
        badge: 'TRENDING',
      },
      {
        id: 'oud',
        name: 'Oud & Miel',
        description: 'Madera oriental y miel de azahar.',
        price: 4,
        tone: 'gold',
        badge: 'PREMIUM',
      },
      {
        id: 'blueberry',
        name: 'Arándano',
        description: 'Dulce y profundo, con final ácido.',
        price: 1,
        tone: 'violet',
      },
    ],
  },
  {
    id: 'mix',
    title: 'Elige tu mezcla',
    subtitle: 'Combina un segundo sabor para crear algo único.',
    options: [
      {
        id: 'none',
        name: 'Sin mezcla',
        description: 'Sabor puro, sin complicaciones.',
        price: 0,
        tone: 'smoke',
      },
      {
        id: 'mint-twist',
        name: '+ Toque de Menta',
        description: 'Añade frescor a cualquier base.',
        price: 1,
        tone: 'ice',
      },
      {
        id: 'citrus-twist',
        name: '+ Cítricos',
        description: 'Lima y pomelo para un punto ácido.',
        price: 1,
        tone: 'gold',
      },
      {
        id: 'berry-twist',
        name: '+ Frutos Rojos',
        description: 'Capa dulce y aromática.',
        price: 2,
        tone: 'rose',
        badge: 'POPULAR',
      },
    ],
  },
  {
    id: 'intensity',
    title: 'Elige la intensidad',
    subtitle: 'Del humo suave al golpe más potente.',
    options: [
      {
        id: 'soft',
        name: 'Suave',
        description: 'Ligera y aromática. Perfecta para empezar.',
        price: 0,
        tone: 'ice',
      },
      {
        id: 'medium',
        name: 'Media',
        description: 'El equilibrio que pide la mayoría.',
        price: 0,
        tone: 'amber',
      },
      {
        id: 'strong',
        name: 'Intensa',
        description: 'Golpe marcado y humo denso.',
        price: 1,
        tone: 'ember',
      },
      {
        id: 'extreme',
        name: 'Extrema',
        description: 'Solo para los que saben lo que buscan.',
        price: 2,
        tone: 'violet',
        badge: 'PRO',
      },
    ],
  },
  {
    id: 'extras',
    title: 'Añade tus extras',
    subtitle: 'Personaliza la experiencia hasta el último detalle.',
    multi: true,
    options: [
      {
        id: 'ice-base',
        name: 'Base de Hielo',
        description: 'Humo más frío y suave.',
        price: 3,
        tone: 'ice',
      },
      {
        id: 'fruit-base',
        name: 'Cabezal de Fruta',
        description: 'Servida sobre fruta natural ahuecada.',
        price: 5,
        tone: 'ember',
        badge: 'SHOW',
      },
      {
        id: 'milk-base',
        name: 'Base de Leche',
        description: 'Humo cremoso y muy denso.',
        price: 3,
        tone: 'smoke',
      },
      {
        id: 'premium-coal',
        name: 'Carbón Premium',
        description: 'Coco natural, combustión limpia y larga.',
        price: 2,
        tone: 'gold',
      },
      {
        id: 'led-hose',
        name: 'Manguera LED',
        description: 'Luz dinámica para tu mesa. Puro show.',
        price: 4,
        tone: 'violet',
        badge: 'INSTA',
      },
    ],
  },
];
