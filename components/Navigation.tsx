'use client';
import { useState, useEffect } from 'react';
import { Button } from './ui/Button';

interface NavigationProps {
  t: any;
  locale: 'ar' | 'en';
}

export function Navigation({ t, locale }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { key: 'features', label: t.nav.features, href: '#features' },
    { key: 'how', label: t.nav.how, href: '#how' },
    { key: 'integrations', label: t.nav.integrations, href: '#integrations' },
    { key: 'pricing', label: t.nav.pricing, href: '#pricing' },
    { key: 'success', label: t.nav.success, href: '#success' },
    { key: 'faq', label: t.nav.faq, href: '#faq' }
  ];

  const switchLanguage = () => {
    const newLocale = locale === 'ar' ? 'en' : 'ar';
    // إعادة تحميل الصفحة باللغة الجديدة
    window.location.href = `/${newLocale}`;
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-border-soft' 
        : 'bg-white/90 backdrop-blur-sm shadow-md border-b border-border-soft'
    }`}>
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-brand-primary to-brand-accent rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg">
              D
            </div>
            <div className="text-xl font-bold text-text-base">
              DentSet <span className="text-brand-primary">AI</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-text-secondary hover:text-brand-primary transition-colors duration-300 font-medium cursor-pointer"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={switchLanguage}
              className="px-3 py-2 text-sm font-medium text-text-secondary hover:text-brand-primary transition-colors duration-300 border border-border-soft rounded-lg hover:border-brand-primary"
            >
              {locale === 'ar' ? 'English' : 'العربية'}
            </button>
            <Button asChild variant="outline" size="sm">
              <a href="#demo" onClick={(e) => handleNavClick(e, '#demo')}>{t.cta.demo}</a>
            </Button>
            <Button asChild size="sm">
              <a href="#demo" onClick={(e) => handleNavClick(e, '#demo')}>{t.cta.start}</a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-surface-soft transition-colors duration-300"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-border-soft bg-white/95 backdrop-blur-md">
            <div className="px-4 py-6 space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  onClick={(e) => {
                    handleNavClick(e, item.href);
                    setIsMobileMenuOpen(false);
                  }}
                  className="block text-text-secondary hover:text-brand-primary transition-colors duration-300 font-medium py-2 cursor-pointer"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-4 space-y-3">
                <button
                  onClick={switchLanguage}
                  className="w-full px-4 py-2 text-sm font-medium text-text-secondary hover:text-brand-primary transition-colors duration-300 border border-border-soft rounded-lg hover:border-brand-primary"
                >
                  {locale === 'ar' ? 'English' : 'العربية'}
                </button>
                <Button asChild variant="outline" className="w-full">
                  <a href="#demo" onClick={(e) => handleNavClick(e, '#demo')}>{t.cta.demo}</a>
                </Button>
                <Button asChild className="w-full">
                  <a href="#demo" onClick={(e) => handleNavClick(e, '#demo')}>{t.cta.start}</a>
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

