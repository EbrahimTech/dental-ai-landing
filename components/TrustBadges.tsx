import { Card } from './ui/Card';

interface TrustBadgesProps {
  t: any;
}

export function TrustBadges({ t }: TrustBadgesProps) {
  const badges = [
    {
      name: t.trustBadges?.hipaa || 'HIPAA Compliant',
      description: t.trustBadges?.hipaaDesc || 'Patient data protection',
      icon: '🛡️',
      verified: true
    },
    {
      name: t.trustBadges?.gdpr || 'GDPR Compliant',
      description: t.trustBadges?.gdprDesc || 'European data protection',
      icon: '🔒',
      verified: true
    },
    {
      name: t.trustBadges?.soc2 || 'SOC 2 Type II',
      description: t.trustBadges?.soc2Desc || 'Security standards',
      icon: '✅',
      verified: true
    },
    {
      name: t.trustBadges?.iso27001 || 'ISO 27001',
      description: t.trustBadges?.iso27001Desc || 'Information security',
      icon: '🏆',
      verified: true
    },
    {
      name: 'SSL Encrypted',
      description: 'Secure data transmission',
      icon: '🔐',
      verified: true
    },
    {
      name: '99.9% Uptime',
      description: 'Service reliability',
      icon: '⚡',
      verified: true
    }
  ];

  const testimonials = [
    {
      quote: t.trustBadges?.testimonial1 || 'DentSet AI has transformed our practice. The AI understands dental terminology perfectly and our patients love the instant responses.',
      author: t.trustBadges?.author1 || 'Dr. Sarah Johnson',
      clinic: t.trustBadges?.clinic1 || 'Smile Perfect Dental',
      location: t.trustBadges?.location1 || 'New York, USA'
    },
    {
      quote: t.trustBadges?.testimonial2 || 'The integration was seamless. Within 24 hours, we were booking appointments automatically. Our team can focus on patient care.',
      author: t.trustBadges?.author2 || 'Dr. Michael Chen',
      clinic: t.trustBadges?.clinic2 || 'Bright Smile Dental',
      location: t.trustBadges?.location2 || 'Los Angeles, CA'
    },
    {
      quote: t.trustBadges?.testimonial3 || 'Our no-show rate dropped by 40% thanks to the smart reminders. The AI handles everything perfectly.',
      author: t.trustBadges?.author3 || 'Dr. Emma Rodriguez',
      clinic: t.trustBadges?.clinic3 || 'Family Dental Care',
      location: t.trustBadges?.location3 || 'Miami, FL'
    }
  ];

  return (
    <section id="success" className="py-24 bg-gradient-to-br from-surface-soft via-white to-brand-secondary/5">
      <div className="mx-auto max-w-7xl px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary/10 text-brand-primary text-sm font-medium mb-6">
            <div className="w-2 h-2 bg-brand-primary rounded-full animate-pulse"></div>
            {t.trustBadges?.badge || 'Trusted & Secure'}
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-text-base mb-6">
            {t.trustBadges?.title || 'Trusted by Dental Professionals Worldwide'}
          </h2>
          <p className="text-xl text-text-mute max-w-3xl mx-auto">
            {t.trustBadges?.subtitle || 'Our platform meets the highest standards of security, compliance, and reliability in the dental industry'}
          </p>
        </div>

        {/* Trust Badges */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-16">
          {badges.map((badge, index) => (
            <Card 
              key={index} 
              className="p-6 text-center hover:shadow-card-hover transition-all duration-300 group border-0 bg-white/80 backdrop-blur-sm"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {badge.icon}
              </div>
              <h3 className="text-sm font-semibold text-text-base mb-2 group-hover:text-brand-primary transition-colors duration-300">
                {badge.name}
              </h3>
              <p className="text-xs text-text-mute">
                {badge.description}
              </p>
              {badge.verified && (
                <div className="mt-3">
                  <div className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Verified
                  </div>
                </div>
              )}
            </Card>
          ))}
        </div>

        {/* Testimonials */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-text-base text-center mb-12">
            {t.trustBadges?.testimonialsTitle || 'What Our Customers Say'}
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card 
                key={index} 
                className="p-8 hover:shadow-card-hover transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm"
              >
                <div className="text-center">
                  <div className="text-4xl mb-4">⭐</div>
                  <p className="text-text-mute mb-6 italic">
                    "{testimonial.quote}"
                  </p>
                  <div className="border-t border-border-soft pt-4">
                    <div className="font-semibold text-text-base">
                      {testimonial.author}
                    </div>
                    <div className="text-sm text-text-mute">
                      {testimonial.clinic}
                    </div>
                    <div className="text-xs text-text-light">
                      {testimonial.location}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="text-center">
          <div className="inline-flex items-center gap-12 px-8 py-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-border-soft">
            <div className="text-center">
              <div className="text-3xl font-bold text-brand-primary mb-2">10,000+</div>
              <div className="text-sm text-text-mute">Dental Clinics</div>
            </div>
            <div className="w-px h-12 bg-border-soft"></div>
            <div className="text-center">
              <div className="text-3xl font-bold text-brand-primary mb-2">50+</div>
              <div className="text-sm text-text-mute">Countries</div>
            </div>
            <div className="w-px h-12 bg-border-soft"></div>
            <div className="text-center">
              <div className="text-3xl font-bold text-brand-primary mb-2">99.7%</div>
              <div className="text-sm text-text-mute">AI Accuracy</div>
            </div>
            <div className="w-px h-12 bg-border-soft"></div>
            <div className="text-center">
              <div className="text-3xl font-bold text-brand-primary mb-2">24/7</div>
              <div className="text-sm text-text-mute">Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

