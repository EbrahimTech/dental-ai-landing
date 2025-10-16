import type { Messages } from '@/lib/i18n';

import { Card } from './ui/Card';

interface FAQProps {
  t: Messages;
}

export function FAQ({ t }: FAQProps) {
  return (
    <section id="faq" className="mx-auto max-w-5xl px-4 py-20">
      <div className="mb-20 text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-brand-primary/10 px-4 py-2 text-sm font-medium text-brand-primary">
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          {t.faq.badge}
        </div>
        <h2 className="mb-6 text-4xl font-bold text-text-base lg:text-6xl">{t.faq.title}</h2>
        <p className="mx-auto max-w-3xl text-xl leading-relaxed text-text-mute">{t.faq.subtitle}</p>
      </div>

      <div className="space-y-6">
        {t.faq.items.map((item) => (
          <Card
            key={item.q}
            className="group overflow-hidden border-0 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
          >
            <details className="group">
              <summary className="flex cursor-pointer items-center justify-between p-8 transition-all duration-300 hover:bg-gradient-to-r hover:from-brand-primary/5 hover:to-brand-accent/5">
                <h3 className="pr-6 text-xl font-bold text-text-base">{item.q}</h3>
                <div className="flex-shrink-0">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-primary to-brand-accent text-white shadow-lg transition-all duration-300 group-open:rotate-180 group-open:scale-110">
                    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </summary>
              <div className="px-8 pb-8 pt-0">
                <div className="border-t border-border-soft pt-6">
                  <p className="text-lg leading-relaxed text-text-mute">{item.a}</p>
                </div>
              </div>
            </details>
          </Card>
        ))}
      </div>
    </section>
  );
}
