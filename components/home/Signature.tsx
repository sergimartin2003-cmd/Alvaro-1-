'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import type { Product } from '@/data/menu';
import { products } from '@/data/menu';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ProductCard } from '@/components/ui/ProductCard';
import { ProductModal } from '@/components/ui/ProductModal';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { stagger, viewportOnce } from '@/lib/motion';

// Hand-picked signature line-up across categories.
const featuredIds = [
  'oblivion-signature',
  'black-mist',
  'smoked-old-fashioned',
  'wagyu-sliders',
];

export function Signature() {
  const [active, setActive] = useState<Product | null>(null);
  const featured = featuredIds
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean) as Product[];

  return (
    <section className="relative mx-auto max-w-6xl px-6 py-24 md:py-32">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          align="left"
          eyebrow="Lo que todos piden"
          title={
            <>
              Iconos de la <span className="text-gold-gradient italic">casa</span>
            </>
          }
          description="Cuatro creaciones que definen la noche en Oblivion."
        />
        <div className="hidden md:block">
          <MagneticButton href="/carta" variant="ghost">
            Ver carta completa
          </MagneticButton>
        </div>
      </div>

      <motion.div
        variants={stagger(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {featured.map((p) => (
          <ProductCard key={p.id} product={p} onOpen={setActive} />
        ))}
      </motion.div>

      <div className="mt-10 flex justify-center md:hidden">
        <MagneticButton href="/carta" variant="ghost">
          Ver carta completa
        </MagneticButton>
      </div>

      <ProductModal
        product={active}
        onClose={() => setActive(null)}
        onOpen={setActive}
      />
    </section>
  );
}
