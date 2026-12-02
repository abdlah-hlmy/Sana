'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { Calendar, MessageCircle } from 'lucide-react';
import { Link } from '@/i18n/navigation';

export function MobileActionBar() {
  const t = useTranslations('nav');

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 md:hidden border-t border-[#0A2540]/12 bg-[#F6F9FB]/95 backdrop-blur-md px-3 py-2">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <Link
          href="/contact#book"
          className="flex h-11 items-center justify-center gap-2 rounded-lg bg-[#0A2540] px-3 text-sm font-semibold text-[#F6F9FB] transition-colors active:bg-[#133252] whitespace-nowrap"
        >
          <Calendar className="h-4 w-4 text-[#2EC4D6] shrink-0" />
          <span>{t('book')}</span>
        </Link>

        <a
          href="https://wa.me/966500000000"
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-11 items-center justify-center gap-2 rounded-lg border border-[#0A2540]/15 bg-[#DFF4F1] px-3 text-sm font-semibold text-[#0A2540] transition-colors active:bg-[#ccece7] whitespace-nowrap"
        >
          <MessageCircle className="h-4 w-4 text-[#0A2540] shrink-0" />
          <span>{t('whatsapp')}</span>
        </a>
      </div>
    </div>
  );
}
