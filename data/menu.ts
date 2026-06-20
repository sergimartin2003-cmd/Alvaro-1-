/* ──────────────────────────────────────────────────────────────────────────
   OBLIVION · MENU DATA MODEL
   The single source of truth for the entire experience: categories, products,
   flavor profiles, badges, the shisha configurator and the AI recommender.
   ────────────────────────────────────────────────────────────────────────── */

export type Badge = 'BEST SELLER' | 'SIGNATURE' | 'PREMIUM' | 'TRENDING' | 'NEW';

export type CategoryId =
  | 'cocktails'
  | 'shishas'
  | 'combinados'
  | 'food'
  | 'batidos'
  | 'cervezas';

/** Visual tone → maps to a cinematic gradient (see lib/visuals.ts). */
export type Tone =
  | 'gold'
  | 'amber'
  | 'rose'
  | 'violet'
  | 'ice'
  | 'ember'
  | 'emerald'
  | 'smoke';

export interface ProfileBar {
  label: string;
  /** 0–100 */
  value: number;
}

export interface Product {
  id: string;
  name: string;
  category: CategoryId;
  description: string;
  price: number;
  tone: Tone;
  emoji?: string;
  badges?: Badge[];
  /** 0–100, drives the popularity meter. */
  popularity?: number;
  /** 1–3 premium tier. */
  premium?: 1 | 2 | 3;
  pairings?: string[];
  /** Short AI-style recommendation note. */
  aiNote?: string;
  /** Visual flavor bars (cocktails, batidos, etc). */
  profile?: ProfileBar[];
  tags?: string[];
}

export interface Category {
  id: CategoryId;
  name: string;
  emoji: string;
  /** lucide-react icon name. */
  icon: string;
  tagline: string;
  description: string;
  tone: Tone;
}

/* ── Categories ──────────────────────────────────────────────────────────── */

export const categories: Category[] = [
  {
    id: 'cocktails',
    name: 'Cocktails',
    emoji: '🍸',
    icon: 'Martini',
    tagline: 'Coctelería de autor',
    description:
      'Destilados premium, técnica de bartender y presentaciones que se viven antes de probarse.',
    tone: 'rose',
  },
  {
    id: 'shishas',
    name: 'Shishas',
    emoji: '💨',
    icon: 'Wind',
    tagline: 'Cachimbas premium',
    description:
      'Más de 120 sabores, cabezales de cerámica y mezclas configuradas a tu medida.',
    tone: 'violet',
  },
  {
    id: 'combinados',
    name: 'Combinados',
    emoji: '🥃',
    icon: 'GlassWater',
    tagline: 'Destilados premium',
    description:
      'Las mejores referencias del mundo servidas como manda el ritual.',
    tone: 'amber',
  },
  {
    id: 'food',
    name: 'Food',
    emoji: '🍔',
    icon: 'UtensilsCrossed',
    tagline: 'Lounge kitchen',
    description:
      'Bocados pensados para compartir entre humo, hielo y conversación.',
    tone: 'ember',
  },
  {
    id: 'batidos',
    name: 'Batidos',
    emoji: '🍹',
    icon: 'CupSoda',
    tagline: 'Signature & sin alcohol',
    description:
      'Mocktails y batidos premium para brindar sin alcohol, con el mismo show.',
    tone: 'ice',
  },
  {
    id: 'cervezas',
    name: 'Cervezas',
    emoji: '🍺',
    icon: 'Beer',
    tagline: 'Selección craft & import',
    description:
      'Referencias nacionales e importadas, bien frías y mejor servidas.',
    tone: 'gold',
  },
];

/* ── Products ────────────────────────────────────────────────────────────── */

