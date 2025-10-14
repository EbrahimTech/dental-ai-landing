import { Card } from './ui/Card';

interface AdvancedStatsProps {
  t: any;
}

export function AdvancedStats({ t }: AdvancedStatsProps) {
  const mainStats = [
    {
      number: '≤10s',
      label: t.advancedStats?.responseTime || 'Response Time',
      description: t.advancedStats?.responseTimeDesc || 'Average time to first response',
      icon: '⚡',
      color: 'text-green-500'
    },
    {
      number: '+52%',
      label: t.advancedStats?.conversionRate || 'Conversion Rate',
      description: t.advancedStats?.conversionRateDesc || 'Increase in appointment bookings',
      icon: '📈',
      color: 'text-blue-500'
    },
    {
      number: '-40%',
      label: t.advancedStats?.noShowRate || 'No-Show Rate',
      description: t.advancedStats?.noShowRateDesc || 'Reduction in missed appointments',
      icon: '📉',
      color: 'text-red-500'
    },
    {
      number: '24/7',
      label: t.advancedStats?.availability || 'Availability',
      description: t.advancedStats?.availabilityDesc || 'Round-the-clock patient support',
      icon: '🕐',
      color: 'text-purple-500'
    }
  ];

  const detailedStats = [
    {
      category: t.advancedStats?.performance || 'Performance',
      stats: [
        { label: t.advancedStats?.aiAccuracy || 'AI Accuracy', value: '99.7%', description: t.advancedStats?.aiAccuracyDesc || 'Understanding dental terminology' },
        { label: t.advancedStats?.uptime || 'Uptime', value: '99.9%', description: t.advancedStats?.uptimeDesc || 'Service availability' },
        { label: t.advancedStats?.responseTime || 'Response Time', value: '≤10s', description: t.advancedStats?.responseTimeDesc || 'Average first response' }
      ]
    },
    {
      category: t.advancedStats?.businessImpact || 'Business Impact',
      stats: [
        { label: t.advancedStats?.bookingIncrease || 'Booking Increase', value: '+52%', description: t.advancedStats?.bookingIncreaseDesc || 'More appointments booked' },
        { label: t.advancedStats?.noShowReduction || 'No-Show Reduction', value: '-40%', description: t.advancedStats?.noShowReductionDesc || 'Fewer missed appointments' },
        { label: t.advancedStats?.revenueGrowth || 'Revenue Growth', value: '+35%', description: t.advancedStats?.revenueGrowthDesc || 'Average practice revenue' }
      ]
    },
    {
      category: t.advancedStats?.globalReach || 'Global Reach',
      stats: [
        { label: t.advancedStats?.languages || 'Languages', value: '50+', description: t.advancedStats?.languagesDesc || 'Supported languages' },
        { label: t.advancedStats?.countries || 'Countries', value: '50+', description: t.advancedStats?.countriesDesc || 'Active countries' },
        { label: t.advancedStats?.clinics || 'Clinics', value: '10,000+', description: t.advancedStats?.clinicsDesc || 'Dental practices' }
      ]
    }
  ];

  return (
    <section id="hero" className="py-24 bg-gradient-to-br from-surface-soft via-white to-brand-secondary/5">
      <div className="mx-auto max-w-7xl px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary/10 text-brand-primary text-sm font-medium mb-6">
            <div className="w-2 h-2 bg-brand-primary rounded-full animate-pulse"></div>
            {t.advancedStats?.badge || 'Proven Results'}
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-text-base mb-6">
            {t.advancedStats?.title || 'Numbers That Speak for Themselves'}
          </h2>
          <p className="text-xl text-text-mute max-w-3xl mx-auto">
            {t.advancedStats?.subtitle || 'Real data from thousands of dental practices worldwide showing the impact of DentSet AI'}
          </p>
        </div>

        {/* Main Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {mainStats.map((stat, index) => (
            <Card 
              key={index} 
              className="p-6 text-center hover:shadow-card-hover transition-all duration-300 group border-0 bg-white/80 backdrop-blur-sm"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {stat.icon}
              </div>
              <div className={`text-4xl font-bold mb-2 ${stat.color}`}>
                {stat.number}
              </div>
              <div className="text-lg font-semibold text-text-base mb-2">
                {stat.label}
              </div>
              <div className="text-sm text-text-mute">
                {stat.description}
              </div>
            </Card>
          ))}
        </div>

        {/* Detailed Stats */}
        <div className="grid lg:grid-cols-3 gap-8">
          {detailedStats.map((category, categoryIndex) => (
            <Card 
              key={categoryIndex} 
              className="p-8 hover:shadow-card-hover transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm"
            >
              <h3 className="text-2xl font-bold text-text-base mb-6 text-center">
                {category.category}
              </h3>
              <div className="space-y-6">
                {category.stats.map((stat, statIndex) => (
                  <div key={statIndex} className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="text-sm text-text-mute mb-1">
                        {stat.label}
                      </div>
                      <div className="text-xs text-text-light">
                        {stat.description}
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-brand-primary">
                      {stat.value}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-4 px-8 py-4 bg-gradient-to-r from-brand-primary to-brand-accent text-white rounded-2xl shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 cursor-pointer">
            <span className="text-lg font-semibold">
              {t.advancedStats?.cta || 'See These Results in Your Practice'}
            </span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

