import { Gem } from 'lucide-react';
import { cn } from '@/lib/utils';

/** Three-diamond premium indicator. */
export function PremiumTier({
  level,
  className,
}: {
  level: 1 | 2 | 3;
  className?: string;
}) {
  return (
    <span
      className={cn('inline-flex items-center gap-0.5', className)}
      title={`Nivel premium ${level}/3`}
      aria-label={`Nivel premium ${level} de 3`}
    >
      {[1, 2, 3].map((i) => (
        <Gem
          key={i}
          className={cn(
            'h-3 w-3',
            i <= level ? 'text-gold' : 'text-white/15'
          )}
          fill={i <= level ? 'currentColor' : 'none'}
        />
      ))}
    </span>
  );
}
