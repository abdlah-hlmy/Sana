import type { Metadata } from 'next';
import { routing } from '@/i18n/routing';

export function getBaseUrl(): string {
  if (process.env.APP_URL) {
    return process.env.APP_URL.replace(/\/$/, '');
  }
  return 'https://sanaclinics.vercel.app';
}

export function buildLocaleMetadata({
  locale,
  path,
  title,
  description,
}: {
  locale: string;
  path: string;
  title: string;
  description: string;
}): Metadata {
  const baseUrl = getBaseUrl();
  const normalizedPath = path === '/' ? '' : path;
  const canonical = `${baseUrl}/${locale}${normalizedPath}`;

  const languages: Record<string, string> = {};
  for (const loc of routing.locales) {
    languages[loc] = `${baseUrl}/${loc}${normalizedPath}`;
  }
  languages['x-default'] = `${baseUrl}/${routing.defaultLocale}${normalizedPath}`;

  const imageAlt =
    locale === 'ar'
      ? 'مجمع عيادات سَنا الطبي'
      : 'Sana Medical Complex';

  return {
    metadataBase: new URL(baseUrl),
    title,
    description,
    alternates: {
      canonical,
      languages,
    },
    openGraph: {
      type: 'website',
      title,
      description,
      url: canonical,
      locale: locale === 'ar' ? 'ar_SA' : 'en_US',
      siteName: locale === 'ar' ? 'مجمع عيادات سَنا الطبي' : 'Sana Medical Complex',
      images: [
        {
          url: '/og-image.png',
          width: 1672,
          height: 941,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/og-image.png'],
    },
    icons: {
      icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
      apple: [{ url: '/apple-icon.svg', type: 'image/svg+xml' }],
    },
  };
}
