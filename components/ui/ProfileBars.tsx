'use client';

import { motion } from 'framer-motion';
import type { ProfileBar } from '@/data/menu';
import { viewportOnce } from '@/lib/motion';

/** Animated flavor bars (intensity / dulzor / alcohol / aroma…). */
export function ProfileBars({
  profile,
  accent = '#D4AF37',
}: {
  profile: ProfileBar[];
  accent?: string;
}) {
  return (
    <div className="flex flex-col gap-3.5">
      {profile.map((bar, i) => (
        <div key={bar.label} className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between text-[0.7rem] uppercase tracking-wide">
            <span className="text-white/55">{bar.label}</span>
            <span className="font-medium text-white/80">{bar.value}</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-white/8">
            <motion.div
              className="h-full rounded-full"
              style={{
                background: `linear-gradient(90deg, ${accent}55, ${accent})`,
                boxShadow: `0 0 12px ${accent}66`,
              }}
              initial={{ width: 0 }}
              whileInView={{ width: `${bar.value}%` }}
              viewport={viewportOnce}
              transition={{
                duration: 1.1,
                ease: [0.22, 1, 0.36, 1],
                delay: 0.1 + i * 0.08,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
