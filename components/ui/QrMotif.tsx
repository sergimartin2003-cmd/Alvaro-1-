import { cn } from '@/lib/utils';

/**
 * Deterministic QR-style motif generated from a seed string. Decorative (for
 * story/share visuals) — includes finder patterns and a stable module field so
 * each product gets its own recognizable "code".
 */
export function QrMotif({
  seed,
  className,
  size = 88,
}: {
  seed: string;
  className?: string;
  size?: number;
}) {
  const modules = 11;
  const cell = size / modules;

  // simple deterministic hash → pseudo-random bit per cell
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  const bit = (x: number, y: number) => {
    const n = (h ^ (x * 73856093) ^ (y * 19349663)) >>> 0;
    return (n % 100) / 100 > 0.5;
  };

  const isFinder = (x: number, y: number) => {
    const inBox = (bx: number, by: number) =>
      x >= bx && x < bx + 3 && y >= by && y < by + 3;
    return inBox(0, 0) || inBox(modules - 3, 0) || inBox(0, modules - 3);
  };

  const cells = [];
  for (let y = 0; y < modules; y++) {
    for (let x = 0; x < modules; x++) {
      if (isFinder(x, y)) continue;
      if (bit(x, y)) {
        cells.push(
          <rect
            key={`${x}-${y}`}
            x={x * cell}
            y={y * cell}
            width={cell * 0.86}
            height={cell * 0.86}
            rx={cell * 0.2}
            fill="#050505"
          />
        );
      }
    }
  }

  const finder = (bx: number, by: number) => (
    <g key={`f-${bx}-${by}`}>
      <rect
        x={bx * cell}
        y={by * cell}
        width={cell * 3}
        height={cell * 3}
        rx={cell * 0.6}
        fill="#050505"
      />
      <rect
        x={(bx + 1) * cell}
        y={(by + 1) * cell}
        width={cell}
        height={cell}
        rx={cell * 0.3}
        fill="#D4AF37"
      />
    </g>
  );

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      width={size}
      height={size}
      className={cn('rounded-xl bg-white p-1.5', className)}
      aria-hidden
    >
      {cells}
      {finder(0, 0)}
      {finder(modules - 3, 0)}
      {finder(0, modules - 3)}
    </svg>
  );
}
