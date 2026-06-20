'use client';

import { motion } from 'framer-motion';
import { Wind, Sliders, Sparkles } from 'lucide-react';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { Reveal } from '@/components/ui/Reveal';
import { viewportOnce } from '@/lib/motion';

const steps = ['Base', 'Sabor', 'Mezcla', 'Intensidad', 'Extras'];

export function ShishaTeaser() {
  return (
    <section className="relative mx-auto max-w-6xl px-6 py-16 md:py-24">
      <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 p-8 sm:p-12 md:p-16">
        {/* background */}
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              'radial-gradient(60% 80% at 80% 20%, rgba(167,139,250,0.25), transparent 60%), radial-gradient(50% 60% at 10% 90%, rgba(212,175,55,0.18), transparent 60%), #0b0b0d',
          }}
        />
        <motion.div
          className="absolute -right-20 top-1/2 -z-10 h-72 w-72 -translate-y-1/2 rounded-full bg-neon-violet/20 blur-[100px]"
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />

        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-white/70 backdrop-blur">
              <Sliders className="h-3.5 w-3.5 text-gold" />
              Configurador en tiempo real
            </div>
            <h2 className="font-display text-4xl font-light leading-[1.05] text-white sm:text-5xl md:text-6xl">
              Diseña tu cachimba
              <br />
              <span className="text-gold-gradient italic">como un Tesla</span>
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-white/60">
              Elige base, sabor, mezcla, intensidad y extras. Visualiza el
              resultado en tiempo real y compártelo antes de encenderla.
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              {steps.map((s, i) => (
                <span
                  key={s}
                  className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-sm text-white/75"
                >
                  <span className="font-mono text-xs text-gold">{i + 1}</span>
                  {s}
                </span>
              ))}
            </div>

            <div className="mt-8">
              <MagneticButton href="/carta#configurador" variant="gold">
                <Wind className="h-4 w-4" />
                Crear mi cachimba
              </MagneticButton>
            </div>
          </div>

          {/* visual mock of the configurator */}
          <Reveal className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={viewportOnce}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="glass-strong relative mx-auto aspect-square max-w-sm rounded-[2rem] p-8"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                  className="h-56 w-56 rounded-full border border-dashed border-gold/20"
                />
              </div>
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative flex h-full flex-col items-center justify-center gap-3"
              >
                <span className="text-8xl drop-shadow-[0_10px_40px_rgba(167,139,250,0.5)]">
                  💨
                </span>
                <span className="flex items-center gap-1.5 rounded-full bg-gold/15 px-3 py-1 text-xs text-gold">
                  <Sparkles className="h-3 w-3" /> Black Mist · Vortex · Extrema
                </span>
              </motion.div>
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
