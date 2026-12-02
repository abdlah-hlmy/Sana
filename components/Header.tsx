'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  ChevronDown,
  Menu,
  MessageCircle,
  X,
} from 'lucide-react';
import gsap from 'gsap';
import { getAllClinics } from '@/data/departments';
import { Link, usePathname } from '@/i18n/navigation';
import { useMotionSettings } from '@/lib/motion';
import { Logo } from './brand/Logo';

interface OriginPoint {
  x: number;
  y: number;
  maxRadius: number;
}

export function Header() {
  const t = useTranslations();
  const locale = useLocale();
  const isRtl = locale === 'ar';
  const pathname = usePathname();
  const { reducedMotion } = useMotionSettings();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileClinicsExpanded, setMobileClinicsExpanded] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);

  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const originRef = useRef<OriginPoint>({ x: 32, y: 28, maxRadius: 900 });
  const closingRef = useRef(false);

  const clinics = useMemo(() => getAllClinics(), []);
  const nextLocale = locale === 'ar' ? 'en' : 'ar';
  const normalizedPath = pathname === '/' ? '' : pathname;
  const switchHref = `/${nextLocale}${normalizedPath}`;

  useEffect(() => {
    setMobileMenuOpen(false);
    closingRef.current = false;
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const measureButtonOrigin = (): OriginPoint => {
    const btn = menuBtnRef.current;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    if (!btn) {
      return { x: vw - 36, y: 28, maxRadius: Math.hypot(vw, vh) };
    }
    const rect = btn.getBoundingClientRect();
    const x = Math.round(rect.left + rect.width / 2);
    const y = Math.round(rect.top + rect.height / 2);
    const maxRadius = Math.ceil(
      Math.hypot(Math.max(x, vw - x), Math.max(y, vh - y))
    );
    return { x, y, maxRadius };
  };

  const openMobileMenu = () => {
    if (mobileMenuOpen) return;
    closingRef.current = false;
    originRef.current = measureButtonOrigin();
    setMobileMenuOpen(true);
  };

  const closeMobileMenu = useCallback(() => {
    if (!mobileMenuOpen || closingRef.current) return;
    const drawer = drawerRef.current;
    if (!drawer || reducedMotion) {
      setMobileMenuOpen(false);
      return;
    }

    closingRef.current = true;
    const { x, y } = originRef.current;
    const items = drawer.querySelectorAll('[data-menu-spring]');

    gsap.killTweensOf([drawer, items]);
    gsap.to(items, {
      opacity: 0,
      scale: 0.96,
      duration: 0.16,
      ease: 'power2.in',
    });
    gsap.to(drawer, {
      clipPath: `circle(0px at ${x}px ${y}px)`,
      duration: 0.3,
      ease: 'power3.inOut',
      onComplete: () => {
        closingRef.current = false;
        setMobileMenuOpen(false);
      },
    });
  }, [mobileMenuOpen, reducedMotion]);

  // Body scroll lock and Escape handler while open
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeMobileMenu();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen, closeMobileMenu]);

  // Circular radial bloom from menu button + soft spring pop on items
  useEffect(() => {
    const drawer = drawerRef.current;
    if (!mobileMenuOpen || !drawer) return;

    const items = drawer.querySelectorAll('[data-menu-spring]');
    if (reducedMotion) {
      gsap.set(drawer, { clipPath: 'none', opacity: 1 });
      gsap.set(items, { opacity: 1, y: 0, scale: 1 });
      return;
    }

    const { x, y, maxRadius } = originRef.current;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        drawer,
        {
          clipPath: `circle(20px at ${x}px ${y}px)`,
        },
        {
          clipPath: `circle(${maxRadius}px at ${x}px ${y}px)`,
          duration: 0.44,
          ease: 'power3.out',
        }
      );

      gsap.fromTo(
        items,
        { opacity: 0, y: 12, scale: 0.94 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.42,
          stagger: 0.045,
          delay: 0.1,
          ease: 'back.out(1.45)',
          clearProps: 'transform,opacity',
        }
      );
    }, drawer);

    return () => ctx.revert();
  }, [mobileMenuOpen, reducedMotion]);

  const handleLocaleSwitch = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    try {
      localStorage.setItem('sana_locale', nextLocale);
    } catch {
      // Ignore storage errors in restricted contexts
    }
    const isHttps =
      typeof window !== 'undefined' && window.location.protocol === 'https:';
    const cookieAttrs = isHttps
      ? 'Path=/; Max-Age=31536000; SameSite=None; Secure'
      : 'Path=/; Max-Age=31536000; SameSite=Lax';
    document.cookie = `NEXT_LOCALE=${nextLocale}; ${cookieAttrs}`;

    // Full navigation ensures <html lang/dir>, fonts, and GSAP/Lenis re-initialize cleanly
    window.location.assign(switchHref);
  };

  const navItems = [
    { href: '/', label: t('nav.home') },
    { href: '/#departments', label: t('nav.clinics') },
    { href: '/about', label: t('nav.about') },
    { href: '/contact', label: t('nav.contact') },
  ];

  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-[background-color,border-color,box-shadow] duration-250 ease-out ${
          isScrolled
            ? 'border-b border-[#0A2540]/14 bg-[#F6F9FB]/88 backdrop-blur-lg shadow-[0_6px_24px_-12px_rgba(10,37,64,0.12)]'
            : 'border-b border-[#0A2540]/8 bg-[#F6F9FB]/95 backdrop-blur-sm'
        }`}
      >
        <div
          className={`mx-auto flex max-w-6xl items-center justify-between gap-4 md:gap-8 px-4 sm:px-6 lg:px-8 transition-[transform] duration-200 ${
            isScrolled ? 'h-14 md:h-15' : 'h-14 md:h-18'
          }`}
        >
          {/* Zone 1: Clean single-element Brand Wordmark */}
          <Link
            href="/"
            className="inline-flex items-center py-1 shrink-0 focus-visible:rounded-md transition-transform duration-200 ease-out origin-start active:scale-[0.98]"
            style={{
              transform: isScrolled ? 'scale(0.92)' : 'scale(1)',
            }}
            aria-label={t('nav.home')}
          >
            <Logo locale={locale} variant="dark" size={34} />
          </Link>

          {/* Zone 2: 4 single-line text nav links with underline micro-interaction */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#0A2540]/78"
          >
            {navItems.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href.replace('/#departments', '/clinics'));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#0A2540] ${
                    isActive ? 'text-[#0A2540] font-semibold' : ''
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute bottom-0 inset-x-0 h-[1.5px] bg-[#2EC4D6] origin-start transition-transform duration-200 ease-out ${
                      isActive
                        ? 'scale-x-100'
                        : 'scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Language switcher + 1 primary CTA */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <a
              href={switchHref}
              onClick={handleLocaleSwitch}
              aria-label={t('nav.switchLanguageAria')}
              className="inline-flex h-10 min-w-[44px] items-center justify-center rounded-lg border border-[#0A2540]/15 px-3 text-xs font-semibold text-[#0A2540] transition-[background-color,border-color,transform] duration-150 hover:border-[#0A2540]/35 hover:bg-[#DFF4F1]/55 active:scale-[0.97] whitespace-nowrap shrink-0"
            >
              {t('nav.switchLanguage')}
            </a>

            <Link
              href="/contact#book"
              className="hidden sm:inline-flex h-10 items-center justify-center rounded-lg bg-[#0A2540] px-4 text-xs sm:text-sm font-semibold text-[#F6F9FB] transition-[background-color,transform] duration-150 hover:bg-[#133252] active:scale-[0.98] whitespace-nowrap shrink-0"
            >
              {t('nav.book')}
            </Link>

            <button
              ref={menuBtnRef}
              type="button"
              onClick={mobileMenuOpen ? closeMobileMenu : openMobileMenu}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? t('nav.menuClose') : t('nav.menuOpen')}
              className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-full border border-[#0A2540]/15 bg-[#FFFFFF] text-[#0A2540] transition-transform duration-150 hover:bg-[#F6F9FB] active:scale-[0.92]"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Clean White Circular-Spring Mobile Navigation Overlay */}
      {mobileMenuOpen && (
        <div
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 md:hidden flex flex-col bg-[#FFFFFF] text-[#0A2540] overflow-hidden"
        >
          {/* Mirror Top Bar */}
          <div className="flex h-14 items-center justify-between px-4 border-b border-[#0A2540]/8 shrink-0">
            <Link
              href="/"
              onClick={closeMobileMenu}
              className="inline-flex items-center py-1"
              aria-label={t('nav.home')}
            >
              <Logo locale={locale} variant="dark" size={32} />
            </Link>

            <div className="flex items-center gap-2.5">
              <a
                href={switchHref}
                onClick={handleLocaleSwitch}
                aria-label={t('nav.switchLanguageAria')}
                className="inline-flex h-10 min-w-[44px] items-center justify-center rounded-lg border border-[#0A2540]/15 px-3 text-xs font-semibold text-[#0A2540] active:scale-[0.97]"
              >
                {t('nav.switchLanguage')}
              </a>

              <button
                type="button"
                onClick={closeMobileMenu}
                aria-label={t('nav.menuClose')}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#0A2540]/15 bg-[#F6F9FB] text-[#0A2540] transition-transform duration-150 active:scale-[0.9]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Clean Light Navigation Content */}
          <nav
            aria-label="Mobile Navigation Links"
            className="flex-1 overflow-y-auto px-5 py-6"
          >
            <div className="divide-y divide-[#0A2540]/8">
              {navItems.map((item) => {
                if (item.href === '/#departments') {
                  return (
                    <div key={item.href} data-menu-spring className="py-2.5">
                      <button
                        type="button"
                        onClick={() => setMobileClinicsExpanded((prev) => !prev)}
                        aria-expanded={mobileClinicsExpanded}
                        className="flex w-full min-h-[48px] items-center justify-between text-start"
                      >
                        <span className="font-heading text-lg font-bold text-[#0A2540]">
                          {item.label}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 text-[#0A2540]/55 transition-transform duration-200 ${
                            mobileClinicsExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {mobileClinicsExpanded && (
                        <div className="sana-panel-enter mt-2 mb-2 ps-3 border-s border-[#0A2540]/12 space-y-1">
                          {clinics.map((clinic) => {
                            const isClinicActive = pathname === `/clinics/${clinic.slug}`;
                            return (
                              <Link
                                key={clinic.slug}
                                href={`/clinics/${clinic.slug}`}
                                onClick={closeMobileMenu}
                                className={`flex min-h-[44px] items-center justify-between rounded-xl px-3 py-2 text-sm transition-colors ${
                                  isClinicActive
                                    ? 'bg-[#F6F9FB] font-semibold text-[#0A2540]'
                                    : 'text-[#0A2540]/80 hover:bg-[#F6F9FB]'
                                }`}
                              >
                                <span className="flex items-center gap-2.5">
                                  <span
                                    className="h-2 w-2 rounded-full shrink-0"
                                    style={{ backgroundColor: clinic.accent }}
                                    aria-hidden="true"
                                  />
                                  <span>{t(clinic.shortTitleKey)}</span>
                                </span>
                                <ArrowIcon className="h-3.5 w-3.5 text-[#0A2540]/35" />
                              </Link>
                            );
                          })}

                          <Link
                            href="/#departments"
                            onClick={closeMobileMenu}
                            className="flex min-h-[40px] items-center justify-between rounded-xl px-3 py-1.5 text-xs font-semibold text-[#158C9B] hover:bg-[#F6F9FB]"
                          >
                            <span>{t('nav.exploreAllClinics')}</span>
                            <ArrowIcon className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      )}
                    </div>
                  );
                }

                const isActive =
                  item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    data-menu-spring
                    href={item.href}
                    onClick={closeMobileMenu}
                    className="flex min-h-[52px] items-center justify-between py-2.5 active:opacity-75"
                  >
                    <span
                      className={`font-heading text-lg font-bold ${
                        isActive ? 'text-[#158C9B]' : 'text-[#0A2540]'
                      }`}
                    >
                      {item.label}
                    </span>
                    <ArrowIcon className="h-4 w-4 text-[#0A2540]/35" />
                  </Link>
                );
              })}
            </div>
          </nav>

          {/* Clean Bottom Quick Actions */}
          <div
            data-menu-spring
            className="border-t border-[#0A2540]/8 bg-[#F6F9FB] px-4 py-3.5 shrink-0"
          >
            <div className="grid grid-cols-2 gap-2.5">
              <Link
                href="/contact#book"
                onClick={closeMobileMenu}
                className="flex h-11 items-center justify-center gap-2 rounded-lg bg-[#0A2540] px-3 text-sm font-semibold text-[#F6F9FB] active:scale-[0.98] whitespace-nowrap"
              >
                <Calendar className="h-4 w-4 text-[#2EC4D6] shrink-0" />
                <span>{t('nav.book')}</span>
              </Link>

              <a
                href="https://wa.me/966500000000"
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMobileMenu}
                className="flex h-11 items-center justify-center gap-2 rounded-lg border border-[#0A2540]/15 bg-[#FFFFFF] px-3 text-sm font-semibold text-[#0A2540] active:scale-[0.98] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 text-[#158C9B] shrink-0" />
                <span>{t('nav.whatsapp')}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
