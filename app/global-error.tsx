'use client';

import React from 'react';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className="min-h-screen flex items-center justify-center bg-[#F6F9FB] text-[#0A2540] p-6">
        <div className="max-w-md text-center space-y-4">
          <h1 className="text-2xl font-bold">سَنا · SANA</h1>
          <p className="text-sm text-[#0A2540]/75">
            حدث خطأ غير متوقع / Something went wrong.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#0A2540] px-5 py-2.5 text-sm font-semibold text-[#F6F9FB]"
          >
            إعادة المحاولة / Try again
          </button>
        </div>
      </body>
    </html>
  );
}
