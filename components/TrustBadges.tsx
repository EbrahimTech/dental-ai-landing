import type { Messages } from '@/lib/i18n';
import { BadgeCheck, Globe2, ShieldCheck, ShieldHalf, ShieldQuestion, ShieldPlus } from 'lucide-react';

import { Card } from './ui/Card';

interface TrustBadgesProps {
  t: Messages;
}

const BADGE_ICONS = [ShieldCheck, ShieldPlus, BadgeCheck, ShieldHalf, ShieldQuestion, Globe2] as const;

export function TrustBadges({ t }: TrustBadgesProps) {
  const compliance = [
    {
      name: t.trustBadges.hipaa,
      description: t.trustBadges.hipaaDesc,
    },
    {
      name: t.trustBadges.gdpr,
      description: t.trustBadges.gdprDesc,
    },
    {
      name: t.trustBadges.soc2,
      description: t.trustBadges.soc2Desc,
    },
    {
      name: t.trustBadges.iso27001,
      description: t.trustBadges.iso27001Desc,
    },
    {
      name: 'SSL / TLS',
      description: 'Encrypted in transit and at rest',
    },
    {
      name: 'Enterprise SLA',
      description: '99.9% uptime guarantee',
    },
  ];

  const testimonials = [
    {
      quote: t.trustBadges.testimonial1,
      author: t.trustBadges.author1,
      clinic: t.trustBadges.clinic1,
      location: t.trustBadges.location1,
    },
    {
      quote: t.trustBadges.testimonial2,
      author: t.trustBadges.author2,
      clinic: t.trustBadges.clinic2,
      location: t.trustBadges.location2,
    },
    {
      quote: t.trustBadges.testimonial3,
      author: t.trustBadges.author3,
      clinic: t.trustBadges.clinic3,
      location: t.trustBadges.location3,
    },
  ];

  const metrics = [
    t.trustBadges.metricClinics,
    t.trustBadges.metricCountries,
    t.trustBadges.metricAccuracy,
    t.trustBadges.metricSupport,
  ];

  return (
    <section id="success" className="bg-gradient-to-br from-surface-soft via-white to-brand-secondary/5 py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-16 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-brand-primary/10 px-4 py-2 text-sm font-medium text-brand-primary">
            <span className="h-2 w-2 animate-pulse rounded-full bg-brand-primary" />
            {t.trustBadges.badge}
          </div>
          <h2 className="mb-6 text-4xl font-bold text-text-base lg:text-5xl">{t.trustBadges.title}</h2>
          <p className="mx-auto max-w-3xl text-xl text-text-mute">{t.trustBadges.subtitle}</p>
        </div>

        <div className="mb-16 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">
          {compliance.map((badge, index) => {
            const Icon = BADGE_ICONS[index];
            return (
              <Card
                key={badge.name}
                className="group border-0 bg-white/80 p-6 text-center shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-primary/10 to-brand-accent/10 text-brand-primary transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-6 w-6" strokeWidth={1.8} />
                </span>
                <h3 className="mb-2 text-sm font-semibold text-text-base transition-colors duration-300 group-hover:text-brand-primary">
                  {badge.name}
                </h3>
                <p className="text-xs text-text-mute">{badge.description}</p>
              </Card>
            );
          })}
        </div>

        <div className="mb-16">
          <h3 className="mb-12 text-center text-3xl font-bold text-text-base">{t.trustBadges.testimonialsTitle}</h3>
          <div className="grid gap-8 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <Card
                key={testimonial.author}
                className="border-0 bg-white/80 p-8 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="mb-4 text-4xl text-brand-primary">“</div>
                <blockquote className="mb-6 text-text-mute">{testimonial.quote}</blockquote>
                <div className="border-t border-border-soft pt-4 text-sm text-text-mute">
                  <div className="font-semibold text-text-base">{testimonial.author}</div>
                  <div>{testimonial.clinic}</div>
                  <div className="text-xs text-text-light">{testimonial.location}</div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div className="text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-8 rounded-2xl border border-border-soft bg-white/80 px-8 py-6 shadow-lg backdrop-blur-sm">
            {metrics.map((metric) => (
              <div key={metric} className="text-center">
                <div className="text-lg font-semibold text-text-base">{metric}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
