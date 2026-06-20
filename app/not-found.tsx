import Link from 'next/link';
import { LogoMark } from '@/components/ui/Logo';
import { MagneticButton } from '@/components/ui/MagneticButton';

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80svh] flex-col items-center justify-center px-6 text-center">
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(50% 40% at 50% 30%, rgba(212,175,55,0.14), transparent 60%)',
        }}
      />
      <LogoMark className="mb-8 h-16 w-16 animate-float-slow" />
      <h1 className="font-display text-7xl font-light text-gold-gradient sm:text-9xl">
        404
      </h1>
      <p className="mt-4 max-w-sm text-balance text-white/55">
        Esta página se ha desvanecido en el olvido. Pero la noche sigue.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <MagneticButton href="/" variant="gold">
          Volver al inicio
        </MagneticButton>
        <MagneticButton href="/carta" variant="glass">
          Ver la carta
        </MagneticButton>
      </div>
    </section>
  );
}
