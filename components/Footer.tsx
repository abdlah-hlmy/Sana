import React from 'react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { getAllClinics } from '@/data/departments';
import { Logo } from './brand/Logo';

interface FooterProps {
  locale: string;
}

export async function Footer({ locale }: FooterProps) {
  const t = await getTranslations({ locale });
  const clinics = getAllClinics();

  return (
    <footer className="bg-[#0A2540] text-[#F6F9FB] border-t border-[#F6F9FB]/10 pb-20 md:pb-0">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4 space-y-4">
            <Logo locale={locale} variant="light" size={38} />
            <p className="text-sm leading-relaxed text-[#F6F9FB]/75 max-w-xs">
              {t('footer.aboutSummary')}
            </p>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h2 className="text-xs font-semibold tracking-wider text-[#2EC4D6]">
              {t('footer.navigationTitle')}
            </h2>
            <ul className="space-y-2.5 text-sm text-[#F6F9FB]/80">
              <li>
                <Link href="/" className="hover:text-[#F6F9FB] transition-colors">
                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#F6F9FB] transition-colors">
                  {t('nav.about')}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#F6F9FB] transition-colors">
                  {t('nav.contact')}
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-[#F6F9FB] transition-colors">
                  {t('footer.privacyLink')}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="text-xs font-semibold tracking-wider text-[#2EC4D6]">
              {t('footer.clinicsTitle')}
            </h2>
            <ul className="space-y-2.5 text-sm text-[#F6F9FB]/80">
              {clinics.map((clinic) => (
                <li key={clinic.slug}>
                  <Link
                    href={`/clinics/${clinic.slug}`}
                    className="hover:text-[#F6F9FB] transition-colors"
                  >
                    {t(clinic.shortTitleKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="text-xs font-semibold tracking-wider text-[#2EC4D6]">
              {t('footer.contactTitle')}
            </h2>
            <div className="space-y-2 text-sm text-[#F6F9FB]/80">
              <p>{t('contact.info.addressValue')}</p>
              <p className="tabular-nums" dir="ltr">
                {t('contact.info.phoneValue')}
              </p>
              <p>{t('contact.info.hoursRow1Label')} · {t('contact.info.hoursRow1Value')}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#F6F9FB]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F6F9FB]/60">
          <p>{t('footer.copyright')}</p>
          <Link href="/privacy" className="hover:text-[#F6F9FB] transition-colors">
            {t('footer.privacyLink')}
          </Link>
        </div>
      </div>
    </footer>
  );
}
