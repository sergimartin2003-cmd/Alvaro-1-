'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { Menu, X, CalendarHeart } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { nav } from '@/data/site';
import { cn } from '@/lib/utils';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 40));

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className="fixed inset-x-0 top-0 z-[100] flex justify-center px-4 pt-3 sm:pt-4"
      >
        <nav
          className={cn(
            'flex w-full max-w-6xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 ease-luxe sm:px-6',
            scrolled
              ? 'glass-strong shadow-cinematic'
              : 'border border-transparent bg-transparent'
          )}
        >
          <Link href="/" aria-label="Oblivion Lounge — inicio">
            <Logo />
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group relative rounded-full px-4 py-2 text-sm text-white/65 transition-colors duration-300 hover:text-white"
              >
                {item.label}
                <span className="absolute inset-x-4 bottom-1 h-px origin-left scale-x-0 bg-gold/70 transition-transform duration-300 ease-luxe group-hover:scale-x-100" />
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <MagneticButton href="/reservar" variant="gold" className="px-5 py-2.5 text-sm">
                <CalendarHeart className="h-4 w-4" />
                Reservar
              </MagneticButton>
            </div>
            <button
              onClick={() => setOpen(true)}
              aria-label="Abrir menú"
              className="glass flex h-11 w-11 items-center justify-center rounded-full text-white lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Full-screen mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[110] flex flex-col bg-void/80 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex items-center justify-between px-6 pt-5">
              <Logo />
              <button
                onClick={() => setOpen(false)}
                aria-label="Cerrar menú"
                className="glass flex h-11 w-11 items-center justify-center rounded-full text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <motion.nav
              className="flex flex-1 flex-col justify-center gap-2 px-8"
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } } }}
            >
              {nav.map((item, i) => (
                <motion.div
                  key={item.href}
                  variants={{
                    hidden: { opacity: 0, x: -30 },
                    visible: { opacity: 1, x: 0 },
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="group flex items-baseline gap-4 border-b border-white/8 py-5"
                  >
                    <span className="font-mono text-xs text-gold/60">
                      0{i + 1}
                    </span>
                    <span className="font-display text-4xl font-light text-white transition-colors group-hover:text-gold">
                      {item.label}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </motion.nav>

            <div className="px-8 pb-12">
              <MagneticButton
                href="/reservar"
                variant="gold"
                className="w-full"
                onClick={() => setOpen(false)}
              >
                <CalendarHeart className="h-4 w-4" />
                Reservar mesa
              </MagneticButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
