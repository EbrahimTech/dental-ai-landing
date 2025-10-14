import { Card } from './ui/Card';

interface AdvancedIntegrationsProps {
  t: any;
}

export function AdvancedIntegrations({ t }: AdvancedIntegrationsProps) {
  const integrationCategories = [
    {
      title: t.advancedIntegrations?.practiceManagement || 'Practice Management',
      icon: '🏥',
      color: 'from-blue-500 to-blue-600',
      tools: [
        { name: t.advancedIntegrations?.dentrix || 'Dentrix', logo: '🦷', description: t.advancedIntegrations?.dentrixDesc || 'Leading dental practice management' },
        { name: t.advancedIntegrations?.eaglesoft || 'Eaglesoft', logo: '🦅', description: t.advancedIntegrations?.eaglesoftDesc || 'Comprehensive dental software' },
        { name: t.advancedIntegrations?.openDental || 'Open Dental', logo: '🔓', description: t.advancedIntegrations?.openDentalDesc || 'Open source dental management' },
        { name: t.advancedIntegrations?.curveDental || 'Curve Dental', logo: '📈', description: t.advancedIntegrations?.curveDentalDesc || 'Cloud-based dental software' }
      ]
    },
    {
      title: t.advancedIntegrations?.calendarSystems || 'Calendar Systems',
      icon: '📅',
      color: 'from-green-500 to-green-600',
      tools: [
        { name: t.advancedIntegrations?.googleCalendar || 'Google Calendar', logo: '📊', description: t.advancedIntegrations?.googleCalendarDesc || 'Google Workspace integration' },
        { name: t.advancedIntegrations?.microsoftOutlook || 'Microsoft Outlook', logo: '📧', description: t.advancedIntegrations?.outlookDesc || 'Office 365 calendar sync' },
        { name: t.advancedIntegrations?.appleCalendar || 'Apple Calendar', logo: '🍎', description: t.advancedIntegrations?.appleCalendarDesc || 'iCloud calendar integration' },
        { name: t.advancedIntegrations?.calendly || 'Calendly', logo: '📋', description: t.advancedIntegrations?.calendlyDesc || 'Advanced scheduling platform' }
      ]
    },
    {
      title: t.advancedIntegrations?.communication || 'Communication',
      icon: '💬',
      color: 'from-purple-500 to-purple-600',
      tools: [
        { name: t.advancedIntegrations?.whatsappBusiness || 'WhatsApp Business', logo: '💚', description: t.advancedIntegrations?.whatsappBusinessDesc || 'Primary communication channel' },
        { name: t.advancedIntegrations?.smsGateway || 'SMS Gateway', logo: '📱', description: t.advancedIntegrations?.smsGatewayDesc || 'Text message automation' },
        { name: t.advancedIntegrations?.emailMarketing || 'Email Marketing', logo: '📧', description: t.advancedIntegrations?.emailMarketingDesc || 'Automated email campaigns' },
        { name: t.advancedIntegrations?.slack || 'Slack', logo: '💼', description: t.advancedIntegrations?.slackDesc || 'Team communication' }
      ]
    },
    {
      title: t.advancedIntegrations?.paymentProcessing || 'Payment Processing',
      icon: '💳',
      color: 'from-yellow-500 to-yellow-600',
      tools: [
        { name: t.advancedIntegrations?.stripe || 'Stripe', logo: '💳', description: t.advancedIntegrations?.stripeDesc || 'Online payment processing' },
        { name: t.advancedIntegrations?.paypal || 'PayPal', logo: '🅿️', description: t.advancedIntegrations?.paypalDesc || 'Global payment platform' },
        { name: t.advancedIntegrations?.square || 'Square', logo: '⬜', description: t.advancedIntegrations?.squareDesc || 'Point of sale integration' },
        { name: t.advancedIntegrations?.quickbooks || 'QuickBooks', logo: '📊', description: t.advancedIntegrations?.quickbooksDesc || 'Accounting integration' }
      ]
    },
    {
      title: t.advancedIntegrations?.analyticsReporting || 'Analytics & Reporting',
      icon: '📊',
      color: 'from-red-500 to-red-600',
      tools: [
        { name: t.advancedIntegrations?.googleAnalytics || 'Google Analytics', logo: '📈', description: t.advancedIntegrations?.googleAnalyticsDesc || 'Website traffic analysis' },
        { name: t.advancedIntegrations?.mixpanel || 'Mixpanel', logo: '🔍', description: t.advancedIntegrations?.mixpanelDesc || 'User behavior tracking' },
        { name: t.advancedIntegrations?.tableau || 'Tableau', logo: '📊', description: t.advancedIntegrations?.tableauDesc || 'Data visualization' },
        { name: t.advancedIntegrations?.powerBI || 'Power BI', logo: '⚡', description: t.advancedIntegrations?.powerBIDesc || 'Business intelligence' }
      ]
    },
    {
      title: t.advancedIntegrations?.securityCompliance || 'Security & Compliance',
      icon: '🔒',
      color: 'from-gray-500 to-gray-600',
      tools: [
        { name: t.advancedIntegrations?.hipaaCompliance || 'HIPAA Compliance', logo: '🛡️', description: t.advancedIntegrations?.hipaaComplianceDesc || 'Patient data protection' },
        { name: t.advancedIntegrations?.gdprCompliance || 'GDPR Compliance', logo: '🇪🇺', description: t.advancedIntegrations?.gdprComplianceDesc || 'European data regulations' },
        { name: t.advancedIntegrations?.soc2 || 'SOC 2', logo: '✅', description: t.advancedIntegrations?.soc2Desc || 'Security standards' },
        { name: t.advancedIntegrations?.iso27001 || 'ISO 27001', logo: '🏆', description: t.advancedIntegrations?.iso27001Desc || 'Information security' }
      ]
    }
  ];

  return (
    <section id="integrations" className="py-24 bg-gradient-to-br from-surface-soft via-white to-brand-secondary/5">
      <div className="mx-auto max-w-7xl px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary/10 text-brand-primary text-sm font-medium mb-6">
            <div className="w-2 h-2 bg-brand-primary rounded-full animate-pulse"></div>
            {t.advancedIntegrations?.badge || 'Enterprise Integrations'}
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-text-base mb-6">
            {t.advancedIntegrations?.title || 'Seamless Integration with Your Existing Tools'}
          </h2>
          <p className="text-xl text-text-mute max-w-3xl mx-auto">
            {t.advancedIntegrations?.subtitle || 'Connect with 100+ dental practice management tools. Zero disruption to your existing workflow.'}
          </p>
        </div>

        {/* Integration Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {integrationCategories.map((category, categoryIndex) => (
            <Card 
              key={categoryIndex} 
              className="p-8 hover:shadow-card-hover transition-all duration-300 group border-0 bg-white/80 backdrop-blur-sm"
            >
              <div className="text-center mb-6">
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {category.icon}
                </div>
                <h3 className="text-2xl font-bold text-text-base group-hover:text-brand-primary transition-colors duration-300">
                  {category.title}
                </h3>
              </div>

              <div className="space-y-4">
                {category.tools.map((tool, toolIndex) => (
                  <div key={toolIndex} className="flex items-center gap-3 p-3 rounded-lg hover:bg-surface-soft transition-colors duration-300">
                    <div className="text-2xl">
                      {tool.logo}
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-text-base">
                        {tool.name}
                      </div>
                      <div className="text-sm text-text-mute">
                        {tool.description}
                      </div>
                    </div>
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-8 px-8 py-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-border-soft">
            <div className="text-center">
              <div className="text-3xl font-bold text-brand-primary mb-2">100+</div>
              <div className="text-sm text-text-mute">Integrations</div>
            </div>
            <div className="w-px h-12 bg-border-soft"></div>
            <div className="text-center">
              <div className="text-3xl font-bold text-brand-primary mb-2">Zero</div>
              <div className="text-sm text-text-mute">Setup Time</div>
            </div>
            <div className="w-px h-12 bg-border-soft"></div>
            <div className="text-center">
              <div className="text-3xl font-bold text-brand-primary mb-2">24/7</div>
              <div className="text-sm text-text-mute">Support</div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-4 px-8 py-4 bg-gradient-to-r from-brand-primary to-brand-accent text-white rounded-2xl shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 cursor-pointer">
            <span className="text-lg font-semibold">
              {t.advancedIntegrations?.cta || 'See All Integrations'}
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

