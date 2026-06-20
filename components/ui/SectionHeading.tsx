'use client';

import { motion } from 'framer-motion';
import { stagger, staggerItem, viewportOnce } from '@/lib/motion';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

/** Consistent, animated section header used across every page. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      variants={stagger(0.12)}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className={cn(
        'flex flex-col gap-4',
        align === 'center' ? 'items-center text-center' : 'items-start text-left',
        className
      )}
    >
      {eyebrow && (
        <motion.div
          variants={staggerItem}
          className="flex items-center gap-3"
        >
          <span className="h-px w-8 bg-gold/50" />
          <span className="eyebrow">{eyebrow}</span>
          {align === 'center' && <span className="h-px w-8 bg-gold/50" />}
        </motion.div>
      )}
      <motion.h2
        variants={staggerItem}
        className="max-w-4xl font-display text-4xl font-light leading-[1.05] text-white text-balance sm:text-5xl md:text-6xl"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          variants={staggerItem}
          className={cn(
            'max-w-xl text-base leading-relaxed text-white/55',
            align === 'center' ? 'mx-auto' : ''
          )}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}
