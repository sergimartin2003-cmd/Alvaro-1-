'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Martini, BookOpen, Sparkles, ChevronDown } from 'lucide-react';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { Particles } from '@/components/ui/Particles';
import { LogoMark } from '@/components/ui/Logo';
import { headlineContainer, headlineWord } from '@/lib/motion';
import { site } from '@/data/site';

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const yContent = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  const words = site.headline.split(' ');

  return (
    <section
      ref={ref}
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden"
    >
      {/* ── Cinematic background (drop a <video> here later, same layout) ── */}
      <motion.div style={{ scale }} className="absolute inset-0 z-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(80% 60% at 50% 0%, rgba(212,175,55,0.18), transparent 60%), radial-gradient(60% 50% at 80% 100%, rgba(167,139,250,0.14), transparent 60%), radial-gradient(50% 50% at 10% 80%, rgba(125,211,252,0.1), transparent 60%), #050505',
          }}
        />
        {/* drifting smoke planes */}
        <motion.div
          className="absolute -inset-1/4 opacity-60 blur-3xl"
          style={{
            background:
              'radial-gradient(40% 40% at 30% 40%, rgba(212,175,55,0.12), transparent 70%)',
          }}
          animate={{ x: ['-5%', '10%', '-5%'], y: ['0%', '8%', '0%'] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        />
        <Particles className="absolute inset-0 h-full w-full" />
        {/* bottom fade into page */}
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-void to-transparent" />
      </motion.div>

      {/* ── Foreground ── */}
      <motion.div
        style={{ y: yContent, opacity }}
        className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 pt-24 text-center"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.6, rotate: -40 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8"
        >
          <div className="relative">
            <LogoMark className="h-20 w-20 animate-float-slow" />
            <div className="absolute inset-0 -z-10 rounded-full bg-radial-glow blur-2xl" />
          </div>
        </motion.div>

        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="eyebrow mb-6"
        >
          {site.city} · Lounge Privado
        </motion.span>

        {/* Headline word-by-word */}
        <motion.h1
          variants={headlineContainer}
          initial="hidden"
          animate="visible"
          className="perspective flex flex-wrap justify-center gap-x-5 font-display text-6xl font-light leading-[0.95] text-white sm:text-7xl md:text-8xl lg:text-[7.5rem]"
        >
          {words.map((word, i) => (
            <span key={i} className="inline-block overflow-hidden pb-2">
              <motion.span
                variants={headlineWord}
                className={`inline-block ${
                  i === words.length - 1 ? 'text-shimmer italic' : ''
                }`}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.9 }}
          className="mt-7 max-w-xl text-balance text-lg leading-relaxed text-white/60"
        >
          {site.subheadline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.15, duration: 0.9 }}
          className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:gap-4"
        >
          <MagneticButton href="/reservar" variant="gold">
            <Martini className="h-4 w-4" />
            Reservar mesa
          </MagneticButton>
          <MagneticButton href="/carta" variant="glass">
            <BookOpen className="h-4 w-4" />
            Ver carta
          </MagneticButton>
          <MagneticButton href="/carta#recomendador" variant="ghost">
            <Sparkles className="h-4 w-4" />
            Explorar sabores
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* scroll cue */}
      <motion.div
        style={{ opacity }}
        className="absolute bottom-28 left-1/2 z-10 -translate-x-1/2 lg:bottom-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2 text-white/40"
        >
          <span className="text-[0.6rem] uppercase tracking-luxe">Scroll</span>
          <ChevronDown className="h-4 w-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}
