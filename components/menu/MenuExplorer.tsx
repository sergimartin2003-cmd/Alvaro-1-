'use client';

import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, SlidersHorizontal } from 'lucide-react';
import type { CategoryId, Product, Badge } from '@/data/menu';
import { categories, products } from '@/data/menu';
import { ProductCard } from '@/components/ui/ProductCard';
import { ProductModal } from '@/components/ui/ProductModal';
import { stagger } from '@/lib/motion';
import { cn } from '@/lib/utils';

type Filter = 'all' | CategoryId;
const badgeFilters: Badge[] = ['BEST SELLER', 'SIGNATURE', 'PREMIUM', 'TRENDING', 'NEW'];

export function MenuExplorer() {
  const [filter, setFilter] = useState<Filter>('all');
  const [query, setQuery] = useState('');
  const [badge, setBadge] = useState<Badge | null>(null);
  const [active, setActive] = useState<Product | null>(null);

  // sync category from URL hash (e.g. /carta#shishas)
  useEffect(() => {
    const applyHash = () => {
      const hash = window.location.hash.replace('#', '') as Filter;
      if (hash && categories.some((c) => c.id === hash)) setFilter(hash);
    };
    applyHash();
    window.addEventListener('hashchange', applyHash);
    return () => window.removeEventListener('hashchange', applyHash);
  }, []);

  const visible = useMemo(() => {
    return products.filter((p) => {
      if (filter !== 'all' && p.category !== filter) return false;
      if (badge && !p.badges?.includes(badge)) return false;
      if (query) {
        const q = query.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags?.some((t) => t.includes(q))
        );
      }
      return true;
    });
  }, [filter, badge, query]);

  const tabs: { id: Filter; label: string; emoji?: string }[] = [
    { id: 'all', label: 'Todo' },
    ...categories.map((c) => ({ id: c.id as Filter, label: c.name, emoji: c.emoji })),
  ];

  return (
    <section id="explorar" className="relative mx-auto max-w-6xl scroll-mt-24 px-6 py-12">
      {/* Sticky control bar */}
      <div className="sticky top-20 z-40 -mx-6 mb-8 px-6">
        <div className="glass-strong rounded-3xl p-3 shadow-cinematic">
          {/* category tabs */}
          <div className="mask-fade-x flex gap-2 overflow-x-auto pb-1">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setFilter(t.id)}
                className={cn(
                  'relative flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-sm transition-colors duration-300',
                  filter === t.id ? 'text-void' : 'text-white/60 hover:text-white'
                )}
              >
                {filter === t.id && (
                  <motion.span
                    layoutId="menu-tab"
                    className="absolute inset-0 rounded-full bg-gold-gradient"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                {t.emoji && <span className="relative">{t.emoji}</span>}
                <span className="relative font-medium">{t.label}</span>
              </button>
            ))}
          </div>

          {/* search + badge filters */}
          <div className="mt-3 flex flex-col gap-3 border-t border-white/8 pt-3 sm:flex-row sm:items-center">
            <div className="flex flex-1 items-center gap-2 rounded-full bg-white/5 px-4 py-2">
              <Search className="h-4 w-4 text-white/40" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar sabor, cóctel, mood…"
                className="w-full bg-transparent text-sm text-white placeholder:text-white/35 focus:outline-none"
              />
            </div>
            <div className="mask-fade-x flex items-center gap-2 overflow-x-auto">
              <SlidersHorizontal className="h-4 w-4 shrink-0 text-white/40" />
              {badgeFilters.map((b) => (
                <button
                  key={b}
                  onClick={() => setBadge(badge === b ? null : b)}
                  className={cn(
                    'shrink-0 rounded-full border px-3 py-1 text-[0.65rem] font-medium uppercase tracking-wide transition-colors',
                    badge === b
                      ? 'border-gold/60 bg-gold/15 text-gold'
                      : 'border-white/12 text-white/55 hover:text-white'
                  )}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${filter}-${badge}-${query}`}
          variants={stagger(0.06)}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} onOpen={setActive} />
          ))}
        </motion.div>
      </AnimatePresence>

      {visible.length === 0 && (
        <div className="py-20 text-center text-white/45">
          <p className="font-display text-2xl">Sin resultados</p>
          <p className="mt-2 text-sm">Prueba con otro sabor o categoría.</p>
        </div>
      )}

      <ProductModal
        product={active}
        onClose={() => setActive(null)}
        onOpen={setActive}
      />
    </section>
  );
}
