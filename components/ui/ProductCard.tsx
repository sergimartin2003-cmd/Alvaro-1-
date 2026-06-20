'use client';

import { motion } from 'framer-motion';
import { Flame, Plus } from 'lucide-react';
import type { Product } from '@/data/menu';
import { getToneVisual } from '@/lib/visuals';
import { categories } from '@/data/menu';
import { ProductVisual } from '@/components/ui/ProductVisual';
import { ProductBadge } from '@/components/ui/ProductBadge';
import { PremiumTier } from '@/components/ui/PremiumTier';
import { Tilt } from '@/components/ui/Tilt';
import { formatPrice } from '@/lib/utils';
import { staggerItem } from '@/lib/motion';

const emojiFor = (p: Product) =>
  categories.find((c) => c.id === p.category)?.emoji ?? '🥂';

export function ProductCard({
  product,
  onOpen,
}: {
  product: Product;
  onOpen: (p: Product) => void;
}) {
  const v = getToneVisual(product.tone);

  return (
    <motion.article variants={staggerItem} className="group h-full">
      <Tilt max={7} className="h-full">
        <button
          onClick={() => onOpen(product)}
          className="relative flex h-full w-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-graphite/60 text-left backdrop-blur-xl transition-all duration-500 ease-luxe focus-luxe group-hover:border-white/25 group-hover:shadow-float"
        >
          {/* Visual */}
          <div className="relative aspect-[4/3] w-full overflow-hidden">
            <ProductVisual
              tone={product.tone}
              glyph={emojiFor(product)}
              className="h-full w-full transition-transform duration-700 ease-luxe group-hover:scale-105"
              glyphClassName="group-hover:scale-110 group-hover:-translate-y-1"
            />
            {/* badges */}
            {product.badges && (
              <div className="absolute left-3 top-3 z-10 flex flex-wrap gap-1.5">
                {product.badges.slice(0, 2).map((b) => (
                  <ProductBadge key={b} badge={b} />
                ))}
              </div>
            )}
            {/* popularity pill */}
            {product.popularity != null && product.popularity >= 85 && (
              <div className="absolute right-3 top-3 z-10 flex items-center gap-1 rounded-full bg-black/40 px-2.5 py-1 text-[0.62rem] font-medium text-gold backdrop-blur-md">
                <Flame className="h-3 w-3" />
                {product.popularity}%
              </div>
            )}
            {/* add button */}
            <div className="absolute bottom-3 right-3 z-10 flex h-11 w-11 translate-y-2 items-center justify-center rounded-full bg-gold-gradient text-void opacity-0 shadow-glow transition-all duration-500 ease-luxe group-hover:translate-y-0 group-hover:opacity-100">
              <Plus className="h-5 w-5" />
            </div>
          </div>

          {/* Body */}
          <div className="flex flex-1 flex-col gap-2 p-5">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-2xl font-light leading-tight text-white">
                {product.name}
              </h3>
              <span
                className="shrink-0 font-display text-2xl font-medium"
                style={{ color: v.accent }}
              >
                {formatPrice(product.price)}
              </span>
            </div>
            <p className="line-clamp-2 text-sm leading-relaxed text-white/55">
              {product.description}
            </p>
            <div className="mt-auto flex items-center justify-between pt-3">
              {product.premium && <PremiumTier level={product.premium} />}
              <span className="text-xs text-white/40 transition-colors group-hover:text-gold">
                Ver detalle →
              </span>
            </div>
          </div>
        </button>
      </Tilt>
    </motion.article>
  );
}
