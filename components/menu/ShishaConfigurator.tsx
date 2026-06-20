'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronRight, ChevronLeft, Share2, Wind, RotateCcw } from 'lucide-react';
import { configSteps, basePrice, type ConfigOption } from '@/data/configurator';
import { getToneVisual } from '@/lib/visuals';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { formatPrice, cn } from '@/lib/utils';

type Selections = Record<string, string | string[]>;

export function ShishaConfigurator() {
  const [step, setStep] = useState(0);
  const [sel, setSel] = useState<Selections>({
    base: 'ceramic',
    flavor: 'grape',
    mix: 'none',
    intensity: 'medium',
    extras: [],
  });

  const current = configSteps[step];
  const isLast = step === configSteps.length - 1;

  // resolve selected options for preview + pricing
  const chosen = useMemo(() => {
    const map: ConfigOption[] = [];
    for (const s of configSteps) {
      const val = sel[s.id];
      if (s.multi && Array.isArray(val)) {
        val.forEach((id) => {
          const o = s.options.find((x) => x.id === id);
          if (o) map.push(o);
        });
      } else if (typeof val === 'string') {
        const o = s.options.find((x) => x.id === val);
        if (o && o.id !== 'none') map.push(o);
      }
    }
    return map;
  }, [sel]);

  const total = useMemo(
    () => basePrice + chosen.reduce((sum, o) => sum + o.price, 0),
    [chosen]
  );

  // dominant tone drives the preview glow
  const flavorOption = configSteps[1].options.find((o) => o.id === sel.flavor);
  const tone = flavorOption?.tone ?? 'violet';
  const v = getToneVisual(tone);
  const intensity = sel.intensity as string;
  const intensityScale =
    { soft: 0.6, medium: 0.8, strong: 1, extreme: 1.25 }[intensity] ?? 0.8;

  function pick(option: ConfigOption) {
    setSel((prev) => {
      if (current.multi) {
        const arr = (prev[current.id] as string[]) ?? [];
        return {
          ...prev,
          [current.id]: arr.includes(option.id)
            ? arr.filter((x) => x !== option.id)
            : [...arr, option.id],
        };
      }
      return { ...prev, [current.id]: option.id };
    });
  }

  function isSelected(option: ConfigOption) {
    const val = sel[current.id];
    return Array.isArray(val) ? val.includes(option.id) : val === option.id;
  }

  function reset() {
    setSel({ base: 'ceramic', flavor: 'grape', mix: 'none', intensity: 'medium', extras: [] });
    setStep(0);
  }

  return (
    <section
      id="configurador"
      className="relative mx-auto max-w-6xl scroll-mt-24 px-6 py-20 md:py-28"
    >
      <div className="mb-10 text-center">
        <span className="eyebrow">Configurador</span>
        <h2 className="mt-3 font-display text-4xl font-light leading-[1.05] text-white sm:text-5xl md:text-6xl">
          Crea tu cachimba <span className="text-gold-gradient italic">perfecta</span>
        </h2>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        {/* ── Live preview ── */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div
            className="relative flex aspect-square items-center justify-center overflow-hidden rounded-[2rem] border border-white/12"
            style={{ background: v.bg }}
          >
            <motion.div
              key={tone}
              className="absolute h-64 w-64 rounded-full blur-[80px]"
              style={{ background: v.glow }}
              animate={{ scale: [1, intensityScale, 1], opacity: [0.5, 0.85, 0.5] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            />
            {/* rising smoke */}
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="absolute bottom-1/3 h-40 w-3 rounded-full bg-white/20 blur-xl"
                style={{ left: `${42 + i * 6}%` }}
                animate={{
                  y: [0, -120 * intensityScale],
                  opacity: [0, 0.5, 0],
                  scaleX: [1, 2.4],
                }}
                transition={{
                  duration: 3 + i * 0.5,
                  repeat: Infinity,
                  ease: 'easeOut',
                  delay: i * 0.6,
                }}
              />
            ))}
            <motion.span
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative text-[8rem] drop-shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
            >
              💨
            </motion.span>

            {/* live summary chip */}
            <div className="absolute inset-x-4 bottom-4 flex flex-wrap gap-1.5">
              {chosen.map((o) => (
                <motion.span
                  key={o.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="rounded-full bg-black/50 px-2.5 py-1 text-[0.62rem] text-white/85 backdrop-blur-md"
                >
                  {o.name}
                </motion.span>
              ))}
            </div>
          </div>

          {/* price */}
          <div className="mt-4 flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
            <div>
              <p className="text-xs uppercase tracking-wide text-white/45">
                Tu cachimba
              </p>
              <p className="font-display text-lg text-white">
                {chosen.length} elementos
              </p>
            </div>
            <motion.span
              key={total}
              initial={{ scale: 1.2, color: '#F4D77F' }}
              animate={{ scale: 1, color: '#FFFFFF' }}
              className="font-display text-4xl font-medium"
            >
              {formatPrice(total)}
            </motion.span>
          </div>
        </div>

        {/* ── Steps ── */}
        <div className="flex flex-col">
          {/* step indicators */}
          <div className="mb-6 flex items-center gap-2">
            {configSteps.map((s, i) => (
              <button
                key={s.id}
                onClick={() => setStep(i)}
                className="group flex flex-1 flex-col gap-2"
                aria-label={s.title}
              >
                <div
                  className={cn(
                    'h-1 rounded-full transition-all duration-500',
                    i <= step ? 'bg-gold' : 'bg-white/12'
                  )}
                />
                <span
                  className={cn(
                    'hidden text-[0.65rem] uppercase tracking-wide transition-colors sm:block',
                    i === step ? 'text-gold' : 'text-white/40'
                  )}
                >
                  {i + 1}. {s.title.replace('Elige tu ', '').replace('Elige la ', '').replace('Añade tus ', '')}
                </span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <h3 className="font-display text-3xl font-light text-white">
                {current.title}
              </h3>
              <p className="mt-1 text-sm text-white/50">{current.subtitle}</p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {current.options.map((o) => {
                  const on = isSelected(o);
                  const ov = o.tone ? getToneVisual(o.tone) : null;
                  return (
                    <button
                      key={o.id}
                      onClick={() => pick(o)}
                      className={cn(
                        'group relative flex items-start gap-3 overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300 ease-luxe',
                        on
                          ? 'border-gold/60 bg-gold/10 shadow-glow'
                          : 'border-white/10 bg-white/[0.03] hover:border-white/25'
                      )}
                    >
                      {ov && (
                        <span
                          className="mt-0.5 h-9 w-9 shrink-0 rounded-full border border-white/15"
                          style={{ background: ov.bg }}
                        />
                      )}
                      <span className="flex-1">
                        <span className="flex items-center gap-2">
                          <span className="font-medium text-white">{o.name}</span>
                          {o.badge && (
                            <span className="rounded-full bg-gold/15 px-1.5 py-0.5 text-[0.55rem] font-semibold uppercase tracking-wide text-gold">
                              {o.badge}
                            </span>
                          )}
                        </span>
                        <span className="mt-0.5 block text-xs leading-relaxed text-white/50">
                          {o.description}
                        </span>
                        <span className="mt-1.5 block text-xs font-medium text-gold">
                          {o.price === 0 ? 'Incluido' : `+${formatPrice(o.price)}`}
                        </span>
                      </span>
                      <span
                        className={cn(
                          'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-all',
                          on
                            ? 'border-gold bg-gold text-void'
                            : 'border-white/25 text-transparent'
                        )}
                      >
                        <Check className="h-3.5 w-3.5" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* navigation */}
          <div className="mt-8 flex items-center justify-between gap-3">
            <button
              onClick={() => (step === 0 ? reset() : setStep((s) => s - 1))}
              className="glass inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm text-white/80 transition-colors hover:text-white"
            >
              {step === 0 ? (
                <>
                  <RotateCcw className="h-4 w-4" /> Reiniciar
                </>
              ) : (
                <>
                  <ChevronLeft className="h-4 w-4" /> Atrás
                </>
              )}
            </button>

            {isLast ? (
              <MagneticButton href="/reservar" variant="gold">
                <Wind className="h-4 w-4" />
                Reservar con esta mezcla
              </MagneticButton>
            ) : (
              <button
                onClick={() => setStep((s) => s + 1)}
                className="group inline-flex items-center gap-2 rounded-full bg-gold-gradient px-6 py-3 text-sm font-semibold text-void shadow-glow transition-all duration-500 hover:shadow-glow-lg"
              >
                Siguiente
                <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
