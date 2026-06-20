'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Users, MapPin, CalendarDays, Clock, Sparkles, Check,
  ChevronLeft, ChevronRight, PartyPopper, Minus, Plus, Phone, User,
} from 'lucide-react';
import { zones, reservationExtras, timeSlots } from '@/data/reservation';
import { getToneVisual } from '@/lib/visuals';
import { LogoMark } from '@/components/ui/Logo';
import { formatPrice, cn } from '@/lib/utils';

interface ResData {
  people: number;
  zone: string | null;
  date: string | null;
  time: string | null;
  extras: string[];
  name: string;
  phone: string;
}

const steps = [
  { id: 'people', label: 'Personas', icon: Users },
  { id: 'zone', label: 'Zona', icon: MapPin },
  { id: 'date', label: 'Fecha', icon: CalendarDays },
  { id: 'time', label: 'Hora', icon: Clock },
  { id: 'extras', label: 'Extras', icon: Sparkles },
  { id: 'confirm', label: 'Confirmar', icon: Check },
] as const;

// next 14 days
function upcomingDays(n: number) {
  const out: { iso: string; weekday: string; day: string; month: string }[] = [];
  const fmtW = new Intl.DateTimeFormat('es-ES', { weekday: 'short' });
  const fmtM = new Intl.DateTimeFormat('es-ES', { month: 'short' });
  for (let i = 0; i < n; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    out.push({
      iso: d.toISOString().slice(0, 10),
      weekday: i === 0 ? 'Hoy' : fmtW.format(d).replace('.', ''),
      day: d.getDate().toString(),
      month: fmtM.format(d).replace('.', ''),
    });
  }
  return out;
}

