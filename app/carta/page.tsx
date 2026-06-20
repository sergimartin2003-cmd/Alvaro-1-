import type { Metadata } from 'next';
import { PageHero } from '@/components/ui/PageHero';
import { MenuExplorer } from '@/components/menu/MenuExplorer';
import { ShishaConfigurator } from '@/components/menu/ShishaConfigurator';
import { Recommender } from '@/components/home/Recommender';
import { Marquee } from '@/components/ui/Marquee';

export const metadata: Metadata = {
  title: 'Carta',
  description:
    'Cócteles de autor, cachimbas premium, combinados, food y más. Explora la carta de Oblivion Lounge como una experiencia interactiva.',
};

export default function CartaPage() {
  return (
    <>
      <PageHero
        eyebrow="La experiencia"
        title="La"
        highlight="Carta"
        description="Seis universos, cientos de sabores. Filtra, descubre maridajes y diseña tu propia cachimba en tiempo real."
      />

      <MenuExplorer />

      <div className="border-y border-white/8 py-6">
        <Marquee
          items={['Best Sellers', 'Signature', 'Premium', 'Trending', 'Nuevos']}
        />
      </div>

      <ShishaConfigurator />

      <div className="border-y border-white/8 py-6">
        <Marquee
          items={['Dulce', 'Fresco', 'Intenso', 'Afrutado', 'Exótico', 'Cítrico']}
        />
      </div>

      <Recommender />
    </>
  );
}
