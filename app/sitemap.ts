import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { getAllClinics } from '@/data/departments';
import { getBaseUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getBaseUrl();
  const staticPaths = ['', '/about', '/contact', '/privacy'];
  const clinicPaths = getAllClinics().map((c) => `/clinics/${c.slug}`);
  const allPaths = [...staticPaths, ...clinicPaths];

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of routing.locales) {
    for (const path of allPaths) {
      entries.push({
        url: `${baseUrl}/${locale}${path}`,
        lastModified: new Date('2026-12-01'),
        changeFrequency: 'weekly',
        priority: path === '' ? 1.0 : 0.8,
      });
    }
  }

  return entries;
}
