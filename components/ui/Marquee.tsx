import { cn } from '@/lib/utils';

/** Infinite horizontal marquee of words, separated by gold dots. */
export function Marquee({
  items,
  className,
}: {
  items: string[];
  className?: string;
}) {
  const row = [...items, ...items];
  return (
    <div className={cn('mask-fade-x relative w-full overflow-hidden', className)}>
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
        {row.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-10 font-display text-2xl font-light tracking-wide text-white/35 sm:text-3xl"
          >
            {item}
            <span className="text-gold/60">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
