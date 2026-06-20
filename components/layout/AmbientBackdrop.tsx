'use client';

import { motion } from 'framer-motion';

/**
 * Slow-drifting light orbs behind all content. Fixed, GPU-cheap, and gives the
 * "depth + dynamic light" the brief asks for without hurting performance.
 */
export function AmbientBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden
    >
      <motion.div
        className="absolute -left-40 top-[-10%] h-[44rem] w-[44rem] rounded-full opacity-50 blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(212,175,55,0.16), transparent 65%)',
        }}
        animate={{ x: [0, 80, 0], y: [0, 60, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute right-[-15%] top-[35%] h-[40rem] w-[40rem] rounded-full opacity-40 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(167,139,250,0.14), transparent 65%)',
        }}
        animate={{ x: [0, -70, 0], y: [0, -50, 0] }}
        transition={{ duration: 32, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-[-15%] left-[30%] h-[36rem] w-[36rem] rounded-full opacity-40 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(125,211,252,0.1), transparent 65%)',
        }}
        animate={{ x: [0, 60, 0], y: [0, -40, 0] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
}
