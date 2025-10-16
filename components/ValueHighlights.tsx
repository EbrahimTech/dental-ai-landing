import type { Messages } from '@/lib/i18n';
import { BarChart3, BellRing, Languages, Puzzle, Sparkles, TrendingUp } from 'lucide-react';

import { Card } from './ui/Card';

interface ValueHighlightsProps {
  t: Messages;
}

const ICONS = [Sparkles, TrendingUp, BellRing, Languages, Puzzle, BarChart3] as const;

export function ValueHighlights({ t }: ValueHighlightsProps) {
  const items = [
    {
      title: t.valueHighlights.instant,
      description: t.valueHighlights.instantDesc,
    },
    {
      title: t.valueHighlights.conversion,
      description: t.valueHighlights.conversionDesc,
    },
    {
      title: t.valueHighlights.reminders,
      description: t.valueHighlights.remindersDesc,
    },
    {
      title: t.valueHighlights.multilingual,
      description: t.valueHighlights.multilingualDesc,
    },
    {
      title: t.valueHighlights.integration,
      description: t.valueHighlights.integrationDesc,
    },
    {
      title: t.valueHighlights.analytics,
      description: t.valueHighlights.analyticsDesc,
    },
  ];

  return (
    <section id="features" className="relative overflow-hidden bg-gradient-to-br from-white via-surface-soft to-brand-secondary/5 py-24">
      {/* Background effects */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      <div className="absolute top-1/4 right-0 h-96 w-96 rounded-full bg-gradient-to-l from-brand-primary/10 to-transparent blur-3xl animate-float" />
      <div className="absolute bottom-1/4 left-0 h-80 w-80 rounded-full bg-gradient-to-r from-brand-accent/10 to-transparent blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      
      <div className="relative mx-auto max-w-7xl px-4">
        <div className="mb-16 text-center animate-fade-in-up">
          <div className="mb-6 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-brand-primary/10 to-brand-accent/10 px-6 py-3 text-sm font-semibold text-brand-primary backdrop-blur-sm border border-brand-primary/20 shadow-soft">
            <span className="h-2 w-2 animate-pulse rounded-full bg-brand-primary" />
            <span className="gradient-text-static">{t.valueHighlights.badge}</span>
          </div>
          <h2 className="mb-6 text-4xl font-bold text-text-base lg:text-5xl font-display">
            <span className="gradient-text-static">{t.valueHighlights.title}</span>
          </h2>
          <p className="mx-auto max-w-3xl text-xl text-text-mute leading-relaxed">{t.valueHighlights.subtitle}</p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => {
            const Icon = ICONS[index];
            return (
              <Card
                key={item.title}
                className="group border-0 bg-white/80 p-8 text-center shadow-card transition-all duration-500 hover:-translate-y-3 hover:shadow-card-strong card-hover backdrop-blur-sm animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-brand-primary/10 to-brand-accent/10 text-brand-primary transition-all duration-300 group-hover:scale-110 group-hover:shadow-glow group-hover:rotate-6">
                  <Icon className="h-7 w-7" strokeWidth={1.8} />
                </div>
                <h3 className="mb-4 text-xl font-bold text-text-base transition-colors duration-300 group-hover:text-brand-primary font-display">
                  {item.title}
                </h3>
                <p className="text-text-mute leading-relaxed group-hover:text-text-base transition-colors duration-300">
                  {item.description}
                </p>
                
                {/* Decorative element */}
                <div className="mt-6 h-1 w-0 bg-gradient-to-r from-brand-primary to-brand-accent transition-all duration-500 group-hover:w-full mx-auto rounded-full" />
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
