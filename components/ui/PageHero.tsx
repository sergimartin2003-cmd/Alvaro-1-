'use client';

import { motion } from 'framer-motion';
import { headlineContainer, headlineWord } from '@/lib/motion';

/** Compact cinematic hero for inner pages (Carta, Reservar). */
export function PageHero({
  eyebrow,
  title,
  highlight,
  description,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  description: string;
}) {
  return (
    <section className="relative overflow-hidden px-6 pb-6 pt-36 text-center sm:pt-40">
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(60% 50% at 50% 0%, rgba(212,175,55,0.14), transparent 60%)',
        }}
      />
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="eyebrow"
      >
        {eyebrow}
      </motion.span>

      <motion.h1
        variants={headlineContainer}
        initial="hidden"
        animate="visible"
        className="perspective mx-auto mt-5 flex max-w-4xl flex-wrap justify-center gap-x-4 font-display text-5xl font-light leading-[0.95] text-white sm:text-7xl"
      >
        {title.split(' ').map((w, i) => (
          <span key={i} className="inline-block overflow-hidden pb-1.5">
            <motion.span variants={headlineWord} className="inline-block">
              {w}
            </motion.span>
          </span>
        ))}
        {highlight && (
          <span className="inline-block overflow-hidden pb-1.5">
            <motion.span
              variants={headlineWord}
              className="text-gold-gradient inline-block italic"
            >
              {highlight}
            </motion.span>
          </span>
        )}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="mx-auto mt-6 max-w-xl text-balance text-base leading-relaxed text-white/55"
      >
        {description}
      </motion.p>
    </section>
  );
}
