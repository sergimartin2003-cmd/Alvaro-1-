import { Hero } from '@/components/home/Hero';
import { Marquee } from '@/components/ui/Marquee';
import { CategoryShowcase } from '@/components/home/CategoryShowcase';
import { Signature } from '@/components/home/Signature';
import { ShishaTeaser } from '@/components/home/ShishaTeaser';
import { Experience } from '@/components/home/Experience';
import { Recommender } from '@/components/home/Recommender';
import { Gallery } from '@/components/home/Gallery';
import { InstagramStrip } from '@/components/home/InstagramStrip';
import { FinalCTA } from '@/components/home/FinalCTA';

export default function HomePage() {
  return (
    <>
      <Hero />

      <div className="border-y border-white/8 py-6">
        <Marquee
          items={[
            'Shisha Premium',
            'Coctelería de Autor',
            'Reservados VIP',
            'Más de 120 sabores',
            'Madrid',
          ]}
        />
      </div>

      <CategoryShowcase />
      <Signature />
      <ShishaTeaser />
      <Experience />
      <Recommender />
      <Gallery />
      <InstagramStrip />
      <FinalCTA />
    </>
  );
}
