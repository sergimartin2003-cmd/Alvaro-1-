'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles, RotateCcw, Wand2 } from 'lucide-react';
import type { Product } from '@/data/menu';
import { products } from '@/data/menu';
import { moods } from '@/data/recommender';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ProductCard } from '@/components/ui/ProductCard';
import { ProductModal } from '@/components/ui/ProductModal';
import { cn } from '@/lib/utils';

export function Recommender() {
  const [selected, setSelected] = useState<string[]>([]);
  const [revealed, setRevealed] = useState(false);
  const [thinking, setThinking] = useState(false);
  const [active, setActive] = useState<Product | null>(null);

  const selectedTags = useMemo(
    () =>
      moods.filter((m) => selected.includes(m.id)).flatMap((m) => m.tags),
    [selected]
  );

  const results = useMemo(() => {
    if (selectedTags.length === 0) return [];
    const scored = products
      .map((p) => {
        const tags = p.tags ?? [];
        const score = tags.filter((t) => selectedTags.includes(t)).length;
        return { p, score };
      })
      .filter((x) => x.score > 0)
      .sort(
        (a, b) =>
          b.score - a.score || (b.p.popularity ?? 0) - (a.p.popularity ?? 0)
      );

    // diversify: prefer a spread of categories, cap at 4
    const seen = new Set<string>();
    const picked: Product[] = [];
    for (const { p } of scored) {
      if (!seen.has(p.category) || picked.length < 2) {
        picked.push(p);
        seen.add(p.category);
      }
      if (picked.length >= 4) break;
    }
    if (picked.length < 4) {
      for (const { p } of scored) {
        if (!picked.includes(p)) picked.push(p);
        if (picked.length >= 4) break;
      }
    }
    return picked;
  }, [selectedTags]);

  function toggle(id: string) {
    setRevealed(false);
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  function recommend() {
    if (selected.length === 0) return;
    setThinking(true);
    setRevealed(false);
    setTimeout(() => {
      setThinking(false);
      setRevealed(true);
    }, 1100);
  }

  function reset() {
    setSelected([]);
    setRevealed(false);
    setThinking(false);
  }

  return (
    <section
      id="recomendador"
      className="relative mx-auto max-w-6xl scroll-mt-24 px-6 py-24 md:py-32"
    >
      <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-graphite/50 p-8 backdrop-blur-xl sm:p-12">
        <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-gold/10 blur-[100px]" />

        <SectionHeading
          eyebrow="Recomendador IA"
          title={
            <>
              ¿Qué te apetece <span className="text-gold-gradient italic">hoy?</span>
            </>
          }
          description="Cuéntanos tu mood y nuestra IA diseña tu noche: cachimba, cóctel y bocado perfectos."
        />

        {/* Mood selector */}
        <div className="mx-auto mt-10 flex max-w-2xl flex-wrap justify-center gap-3">
          {moods.map((m) => {
            const on = selected.includes(m.id);
            return (
              <button
                key={m.id}
                onClick={() => toggle(m.id)}
                className={cn(
                  'group flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm transition-all duration-300 ease-luxe',
                  on
                    ? 'border-gold/60 bg-gold/15 text-white shadow-glow'
                    : 'border-white/12 bg-white/5 text-white/65 hover:border-white/30 hover:text-white'
                )}
              >
                <span className="text-base transition-transform duration-300 group-hover:scale-125">
                  {m.emoji}
                </span>
                {m.label}
              </button>
            );
          })}
        </div>

        {/* Action */}
        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            onClick={recommend}
            disabled={selected.length === 0}
            className="group inline-flex items-center gap-2.5 rounded-full bg-gold-gradient px-7 py-3.5 text-sm font-semibold text-void shadow-glow transition-all duration-500 ease-luxe hover:shadow-glow-lg disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Wand2 className="h-4 w-4" />
            {selected.length === 0
              ? 'Elige tu mood'
              : `Crear mi recomendación (${selected.length})`}
          </button>
          {selected.length > 0 && (
            <button
              onClick={reset}
              aria-label="Reiniciar"
              className="glass flex h-12 w-12 items-center justify-center rounded-full text-white/70 transition-colors hover:text-white"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Thinking / Results */}
        <AnimatePresence mode="wait">
          {thinking && (
            <motion.div
              key="thinking"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-12 flex flex-col items-center gap-4"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
              >
                <Sparkles className="h-8 w-8 text-gold" />
              </motion.div>
              <p className="text-sm italic text-white/60">
                Analizando tu mood y diseñando tu noche perfecta…
              </p>
            </motion.div>
          )}

          {revealed && !thinking && results.length > 0 && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mt-12"
            >
              <div className="mb-6 flex items-center justify-center gap-2 text-sm text-gold">
                <Sparkles className="h-4 w-4" />
                Tu noche Oblivion, diseñada para ti
              </div>
              <motion.div
                initial="hidden"
                animate="visible"
                variants={{
                  visible: { transition: { staggerChildren: 0.1 } },
                }}
                className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
              >
                {results.map((p) => (
                  <ProductCard key={p.id} product={p} onOpen={setActive} />
                ))}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <ProductModal
        product={active}
        onClose={() => setActive(null)}
        onOpen={setActive}
      />
    </section>
  );
}
