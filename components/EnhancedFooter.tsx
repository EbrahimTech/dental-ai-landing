import Link from 'next/link';
import type { Messages } from '@/lib/i18n';
import { Facebook, Linkedin, Twitter, Youtube } from 'lucide-react';

import { Card } from './ui/Card';

interface EnhancedFooterProps {
  t: Messages;
  locale: string;
}

const SOCIAL_LINKS = [
  { name: 'Twitter', Icon: Twitter, href: 'https://twitter.com/' },
  { name: 'LinkedIn', Icon: Linkedin, href: 'https://linkedin.com/' },
  { name: 'Facebook', Icon: Facebook, href: 'https://facebook.com/' },
  { name: 'YouTube', Icon: Youtube, href: 'https://youtube.com/' },
] as const;

export function EnhancedFooter({ t, locale }: EnhancedFooterProps) {
  const sections = [
    {
      title: t.footer.product,
      links: [
        { label: t.footer.links.features, href: '#features' },
        { label: t.footer.links.pricing, href: '#pricing' },
        { label: t.footer.links.integrations, href: '#integrations' },
        { label: t.footer.links.success, href: '#success' },
      ],
    },
    {
      title: t.footer.company,
      links: [
        { label: t.footer.links.about, href: `/${locale}#about` },
        { label: t.footer.links.careers, href: `mailto:${t.footer.email}` },
        { label: t.footer.links.blog, href: '#blog' },
        { label: t.footer.links.help, href: '#help' },
      ],
    },
    {
      title: t.footer.legal,
      links: [
        { label: t.footer.links.privacy, href: `/${locale}/privacy` },
        { label: t.footer.links.terms, href: `/${locale}/terms` },
        { label: t.footer.links.security, href: '#compliance' },
        { label: t.footer.links.compliance, href: '#compliance' },
      ],
    },
  ];

  return (
    <footer className="bg-gradient-to-br from-text-base via-text-secondary to-text-base text-white" id="footer">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="mb-12 grid gap-12 lg:grid-cols-4">
          <div>
            <Link href={`/${locale}`} className="mb-6 flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-primary to-brand-accent text-xl font-bold text-white shadow-lg">
                D
              </span>
              <span className="text-2xl font-bold">
                DentSet <span className="text-brand-primary">AI</span>
              </span>
            </Link>
            <p className="mb-6 leading-relaxed text-white/80">{t.footer.description}</p>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-center gap-2">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                {t.footer.email}
              </li>
              <li className="flex items-center gap-2">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                {t.footer.phone}
              </li>
              <li className="flex items-center gap-2">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                </svg>
                {t.footer.address}
              </li>
            </ul>
          </div>

          {sections.map((section) => (
            <div key={section.title}>
              <h3 className="mb-6 text-lg font-semibold">{section.title}</h3>
              <ul className="space-y-3 text-sm text-white/70">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="transition-colors duration-300 hover:text-white">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Card className="group relative mb-12 border-0 bg-gradient-to-br from-white/95 to-white/90 p-10 text-center shadow-2xl backdrop-blur-xl transition-all duration-500 hover:shadow-glow hover:-translate-y-2">
          {/* Background glow effect */}
          <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-brand-primary/20 to-brand-accent/20 blur-xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          
          {/* Content */}
          <div className="relative">
            <div className="mb-6 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-brand-primary/10 to-brand-accent/10 px-6 py-3 text-sm font-semibold text-brand-primary backdrop-blur-sm border border-brand-primary/20 shadow-soft">
              <span className="h-2 w-2 animate-pulse rounded-full bg-brand-primary" />
              <span className="gradient-text-static">الاشتراك في النشرة الإخبارية</span>
            </div>
            
            <h3 className="mb-4 text-3xl font-bold text-text-base font-display">
              <span className="gradient-text-static">{t.footer.newsletterTitle}</span>
            </h3>
            <p className="mx-auto mb-8 max-w-2xl text-lg text-text-mute leading-relaxed">
              {t.footer.newsletterSubtitle}
            </p>
            
            <form className="mx-auto flex max-w-lg flex-col gap-4 sm:flex-row">
              <div className="relative flex-1">
                <input
                  type="email"
                  required
                  placeholder={t.footer.newsletterPlaceholder}
                  className="w-full rounded-2xl border-2 border-border-soft/50 bg-white/80 px-6 py-4 text-text-base placeholder-text-mute shadow-lg backdrop-blur-sm transition-all duration-300 focus:border-brand-primary focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-primary/20 hover:border-brand-primary/50"
                />
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-brand-primary/5 to-brand-accent/5 opacity-0 transition-opacity duration-300 focus-within:opacity-100" />
              </div>
              <button
                type="submit"
                className="group/btn relative rounded-2xl bg-gradient-to-r from-brand-primary to-brand-accent px-8 py-4 font-bold text-white shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-glow button-glow overflow-hidden"
              >
                <span className="relative flex items-center justify-center gap-2">
                  {t.footer.newsletterCta}
                  <svg className="h-5 w-5 transition-transform duration-300 group-hover/btn:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0-5 5m5-5H6" />
                  </svg>
                </span>
              </button>
            </form>
            
            {/* Decorative elements */}
            <div className="mt-8 flex justify-center gap-2">
              <div className="h-1 w-8 rounded-full bg-gradient-to-r from-brand-primary to-brand-accent" />
              <div className="h-1 w-4 rounded-full bg-gradient-to-r from-brand-accent to-dental-green" />
              <div className="h-1 w-8 rounded-full bg-gradient-to-r from-dental-green to-brand-primary" />
            </div>
          </div>
        </Card>

        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col items-center justify-between gap-6 lg:flex-row">
            <div className="flex items-center gap-6">
              <span className="text-sm text-white/70">{t.footer.social}</span>
              <div className="flex items-center gap-4">
                {SOCIAL_LINKS.map(({ name, Icon, href }) => (
                  <a
                    key={name}
                    href={href}
                    aria-label={name}
                    className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 transition-colors duration-300 hover:bg-white/20"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
            <div className="text-center lg:text-right">
              <p className="mb-2 text-sm text-white/70">{t.footer.madeWith}</p>
              <p className="text-xs text-white/50">{t.footer.copyright}</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
