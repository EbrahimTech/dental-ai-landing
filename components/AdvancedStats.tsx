import type { Messages } from '@/lib/i18n';
import { CalendarCheck, Clock, LineChart, ShieldCheck } from 'lucide-react';

import { Card } from './ui/Card';
import { RevealOnScroll, GradientOrb } from './VisualEffects';

interface AdvancedStatsProps {
  t: Messages;
}

export function AdvancedStats({ t }: AdvancedStatsProps) {
  const headlineStats = [
    {
      value: t.stats.values.s1,
      label: t.advancedStats.responseTime,
      description: t.advancedStats.responseTimeDesc,
      Icon: Clock,
    },
    {
      value: t.stats.values.s2,
      label: t.advancedStats.conversionRate,
      description: t.advancedStats.conversionRateDesc,
      Icon: LineChart,
    },
    {
      value: t.stats.values.s3,
      label: t.advancedStats.noShowRate,
      description: t.advancedStats.noShowRateDesc,
      Icon: CalendarCheck,
    },
    {
      value: t.stats.values.s4,
      label: t.advancedStats.availability,
      description: t.advancedStats.availabilityDesc,
      Icon: ShieldCheck,
    },
  ];

  const detailedStats = [
    {
      title: t.advancedStats.performance,
      stats: [
        {
          label: t.advancedStats.aiAccuracy,
          value: '99.7%',
          description: t.advancedStats.aiAccuracyDesc,
        },
        {
          label: t.advancedStats.uptime,
          value: '99.9%',
          description: t.advancedStats.uptimeDesc,
        },
        {
          label: t.advancedStats.responseTime,
          value: t.stats.values.s1,
          description: t.advancedStats.responseTimeDesc,
        },
      ],
    },
    {
      title: t.advancedStats.businessImpact,
      stats: [
        {
          label: t.advancedStats.bookingIncrease,
          value: '+52%',
          description: t.advancedStats.bookingIncreaseDesc,
        },
        {
          label: t.advancedStats.noShowReduction,
          value: '-40%',
          description: t.advancedStats.noShowReductionDesc,
        },
        {
          label: t.advancedStats.revenueGrowth,
          value: '+35%',
          description: t.advancedStats.revenueGrowthDesc,
        },
      ],
    },
    {
      title: t.advancedStats.globalReach,
      stats: [
        {
          label: t.advancedStats.languages,
          value: '50+',
          description: t.advancedStats.languagesDesc,
        },
        {
          label: t.advancedStats.countries,
          value: '50+',
          description: t.advancedStats.countriesDesc,
        },
        {
          label: t.advancedStats.clinics,
          value: '10,000+',
          description: t.advancedStats.clinicsDesc,
        },
      ],
    },
  ];

  return (
    <section id="insights" className="relative overflow-hidden bg-gradient-to-br from-surface-soft via-white to-brand-secondary/5 py-24">
      {/* Background effects */}
      <div className="absolute inset-0 bg-dental-pattern opacity-5" />
      <GradientOrb 
        size={256} 
        color="primary" 
        intensity={0.05} 
        className="top-0 left-1/4" 
      />
      <GradientOrb 
        size={320} 
        color="accent" 
        intensity={0.05} 
        className="bottom-0 right-1/4" 
      />
      
      <div className="relative mx-auto max-w-7xl px-4">
        <div className="mb-16 text-center animate-fade-in-up">
          <div className="mb-6 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-brand-primary/10 to-brand-accent/10 px-6 py-3 text-sm font-semibold text-brand-primary backdrop-blur-sm border border-brand-primary/20 shadow-soft">
            <span className="h-2 w-2 animate-pulse rounded-full bg-brand-primary" />
            <span className="gradient-text-static">{t.advancedStats.badge}</span>
          </div>
          <h2 className="mb-6 text-4xl font-bold text-text-base lg:text-5xl font-display">
            <span className="gradient-text-static">{t.advancedStats.title}</span>
          </h2>
          <p className="mx-auto max-w-3xl text-xl text-text-mute leading-relaxed">{t.advancedStats.subtitle}</p>
        </div>

        <div className="mb-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {headlineStats.map(({ value, label, description, Icon }, index) => (
            <Card
              key={label}
              className="group border-0 bg-white/80 p-8 text-center shadow-card transition-all duration-500 hover:-translate-y-2 hover:shadow-card-strong card-hover backdrop-blur-sm animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-brand-primary/10 to-brand-accent/10 text-brand-primary transition-all duration-300 group-hover:scale-110 group-hover:shadow-glow">
                <Icon className="h-7 w-7" strokeWidth={1.8} />
              </div>
              <div className="mb-3 text-4xl font-bold text-brand-primary group-hover:scale-105 transition-transform duration-300">
                {value}
              </div>
              <div className="mb-3 text-xl font-bold text-text-base group-hover:text-brand-primary transition-colors duration-300">
                {label}
              </div>
              <p className="text-sm text-text-mute leading-relaxed group-hover:text-text-base transition-colors duration-300">
                {description}
              </p>
            </Card>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {detailedStats.map((group, groupIndex) => (
            <Card
              key={group.title}
              className="group border-0 bg-white/80 p-8 shadow-card transition-all duration-500 hover:-translate-y-2 hover:shadow-card-strong card-hover backdrop-blur-sm animate-fade-in-up"
              style={{ animationDelay: `${(groupIndex + 4) * 0.1}s` }}
            >
              <h3 className="mb-8 text-center text-2xl font-bold text-text-base font-display group-hover:text-brand-primary transition-colors duration-300">
                {group.title}
              </h3>
              <div className="space-y-6">
                {group.stats.map((stat, statIndex) => (
                  <div key={stat.label} className="group/stat flex items-center justify-between gap-4 p-4 rounded-xl bg-gradient-to-r from-surface-soft/50 to-white/50 transition-all duration-300 hover:from-brand-primary/5 hover:to-brand-accent/5">
                    <div className="flex-1">
                      <div className="mb-1 text-sm font-semibold text-text-base group-hover/stat:text-brand-primary transition-colors duration-300">
                        {stat.label}
                      </div>
                      <div className="text-xs text-text-mute group-hover/stat:text-text-base transition-colors duration-300">
                        {stat.description}
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-brand-primary group-hover/stat:scale-110 transition-transform duration-300">
                      {stat.value}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
          <a
            href="#demo"
            className="group inline-flex items-center gap-4 rounded-2xl bg-gradient-to-r from-brand-primary to-brand-accent px-10 py-5 text-lg font-bold text-white shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-glow button-glow overflow-hidden"
          >
            <span className="relative flex items-center gap-3">
            {t.advancedStats.cta}
              <svg className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0-5 5m5-5H6" />
            </svg>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
