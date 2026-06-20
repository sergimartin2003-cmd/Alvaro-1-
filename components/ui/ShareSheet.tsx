'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Instagram, Link2, Check, Clapperboard, X } from 'lucide-react';
import type { Product } from '@/data/menu';
import { getToneVisual } from '@/lib/visuals';
import { categories } from '@/data/menu';
import { ProductVisual } from '@/components/ui/ProductVisual';
import { QrMotif } from '@/components/ui/QrMotif';
import { LogoMark } from '@/components/ui/Logo';
import { formatPrice } from '@/lib/utils';
import { site } from '@/data/site';

/**
 * Generates an Instagram-story-style preview + share actions for a product.
 * Uses the native Web Share API where available; otherwise copies a link.
 */
export function ShareSheet({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const v = getToneVisual(product.tone);
  const emoji = categories.find((c) => c.id === product.category)?.emoji ?? '🥂';
  const url = `https://oblivionlounge.es/carta?p=${product.id}`;

  async function nativeShare() {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${product.name} · Oblivion Lounge`,
          text: product.aiNote ?? product.description,
          url,
        });
      } catch {
        /* user cancelled */
      }
    } else {
      copyLink();
    }
  }

  function copyLink() {
    navigator.clipboard?.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[200] flex items-center justify-center bg-void/85 p-4 backdrop-blur-xl"
      >
        <motion.div
          initial={{ scale: 0.92, y: 20, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.92, y: 20, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="glass-strong relative w-full max-w-sm rounded-4xl p-6"
        >
          <button
            onClick={onClose}
            aria-label="Cerrar"
            className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/8 text-white/70 transition-colors hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>

          <h3 className="mb-1 text-center font-display text-2xl font-light text-white">
            Compártelo
          </h3>
          <p className="mb-5 text-center text-xs text-white/45">
            Tu story está lista. Captura y comparte.
          </p>

          {/* Story preview (9:16) */}
          <div className="mx-auto w-48">
            <div className="relative aspect-[9/16] overflow-hidden rounded-3xl border border-white/15">
              <ProductVisual
                tone={product.tone}
                glyph={emoji}
                className="absolute inset-0 h-full w-full"
                glyphClassName="text-8xl"
              />
              <div className="absolute inset-0 flex flex-col justify-between p-4">
                <div className="flex items-center justify-between">
                  <LogoMark className="h-7 w-7" />
                  <span className="rounded-full bg-black/40 px-2 py-0.5 text-[0.55rem] uppercase tracking-luxe text-gold backdrop-blur">
                    {product.badges?.[0] ?? 'Oblivion'}
                  </span>
                </div>
                <div className="flex items-end justify-between gap-2">
                  <div>
                    <p className="font-display text-2xl font-light leading-none text-white drop-shadow-lg">
                      {product.name}
                    </p>
                    <p
                      className="mt-1 text-sm font-medium"
                      style={{ color: v.accent }}
                    >
                      {formatPrice(product.price)}
                    </p>
                  </div>
                  <QrMotif seed={product.id} size={52} />
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-6 grid grid-cols-3 gap-2.5">
            <button
              onClick={nativeShare}
              className="flex flex-col items-center gap-1.5 rounded-2xl bg-white/6 py-3 text-xs text-white/80 transition-colors hover:bg-white/12"
            >
              <Instagram className="h-5 w-5 text-neon-rose" />
              Story
            </button>
            <button
              onClick={nativeShare}
              className="flex flex-col items-center gap-1.5 rounded-2xl bg-white/6 py-3 text-xs text-white/80 transition-colors hover:bg-white/12"
            >
              <Clapperboard className="h-5 w-5 text-neon-violet" />
              Reel
            </button>
            <button
              onClick={copyLink}
              className="flex flex-col items-center gap-1.5 rounded-2xl bg-white/6 py-3 text-xs text-white/80 transition-colors hover:bg-white/12"
            >
              {copied ? (
                <Check className="h-5 w-5 text-emerald-400" />
              ) : (
                <Link2 className="h-5 w-5 text-neon-ice" />
              )}
              {copied ? 'Copiado' : 'Link'}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
