'use client';

import { motion, type Variants } from 'framer-motion';
import type { ReactNode } from 'react';
import { reveal, viewportOnce } from '@/lib/motion';
import { cn } from '@/lib/utils';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  variants?: Variants;
  as?: 'div' | 'section' | 'span' | 'li' | 'article';
}

/** Scroll-reveal wrapper with the house easing; fires once on enter. */
export function Reveal({
  children,
  className,
  delay = 0,
  variants = reveal,
  as = 'div',
}: RevealProps) {
  const MotionTag = motion[as];
  return (
    <MotionTag
      className={cn(className)}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      transition={{ delay }}
    >
      {children}
    </MotionTag>
  );
}
