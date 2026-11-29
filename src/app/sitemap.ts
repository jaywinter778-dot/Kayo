import type { MetadataRoute } from 'next';
import { SERIES } from '@/lib/data';
export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://kayo.example';
  return [
    { url: base, lastModified: new Date() },
    { url: base + '/browse', lastModified: new Date() },
    { url: base + '/latest', lastModified: new Date() },
    ...SERIES.map(s => ({ url: `${base}/series/${s.slug}`, lastModified: new Date() })),
  ];
}
