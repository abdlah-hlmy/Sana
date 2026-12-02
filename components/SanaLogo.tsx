import React from 'react';
import { Logo } from './brand/Logo';

export interface SanaLogoProps {
  locale: string;
  variant?: 'dark' | 'light' | 'mono';
  size?: number;
  className?: string;
}

/**
 * Backward compatibility wrapper forwarding to the new Sana Logo component.
 */
export function SanaLogo({
  locale,
  variant = 'dark',
  size = 34,
  className = '',
}: SanaLogoProps) {
  return (
    <Logo
      locale={locale}
      variant={variant}
      size={size}
      className={className}
    />
  );
}

export default SanaLogo;
