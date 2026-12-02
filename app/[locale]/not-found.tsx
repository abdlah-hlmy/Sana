import React from 'react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';

export default async function NotFoundPage() {
  const t = await getTranslations('clinicPreview');

  return (
    <section className="bg-[#F6F9FB] py-24 md:py-32">
      <div className="mx-auto max-w-2xl px-4 text-center space-y-6">
        <p className="text-sm font-bold tabular-nums text-[#158C9B]">404</p>
        <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#0A2540]">
          SANA · سَنا
        </h1>
        <div>
          <Link
            href="/"
            className="inline-flex min-h-[46px] items-center justify-center rounded-lg bg-[#0A2540] px-6 py-2.5 text-sm font-semibold text-[#F6F9FB] transition-colors hover:bg-[#133252]"
          >
            {t('backHome')}
          </Link>
        </div>
      </div>
    </section>
  );
}
