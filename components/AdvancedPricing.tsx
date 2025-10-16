import type { Messages } from '@/lib/i18n';

import { Fragment } from 'react';

import { Card } from './ui/Card';

interface AdvancedPricingProps {
  t: Messages;
}

export function AdvancedPricing({ t }: AdvancedPricingProps) {
  const plans = [
    {
      name: t.advancedPricing.starterName,
      price: '$29',
      period: '/month',
      subtitle: t.advancedPricing.starterSubtitle,
      description: t.advancedPricing.starterDesc,
      highlight: false,
      features: [
        t.advancedPricing.unlimitedWhatsApp,
        t.advancedPricing.googleCalendar,
        t.advancedPricing.smartReminders,
        t.advancedPricing.basicAnalytics,
        t.advancedPricing.languagesSupport,
        t.advancedPricing.emailSupport,
      ],
      cta: t.advancedPricing.startTrial,
      gradient: 'from-slate-500 to-slate-600',
    },
    {
      name: t.advancedPricing.professionalName,
      price: '$79',
      period: '/month',
      subtitle: t.advancedPricing.professionalSubtitle,
      description: t.advancedPricing.professionalDesc,
      highlight: true,
      features: [
        t.advancedPricing.everythingInStarter,
        t.advancedPricing.advancedAICustomization,
        t.advancedPricing.multipleCalendarIntegration,
        t.advancedPricing.advancedAnalyticsReports,
        t.advancedPricing.prioritySupport,
        t.advancedPricing.customBranding,
        t.advancedPricing.smsIntegration,
        t.advancedPricing.patientHistoryTracking,
      ],
      cta: t.advancedPricing.choosePlan,
      gradient: 'from-brand-primary to-brand-accent',
    },
    {
      name: t.advancedPricing.enterpriseName,
      price: t.advancedPricing.customPrice,
      period: '',
      subtitle: t.advancedPricing.enterpriseSubtitle,
      description: t.advancedPricing.enterpriseDesc,
      highlight: false,
      features: [
        t.advancedPricing.everythingInProfessional,
        t.advancedPricing.multiLocationManagement,
        t.advancedPricing.customAITraining,
        t.advancedPricing.dedicatedAccountManager,
        t.advancedPricing.phoneSupport24_7,
        t.advancedPricing.customIntegrations,
        t.advancedPricing.advancedSecurity,
        t.advancedPricing.whiteLabelSolution,
      ],
      cta: t.advancedPricing.contactSales,
      gradient: 'from-purple-500 to-purple-600',
    },
  ];

  const addOns = [
    {
      name: t.advancedPricing.additionalLanguages,
      price: '$10/month',
      description: t.advancedPricing.additionalLanguagesDesc,
    },
    {
      name: t.advancedPricing.advancedAnalyticsAddon,
      price: '$15/month',
      description: t.advancedPricing.advancedAnalyticsAddonDesc,
    },
    {
      name: t.advancedPricing.customIntegrationsAddon,
      price: '$25/month',
      description: t.advancedPricing.customIntegrationsAddonDesc,
    },
    {
      name: t.advancedPricing.prioritySupportAddon,
      price: '$20/month',
      description: t.advancedPricing.prioritySupportAddonDesc,
    },
  ];

  return (
    <section id="pricing" className="bg-gradient-to-br from-brand-secondary/5 via-white to-surface-soft py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-16 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-brand-primary/10 px-4 py-2 text-sm font-medium text-brand-primary">
            <span className="h-2 w-2 animate-pulse rounded-full bg-brand-primary" />
            {t.advancedPricing.badge}
          </div>
          <h2 className="mb-6 text-4xl font-bold text-text-base lg:text-5xl">{t.advancedPricing.title}</h2>
          <p className="mx-auto max-w-3xl text-xl text-text-mute">{t.advancedPricing.subtitle}</p>
        </div>

        <div className="mb-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={`relative border-0 bg-white/80 p-8 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${
                plan.highlight ? 'ring-2 ring-brand-primary/70' : ''
              }`}
            >
              {plan.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-brand-primary to-brand-accent px-4 py-1 text-xs font-semibold text-white shadow-md">
                  {t.advancedPricing.popularTag}
                </span>
              )}

              <div className="mb-6 space-y-4 text-center">
                <h3 className="text-3xl font-bold text-text-base">{plan.name}</h3>
                <p className="text-text-mute">{plan.subtitle}</p>
                <div className="flex items-baseline justify-center gap-2">
                  <span className="text-5xl font-bold text-text-base">{plan.price}</span>
                  <span className="text-text-mute">{plan.period}</span>
                </div>
                <p className="text-sm text-text-mute">{plan.description}</p>
              </div>

              <ul className="mb-8 space-y-3 text-sm text-text-secondary">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white">
                      <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                      </svg>
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="#demo"
                className={`block rounded-xl bg-gradient-to-r ${plan.gradient} px-6 py-3 text-center font-semibold text-white shadow-md transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl`}
              >
                {plan.cta}
              </a>
            </Card>
          ))}
        </div>

        <div className="mb-16">
          <h3 className="mb-8 text-center text-3xl font-bold text-text-base">{t.advancedPricing.addOnsTitle}</h3>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {addOns.map((addOn) => (
              <Card key={addOn.name} className="border-0 bg-white/80 p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <h4 className="mb-2 text-lg font-semibold text-text-base">{addOn.name}</h4>
                <div className="mb-2 text-2xl font-bold text-brand-primary">{addOn.price}</div>
                <p className="text-sm text-text-mute">{addOn.description}</p>
              </Card>
            ))}
          </div>
        </div>

        <div className="text-center">
          <div className="mb-8 inline-flex flex-wrap items-center justify-center gap-8 rounded-2xl border border-border-soft bg-white/80 px-8 py-6 shadow-lg backdrop-blur-sm">
            {t.advancedPricing.guarantees.map((item, index) => (
              <Fragment key={item.label}>
                <div className="text-center">
                  <div className="text-2xl font-bold text-brand-primary">{item.value}</div>
                  <div className="text-sm text-text-mute">{item.label}</div>
                </div>
                {index !== t.advancedPricing.guarantees.length - 1 ? <span className="h-8 w-px bg-border-soft" /> : null}
              </Fragment>
            ))}
          </div>

          <p className="text-sm text-text-mute">{t.advancedPricing.disclaimer}</p>
        </div>
      </div>
    </section>
  );
}
