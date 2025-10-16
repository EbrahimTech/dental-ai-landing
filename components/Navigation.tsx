'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';

import type { Locale, Messages } from '@/lib/i18n';
import { Button } from './ui/Button';

interface NavigationProps {
  t: Messages;
  locale: Locale;
}

const SCROLL_THRESHOLD = 20;

export function Navigation({ t, locale }: NavigationProps) {
  const router = useRouter();
  const pathname = usePathname();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > SCROLL_THRESHOLD);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = useMemo(
    () => [
      { key: 'features', label: t.nav.features, href: '#features' },
      { key: 'how', label: t.nav.how, href: '#how' },
      { key: 'integrations', label: t.nav.integrations, href: '#integrations' },
      { key: 'pricing', label: t.nav.pricing, href: '#pricing' },
      { key: 'success', label: t.nav.success, href: '#success' },
      { key: 'faq', label: t.nav.faq, href: '#faq' },
    ],
    [t.nav.features, t.nav.how, t.nav.integrations, t.nav.pricing, t.nav.success, t.nav.faq],
  );

  const targetLocale: Locale = locale === 'ar' ? 'en' : 'ar';
  const languageLabel = targetLocale === 'ar' ? t.locales.ar : t.locales.en;
  const languageAriaLabel = targetLocale === 'ar' ? t.locales.switchToAr : t.locales.switchToEn;

  const switchLanguage = () => {
    const segments = (pathname || '').split('/');
    if (segments.length > 1 && segments[1]) {
      segments[1] = targetLocale;
    } else {
      segments.splice(1, 0, targetLocale);
    }
    const nextPath = segments.join('/') || `/${targetLocale}`;
    router.push(nextPath);
    setIsMobileMenuOpen(false);
  };

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'border-b border-border-soft/50 bg-white/95 shadow-2xl backdrop-blur-xl'
          : 'border-b border-border-soft/30 bg-white/80 shadow-lg backdrop-blur-lg'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex h-16 items-center justify-between lg:h-20">
          <Link href={`/${locale}`} className="group flex items-center gap-3" aria-label="DentSet AI">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-primary to-brand-accent text-xl font-bold text-white shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-glow">
              D
            </div>
            <div className="text-xl font-bold text-text-base font-display">
              DentSet <span className="gradient-text-static">AI</span>
            </div>
          </Link>

          <div className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                onClick={(event) => handleNavClick(event, item.href)}
                className="relative text-text-secondary font-medium transition-all duration-300 hover:text-brand-primary group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-gradient-to-r from-brand-primary to-brand-accent transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-4 lg:flex">
            <button
              onClick={switchLanguage}
              aria-label={languageAriaLabel}
              className="group rounded-xl border border-border-soft/50 px-4 py-2 text-sm font-semibold text-text-secondary transition-all duration-300 hover:border-brand-primary/50 hover:bg-brand-primary/5 hover:text-brand-primary backdrop-blur-sm"
            >
              <span className="flex items-center gap-2">
                <svg className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                </svg>
                {languageLabel}
              </span>
            </button>
            <Button asChild variant="outline" size="sm" className="group">
              <a href="#demo-video" onClick={(event) => handleNavClick(event, '#demo-video')}>
                <span className="flex items-center gap-2">
                  <svg className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {t.cta.demo}
                </span>
              </a>
            </Button>
            <Button asChild size="sm" className="group button-glow">
              <a href="#demo" onClick={(event) => handleNavClick(event, '#demo')}>
                <span className="flex items-center gap-2">
                  {t.cta.start}
                  <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0-5 5m5-5H6" />
                  </svg>
                </span>
              </a>
            </Button>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="group rounded-xl p-3 transition-all duration-300 hover:bg-surface-soft/50 lg:hidden"
            aria-expanded={isMobileMenuOpen}
            aria-label="Toggle navigation"
          >
            <svg className="h-6 w-6 transition-transform duration-300 group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="border-t border-border-soft/50 bg-white/95 backdrop-blur-xl lg:hidden animate-slide-down">
            <div className="space-y-4 px-4 py-6">
              {navItems.map((item, index) => (
                <a
                  key={item.key}
                  href={item.href}
                  onClick={(event) => handleNavClick(event, item.href)}
                  className="group block py-3 px-4 rounded-xl font-semibold text-text-secondary transition-all duration-300 hover:bg-brand-primary/5 hover:text-brand-primary animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <span className="flex items-center gap-3">
                    {item.label}
                    <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </a>
              ))}
              <div className="space-y-3 pt-4">
                <button
                  onClick={switchLanguage}
                  aria-label={languageAriaLabel}
                  className="group w-full rounded-xl border border-border-soft/50 px-4 py-3 text-sm font-semibold text-text-secondary transition-all duration-300 hover:border-brand-primary/50 hover:bg-brand-primary/5 hover:text-brand-primary animate-fade-in-up"
                  style={{ animationDelay: '0.6s' }}
                >
                  <span className="flex items-center justify-center gap-2">
                    <svg className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                    </svg>
                    {languageLabel}
                  </span>
                </button>
                <Button asChild variant="outline" className="w-full group animate-fade-in-up" style={{ animationDelay: '0.7s' }}>
                  <a href="#demo-video" onClick={(event) => handleNavClick(event, '#demo-video')}>
                    <span className="flex items-center justify-center gap-2">
                      <svg className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {t.cta.demo}
                    </span>
                  </a>
                </Button>
                <Button asChild className="w-full group button-glow animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
                  <a href="#demo" onClick={(event) => handleNavClick(event, '#demo')}>
                    <span className="flex items-center justify-center gap-2">
                      {t.cta.start}
                      <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0-5 5m5-5H6" />
                      </svg>
                    </span>
                  </a>
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
