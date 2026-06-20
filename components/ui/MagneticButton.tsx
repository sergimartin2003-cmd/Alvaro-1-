'use client';

import { useRef, type ReactNode } from 'react';
import Link from 'next/link';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { cn } from '@/lib/utils';

type Variant = 'gold' | 'glass' | 'ghost';

const variants: Record<Variant, string> = {
  gold: 'bg-gold-gradient text-void font-semibold shadow-glow hover:shadow-glow-lg',
  glass: 'glass-strong text-white hover:border-gold/40',
  ghost: 'border border-white/15 text-white/90 hover:border-gold/40 hover:text-white',
};

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  className?: string;
  /** strength of the magnetic pull in px. */
  strength?: number;
  type?: 'button' | 'submit';
  'aria-label'?: string;
}

/**
 * A button that subtly leans toward the cursor and lifts on hover — the
 * signature "expensive" microinteraction used for every primary CTA.
 */
export function MagneticButton({
  children,
  href,
  onClick,
  variant = 'gold',
  className,
  strength = 22,
  type = 'button',
  ...rest
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 14 });
  const sy = useSpring(y, { stiffness: 200, damping: 14 });
  const rotateX = useTransform(sy, [-strength, strength], [8, -8]);
  const rotateY = useTransform(sx, [-strength, strength], [-8, 8]);

  function handleMove(e: React.MouseEvent) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const relX = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
    const relY = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
    x.set(relX * strength);
    y.set(relY * strength);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  const content = (
    <motion.div
      ref={ref}
      data-cursor="magnetic"
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ x: sx, y: sy, rotateX, rotateY }}
      whileTap={{ scale: 0.96 }}
      className={cn(
        'group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-7 py-3.5 text-sm tracking-wide transition-colors duration-500 ease-luxe preserve-3d focus-luxe',
        variants[variant],
        className
      )}
    >
      {/* sheen sweep on hover */}
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-luxe group-hover:translate-x-full" />
      <span className="relative z-10 inline-flex items-center gap-2.5">
        {children}
      </span>
    </motion.div>
  );

  if (href) {
    const external = href.startsWith('http');
    return (
      <Link
        href={href}
        onClick={onClick}
        aria-label={rest['aria-label']}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {content}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} aria-label={rest['aria-label']}>
      {content}
    </button>
  );
}
