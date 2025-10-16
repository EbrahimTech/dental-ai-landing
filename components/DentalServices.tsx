import type { Messages } from '@/lib/i18n';
import type { LucideIcon } from 'lucide-react';
import { Baby, Building2, LifeBuoy, Sparkles, Smile, Stethoscope } from 'lucide-react';

import { Card } from './ui/Card';

interface DentalServicesProps {
  t: Messages;
}

const SERVICE_ICONS: LucideIcon[] = [Stethoscope, Sparkles, Smile, Baby, Building2, LifeBuoy];

export function DentalServices({ t }: DentalServicesProps) {
  const services = [
    {
      title: t.dentalServices.general,
      description: t.dentalServices.generalDesc,
      features: [
        t.dentalServices.cleaning,
        t.dentalServices.fillings,
        t.dentalServices.rootCanals,
        t.dentalServices.extractions,
      ],
    },
    {
      title: t.dentalServices.cosmetic,
      description: t.dentalServices.cosmeticDesc,
      features: [
        t.dentalServices.whitening,
        t.dentalServices.veneers,
        t.dentalServices.crowns,
        t.dentalServices.bridges,
      ],
    },
    {
      title: t.dentalServices.orthodontics,
      description: t.dentalServices.orthodonticsDesc,
      features: [
        t.dentalServices.braces,
        t.dentalServices.invisalign,
        t.dentalServices.retainers,
        t.dentalServices.spaceMaintainers,
      ],
    },
    {
      title: t.dentalServices.pediatric,
      description: t.dentalServices.pediatricDesc,
      features: [
        t.dentalServices.childCheckups,
        t.dentalServices.sealants,
        t.dentalServices.fluoride,
        t.dentalServices.earlyOrtho,
      ],
    },
    {
      title: t.dentalServices.surgery,
      description: t.dentalServices.surgeryDesc,
      features: [
        t.dentalServices.wisdomTeeth,
        t.dentalServices.implants,
        t.dentalServices.gumSurgery,
        t.dentalServices.boneGrafts,
      ],
    },
    {
      title: t.dentalServices.emergency,
      description: t.dentalServices.emergencyDesc,
      features: [
        t.dentalServices.toothPain,
        t.dentalServices.brokenTeeth,
        t.dentalServices.lostFillings,
        t.dentalServices.dentalTrauma,
      ],
    },
  ];

  return (
    <section id="services" className="bg-gradient-to-br from-surface-soft via-white to-brand-secondary/5 py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-16 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-brand-primary/10 px-4 py-2 text-sm font-medium text-brand-primary">
            <span className="h-2 w-2 animate-pulse rounded-full bg-brand-primary" />
            {t.dentalServices.badge}
          </div>
          <h2 className="mb-6 text-4xl font-bold text-text-base lg:text-5xl">{t.dentalServices.title}</h2>
          <p className="mx-auto max-w-3xl text-xl text-text-mute">{t.dentalServices.subtitle}</p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = SERVICE_ICONS[index % SERVICE_ICONS.length];
            return (
              <Card
                key={service.title}
                className="group border-0 bg-white/80 p-8 text-center shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-primary/10 to-brand-accent/10 text-brand-primary transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-8 w-8" strokeWidth={1.8} />
                </div>
                <h3 className="mb-4 text-2xl font-bold text-text-base transition-colors duration-300 group-hover:text-brand-primary">
                  {service.title}
                </h3>
                <p className="mb-6 text-text-mute leading-relaxed">{service.description}</p>
                <ul className="space-y-2 text-sm text-text-secondary">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </Card>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <a
            href="#demo"
            className="inline-flex items-center gap-4 rounded-2xl bg-gradient-to-r from-brand-primary to-brand-accent px-8 py-4 text-lg font-semibold text-white shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
          >
            {t.dentalServices.cta}
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0-5 5m5-5H6" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
