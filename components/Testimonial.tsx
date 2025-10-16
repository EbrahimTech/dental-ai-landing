import type { Messages } from '@/lib/i18n';

import { Card } from './ui/Card';

interface TestimonialProps {
  t: Messages;
}

export function Testimonial({ t }: TestimonialProps) {
  const authorInitial = t.case.author.charAt(0);

  return (
    <section id="success" className="relative bg-gradient-to-br from-surface-soft via-white to-brand-primary/5 py-24">
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      <div className="absolute right-20 top-20 h-40 w-40 rounded-full bg-brand-primary/10 blur-3xl" />
      <div className="absolute bottom-20 left-20 h-32 w-32 rounded-full bg-brand-accent/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4">
        <div className="mb-16 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-brand-primary/10 px-4 py-2 text-sm font-medium text-brand-primary">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 21l-8-7 3-3 5 4 5-4 3 3-8 7z" />
            </svg>
            {t.testimonial.badge}
          </div>
          <h2 className="mb-6 text-4xl font-bold text-text-base lg:text-6xl">{t.testimonial.title}</h2>
          <p className="mx-auto max-w-3xl text-xl leading-relaxed text-text-mute">{t.testimonial.subtitle}</p>
        </div>

        <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-white to-surface-soft p-12 shadow-2xl md:p-16">
          <div className="absolute right-0 top-0 h-64 w-64 -translate-y-32 translate-x-32 rounded-full bg-gradient-to-br from-brand-primary/5 to-transparent" />
          <div className="absolute bottom-0 left-0 h-48 w-48 translate-y-24 -translate-x-24 rounded-full bg-gradient-to-tr from-brand-accent/5 to-transparent" />

          <div className="relative z-10 space-y-8">
            <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-primary to-brand-accent text-4xl font-bold text-white shadow-xl">
              “
            </span>

            <blockquote className="text-2xl font-medium leading-relaxed text-text-base md:text-3xl">
              {t.case.quote}
            </blockquote>

            <div className="flex items-center gap-6">
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-primary to-brand-accent text-xl font-bold text-white shadow-lg">
                {authorInitial}
              </span>
              <div>
                <div className="text-xl font-bold text-text-base">{t.case.author}</div>
                <div className="text-text-mute">{t.testimonial.authorTitle}</div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
