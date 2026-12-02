import React from 'react';

export interface LogoMarkProps {
  /**
   * Display size in pixels (number) or CSS string (e.g. 24, 32, "2rem").
   * Default is 32.
   */
  size?: number | string;
  /**
   * Color variant:
   * - 'full-color': currentColor for main strokes, aqua accent dot for light/dark
   * - 'mono': currentColor for all elements including the accent dot
   * - 'reversed': currentColor (light) for main strokes, aqua accent dot for dark backgrounds
   */
  variant?: 'full-color' | 'mono' | 'reversed';
  /**
   * Title or accessibility label. If not decorative, labeled "Sana" by default.
   */
  title?: string;
  'aria-label'?: string;
  'aria-hidden'?: boolean | 'true' | 'false';
  /**
   * Whether to show the tiny radiance accent dot at the terminal of the curve.
   * Default is true.
   */
  showAccentDot?: boolean;
  className?: string;
}

/**
 * LogoMark — "The Smiling Sin" (سَنا)
 *
 * Geometric, minimal symbol built from the Arabic letter س (Seen) in isolated form:
 * - Three softly rounded vertical strokes representing the teeth of the س (and rays of light)
 * - A clean, open smile curve beneath them (the bowl / كاسة of the س)
 * - One tiny accent dot at the termination of the curve (radiance / light of سنا)
 *
 * Designed on a tidy 48×48 grid with single consistent stroke weight (3.6px)
 * and rounded caps.
 */
export function LogoMark({
  size = 32,
  variant = 'full-color',
  title,
  'aria-label': ariaLabel,
  'aria-hidden': ariaHidden,
  showAccentDot = true,
  className = '',
}: LogoMarkProps) {
  const isDecorative = ariaHidden === true || ariaHidden === 'true';
  const accessibleLabel = title || ariaLabel || (isDecorative ? undefined : 'Sana');

  // Accent dot color depending on variant
  // 'mono' uses currentColor
  // 'full-color' and 'reversed' use the CSS variable var(--sana-aqua, #2EC4D6)
  const accentFill =
    variant === 'mono' ? 'currentColor' : 'var(--sana-aqua, #2EC4D6)';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role={isDecorative ? undefined : 'img'}
      aria-label={isDecorative ? undefined : accessibleLabel}
      aria-hidden={isDecorative ? true : undefined}
      className={`shrink-0 select-none ${className}`}
      style={{
        // Prevents subpixel raster jitter during smooth header transforms
        transform: 'translateZ(0)',
      }}
    >
      {!isDecorative && accessibleLabel && <title>{accessibleLabel}</title>}

      {/* The three teeth of the Arabic letter س (Seen) / rays of radiance */}
      {/* Right tooth */}
      <line
        x1="33"
        y1="13"
        x2="33"
        y2="21.5"
        stroke="currentColor"
        strokeWidth="3.6"
        strokeLinecap="round"
      />

      {/* Center tooth — subtle architectural elevation (10.5px height) */}
      <line
        x1="24"
        y1="11"
        x2="24"
        y2="21.5"
        stroke="currentColor"
        strokeWidth="3.6"
        strokeLinecap="round"
      />

      {/* Left tooth */}
      <line
        x1="15"
        y1="13"
        x2="15"
        y2="21.5"
        stroke="currentColor"
        strokeWidth="3.6"
        strokeLinecap="round"
      />

      {/* The open smile curve — the wide bowl (كاسة) of the isolated س */}
      <path
        d="M 9 24.5 C 13.5 33.5, 18.5 37, 24 37 C 29.5 37, 34.5 33.5, 39 24.5"
        stroke="currentColor"
        strokeWidth="3.6"
        strokeLinecap="round"
      />

      {/* Optional tiny accent dot at the termination of the curve (radiance / light) */}
      {showAccentDot && (
        <circle
          cx="6.5"
          cy="19"
          r="1.8"
          fill={accentFill}
        />
      )}
    </svg>
  );
}

export default LogoMark;
