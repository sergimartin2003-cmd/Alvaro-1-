import Link from 'next/link';
import { Instagram, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { Marquee } from '@/components/ui/Marquee';
import { site, nav } from '@/data/site';

export function Footer() {
  return (
    <footer className="relative z-[2] mt-20 overflow-hidden border-t border-white/8 pb-28 lg:pb-12">
      <div className="border-y border-white/8 py-8">
        <Marquee
          items={[
            'Experience Oblivion',
            'Shisha Premium',
            'Cocktails de Autor',
            'Madrid',
            'Members Only',
          ]}
        />
      </div>

      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-[1.4fr_1fr_1fr] lg:gap-8">
        <div className="flex flex-col gap-5">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-white/50">
            {site.description}
          </p>
          <a
            href={site.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="glass inline-flex w-fit items-center gap-2 rounded-full px-4 py-2 text-sm text-white/80 transition-colors hover:text-gold"
          >
            <Instagram className="h-4 w-4" />
            @oblivionlounge
          </a>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="eyebrow">Explora</h4>
          <ul className="flex flex-col gap-2.5">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-white/55 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="eyebrow">Visítanos</h4>
          <ul className="flex flex-col gap-3 text-sm text-white/55">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold/70" />
              {site.address}
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 shrink-0 text-gold/70" />
              {site.phone}
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 shrink-0 text-gold/70" />
              {site.email}
            </li>
            <li className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold/70" />
              <span className="flex flex-col gap-0.5">
                {site.hours.map((h) => (
                  <span key={h.day}>
                    <span className="text-white/70">{h.day}</span> · {h.value}
                  </span>
                ))}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-white/8 px-6 pt-8 text-xs text-white/35 sm:flex-row">
        <span>
          © {new Date().getFullYear()} {site.fullName}. Todos los derechos
          reservados.
        </span>
        <span className="flex items-center gap-4">
          <Link href="#" className="transition-colors hover:text-white/70">
            Privacidad
          </Link>
          <Link href="#" className="transition-colors hover:text-white/70">
            Aviso legal
          </Link>
          <span className="text-white/25">+18 · Bebe con moderación</span>
        </span>
      </div>
    </footer>
  );
}
