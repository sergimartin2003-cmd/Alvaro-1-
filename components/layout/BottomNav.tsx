'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Home, BookOpen, Wind, CalendarHeart } from 'lucide-react';
import { cn } from '@/lib/utils';

const items = [
  { label: 'Inicio', href: '/', icon: Home },
  { label: 'Carta', href: '/carta', icon: BookOpen },
  { label: 'Shishas', href: '/carta#shishas', icon: Wind },
  { label: 'Reservar', href: '/reservar', icon: CalendarHeart },
];

/** App-style bottom navigation — mobile only, with active pill indicator. */
export function BottomNav() {
  const pathname = usePathname();

  return (
    <motion.nav
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.6 }}
      className="fixed inset-x-0 bottom-0 z-[100] flex justify-center px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden"
    >
      <div className="glass-strong flex w-full max-w-sm items-center justify-around rounded-full px-2 py-2 shadow-cinematic">
        {items.map((item) => {
          const active =
            item.href === '/'
              ? pathname === '/'
              : pathname.startsWith(item.href.split('#')[0]) &&
                item.href !== '/';
          const Icon = item.icon;
          return (
            <Link
              key={item.label}
              href={item.href}
              className="relative flex flex-1 flex-col items-center gap-1 rounded-full py-2 text-[0.62rem]"
            >
              {active && (
                <motion.span
                  layoutId="bottomnav-pill"
                  className="absolute inset-0 rounded-2xl bg-gold/12"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <Icon
                className={cn(
                  'relative h-5 w-5 transition-colors',
                  active ? 'text-gold' : 'text-white/55'
                )}
              />
              <span
                className={cn(
                  'relative tracking-wide transition-colors',
                  active ? 'text-gold' : 'text-white/55'
                )}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </motion.nav>
  );
}
