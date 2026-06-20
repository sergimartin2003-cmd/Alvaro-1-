'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Share2, Sparkles, Wine, CalendarHeart } from 'lucide-react';
import type { Product } from '@/data/menu';
import { getProduct, categories } from '@/data/menu';
import { getToneVisual } from '@/lib/visuals';
import { ProductVisual } from '@/components/ui/ProductVisual';
import { ProductBadge } from '@/components/ui/ProductBadge';
import { PremiumTier } from '@/components/ui/PremiumTier';
import { ProfileBars } from '@/components/ui/ProfileBars';
import { ShareSheet } from '@/components/ui/ShareSheet';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { formatPrice } from '@/lib/utils';

export function ProductModal({
  product,
  onClose,
  onOpen,
}: {
  product: Product | null;
  onClose: () => void;
  onOpen: (p: Product) => void;
}) {
  const [sharing, setSharing] = useState(false);
  const v = product ? getToneVisual(product.tone) : null;
  const emoji = product
    ? categories.find((c) => c.id === product.category)?.emoji
    : undefined;

  // lock scroll while open
  useEffect(() => {
    if (product) {
      document.body.style.overflow = 'hidden';
      const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
      window.addEventListener('keydown', onKey);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', onKey);
      };
    }
  }, [product, onClose]);

  return (
    <>
      <AnimatePresence>
        {product && v && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[150] flex items-end justify-center bg-void/80 backdrop-blur-xl sm:items-center sm:p-6"
          >
            <motion.div
              initial={{ y: '100%', opacity: 0.5 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: '100%', opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-strong relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-4xl sm:rounded-4xl"
            >
              <button
                onClick={onClose}
                aria-label="Cerrar"
                className="absolute right-4 top-4 z-30 flex h-10 w-10 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-md transition-colors hover:bg-black/60"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="grid sm:grid-cols-2">
                {/* Visual */}
                <div className="relative aspect-square sm:aspect-auto">
                  <ProductVisual
                    tone={product.tone}
                    glyph={emoji}
                    className="h-full min-h-[260px] w-full"
                    glyphClassName="text-8xl"
                  />
                  {product.badges && (
                    <div className="absolute left-4 top-4 flex flex-wrap gap-1.5">
                      {product.badges.map((b) => (
                        <ProductBadge key={b} badge={b} />
                      ))}
                    </div>
                  )}
                </div>

                {/* Detail */}
                <div className="flex flex-col gap-5 p-6 sm:p-8">
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <span className="eyebrow">
                        {categories.find((c) => c.id === product.category)?.name}
                      </span>
                      {product.premium && <PremiumTier level={product.premium} />}
                    </div>
                    <h2 className="font-display text-4xl font-light leading-none text-white">
                      {product.name}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-white/60">
                      {product.description}
                    </p>
                  </div>

                  {product.aiNote && (
                    <div className="glass-gold flex gap-3 rounded-2xl p-4">
                      <Sparkles className="h-4 w-4 shrink-0 text-gold" />
                      <p className="text-sm italic leading-relaxed text-white/80">
                        {product.aiNote}
                      </p>
                    </div>
                  )}

                  {product.profile && (
                    <div>
                      <h4 className="eyebrow mb-3">Perfil de sabor</h4>
                      <ProfileBars profile={product.profile} accent={v.accent} />
                    </div>
                  )}

                  {product.pairings && product.pairings.length > 0 && (
                    <div>
                      <h4 className="eyebrow mb-2.5 flex items-center gap-2">
                        <Wine className="h-3.5 w-3.5" /> Maridajes
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {product.pairings.map((name) => {
                          const paired = getProduct(
                            name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
                          );
                          return paired ? (
                            <button
                              key={name}
                              onClick={() => onOpen(paired)}
                              className="glass rounded-full px-3 py-1.5 text-xs text-white/75 transition-colors hover:border-gold/40 hover:text-gold"
                            >
                              {name}
                            </button>
                          ) : (
                            <span
                              key={name}
                              className="glass rounded-full px-3 py-1.5 text-xs text-white/60"
                            >
                              {name}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div className="mt-auto flex items-center justify-between gap-4 pt-2">
                    <span
                      className="font-display text-4xl font-medium"
                      style={{ color: v.accent }}
                    >
                      {formatPrice(product.price)}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSharing(true)}
                        aria-label="Compartir"
                        className="glass flex h-12 w-12 items-center justify-center rounded-full text-white transition-colors hover:text-gold"
                      >
                        <Share2 className="h-5 w-5" />
                      </button>
                      <MagneticButton href="/reservar" variant="gold">
                        <CalendarHeart className="h-4 w-4" />
                        Reservar
                      </MagneticButton>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {sharing && product && (
        <ShareSheet product={product} onClose={() => setSharing(false)} />
      )}
    </>
  );
}
