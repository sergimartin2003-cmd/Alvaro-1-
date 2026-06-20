'use client';

import { motion } from 'framer-motion';
import { Play, Camera } from 'lucide-react';
import type { Tone } from '@/data/menu';
import { getToneVisual } from '@/lib/visuals';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { stagger, staggerItem, viewportOnce } from '@/lib/motion';
import { cn } from '@/lib/utils';

interface Shot {
  tone: Tone;
  glyph: string;
  label: string;
  span: string;
  video?: boolean;
}

const shots: Shot[] = [
  { tone: 'gold', glyph: '🥂', label: 'Noches doradas', span: 'row-span-2' },
  { tone: 'violet', glyph: '💨', label: 'Ritual del humo', span: '', video: true },
  { tone: 'rose', glyph: '🍸', label: 'Coctelería viva', span: '' },
  { tone: 'ice', glyph: '❄️', label: 'Frescor glacial', span: 'row-span-2' },
  { tone: 'ember', glyph: '🔥', label: 'Mesa de fuego', span: '' },
  { tone: 'amber', glyph: '🥃', label: 'Reservados VIP', span: '', video: true },
  { tone: 'emerald', glyph: '🌿', label: 'Jardín de sabores', span: '' },
  { tone: 'smoke', glyph: '🎶', label: 'Sesiones en vivo', span: 'row-span-2' },
];

export function Gallery() {
  return (
    <section id="galeria" className="relative mx-auto max-w-6xl px-6 py-24 md:py-32">
      <SectionHeading
        eyebrow="La atmósfera"
        title={
          <>
            Postales de una <span className="text-gold-gradient italic">noche</span>
          </>
        }
        description="Un anticipo de lo que se vive dentro. Lo demás, en persona."
      />

      <motion.div
        variants={stagger(0.08)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-14 grid auto-rows-[180px] grid-cols-2 gap-4 md:grid-cols-4"
      >
        {shots.map((shot, i) => {
          const v = getToneVisual(shot.tone);
          return (
            <motion.div
              key={i}
              variants={staggerItem}
              className={cn(
                'group relative cursor-pointer overflow-hidden rounded-3xl border border-white/10',
                shot.span
              )}
              style={{ background: v.bg }}
            >
              <div className="absolute inset-0 bg-black/30 transition-opacity duration-500 group-hover:bg-black/10" />
              <div
                className="absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-40 blur-3xl transition-opacity duration-500 group-hover:opacity-80"
                style={{ background: v.glow }}
              />
              <div className="absolute inset-0 flex items-center justify-center text-6xl opacity-90 transition-transform duration-700 ease-luxe group-hover:scale-110">
                {shot.glyph}
              </div>

              {shot.video && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/15 backdrop-blur-md transition-transform duration-500 group-hover:scale-110">
                    <Play className="ml-0.5 h-4 w-4 fill-white text-white" />
                  </div>
                </div>
              )}

              <div className="absolute inset-x-0 bottom-0 flex translate-y-2 items-center gap-2 bg-gradient-to-t from-black/80 to-transparent p-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <Camera className="h-3.5 w-3.5 text-gold" />
                <span className="text-sm font-medium text-white">
                  {shot.label}
                </span>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
