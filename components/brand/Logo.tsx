import React from 'react';
import { LogoMark, LogoMarkProps } from './LogoMark';

export interface LogoProps {
  /**
   * Locale string: 'ar' or 'en'. Defaults to 'ar'.
   */
  locale?: string;
  /**
   * Theme variant:
   * - 'dark': For light backgrounds (navy text + aqua accent)
   * - 'light': For dark backgrounds (off-white text + aqua accent)
   * - 'mono': Monochromatic (inherits currentColor for mark and text)
   */
  variant?: 'dark' | 'light' | 'mono';
  /**
   * Height/size of the logo mark in pixels. Defaults to 34.
   * Wordmark size and lockup spacing scale proportionally.
   */
  size?: number;
  /**
   * Whether to include the tiny radiance accent dot on the mark. Default is true.
   */
  showAccentDot?: boolean;
  className?: string;
}

/**
 * Logo — Horizontal Lockup for Sana (سَنا)
 *
 * Mark on the reading-start side:
 * - RTL (Arabic): Mark on the RIGHT, wordmark on the LEFT
 * - LTR (English): Mark on the LEFT, wordmark on the RIGHT
 *
 * Spacing between mark and wordmark is approximately half the mark's height.
 * The mark stands directly on the canvas without any enclosing frame or badge.
 */
export function Logo({
  locale = 'ar',
  variant = 'dark',
  size = 34,
  showAccentDot = true,
  className = '',
}: LogoProps) {
  const isArabic = locale === 'ar';

  // Text color mapping
  const textColor =
    variant === 'light'
      ? '#F6F9FB'
      : variant === 'mono'
      ? 'currentColor'
      : '#0A2540';

  // LogoMark variant mapping
  const markVariant: LogoMarkProps['variant'] =
    variant === 'mono'
      ? 'mono'
      : variant === 'light'
      ? 'reversed'
      : 'full-color';

  // Spacing between mark and wordmark = about half the mark's height
  const gapPx = Math.round(size * 0.48);

  return (
    <span
      className={`inline-flex items-center whitespace-nowrap shrink-0 select-none ${className}`}
      style={{
        gap: `${gapPx}px`,
        color: textColor,
      }}
      dir={isArabic ? 'rtl' : 'ltr'}
    >
      {/* 1. Mark is on the reading-start side (right in RTL, left in LTR) */}
      <LogoMark
        size={size}
        variant={markVariant}
        showAccentDot={showAccentDot}
        aria-hidden={true}
      />

      {/* 2. Wordmark — harmonious typographic weight with the 3.6px mark */}
      {isArabic ? (
        <span
          className="font-heading font-bold tracking-tight leading-none"
          style={{
            fontSize: `${Math.round(size * 0.72)}px`,
            color: textColor,
          }}
        >
          سَنا
        </span>
      ) : (
        <span
          className="font-heading font-bold tracking-[0.14em] leading-none uppercase"
          style={{
            fontSize: `${Math.round(size * 0.62)}px`,
            color: textColor,
          }}
        >
          Sana
        </span>
      )}
    </span>
  );
}

export default Logo;