export const products: Product[] = [
  // COCKTAILS
  {
    id: 'oblivion-signature',
    name: 'Oblivion Signature',
    category: 'cocktails',
    description:
      'Gin infusionado en oro comestible, lichi, yuzu y un velo de humo de cereza. El cóctel que da nombre a la casa.',
    price: 16,
    tone: 'gold',
    badges: ['SIGNATURE', 'BEST SELLER'],
    popularity: 98,
    premium: 3,
    pairings: ['Shisha Black Mist', 'Tabla Ibérica'],
    aiNote: 'Si dudas, empieza aquí. Es la declaración de intenciones de Oblivion.',
    profile: [
      { label: 'Intensidad', value: 78 },
      { label: 'Dulzor', value: 45 },
      { label: 'Alcohol', value: 70 },
      { label: 'Aroma', value: 92 },
    ],
    tags: ['afrutado', 'exótico', 'intenso'],
  },
  {
    id: 'midnight-negroni',
    name: 'Midnight Negroni',
    category: 'cocktails',
    description:
      'Negroni clarificado y reposado en barrica, servido sobre un bloque de hielo esférico con piel de naranja sanguina.',
    price: 15,
    tone: 'ember',
    badges: ['PREMIUM'],
    popularity: 84,
    premium: 3,
    pairings: ['Shisha Oud Royale', 'Croquetas de jamón'],
    aiNote: 'Para paladares que buscan amargor elegante y profundidad.',
    profile: [
      { label: 'Intensidad', value: 90 },
      { label: 'Dulzor', value: 25 },
      { label: 'Alcohol', value: 85 },
      { label: 'Aroma', value: 70 },
    ],
    tags: ['intenso', 'cítrico'],
  },
  {
    id: 'rose-spritz',
    name: 'Rosé Spritz Lumière',
    category: 'cocktails',
    description:
      'Cava rosado, licor de frambuesa, lichi y agua tónica premium con pétalos cristalizados.',
    price: 13,
    tone: 'rose',
    badges: ['TRENDING'],
    popularity: 91,
    premium: 2,
    pairings: ['Shisha Pink Cloud', 'Bao de pollo crujiente'],
    aiNote: 'Fresco, floral y muy fotogénico. El favorito de Instagram.',
    profile: [
      { label: 'Intensidad', value: 40 },
      { label: 'Dulzor', value: 65 },
      { label: 'Alcohol', value: 45 },
      { label: 'Aroma', value: 80 },
    ],
    tags: ['fresco', 'afrutado', 'dulce'],
  },
  {
    id: 'blue-eclipse',
    name: 'Blue Eclipse',
    category: 'cocktails',
    description:
      'Vodka premium, curaçao azul, coco y un degradado de luz que cambia de color al servirse.',
    price: 14,
    tone: 'ice',
    badges: ['NEW', 'TRENDING'],
    popularity: 88,
    premium: 2,
    pairings: ['Shisha Arctic Mint', 'Nachos Oblivion'],
    aiNote: 'Exótico y refrescante, con un punto tropical que engancha.',
    profile: [
      { label: 'Intensidad', value: 55 },
      { label: 'Dulzor', value: 70 },
      { label: 'Alcohol', value: 55 },
      { label: 'Aroma', value: 68 },
    ],
    tags: ['fresco', 'exótico', 'dulce'],
  },
  {
    id: 'smoked-old-fashioned',
    name: 'Smoked Old Fashioned',
    category: 'cocktails',
    description:
      'Bourbon añejo, bitter de cacao y nuez, ahumado en mesa bajo campana de cristal con madera de roble.',
    price: 17,
    tone: 'amber',
    badges: ['SIGNATURE', 'PREMIUM'],
    popularity: 86,
    premium: 3,
    pairings: ['Shisha Oud Royale', 'Sliders Wagyu'],
    aiNote: 'Ritual puro. El humo en mesa es parte del espectáculo.',
    profile: [
      { label: 'Intensidad', value: 95 },
      { label: 'Dulzor', value: 30 },
      { label: 'Alcohol', value: 92 },
      { label: 'Aroma', value: 88 },
    ],
    tags: ['intenso', 'exótico'],
  },
  {
    id: 'passion-martini',
    name: 'Passion Martini',
    category: 'cocktails',
    description:
      'Vodka de vainilla, maracuyá fresco y un shot de cava para brindar. Dulce, ácido y adictivo.',
    price: 13,
    tone: 'ember',
    badges: ['BEST SELLER'],
    popularity: 94,
    premium: 2,
    pairings: ['Shisha Tropic Storm', 'Tequeños'],
    aiNote: 'El equilibrio perfecto entre dulce y afrutado.',
    profile: [
      { label: 'Intensidad', value: 60 },
      { label: 'Dulzor', value: 78 },
      { label: 'Alcohol', value: 58 },
      { label: 'Aroma', value: 85 },
    ],
    tags: ['afrutado', 'dulce', 'fresco'],
  },

  // SHISHAS
  {
    id: 'black-mist',
    name: 'Black Mist',
    category: 'shishas',
    description:
      'Mezcla insignia: uva negra, menta glacial y un toque de arándano. Densa, fresca y envolvente.',
    price: 22,
    tone: 'violet',
    badges: ['SIGNATURE', 'BEST SELLER'],
    popularity: 97,
    premium: 3,
    pairings: ['Oblivion Signature', 'Blue Eclipse'],
    aiNote: 'La cachimba más pedida de la casa. Empieza por aquí.',
    profile: [
      { label: 'Intensidad', value: 70 },
      { label: 'Frescor', value: 85 },
      { label: 'Dulzor', value: 55 },
      { label: 'Densidad', value: 90 },
    ],
    tags: ['fresco', 'afrutado', 'mentolado'],
  },
  {
    id: 'oud-royale',
    name: 'Oud Royale',
    category: 'shishas',
    description:
      'Tabaco premium de hoja rubia, miel de azahar y madera de oud. Cálida, profunda y sofisticada.',
    price: 28,
    tone: 'gold',
    badges: ['PREMIUM', 'SIGNATURE'],
    popularity: 82,
    premium: 3,
    pairings: ['Smoked Old Fashioned', 'Midnight Negroni'],
    aiNote: 'Para los que buscan una experiencia oriental y envolvente.',
    profile: [
      { label: 'Intensidad', value: 88 },
      { label: 'Frescor', value: 30 },
      { label: 'Dulzor', value: 60 },
      { label: 'Densidad', value: 80 },
    ],
    tags: ['intenso', 'dulce', 'exótico'],
  },
  {
    id: 'pink-cloud',
    name: 'Pink Cloud',
    category: 'shishas',
    description:
      'Sandía, chicle de fresa y un velo de rosa. Dulce, suave y ultra aromática.',
    price: 22,
    tone: 'rose',
    badges: ['TRENDING'],
    popularity: 90,
    premium: 2,
    pairings: ['Rosé Spritz Lumière', 'Passion Martini'],
    aiNote: 'Dulce y muy social. Perfecta para grupos.',
    profile: [
      { label: 'Intensidad', value: 45 },
      { label: 'Frescor', value: 50 },
      { label: 'Dulzor', value: 88 },
      { label: 'Densidad', value: 75 },
    ],
    tags: ['dulce', 'afrutado'],
  },
  {
    id: 'arctic-mint',
    name: 'Arctic Mint',
    category: 'shishas',
    description:
      'Hielo, menta polar y eucalipto. La sensación más fresca de la carta, casi glacial.',
    price: 22,
    tone: 'ice',
    badges: ['BEST SELLER'],
    popularity: 89,
    premium: 2,
    pairings: ['Blue Eclipse', 'Mojito Zero'],
    aiNote: 'Si te va lo extra fresco y mentolado, es tu cachimba.',
    profile: [
      { label: 'Intensidad', value: 60 },
      { label: 'Frescor', value: 98 },
      { label: 'Dulzor', value: 35 },
      { label: 'Densidad', value: 82 },
    ],
    tags: ['fresco', 'mentolado'],
  },
  {
    id: 'tropic-storm',
    name: 'Tropic Storm',
    category: 'shishas',
    description:
      'Maracuyá, mango y piña con un final cítrico. Explosión tropical y afrutada.',
    price: 24,
    tone: 'ember',
    badges: ['NEW', 'TRENDING'],
    popularity: 85,
    premium: 2,
    pairings: ['Passion Martini', 'Blue Eclipse'],
    aiNote: 'Exótica y afrutada, ideal para noches de verano.',
    profile: [
      { label: 'Intensidad', value: 55 },
      { label: 'Frescor', value: 65 },
      { label: 'Dulzor', value: 80 },
      { label: 'Densidad', value: 78 },
    ],
    tags: ['afrutado', 'exótico', 'dulce', 'cítrico'],
  },

  // COMBINADOS
  {
    id: 'macallan-12',
    name: 'Macallan 12 Double Cask',
    category: 'combinados',
    description:
      'Single malt escocés, notas de vainilla y roble. Servido solo, con hielo de roca o agua a tu gusto.',
    price: 18,
    tone: 'amber',
    badges: ['PREMIUM'],
    popularity: 76,
    premium: 3,
    pairings: ['Oud Royale', 'Tabla de quesos'],
    aiNote: 'Un clásico atemporal para los amantes del whisky.',
    tags: ['intenso'],
  },
  {
    id: 'don-julio-1942',
    name: 'Don Julio 1942',
    category: 'combinados',
    description:
      'Tequila añejo de lujo, notas de caramelo y agave tostado. Para brindar a lo grande.',
    price: 22,
    tone: 'gold',
    badges: ['PREMIUM', 'TRENDING'],
    popularity: 88,
    premium: 3,
    pairings: ['Tropic Storm', 'Tacos de cochinita'],
    aiNote: 'El destilado de las celebraciones. Puro lujo mexicano.',
    tags: ['intenso', 'exótico'],
  },
  {
    id: 'grey-goose-tonic',
    name: 'Grey Goose & Tonic',
    category: 'combinados',
    description:
      'Vodka francés premium, tónica artesana, pomelo y romero. Limpio, fresco y elegante.',
    price: 14,
    tone: 'ice',
    badges: ['BEST SELLER'],
    popularity: 83,
    premium: 2,
    pairings: ['Arctic Mint', 'Black Mist'],
    aiNote: 'Refrescante y sencillo, nunca falla.',
    tags: ['fresco', 'cítrico'],
  },
  {
    id: 'hennessy-xo',
    name: 'Hennessy X.O',
    category: 'combinados',
    description:
      'Coñac de gama alta, intenso y especiado. La elección de los que saben.',
    price: 26,
    tone: 'ember',
    badges: ['PREMIUM', 'SIGNATURE'],
    popularity: 71,
    premium: 3,
    pairings: ['Oud Royale', 'Chocolate fondant'],
    aiNote: 'Reservado para los grandes momentos.',
    tags: ['intenso'],
  },

  // FOOD
  {
    id: 'wagyu-sliders',
    name: 'Sliders de Wagyu',
    category: 'food',
    description:
      'Tres mini burgers de wagyu, cheddar añejo, cebolla caramelizada y pan brioche dorado.',
    price: 16,
    tone: 'ember',
    badges: ['BEST SELLER', 'SIGNATURE'],
    popularity: 93,
    premium: 3,
    pairings: ['Smoked Old Fashioned', 'Macallan 12'],
    aiNote: 'El bocado estrella. Imposible pedir solo uno.',
    tags: ['intenso'],
  },
  {
    id: 'iberico-board',
    name: 'Tabla Ibérica de Bellota',
    category: 'food',
    description:
      'Selección de jamón ibérico 100% bellota, lomo y chorizo con pan de cristal y tomate.',
    price: 24,
    tone: 'amber',
    badges: ['PREMIUM'],
    popularity: 80,
    premium: 3,
    pairings: ['Midnight Negroni', 'Macallan 12'],
    aiNote: 'Para compartir mientras cae la primera cachimba.',
    tags: ['intenso'],
  },
  {
    id: 'crispy-bao',
    name: 'Bao de Pollo Crujiente',
    category: 'food',
    description:
      'Pan bao al vapor, pollo crujiente, mayonesa de sriracha y cebolleta fresca.',
    price: 12,
    tone: 'rose',
    badges: ['TRENDING'],
    popularity: 87,
    premium: 2,
    pairings: ['Rosé Spritz Lumière', 'Blue Eclipse'],
    aiNote: 'Crujiente, jugoso y con el punto justo de picante.',
    tags: ['intenso'],
  },
  {
    id: 'nachos-oblivion',
    name: 'Nachos Oblivion',
    category: 'food',
    description:
      'Nachos con triple queso fundido, guacamole fresco, pico de gallo y jalapeños.',
    price: 11,
    tone: 'gold',
    badges: ['BEST SELLER'],
    popularity: 90,
    premium: 1,
    pairings: ['Blue Eclipse', 'Grey Goose & Tonic'],
    aiNote: 'El picoteo perfecto para compartir en grupo.',
    tags: ['fresco'],
  },

  // BATIDOS / MOCKTAILS
  {
    id: 'mojito-zero',
    name: 'Mojito Zero',
    category: 'batidos',
    description:
      'Lima, menta fresca, azúcar de caña y soda. Todo el frescor del mojito, sin alcohol.',
    price: 9,
    tone: 'emerald',
    badges: ['BEST SELLER'],
    popularity: 88,
    premium: 1,
    pairings: ['Arctic Mint', 'Pink Cloud'],
    aiNote: 'Fresco y cítrico, ideal para conducir y disfrutar igual.',
    profile: [
      { label: 'Frescor', value: 92 },
      { label: 'Dulzor', value: 50 },
      { label: 'Acidez', value: 75 },
      { label: 'Aroma', value: 70 },
    ],
    tags: ['fresco', 'cítrico', 'mentolado'],
  },
  {
    id: 'mango-tango',
    name: 'Mango Tango',
    category: 'batidos',
    description:
      'Batido de mango, maracuyá y leche de coco con un topping de frutos rojos.',
    price: 10,
    tone: 'ember',
    badges: ['TRENDING'],
    popularity: 84,
    premium: 1,
    pairings: ['Tropic Storm', 'Pink Cloud'],
    aiNote: 'Tropical, cremoso y muy dulce. Para los golosos.',
    profile: [
      { label: 'Frescor', value: 60 },
      { label: 'Dulzor', value: 88 },
      { label: 'Acidez', value: 45 },
      { label: 'Aroma', value: 82 },
    ],
    tags: ['dulce', 'afrutado', 'exótico'],
  },
  {
    id: 'berry-frost',
    name: 'Berry Frost',
    category: 'batidos',
    description:
      'Frutos rojos, frambuesa, granada y hielo frappé. Vibrante, ácido y refrescante.',
    price: 10,
    tone: 'rose',
    badges: ['NEW'],
    popularity: 79,
    premium: 1,
    pairings: ['Pink Cloud', 'Berry Frost'],
    aiNote: 'Ácido y muy fresco, con color de portada.',
    profile: [
      { label: 'Frescor', value: 85 },
      { label: 'Dulzor', value: 58 },
      { label: 'Acidez', value: 80 },
      { label: 'Aroma', value: 72 },
    ],
    tags: ['fresco', 'afrutado', 'cítrico'],
  },

  // CERVEZAS
  {
    id: 'estrella-galicia',
    name: 'Estrella Galicia 1906',
    category: 'cervezas',
    description:
      'Lager especial de extra cuerpo, dorada y con final tostado. Servida helada.',
    price: 5,
    tone: 'gold',
    badges: ['BEST SELLER'],
    popularity: 86,
    premium: 1,
    pairings: ['Nachos Oblivion', 'Sliders de Wagyu'],
    aiNote: 'El clásico que nunca falla, bien fría.',
    tags: ['fresco'],
  },
  {
    id: 'corona',
    name: 'Corona Extra',
    category: 'cervezas',
    description:
      'Cerveza mexicana ligera y refrescante, servida con su gajo de lima.',
    price: 5,
    tone: 'ice',
    badges: ['TRENDING'],
    popularity: 81,
    premium: 1,
    pairings: ['Tropic Storm', 'Nachos Oblivion'],
    aiNote: 'Ligera y veraniega, con su toque cítrico.',
    tags: ['fresco', 'cítrico'],
  },
  {
    id: 'desperados',
    name: 'Desperados',
    category: 'cervezas',
    description:
      'Cerveza con un toque de tequila, dulce y con carácter. Ideal para la noche.',
    price: 6,
    tone: 'amber',
    badges: ['NEW'],
    popularity: 74,
    premium: 1,
    pairings: ['Don Julio 1942', 'Tropic Storm'],
    aiNote: 'Con un punto dulce y atrevido para los que buscan algo distinto.',
    tags: ['dulce'],
  },
];

/* ── Helpers ─────────────────────────────────────────────────────────────── */

export const productsByCategory = (id: CategoryId) =>
  products.filter((p) => p.category === id);

export const getCategory = (id: CategoryId) =>
  categories.find((c) => c.id === id)!;

export const getProduct = (id: string) => products.find((p) => p.id === id);

export const bestSellers = products
  .filter((p) => p.popularity)
  .sort((a, b) => (b.popularity ?? 0) - (a.popularity ?? 0));
