import { Card } from './ui/Card';

interface CertificationsProps {
  t: any;
}

export function Certifications({ t }: CertificationsProps) {
  const certifications = [
    {
      name: t.certifications?.hipaa || 'HIPAA Compliant',
      description: t.certifications?.hipaaDesc || 'Patient data protection and privacy compliance',
      icon: '🛡️',
      verified: true
    },
    {
      name: t.certifications?.gdpr || 'GDPR Compliant',
      description: t.certifications?.gdprDesc || 'European data protection regulations compliance',
      icon: '🔒',
      verified: true
    },
    {
      name: t.certifications?.soc2 || 'SOC 2 Type II',
      description: t.certifications?.soc2Desc || 'Security, availability, and confidentiality standards',
      icon: '✅',
      verified: true
    },
    {
      name: t.certifications?.iso27001 || 'ISO 27001',
      description: t.certifications?.iso27001Desc || 'Information security management system',
      icon: '🏆',
      verified: true
    },
    {
      name: 'Dental Board Approved',
      description: 'Approved by major dental regulatory bodies',
      icon: '🦷',
      verified: true
    },
    {
      name: '99.9% Uptime SLA',
      description: 'Guaranteed service availability and reliability',
      icon: '⚡',
      verified: true
    }
  ];

  const stats = [
    { number: '10,000+', label: 'Dental Clinics' },
    { number: '50+', label: 'Countries' },
    { number: '99.7%', label: 'AI Accuracy' },
    { number: '24/7', label: 'Support' }
  ];

  return (
        <section id="faq" className="py-24 bg-gradient-to-br from-brand-secondary/5 via-white to-surface-soft">
      <div className="mx-auto max-w-7xl px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary/10 text-brand-primary text-sm font-medium mb-6">
            <div className="w-2 h-2 bg-brand-primary rounded-full animate-pulse"></div>
            {t.certifications?.badge || 'Trusted & Certified'}
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-text-base mb-6">
            {t.certifications?.title || 'Trusted by Dental Professionals Worldwide'}
          </h2>
          <p className="text-xl text-text-mute max-w-3xl mx-auto">
            {t.certifications?.subtitle || 'Our platform meets the highest standards of security, compliance, and reliability in the dental industry'}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-brand-primary mb-2">
                {stat.number}
              </div>
              <div className="text-sm text-text-mute font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Certifications Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <Card 
              key={index} 
              className="p-6 hover:shadow-card-hover transition-all duration-300 group border-0 bg-white/80 backdrop-blur-sm"
            >
              <div className="flex items-start gap-4">
                <div className="text-4xl group-hover:scale-110 transition-transform duration-300">
                  {cert.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-lg font-bold text-text-base group-hover:text-brand-primary transition-colors duration-300">
                      {cert.name}
                    </h3>
                    {cert.verified && (
                      <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                  </div>
                  <p className="text-sm text-text-mute leading-relaxed">
                    {cert.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-8 px-8 py-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-border-soft">
            <div className="text-sm text-text-mute">
              {t.certifications?.trustText || 'Trusted by leading dental practices in'}
            </div>
            <div className="flex items-center gap-4">
              <div className="text-2xl font-bold text-brand-primary">50+</div>
              <div className="text-sm text-text-mute">Countries</div>
            </div>
            <div className="w-px h-8 bg-border-soft"></div>
            <div className="flex items-center gap-4">
              <div className="text-2xl font-bold text-brand-primary">10,000+</div>
              <div className="text-sm text-text-mute">Clinics</div>
            </div>
            <div className="w-px h-8 bg-border-soft"></div>
            <div className="flex items-center gap-4">
              <div className="text-2xl font-bold text-brand-primary">99.9%</div>
              <div className="text-sm text-text-mute">Uptime</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

