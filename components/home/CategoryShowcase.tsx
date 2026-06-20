'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { categories, productsByCategory } from '@/data/menu';
import { getToneVisual } from '@/lib/visuals';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Tilt } from '@/components/ui/Tilt';
import { stagger, staggerItem, viewportOnce } from '@/lib/motion';
import { cn } from '@/lib/utils';

// Bento spans — cocktails & shishas are the hero tiles.
const spanByIndex = [
  'md:col-span-3 md:row-span-2',
  'md:col-span-3 md:row-span-2',
  'md:col-span-2',
  'md:col-span-2',
  'md:col-span-2',
  'md:col-span-3',
];

export function CategoryShowcase() {
  return (
    <section id="carta" className="relative mx-auto max-w-6xl px-6 py-24 md:py-32">
      <SectionHeading
        eyebrow="La carta"
        title={
          <>
            Olvida el PDF.
            <br />
            <span className="text-gold-gradient italic">Vive la carta.</span>
          </>
        }
        description="Seis universos de sabor. Explora cada categoría como una experiencia, no como una lista."
      />

      <motion.div
        variants={stagger(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-14 grid auto-rows-[200px] grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-6"
      >
        {categories.map((cat, i) => {
          const v = getToneVisual(cat.tone);
          const preview = productsByCategory(cat.id).slice(0, 3);
          const big = i < 2;
          return (
            <motion.div
              key={cat.id}
              variants={staggerItem}
              className={cn('group', spanByIndex[i])}
            >
              <Tilt max={8} className="h-full">
                <Link
                  href={`/carta#${cat.id}`}
                  className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 p-6 transition-all duration-500 ease-luxe group-hover:border-white/25"
                  style={{ background: v.bg }}
                >
                  <div className="absolute inset-0 bg-black/20 transition-opacity duration-500 group-hover:opacity-0" />
                  {/* glow */}
                  <div
                    className="absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-40 blur-3xl transition-opacity duration-500 group-hover:opacity-80"
                    style={{ background: v.glow }}
                  />

                  <div className="relative flex items-start justify-between">
                    <span
                      className={cn(
                        'drop-shadow-[0_6px_20px_rgba(0,0,0,0.6)] transition-transform duration-500 ease-luxe group-hover:-translate-y-1 group-hover:scale-110',
                        big ? 'text-6xl' : 'text-4xl'
                      )}
                    >
                      {cat.emoji}
                    </span>
                    <span className="glass flex h-10 w-10 items-center justify-center rounded-full text-white/70 transition-all duration-500 group-hover:bg-gold group-hover:text-void">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="relative" style={{ transform: 'translateZ(40px)' }}>
                    <span className="eyebrow">{cat.tagline}</span>
                    <h3
                      className={cn(
                        'mt-1.5 font-display font-light leading-none text-white',
                        big ? 'text-4xl sm:text-5xl' : 'text-3xl'
                      )}
                    >
                      {cat.name}
                    </h3>
                    {big && (
                      <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/65">
                        {cat.description}
                      </p>
                    )}
                    {big && preview.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {preview.map((p) => (
                          <span
                            key={p.id}
                            className="glass rounded-full px-3 py-1 text-xs text-white/70"
                          >
                            {p.name}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </Link>
              </Tilt>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
