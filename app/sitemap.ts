import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://oblivionlounge.es';
  const now = new Date();
  return [
    { url: base, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/carta`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/reservar`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
  ];
}
