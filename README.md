<div align="center">

# ⭘ OBLIVION LOUNGE

### _No es una cachimba. No es un cóctel. Es una experiencia._

Rediseño completo, ultra-premium, de la experiencia digital de un lounge ·
shisha club · cocktail bar. Construido como una marca que factura millones.

`Next.js 14` · `React 18` · `TypeScript` · `Tailwind CSS` · `Framer Motion`

</div>

---

## ✦ Visión

Una reconstrucción total desde cero, no una mejora. La referencia visual mezcla
**Sexy Fish · Zuma · Pacha VIP · Soho House · Apple VisionOS · Tesla
configurator** y las mejores webs premiadas en Awwwards.

Cada pantalla está diseñada para empujar el negocio:

- ⬆️ **Reservas** — wizard VIP de 6 pasos, sin fricción.
- ⬆️ **Consumo medio & venta premium** — fichas de producto con maridajes,
  badges y recomendador IA que hace upselling.
- ⬆️ **Cachimbas premium** — configurador en tiempo real estilo Tesla.
- ⬆️ **Tiempo de permanencia & engagement** — scroll cinematográfico,
  microinteracciones y galería inmersiva.
- ⬆️ **Compartidos en Instagram** — generador de stories / reels / QR por
  producto.

---

## ✦ Sistema de diseño

### Paleta

| Token         | Hex       | Uso                          |
| ------------- | --------- | ---------------------------- |
| `void`        | `#050505` | Fondo base (negro absoluto)  |
| `obsidian`    | `#0F0F0F` | Superficies elevadas         |
| `graphite`    | `#151515` | Cards                        |
| `gold`        | `#D4AF37` | Acento de marca              |
| `gold-bright` | `#F4D77F` | Brillos / degradados         |
| `white`       | `#FFFFFF` | Texto                        |

Acentos neón suaves (`rose`, `ice`, `violet`, `ember`) reservados para
diferenciar productos sin romper la elegancia.

### Tipografía

- **Display** — `Cormorant Garamond` (serif de lujo editorial).
- **Sans / UI** — `Inter`.

Cargadas con `next/font` (self-hosted, cero CLS).

### Lenguaje visual

- **Glassmorphism** (`.glass`, `.glass-strong`, `.glass-gold`).
- **Grano de película**, viñetas y luces ambientales en deriva.
- **Gradientes cinematográficos por "tono"** (`lib/visuals.ts`): cada producto
  recibe una "fotografía" generada por CSS — premium sin depender de assets
  externos, y lista para cambiar por `<Image>` real sin tocar el layout.
- **Easing de la casa** `cubic-bezier(0.22, 1, 0.36, 1)` en todo el sitio
  (`lib/motion.ts`).

---

## ✦ Efectos WOW

| Efecto                        | Implementación                                 |
| ----------------------------- | ---------------------------------------------- |
| Loading screen premium        | `components/layout/LoadingScreen.tsx`          |
| Cursor personalizado desktop  | `components/layout/CustomCursor.tsx`           |
| Partículas / embers suaves    | `components/ui/Particles.tsx` (canvas, capado) |
| Luces dinámicas / profundidad | `components/layout/AmbientBackdrop.tsx`        |
| Scroll-driven & parallax      | `useScroll` / `useTransform` (Hero…)           |
| Reveal animations             | `components/ui/Reveal.tsx`                      |
| Magnetic buttons              | `components/ui/MagneticButton.tsx`             |
| Hover 3D                      | `components/ui/Tilt.tsx`                        |
| Scroll progress               | `components/layout/ScrollProgress.tsx`         |
| Transiciones cinematográficas | `AnimatePresence` en modales y wizards         |

Todo respeta `prefers-reduced-motion`.

---

## ✦ Secciones clave

**Home (`/`)**

1. **Hero** full-screen — logo animado, headline palabra a palabra, parallax,
   partículas y 3 CTAs magnéticos.
2. **Category Showcase** — bento con cards gigantes, hover 3D y preview.
3. **Signature** — iconos de la casa con ficha premium.
4. **Shisha Teaser** — entrada al configurador.
5. **Experience** — relato de marca, contadores animados y pilares.
6. **Recomendador IA** — _"¿Qué te apetece hoy?"_.
7. **Galería** — masonry inmersivo con tiles de vídeo.
8. **Instagram** — stories compartibles.
9. **Final CTA** — empuje a reserva.

**Carta (`/carta`)**

- **MenuExplorer** — tabs por categoría (sync con hash), búsqueda y filtros por
  badge, grid con modal de detalle (perfil de sabor, maridajes, share).
- **Configurador de shisha** — 5 pasos (base · sabor · mezcla · intensidad ·
  extras) con **preview y precio en tiempo real**.
- **Recomendador IA**.

**Reservar (`/reservar`)**

- **ReservationWizard** — 6 pasos (personas · zona · fecha · hora · extras ·
  datos) con resumen en vivo y pantalla de confirmación.

---

## ✦ Estructura de carpetas

```
.
├── app/
│   ├── layout.tsx          # Fonts, SEO, chrome global
│   ├── page.tsx            # Home
│   ├── globals.css         # Design tokens + utilidades (glass, grano…)
│   ├── carta/page.tsx
│   ├── reservar/page.tsx
│   ├── not-found.tsx       # 404 premium
│   ├── icon.svg            # Favicon (marca)
│   ├── robots.ts / sitemap.ts
├── components/
│   ├── layout/             # Navbar, BottomNav, Footer, Cursor, Loading…
│   ├── ui/                 # Design system (Button, Card, Tilt, Badges…)
│   ├── home/               # Secciones de la home
│   ├── menu/               # MenuExplorer + ShishaConfigurator
│   └── reservation/        # ReservationWizard
├── data/                   # Fuente de verdad: menú, configurador, IA, reservas
└── lib/                    # utils, motion presets, sistema visual
```

`data/` desacopla todo el contenido del UI: cambiar la carta, los pasos del
configurador o los moods de la IA no requiere tocar componentes.

---

## ✦ Performance & SEO

- **100% de rutas pre-renderizadas como estáticas** (`○` en el build).
- First Load JS ≈ 142–169 kB por ruta.
- `next/font` (sin CLS), `optimizePackageImports`, canvas capado y pausado,
  `prefers-reduced-motion`.
- Metadata completa, Open Graph, `robots.txt`, `sitemap.xml`, favicon SVG.
- **Mobile-first** con navegación inferior tipo app, gestos y áreas táctiles
  amplias (safe-area aware).

---

## ✦ Puesta en marcha

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de producción
npm run start    # servir build
npm run lint
```

> **Nota sobre imágenes:** la "fotografía" es generada por CSS (gradientes por
> tono) para que el sitio luzca premium sin assets y cargue al instante. Para
> usar foto real, añade la URL al modelo de datos y sustituye `ProductVisual`
> por `next/image` — el layout no cambia.

<div align="center">

**Madrid · +18 · Bebe con moderación**

</div>
