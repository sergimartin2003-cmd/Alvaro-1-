import { cn } from '@/lib/utils';

/**
 * Oblivion wordmark — an "O" formed by a thin gold ring with an inner orbit,
 * evoking smoke rings and an eclipse. Pure SVG, scales crisply everywhere.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={cn('h-9 w-9', className)}
      aria-hidden
    >
      <defs>
        <linearGradient id="oblivion-gold" x1="0" y1="0" x2="48" y2="48">
          <stop offset="0%" stopColor="#F4D77F" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#B8860B" />
        </linearGradient>
      </defs>
      <circle
        cx="24"
        cy="24"
        r="19"
        stroke="url(#oblivion-gold)"
        strokeWidth="1.5"
      />
      <circle
        cx="24"
        cy="24"
        r="13"
        stroke="url(#oblivion-gold)"
        strokeWidth="0.75"
        strokeOpacity="0.55"
      />
      <circle cx="37" cy="11" r="2" fill="url(#oblivion-gold)" />
    </svg>
  );
}

export function Logo({
  className,
  withText = true,
}: {
  className?: string;
  withText?: boolean;
}) {
  return (
    <span className={cn('group inline-flex items-center gap-2.5', className)}>
      <LogoMark className="h-8 w-8 transition-transform duration-700 ease-luxe group-hover:rotate-[110deg]" />
      {withText && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-2xl font-semibold tracking-wide text-white">
            OBLIVION
          </span>
          <span className="text-[0.55rem] uppercase tracking-luxe text-gold/70">
            Lounge
          </span>
        </span>
      )}
    </span>
  );
}
