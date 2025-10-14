import { Card } from './ui/Card';

export function ValueHighlights({ t }: { t: any }) {
  const highlights = [
    {
      icon: '⚡',
      title: t.valueHighlights.instant,
      description: t.valueHighlights.instantDesc || 'Never miss a patient inquiry with instant 24/7 responses'
    },
    {
      icon: '📈',
      title: t.valueHighlights.conversion,
      description: t.valueHighlights.conversionDesc || 'Convert more inquiries into confirmed appointments'
    },
    {
      icon: '🔔',
      title: t.valueHighlights.reminders,
      description: t.valueHighlights.remindersDesc || 'Reduce no-shows with intelligent appointment reminders'
    },
    {
      icon: '🌍',
      title: t.valueHighlights.multilingual,
      description: t.valueHighlights.multilingualDesc || 'Serve patients in their preferred language'
    },
    {
      icon: '🔗',
      title: t.valueHighlights.integration,
      description: t.valueHighlights.integrationDesc || 'Seamlessly connect with your existing practice tools'
    },
    {
      icon: '📊',
      title: t.valueHighlights.analytics,
      description: t.valueHighlights.analyticsDesc || 'Get insights into your practice performance'
    }
  ];

  return (
        <section id="features" className="py-24 bg-gradient-to-br from-white via-surface-soft to-brand-secondary/5">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary/10 text-brand-primary text-sm font-medium mb-6">
            <div className="w-2 h-2 bg-brand-primary rounded-full animate-pulse"></div>
            {t.valueHighlights.badge || 'Why Choose DentSet AI?'}
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-text-base mb-6">
            {t.valueHighlights.title}
          </h2>
          <p className="text-xl text-text-mute max-w-3xl mx-auto">
            {t.valueHighlights.subtitle}
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {highlights.map((highlight, i) => (
            <Card 
              key={i} 
              className="p-8 text-center group hover:shadow-card-hover transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">
                {highlight.icon}
              </div>
              <h3 className="text-xl font-bold text-text-base mb-4 group-hover:text-brand-primary transition-colors duration-300">
                {highlight.title}
              </h3>
              <p className="text-text-mute leading-relaxed">
                {highlight.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
