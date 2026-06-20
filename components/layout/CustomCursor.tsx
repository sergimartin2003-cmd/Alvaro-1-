'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * Bespoke desktop cursor: a small gold dot trailed by a soft ring that grows
 * and inverts over interactive elements. Disabled entirely on touch devices.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(false);
  const [hidden, setHidden] = useState(true);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 320, damping: 28, mass: 0.4 });
  const ringY = useSpring(y, { stiffness: 320, damping: 28, mass: 0.4 });

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!fine) return;
    setEnabled(true);

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setHidden(false);
      const el = e.target as HTMLElement;
      setActive(
        !!el.closest(
          'a, button, [data-cursor], input, textarea, select, [role="button"]'
        )
      );
    };
    const leave = () => setHidden(true);

    window.addEventListener('mousemove', move);
    document.addEventListener('mouseleave', leave);
    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseleave', leave);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[9999]"
      aria-hidden
      style={{ opacity: hidden ? 0 : 1, transition: 'opacity 0.3s' }}
    >
      {/* trailing ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        className="absolute left-0 top-0"
      >
        <motion.div
          animate={{
            width: active ? 56 : 34,
            height: active ? 56 : 34,
            borderColor: active
              ? 'rgba(212,175,55,0.9)'
              : 'rgba(212,175,55,0.4)',
            backgroundColor: active
              ? 'rgba(212,175,55,0.08)'
              : 'rgba(212,175,55,0)',
          }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          className="-translate-x-1/2 -translate-y-1/2 rounded-full border"
        />
      </motion.div>
      {/* precise dot */}
      <motion.div style={{ x, y }} className="absolute left-0 top-0">
        <div className="-translate-x-1/2 -translate-y-1/2">
          <div className="h-1.5 w-1.5 rounded-full bg-gold shadow-glow" />
        </div>
      </motion.div>
    </div>
  );
}
