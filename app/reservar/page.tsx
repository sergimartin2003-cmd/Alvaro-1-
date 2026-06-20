import type { Metadata } from 'next';
import { PageHero } from '@/components/ui/PageHero';
import { ReservationWizard } from '@/components/reservation/ReservationWizard';

export const metadata: Metadata = {
  title: 'Reservar',
  description:
    'Reserva tu mesa en Oblivion Lounge. Elige personas, zona, fecha, hora y extras en una experiencia de reserva VIP.',
};

export default function ReservarPage() {
  return (
    <>
      <PageHero
        eyebrow="Reserva VIP"
        title="Reserva tu"
        highlight="noche"
        description="Diseña tu experiencia paso a paso. Sin formularios eternos, sin pagos por adelantado."
      />
      <ReservationWizard />
    </>
  );
}
