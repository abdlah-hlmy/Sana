import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    '**.run.app',
    '*.run.app',
    'ais-dev-mkeegbq7p2hztlcshpcthq-238160651280.europe-west2.run.app',
    'ais-pre-mkeegbq7p2hztlcshpcthq-238160651280.europe-west2.run.app',
    'aistudio.google.com',
    '**.aistudio.google.com',
    '**.googleusercontent.com',
    'localhost',
    '127.0.0.1',
  ],
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
};

export default withNextIntl(nextConfig);