export function ReservationWizard() {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [data, setData] = useState<ResData>({
    people: 2,
    zone: null,
    date: null,
    time: null,
    extras: [],
    name: '',
    phone: '',
  });

  const days = useMemo(() => upcomingDays(14), []);
  const current = steps[step];

  const extrasTotal = data.extras.reduce(
    (sum, id) => sum + (reservationExtras.find((e) => e.id === id)?.price ?? 0),
    0
  );

  const canNext = (() => {
    switch (current.id) {
      case 'people': return data.people > 0;
      case 'zone': return !!data.zone;
      case 'date': return !!data.date;
      case 'time': return !!data.time;
      case 'extras': return true;
      case 'confirm': return data.name.trim().length > 1 && data.phone.trim().length >= 6;
    }
  })();

  function next() {
    if (current.id === 'confirm') {
      setDone(true);
      return;
    }
    setStep((s) => Math.min(s + 1, steps.length - 1));
  }

  const selectedZone = zones.find((z) => z.id === data.zone);
  const selectedDay = days.find((d) => d.iso === data.date);

  if (done) {
    return <Confirmation data={data} zoneName={selectedZone?.name} day={selectedDay} extrasTotal={extrasTotal} />;
  }

  return (
    <section className="mx-auto max-w-5xl px-6 py-12">
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        {/* ── Wizard ── */}
        <div className="glass-strong rounded-[2rem] p-6 sm:p-8">
          {/* progress */}
          <div className="mb-8 flex items-center gap-1.5">
            {steps.map((s, i) => (
              <button
                key={s.id}
                onClick={() => i < step && setStep(i)}
                disabled={i > step}
                className="flex flex-1 flex-col items-center gap-2"
              >
                <div
                  className={cn(
                    'h-1 w-full rounded-full transition-all duration-500',
                    i <= step ? 'bg-gold' : 'bg-white/12'
                  )}
                />
                <s.icon
                  className={cn(
                    'h-4 w-4 transition-colors',
                    i <= step ? 'text-gold' : 'text-white/30'
                  )}
                />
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
              className="min-h-[280px]"
            >
              {/* STEP: people */}
              {current.id === 'people' && (
                <div className="flex flex-col items-center justify-center gap-8 py-8 text-center">
                  <div>
                    <h3 className="font-display text-3xl font-light text-white">
                      ¿Cuántos sois?
                    </h3>
                    <p className="mt-1 text-sm text-white/50">
                      Grupos de más de 12, contáctanos para eventos.
                    </p>
                  </div>
                  <div className="flex items-center gap-8">
                    <button
                      onClick={() => setData((d) => ({ ...d, people: Math.max(1, d.people - 1) }))}
                      className="glass flex h-14 w-14 items-center justify-center rounded-full text-white transition-colors hover:text-gold"
                      aria-label="Menos personas"
                    >
                      <Minus className="h-5 w-5" />
                    </button>
                    <motion.span
                      key={data.people}
                      initial={{ scale: 1.3, opacity: 0.5 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="w-20 font-display text-7xl font-light text-gold-gradient"
                    >
                      {data.people}
                    </motion.span>
                    <button
                      onClick={() => setData((d) => ({ ...d, people: Math.min(12, d.people + 1) }))}
                      className="glass flex h-14 w-14 items-center justify-center rounded-full text-white transition-colors hover:text-gold"
                      aria-label="Más personas"
                    >
                      <Plus className="h-5 w-5" />
                    </button>
                  </div>
                  <div className="flex gap-2">
                    {[2, 4, 6, 8].map((n) => (
                      <button
                        key={n}
                        onClick={() => setData((d) => ({ ...d, people: n }))}
                        className={cn(
                          'rounded-full border px-4 py-1.5 text-sm transition-colors',
                          data.people === n
                            ? 'border-gold/60 bg-gold/15 text-gold'
                            : 'border-white/12 text-white/55 hover:text-white'
                        )}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP: zone */}
              {current.id === 'zone' && (
                <div>
                  <h3 className="font-display text-3xl font-light text-white">
                    Elige tu zona
                  </h3>
                  <p className="mt-1 text-sm text-white/50">
                    Cada espacio, una atmósfera distinta.
                  </p>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {zones.map((z) => {
                      const v = getToneVisual(z.tone);
                      const on = data.zone === z.id;
                      return (
                        <button
                          key={z.id}
                          onClick={() => setData((d) => ({ ...d, zone: z.id }))}
                          className={cn(
                            'group relative overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300',
                            on ? 'border-gold/60 shadow-glow' : 'border-white/10 hover:border-white/25'
                          )}
                          style={{ background: v.bg }}
                        >
                          <div className="absolute inset-0 bg-black/40 transition-opacity group-hover:opacity-20" />
                          <div className="relative">
                            <div className="flex items-center justify-between">
                              <span className="text-3xl">{z.emoji}</span>
                              {z.badge && (
                                <span className="rounded-full bg-gold/20 px-2 py-0.5 text-[0.55rem] font-semibold uppercase tracking-wide text-gold">
                                  {z.badge}
                                </span>
                              )}
                            </div>
                            <h4 className="mt-2 font-display text-xl font-light text-white">
                              {z.name}
                            </h4>
                            <p className="mt-1 text-xs leading-relaxed text-white/60">
                              {z.description}
                            </p>
                            <span className="mt-2 inline-block text-xs font-medium text-gold">
                              {z.capacity}
                            </span>
                          </div>
                          {on && (
                            <div className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-gold text-void">
                              <Check className="h-3.5 w-3.5" />
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP: date */}
              {current.id === 'date' && (
                <div>
                  <h3 className="font-display text-3xl font-light text-white">
                    ¿Qué noche?
                  </h3>
                  <p className="mt-1 text-sm text-white/50">Próximos 14 días.</p>
                  <div className="mt-5 grid grid-cols-4 gap-2 sm:grid-cols-7">
                    {days.map((d) => {
                      const on = data.date === d.iso;
                      return (
                        <button
                          key={d.iso}
                          onClick={() => setData((s) => ({ ...s, date: d.iso }))}
                          className={cn(
                            'flex flex-col items-center gap-0.5 rounded-2xl border py-3 transition-all duration-300',
                            on
                              ? 'border-gold/60 bg-gold/15 text-white shadow-glow'
                              : 'border-white/10 text-white/60 hover:border-white/25 hover:text-white'
                          )}
                        >
                          <span className="text-[0.6rem] uppercase tracking-wide text-gold/70">
                            {d.weekday}
                          </span>
                          <span className="font-display text-2xl font-light">
                            {d.day}
                          </span>
                          <span className="text-[0.6rem] uppercase text-white/40">
                            {d.month}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP: time */}
              {current.id === 'time' && (
                <div>
                  <h3 className="font-display text-3xl font-light text-white">
                    ¿A qué hora?
                  </h3>
                  <p className="mt-1 text-sm text-white/50">
                    Mesas disponibles en tiempo real.
                  </p>
                  <div className="mt-5 grid grid-cols-3 gap-2.5 sm:grid-cols-5">
                    {timeSlots.map((t) => {
                      const on = data.time === t;
                      // pseudo availability for realism
                      const soldOut = ['23:00', '00:00'].includes(t) && data.people > 6;
                      return (
                        <button
                          key={t}
                          disabled={soldOut}
                          onClick={() => setData((s) => ({ ...s, time: t }))}
                          className={cn(
                            'rounded-2xl border py-3 text-center text-sm transition-all duration-300',
                            soldOut && 'cursor-not-allowed opacity-30',
                            on
                              ? 'border-gold/60 bg-gold/15 text-white shadow-glow'
                              : 'border-white/10 text-white/65 hover:border-white/25 hover:text-white'
                          )}
                        >
                          {t}
                          {soldOut && (
                            <span className="mt-0.5 block text-[0.55rem] text-white/40">
                              Completo
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP: extras */}
              {current.id === 'extras' && (
                <div>
                  <h3 className="font-display text-3xl font-light text-white">
                    Eleva la experiencia
                  </h3>
                  <p className="mt-1 text-sm text-white/50">
                    Opcional. Lo confirmamos en mesa.
                  </p>
                  <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                    {reservationExtras.map((e) => {
                      const on = data.extras.includes(e.id);
                      return (
                        <button
                          key={e.id}
                          onClick={() =>
                            setData((d) => ({
                              ...d,
                              extras: on
                                ? d.extras.filter((x) => x !== e.id)
                                : [...d.extras, e.id],
                            }))
                          }
                          className={cn(
                            'flex items-center gap-3 rounded-2xl border p-3.5 text-left transition-all duration-300',
                            on
                              ? 'border-gold/60 bg-gold/10 shadow-glow'
                              : 'border-white/10 bg-white/[0.03] hover:border-white/25'
                          )}
                        >
                          <span className="text-2xl">{e.emoji}</span>
                          <span className="flex-1">
                            <span className="block text-sm font-medium text-white">
                              {e.label}
                            </span>
                            <span className="text-xs text-gold">
                              +{formatPrice(e.price)}
                            </span>
                          </span>
                          <span
                            className={cn(
                              'flex h-6 w-6 items-center justify-center rounded-full border transition-all',
                              on ? 'border-gold bg-gold text-void' : 'border-white/25 text-transparent'
                            )}
                          >
                            <Check className="h-3.5 w-3.5" />
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP: confirm */}
              {current.id === 'confirm' && (
                <div>
                  <h3 className="font-display text-3xl font-light text-white">
                    Casi listo
                  </h3>
                  <p className="mt-1 text-sm text-white/50">
                    Solo necesitamos tus datos para confirmar.
                  </p>
                  <div className="mt-5 flex flex-col gap-3">
                    <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
                      <User className="h-4 w-4 text-white/40" />
                      <input
                        value={data.name}
                        onChange={(e) => setData((d) => ({ ...d, name: e.target.value }))}
                        placeholder="Tu nombre"
                        className="w-full bg-transparent text-sm text-white placeholder:text-white/35 focus:outline-none"
                      />
                    </label>
                    <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
                      <Phone className="h-4 w-4 text-white/40" />
                      <input
                        value={data.phone}
                        onChange={(e) => setData((d) => ({ ...d, phone: e.target.value }))}
                        placeholder="Teléfono de contacto"
                        inputMode="tel"
                        className="w-full bg-transparent text-sm text-white placeholder:text-white/35 focus:outline-none"
                      />
                    </label>
                    <p className="text-xs text-white/40">
                      Te enviaremos la confirmación por WhatsApp. Sin pagos por
                      adelantado.
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* nav */}
          <div className="mt-8 flex items-center justify-between gap-3">
            <button
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
              className="glass inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm text-white/80 transition-colors hover:text-white disabled:opacity-30"
            >
              <ChevronLeft className="h-4 w-4" /> Atrás
            </button>
            <button
              onClick={next}
              disabled={!canNext}
              className="group inline-flex items-center gap-2 rounded-full bg-gold-gradient px-6 py-3 text-sm font-semibold text-void shadow-glow transition-all duration-500 hover:shadow-glow-lg disabled:cursor-not-allowed disabled:opacity-40"
            >
              {current.id === 'confirm' ? 'Confirmar reserva' : 'Siguiente'}
              <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>

        {/* ── Live summary ── */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="glass rounded-[2rem] p-6">
            <div className="flex items-center gap-2 text-gold">
              <LogoMark className="h-7 w-7" />
              <span className="font-display text-xl">Tu reserva</span>
            </div>
            <div className="mt-5 flex flex-col gap-3 text-sm">
              <SummaryRow icon={Users} label="Personas" value={`${data.people}`} />
              <SummaryRow icon={MapPin} label="Zona" value={selectedZone?.name ?? '—'} />
              <SummaryRow
                icon={CalendarDays}
                label="Fecha"
                value={selectedDay ? `${selectedDay.weekday} ${selectedDay.day} ${selectedDay.month}` : '—'}
              />
              <SummaryRow icon={Clock} label="Hora" value={data.time ?? '—'} />
              <SummaryRow
                icon={Sparkles}
                label="Extras"
                value={data.extras.length ? `${data.extras.length} añadidos` : 'Ninguno'}
              />
            </div>
            {extrasTotal > 0 && (
              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                <span className="text-sm text-white/55">Extras estimados</span>
                <span className="font-display text-2xl text-gold-gradient">
                  {formatPrice(extrasTotal)}
                </span>
              </div>
            )}
            <p className="mt-5 text-xs leading-relaxed text-white/40">
              La reserva no conlleva pago. El consumo se abona en el local.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}

function SummaryRow({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="flex items-center gap-2 text-white/50">
        <Icon className="h-4 w-4 text-gold/60" />
        {label}
      </span>
      <span className="font-medium text-white">{value}</span>
    </div>
  );
}

function Confirmation({
  data,
  zoneName,
  day,
  extrasTotal,
}: {
  data: ResData;
  zoneName?: string;
  day?: { weekday: string; day: string; month: string };
  extrasTotal: number;
}) {
  return (
    <section className="mx-auto max-w-2xl px-6 py-16">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="glass-strong relative overflow-hidden rounded-[2.5rem] p-8 text-center sm:p-12"
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-gold/15 to-transparent" />
        <motion.div
          initial={{ scale: 0, rotate: -90 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 14 }}
          className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gold/15 text-gold"
        >
          <PartyPopper className="h-9 w-9" />
        </motion.div>
        <h2 className="mt-6 font-display text-4xl font-light text-white">
          ¡Reserva confirmada!
        </h2>
        <p className="mt-3 text-white/55">
          Gracias, <span className="text-gold">{data.name || 'invitado'}</span>.
          Te esperamos en Oblivion.
        </p>

        <div className="mx-auto mt-8 grid max-w-sm grid-cols-2 gap-3 text-left">
          <Fact label="Personas" value={`${data.people}`} />
          <Fact label="Zona" value={zoneName ?? '—'} />
          <Fact label="Fecha" value={day ? `${day.day} ${day.month}` : '—'} />
          <Fact label="Hora" value={data.time ?? '—'} />
        </div>

        {extrasTotal > 0 && (
          <p className="mt-4 text-sm text-white/50">
            Extras reservados:{' '}
            <span className="text-gold">{formatPrice(extrasTotal)}</span>
          </p>
        )}

        <p className="mt-8 text-xs text-white/40">
          Recibirás la confirmación por WhatsApp en el {data.phone || 'número indicado'}.
        </p>
      </motion.div>
    </section>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
      <p className="text-[0.6rem] uppercase tracking-wide text-white/40">{label}</p>
      <p className="mt-0.5 font-medium text-white">{value}</p>
    </div>
  );
}
