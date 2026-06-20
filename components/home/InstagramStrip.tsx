'use client';

import { motion } from 'framer-motion';
import { Instagram, Heart, Share2 } from 'lucide-react';
import type { Tone } from '@/data/menu';
import { getToneVisual } from '@/lib/visuals';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { Reveal } from '@/components/ui/Reveal';
import { site } from '@/data/site';
import { viewportOnce } from '@/lib/motion';

const stories: { tone: Tone; glyph: string; tag: string }[] = [
  { tone: 'gold', glyph: '🥂', tag: '#OblivionNights' },
  { tone: 'violet', glyph: '💨', tag: '#BlackMist' },
  { tone: 'rose', glyph: '🍸', tag: '#Signature' },
  { tone: 'ember', glyph: '🔥', tag: '#SmokeShow' },
  { tone: 'ice', glyph: '❄️', tag: '#BlueEclipse' },
];

export function InstagramStrip() {
  return (
    <section className="relative mx-auto max-w-6xl px-6 py-16 md:py-24">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <span className="eyebrow">Hecho para compartir</span>
          <h2 className="mt-3 font-display text-4xl font-light leading-[1.05] text-white sm:text-5xl">
            Cada detalle,
            <br />
            <span className="text-gold-gradient italic">una story</span>
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-white/60">
            Convierte cualquier producto en contenido. Genera tu story, tu reel
            y tu QR personalizado con un toque. El feed se llena solo.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <MagneticButton href={site.social.instagram} variant="gold">
              <Instagram className="h-4 w-4" />
              @oblivionlounge
            </MagneticButton>
            <span className="flex items-center gap-2 text-sm text-white/50">
              <Heart className="h-4 w-4 text-neon-rose" /> +50K en redes
            </span>
          </div>
        </Reveal>

        {/* phone-story tiles */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
          className="mask-fade-x flex gap-4 overflow-x-auto pb-4 lg:overflow-visible"
        >
          {stories.map((s, i) => {
            const v = getToneVisual(s.tone);
            return (
              <motion.div
                key={s.tag}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0 },
                }}
                whileHover={{ y: -8, rotate: i % 2 ? 2 : -2 }}
                className="group relative aspect-[9/16] w-32 shrink-0 overflow-hidden rounded-3xl border border-white/15 sm:w-36"
                style={{ background: v.bg }}
              >
                <div className="absolute inset-x-0 top-0 flex items-center gap-1 p-2.5">
                  {stories.map((_, j) => (
                    <span
                      key={j}
                      className={`h-0.5 flex-1 rounded-full ${
                        j <= i ? 'bg-white/80' : 'bg-white/25'
                      }`}
                    />
                  ))}
                </div>
                <div className="absolute inset-0 flex items-center justify-center text-5xl transition-transform duration-500 group-hover:scale-110">
                  {s.glyph}
                </div>
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/70 to-transparent p-3">
                  <span className="text-[0.65rem] font-medium text-white">
                    {s.tag}
                  </span>
                  <Share2 className="h-3.5 w-3.5 text-gold" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
