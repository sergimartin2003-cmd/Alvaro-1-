'use client';

import { motion } from 'framer-motion';
import { MapPin, Clock, CalendarHeart, BookOpen } from 'lucide-react';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { Particles } from '@/components/ui/Particles';
import { LogoMark } from '@/components/ui/Logo';
import { site } from '@/data/site';
import { viewportOnce } from '@/lib/motion';

export function FinalCTA() {
  return (
    <section className="relative mx-auto max-w-6xl px-6 py-20 md:py-28">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportOnce}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-[2.5rem] border border-gold/20 px-6 py-16 text-center sm:px-12 sm:py-24"
        style={{
          background:
            'radial-gradient(80% 120% at 50% 0%, rgba(212,175,55,0.18), transparent 60%), #0b0b0b',
        }}
      >
        <Particles count={30} className="absolute inset-0 h-full w-full" />

        <div className="relative">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            className="mx-auto mb-8 w-fit"
          >
            <LogoMark className="h-14 w-14" />
          </motion.div>

          <span className="eyebrow">La noche te espera</span>
          <h2 className="mx-auto mt-4 max-w-3xl text-balance font-display text-5xl font-light leading-[1] text-white sm:text-6xl md:text-7xl">
            Reserva tu mesa en
            <br />
            <span className="text-shimmer italic">Oblivion</span>
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-white/60">
            Plazas limitadas cada noche. Asegura tu experiencia y deja que el
            resto sea historia.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <MagneticButton href="/reservar" variant="gold">
              <CalendarHeart className="h-4 w-4" />
              Reservar ahora
            </MagneticButton>
            <MagneticButton href="/carta" variant="glass">
              <BookOpen className="h-4 w-4" />
              Explorar la carta
            </MagneticButton>
          </div>

          <div className="mt-12 flex flex-col items-center justify-center gap-3 text-sm text-white/55 sm:flex-row sm:gap-8">
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-gold/70" />
              {site.address}
            </span>
            <span className="hidden h-4 w-px bg-white/15 sm:block" />
            <span className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-gold/70" />
              {site.hours[1].day} · {site.hours[1].value}
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
