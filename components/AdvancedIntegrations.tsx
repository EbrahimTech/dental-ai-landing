import { Fragment } from 'react';

import type { Messages } from '@/lib/i18n';
import { CalendarDays, CreditCard, MailCheck, ServerCog, Shield, Workflow } from 'lucide-react';

import { Card } from './ui/Card';

interface AdvancedIntegrationsProps {
  t: Messages;
}

const CATEGORY_ICONS = [ServerCog, CalendarDays, MailCheck, CreditCard, Workflow, Shield] as const;

export function AdvancedIntegrations({ t }: AdvancedIntegrationsProps) {
  const categories = [
    {
      title: t.advancedIntegrations.practiceManagement,
      tools: [
        { name: t.advancedIntegrations.dentrix, description: t.advancedIntegrations.dentrixDesc },
        { name: t.advancedIntegrations.eaglesoft, description: t.advancedIntegrations.eaglesoftDesc },
        { name: t.advancedIntegrations.openDental, description: t.advancedIntegrations.openDentalDesc },
        { name: t.advancedIntegrations.curveDental, description: t.advancedIntegrations.curveDentalDesc },
      ],
    },
    {
      title: t.advancedIntegrations.calendarSystems,
      tools: [
        { name: t.advancedIntegrations.googleCalendar, description: t.advancedIntegrations.googleCalendarDesc },
        { name: t.advancedIntegrations.microsoftOutlook, description: t.advancedIntegrations.outlookDesc },
        { name: t.advancedIntegrations.appleCalendar, description: t.advancedIntegrations.appleCalendarDesc },
        { name: t.advancedIntegrations.calendly, description: t.advancedIntegrations.calendlyDesc },
      ],
    },
    {
      title: t.advancedIntegrations.communication,
      tools: [
        { name: t.advancedIntegrations.whatsappBusiness, description: t.advancedIntegrations.whatsappBusinessDesc },
        { name: t.advancedIntegrations.smsGateway, description: t.advancedIntegrations.smsGatewayDesc },
        { name: t.advancedIntegrations.emailMarketing, description: t.advancedIntegrations.emailMarketingDesc },
        { name: t.advancedIntegrations.slack, description: t.advancedIntegrations.slackDesc },
      ],
    },
    {
      title: t.advancedIntegrations.paymentProcessing,
      tools: [
        { name: t.advancedIntegrations.stripe, description: t.advancedIntegrations.stripeDesc },
        { name: t.advancedIntegrations.paypal, description: t.advancedIntegrations.paypalDesc },
        { name: t.advancedIntegrations.square, description: t.advancedIntegrations.squareDesc },
        { name: t.advancedIntegrations.quickbooks, description: t.advancedIntegrations.quickbooksDesc },
      ],
    },
    {
      title: t.advancedIntegrations.analyticsReporting,
      tools: [
        { name: t.advancedIntegrations.googleAnalytics, description: t.advancedIntegrations.googleAnalyticsDesc },
        { name: t.advancedIntegrations.mixpanel, description: t.advancedIntegrations.mixpanelDesc },
        { name: t.advancedIntegrations.tableau, description: t.advancedIntegrations.tableauDesc },
        { name: t.advancedIntegrations.powerBI, description: t.advancedIntegrations.powerBIDesc },
      ],
    },
    {
      title: t.advancedIntegrations.securityCompliance,
      tools: [
        { name: t.advancedIntegrations.hipaaCompliance, description: t.advancedIntegrations.hipaaComplianceDesc },
        { name: t.advancedIntegrations.gdprCompliance, description: t.advancedIntegrations.gdprComplianceDesc },
        { name: t.advancedIntegrations.soc2, description: t.advancedIntegrations.soc2Desc },
        { name: t.advancedIntegrations.iso27001, description: t.advancedIntegrations.iso27001Desc },
      ],
    },
  ];

  const summaryMetrics = t.advancedIntegrations.summary;

  return (
    <section id="integrations" className="bg-gradient-to-br from-surface-soft via-white to-brand-secondary/5 py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-16 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-brand-primary/10 px-4 py-2 text-sm font-medium text-brand-primary">
            <span className="h-2 w-2 animate-pulse rounded-full bg-brand-primary" />
            {t.advancedIntegrations.badge}
          </div>
          <h2 className="mb-6 text-4xl font-bold text-text-base lg:text-5xl">{t.advancedIntegrations.title}</h2>
          <p className="mx-auto max-w-3xl text-xl text-text-mute">{t.advancedIntegrations.subtitle}</p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => {
            const Icon = CATEGORY_ICONS[index];
            return (
              <Card
                key={category.title}
                className="group border-0 bg-white/80 p-8 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="mb-6 text-center">
                  <span className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-primary/10 to-brand-accent/10 text-brand-primary transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-7 w-7" strokeWidth={1.8} />
                  </span>
                  <h3 className="text-2xl font-bold text-text-base transition-colors duration-300 group-hover:text-brand-primary">
                    {category.title}
                  </h3>
                </div>
                <div className="space-y-4">
                  {category.tools.map((tool) => (
                    <div
                      key={tool.name}
                      className="rounded-xl border border-border-soft/60 p-4 transition-colors duration-300 hover:border-brand-primary/40 hover:bg-surface-soft"
                    >
                      <div className="font-semibold text-text-base">{tool.name}</div>
                      <div className="text-sm text-text-mute">{tool.description}</div>
                    </div>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-8 rounded-2xl border border-border-soft bg-white/80 px-8 py-6 shadow-lg backdrop-blur-sm">
            {summaryMetrics.map((metric, idx) => (
              <Fragment key={metric.label}>
                <div className="text-center">
                  <div className="text-3xl font-bold text-brand-primary">{metric.value}</div>
                  <div className="text-sm text-text-mute">{metric.label}</div>
                </div>
                {idx !== summaryMetrics.length - 1 ? <span className="h-12 w-px bg-border-soft" /> : null}
              </Fragment>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <a
            href="#demo"
            className="inline-flex items-center gap-4 rounded-2xl bg-gradient-to-r from-brand-primary to-brand-accent px-8 py-4 text-lg font-semibold text-white shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
          >
            {t.advancedIntegrations.cta}
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0-5 5m5-5H6" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
