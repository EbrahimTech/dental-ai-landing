import type { Messages } from '@/lib/i18n';
import { BadgeCheck, FileText, ShieldCheck, ShieldPlus } from 'lucide-react';

import { Card } from './ui/Card';

interface CertificationsProps {
  t: Messages;
}

const CERT_ICONS = [ShieldCheck, FileText, BadgeCheck, ShieldPlus, BadgeCheck, ShieldCheck] as const;

export function Certifications({ t }: CertificationsProps) {
  const certifications = [
    { name: t.certifications.hipaa, description: t.certifications.hipaaDesc },
    { name: t.certifications.gdpr, description: t.certifications.gdprDesc },
    { name: t.certifications.soc2, description: t.certifications.soc2Desc },
    { name: t.certifications.iso27001, description: t.certifications.iso27001Desc },
    ...t.certifications.extras,
  ];

  const stats = [
    { value: '10,000+', label: t.trustBadges.metricClinics },
    { value: '50+', label: t.trustBadges.metricCountries },
    { value: '99.7%', label: t.trustBadges.metricAccuracy },
    { value: '24/7', label: t.trustBadges.metricSupport },
  ];

  return (
    <section id="compliance" className="bg-gradient-to-br from-brand-secondary/5 via-white to-surface-soft py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-16 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-brand-primary/10 px-4 py-2 text-sm font-medium text-brand-primary">
            <span className="h-2 w-2 animate-pulse rounded-full bg-brand-primary" />
            {t.certifications.badge}
          </div>
          <h2 className="mb-6 text-4xl font-bold text-text-base lg:text-5xl">{t.certifications.title}</h2>
          <p className="mx-auto max-w-3xl text-xl text-text-mute">{t.certifications.subtitle}</p>
        </div>

        <div className="mb-16 grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-4xl font-bold text-brand-primary lg:text-5xl">{stat.value}</div>
              <div className="text-sm text-text-mute">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, index) => {
            const Icon = CERT_ICONS[index];
            return (
              <Card
                key={cert.name}
                className="group border-0 bg-white/80 p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-primary/10 to-brand-accent/10 text-brand-primary transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-6 w-6" strokeWidth={1.8} />
                  </span>
                  <div>
                    <div className="mb-2 flex items-center gap-2">
                      <h3 className="text-lg font-bold text-text-base transition-colors duration-300 group-hover:text-brand-primary">
                        {cert.name}
                      </h3>
                      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500">
                        <svg className="h-3 w-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                        </svg>
                      </span>
                    </div>
                    <p className="text-sm text-text-mute">{cert.description}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-8 rounded-2xl border border-border-soft bg-white/80 px-8 py-6 shadow-lg backdrop-blur-sm">
            <span className="text-sm text-text-mute">{t.certifications.trustText}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
