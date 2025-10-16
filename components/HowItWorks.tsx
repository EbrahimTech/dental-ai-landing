import type { Messages } from '@/lib/i18n';
import type { LucideIcon } from 'lucide-react';
import { CalendarClock, MessageSquare, Rocket, Settings } from 'lucide-react';

import { Card } from './ui/Card';

interface HowItWorksProps {
  t: Messages;
}

const STEP_ICONS: LucideIcon[] = [Settings, CalendarClock, MessageSquare, Rocket];

export function HowItWorks({ t }: HowItWorksProps) {
  const steps = [
    { title: t.how.s1t, description: t.how.s1d },
    { title: t.how.s2t, description: t.how.s2d },
    { title: t.how.s3t, description: t.how.s3d },
    { title: t.how.s4t, description: t.how.s4d },
  ];

  return (
    <section id="how" className="relative bg-gradient-to-b from-white to-surface-soft py-24">
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      <div className="absolute left-10 top-20 h-32 w-32 rounded-full bg-brand-primary/10 blur-2xl" />
      <div className="absolute bottom-20 right-10 h-40 w-40 rounded-full bg-brand-accent/10 blur-2xl" />

      <div className="relative mx-auto max-w-7xl px-4">
        <div className="mb-20 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-brand-primary/10 px-4 py-2 text-sm font-medium text-brand-primary">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            {t.how.badge}
          </div>
          <h2 className="mb-6 text-4xl font-bold text-text-base lg:text-6xl">{t.how.title}</h2>
          <p className="mx-auto max-w-3xl text-xl leading-relaxed text-text-mute">{t.how.subtitle}</p>
        </div>

        <div className="relative">
          <div className="absolute left-0 right-0 top-1/2 hidden h-1 -translate-y-1/2 bg-gradient-to-r from-transparent via-brand-primary/30 to-transparent lg:block" />

          <div className="relative z-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = STEP_ICONS[index % STEP_ICONS.length];
              const stepNumber = `0${index + 1}`;

              return (
                <div key={step.title} className="group relative">
                  <div className="absolute left-1/2 top-0 hidden h-8 w-8 -translate-x-1/2 -translate-y-12 rounded-full border-4 border-brand-primary bg-white lg:block" />
                  <div className="absolute left-1/2 bottom-0 hidden h-8 w-8 -translate-x-1/2 translate-y-12 rounded-full border-4 border-brand-primary bg-white lg:block" />

                  <Card className="relative overflow-hidden border-0 bg-white/80 p-8 text-center shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
                    <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-brand-primary to-brand-accent text-2xl font-bold text-white shadow-2xl transition-transform duration-300 group-hover:scale-110">
                      {stepNumber}
                    </div>
                    <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-primary/10 to-brand-accent/10 text-brand-primary">
                      <Icon className="h-8 w-8" strokeWidth={1.8} />
                    </div>
                    <h3 className="mb-4 text-2xl font-bold text-text-base">{step.title}</h3>
                    <p className="text-lg leading-relaxed text-text-mute">{step.description}</p>
                  </Card>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-16 text-center">
          <p className="mb-6 text-lg text-text-mute">{t.how.ready}</p>
          <a
            href="#demo"
            className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-brand-primary to-brand-accent px-8 py-4 font-semibold text-white shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
          >
            {t.cta.demo}
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0-5 5m5-5H6" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
