import type { Tone } from '@/data/menu';
import { getToneVisual } from '@/lib/visuals';
import { cn } from '@/lib/utils';

/**
 * The "photography" layer. Renders a layered, cinematic gradient derived from a
 * product's tone, topped with a large glassy glyph (emoji) and light reflections.
 * Designed to be swapped for a real <Image> with zero layout change.
 */
export function ProductVisual({
  tone,
  glyph,
  className,
  glyphClassName,
}: {
  tone: Tone;
  glyph?: string;
  className?: string;
  glyphClassName?: string;
}) {
  const v = getToneVisual(tone);
  return (
    <div
      className={cn('relative overflow-hidden', className)}
      style={{ background: v.bg }}
    >
      {/* top sheen */}
      <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-white/10 to-transparent" />
      {/* drifting glow orb */}
      <div
        className="absolute -right-10 -top-10 h-40 w-40 rounded-full blur-3xl animate-pulse-glow"
        style={{ background: v.glow }}
      />
      {/* bottom vignette for text legibility */}
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
      {glyph && (
        <div
          className={cn(
            'absolute inset-0 flex items-center justify-center text-7xl drop-shadow-[0_8px_30px_rgba(0,0,0,0.5)] transition-transform duration-700 ease-luxe',
            glyphClassName
          )}
        >
          <span className="opacity-90">{glyph}</span>
        </div>
      )}
    </div>
  );
}
