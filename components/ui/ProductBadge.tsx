import type { Badge } from '@/data/menu';
import { badgeStyles } from '@/lib/visuals';
import { cn } from '@/lib/utils';

export function ProductBadge({
  badge,
  className,
}: {
  badge: Badge;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-wide backdrop-blur-md',
        badgeStyles[badge],
        className
      )}
    >
      {badge}
    </span>
  );
}
