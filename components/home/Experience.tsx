'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Sparkles, Wind, Crown, Music } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Counter } from '@/components/ui/Counter';
import { Reveal } from '@/components/ui/Reveal';
import { site } from '@/data/site';
import { stagger, staggerItem, viewportOnce } from '@/lib/motion';

const pillars = [
  {
    icon: Wind,
    title: 'Maestros del humo',
    text: 'Cabezales de cerámica, carbón de coco y más de 120 sabores mezclados a mano.',
  },
  {
    icon: Sparkles,
    title: 'Coctelería de autor',
    text: 'Bartenders premiados, destilados premium y técnica que se convierte en espectáculo.',
  },
  {
    icon: Crown,
    title: 'Servicio VIP',
    text: 'Mesas privadas, atención personalizada y reservados para vivir la noche sin esperas.',
  },
  {
    icon: Music,
    title: 'Atmósfera cinematográfica',
    text: 'Luz, sonido y diseño pensados para que cada noche se sienta como un estreno.',
  },
];

export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      {/* parallax gold line wash */}
      <motion.div
        style={{ y }}
        className="pointer-events-none absolute inset-x-0 top-1/4 -z-0 h-px bg-gold-line opacity-60"
      />

      <div ref={ref} className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Por qué Oblivion"
          title={
            <>
              Un club privado donde
              <br />
              <span className="text-gold-gradient italic">cada sentido cuenta</span>
            </>
          }
          description="No vendemos cachimbas ni cócteles. Diseñamos noches que se recuerdan y se comparten."
        />

        {/* Stats */}
        <motion.div
          variants={stagger(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/8 bg-white/5 lg:grid-cols-4"
        >
          {site.stats.map((s) => (
            <motion.div
              key={s.label}
              variants={staggerItem}
              className="flex flex-col items-center gap-1 bg-graphite/60 px-4 py-10 text-center backdrop-blur-sm"
            >
              <span className="font-display text-5xl font-light text-gold-gradient md:text-6xl">
                <Counter value={`${s.value}${s.suffix}`} />
              </span>
              <span className="text-xs uppercase tracking-wide text-white/50">
                {s.label}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Pillars */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <div className="group glass h-full rounded-3xl p-6 transition-colors duration-500 hover:border-gold/30">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/10 text-gold transition-transform duration-500 ease-luxe group-hover:scale-110 group-hover:bg-gold/20">
                  <p.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-2xl font-light text-white">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">
                  {p.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
