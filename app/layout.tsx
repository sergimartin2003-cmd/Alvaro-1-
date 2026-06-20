import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Inter } from 'next/font/google';
import './globals.css';
import { site } from '@/data/site';
import { CustomCursor } from '@/components/layout/CustomCursor';
import { LoadingScreen } from '@/components/layout/LoadingScreen';
import { ScrollProgress } from '@/components/layout/ScrollProgress';
import { Navbar } from '@/components/layout/Navbar';
import { BottomNav } from '@/components/layout/BottomNav';
import { Footer } from '@/components/layout/Footer';
import { AmbientBackdrop } from '@/components/layout/AmbientBackdrop';

const display = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const sans = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://oblivionlounge.es'),
  title: {
    default: `${site.fullName} — ${site.headline}`,
    template: `%s · ${site.fullName}`,
  },
  description: site.description,
  keywords: [
    'lounge premium',
    'shisha premium Madrid',
    'cachimbas premium',
    'cócteles de autor',
    'cocktail bar Madrid',
    'shisha club',
    'Oblivion Lounge',
  ],
  authors: [{ name: site.fullName }],
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    title: `${site.fullName} — ${site.headline}`,
    description: site.subheadline,
    siteName: site.fullName,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.fullName} — ${site.headline}`,
    description: site.subheadline,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#050505',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${display.variable} ${sans.variable}`}>
      <body className="cursor-none-desktop min-h-screen overflow-x-hidden">
        <LoadingScreen />
        <CustomCursor />
        <ScrollProgress />
        <AmbientBackdrop />
        <Navbar />
        <main className="relative z-[2]">{children}</main>
        <Footer />
        <BottomNav />
      </body>
    </html>
  );
}
