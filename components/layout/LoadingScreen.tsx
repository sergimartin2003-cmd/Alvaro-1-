'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LogoMark } from '@/components/ui/Logo';

/**
 * Premium intro: the logo ring draws itself while a counter climbs to 100,
 * then the curtain splits and lifts. Shows once per session.
 */
export function LoadingScreen() {
  const [done, setDone] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (sessionStorage.getItem('oblivion-intro')) {
      setDone(true);
      return;
    }
    const start = performance.now();
    const duration = 2000;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        sessionStorage.setItem('oblivion-intro', '1');
        setTimeout(() => setDone(true), 450);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[10000] flex items-center justify-center"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* split curtains */}
          <motion.div
            className="absolute inset-y-0 left-0 w-1/2 bg-void"
            initial={{ x: 0 }}
            animate={count >= 100 ? { x: '-100%' } : {}}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 0.1 }}
          />
          <motion.div
            className="absolute inset-y-0 right-0 w-1/2 bg-void"
            initial={{ x: 0 }}
            animate={count >= 100 ? { x: '100%' } : {}}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 0.1 }}
          />

          <motion.div
            className="relative z-10 flex flex-col items-center gap-6"
            animate={count >= 100 ? { opacity: 0, scale: 1.1 } : {}}
            transition={{ duration: 0.4 }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2.2, ease: 'easeInOut' }}
            >
              <LogoMark className="h-16 w-16" />
            </motion.div>
            <div className="flex flex-col items-center gap-2">
              <span className="font-display text-3xl font-light tracking-luxe text-white">
                OBLIVION
              </span>
              <div className="h-px w-28 overflow-hidden bg-white/10">
                <motion.div
                  className="h-full bg-gold-gradient"
                  style={{ width: `${count}%` }}
                />
              </div>
              <span className="text-xs tabular-nums tracking-luxe text-gold/70">
                {count.toString().padStart(3, '0')}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
