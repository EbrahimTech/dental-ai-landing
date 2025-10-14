import { Card } from './ui/Card';

interface AdvancedPricingProps {
  t: any;
}

export function AdvancedPricing({ t }: AdvancedPricingProps) {
  const plans = [
    {
      name: t.advancedPricing?.starterName || 'Starter',
      price: '$29',
      period: '/month',
      subtitle: t.advancedPricing?.starterSubtitle || 'Perfect for small practices',
      description: t.advancedPricing?.starterDesc || 'Everything you need to get started with AI-powered appointment booking',
      popular: false,
      features: [
        t.advancedPricing?.unlimitedWhatsApp || 'Unlimited WhatsApp Business',
        t.advancedPricing?.googleCalendar || 'Google Calendar Integration',
        t.advancedPricing?.smartReminders || 'Smart Appointment Reminders',
        t.advancedPricing?.basicAnalytics || 'Basic Analytics Dashboard',
        t.advancedPricing?.languagesSupport || '50+ Languages Support',
        t.advancedPricing?.emailSupport || 'Email Support'
      ],
      cta: t.advancedPricing?.startTrial || 'Start Free Trial',
      color: 'from-gray-500 to-gray-600'
    },
    {
      name: t.advancedPricing?.professionalName || 'Professional',
      price: '$79',
      period: '/month',
      subtitle: t.advancedPricing?.professionalSubtitle || 'Most popular for growing practices',
      description: t.advancedPricing?.professionalDesc || 'Advanced features for established dental practices',
      popular: true,
      features: [
        t.advancedPricing?.everythingInStarter || 'Everything in Starter',
        t.advancedPricing?.advancedAICustomization || 'Advanced AI Customization',
        t.advancedPricing?.multipleCalendarIntegration || 'Multiple Calendar Integration',
        t.advancedPricing?.advancedAnalyticsReports || 'Advanced Analytics & Reports',
        t.advancedPricing?.prioritySupport || 'Priority Support',
        t.advancedPricing?.customBranding || 'Custom Branding',
        t.advancedPricing?.smsIntegration || 'SMS Integration',
        t.advancedPricing?.patientHistoryTracking || 'Patient History Tracking'
      ],
      cta: t.advancedPricing?.choosePlan || 'Start Free Trial',
      color: 'from-brand-primary to-brand-accent'
    },
    {
      name: t.advancedPricing?.enterpriseName || 'Enterprise',
      price: t.advancedPricing?.customPrice || 'Custom',
      period: '',
      subtitle: t.advancedPricing?.enterpriseSubtitle || 'For large dental groups',
      description: t.advancedPricing?.enterpriseDesc || 'Complete solution for multi-location dental practices',
      popular: false,
      features: [
        t.advancedPricing?.everythingInProfessional || 'Everything in Professional',
        t.advancedPricing?.multiLocationManagement || 'Multi-Location Management',
        t.advancedPricing?.customAITraining || 'Custom AI Training',
        t.advancedPricing?.dedicatedAccountManager || 'Dedicated Account Manager',
        t.advancedPricing?.phoneSupport24_7 || '24/7 Phone Support',
        t.advancedPricing?.customIntegrations || 'Custom Integrations',
        t.advancedPricing?.advancedSecurity || 'Advanced Security',
        t.advancedPricing?.whiteLabelSolution || 'White-label Solution'
      ],
      cta: t.advancedPricing?.contactSales || 'Contact Sales',
      color: 'from-purple-500 to-purple-600'
    }
  ];

  const addOns = [
    {
      name: t.advancedPricing?.additionalLanguages || 'Additional Languages',
      price: '$10/month',
      description: t.advancedPricing?.additionalLanguagesDesc || 'Add support for 10 additional languages'
    },
    {
      name: t.advancedPricing?.advancedAnalyticsAddon || 'Advanced Analytics',
      price: '$15/month',
      description: t.advancedPricing?.advancedAnalyticsAddonDesc || 'Enhanced reporting and business intelligence'
    },
    {
      name: t.advancedPricing?.customIntegrationsAddon || 'Custom Integrations',
      price: '$25/month',
      description: t.advancedPricing?.customIntegrationsAddonDesc || 'Connect with your specific practice management system'
    },
    {
      name: t.advancedPricing?.prioritySupportAddon || 'Priority Support',
      price: '$20/month',
      description: t.advancedPricing?.prioritySupportAddonDesc || '24/7 phone support and faster response times'
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-gradient-to-br from-brand-secondary/5 via-white to-surface-soft">
      <div className="mx-auto max-w-7xl px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary/10 text-brand-primary text-sm font-medium mb-6">
            <div className="w-2 h-2 bg-brand-primary rounded-full animate-pulse"></div>
            {t.advancedPricing?.badge || 'Transparent Pricing'}
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-text-base mb-6">
            {t.advancedPricing?.title || 'Flexible Pricing for Every Practice'}
          </h2>
          <p className="text-xl text-text-mute max-w-3xl mx-auto">
            {t.advancedPricing?.subtitle || 'Choose the perfect plan for your dental practice. Start free, scale as you grow. No hidden fees, no surprises.'}
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`p-8 hover:shadow-card-hover transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm relative ${
                plan.popular ? 'ring-2 ring-brand-primary shadow-2xl' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-brand-primary to-brand-accent text-white px-6 py-2 rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                </div>
              )}
              
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-text-base mb-2">
                  {plan.name}
                </h3>
                <p className="text-text-mute mb-4">
                  {plan.subtitle}
                </p>
                <div className="flex items-baseline justify-center mb-4">
                  <span className="text-5xl font-bold text-text-base">
                    {plan.price}
                  </span>
                  <span className="text-text-mute ml-2">
                    {plan.period}
                  </span>
                </div>
                <p className="text-sm text-text-mute">
                  {plan.description}
                </p>
              </div>

              <div className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-sm text-text-secondary">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <div className={`w-full py-3 px-6 bg-gradient-to-r ${plan.color} text-white rounded-xl text-center font-semibold hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 cursor-pointer`}>
                {plan.cta}
              </div>
            </Card>
          ))}
        </div>

        {/* Add-ons Section */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-text-base text-center mb-8">
            {t.advancedPricing?.addOnsTitle || 'Add-ons & Extensions'}
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {addOns.map((addOn, index) => (
              <Card key={index} className="p-6 hover:shadow-card-hover transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm">
                <h4 className="text-lg font-semibold text-text-base mb-2">
                  {addOn.name}
                </h4>
                <div className="text-2xl font-bold text-brand-primary mb-2">
                  {addOn.price}
                </div>
                <p className="text-sm text-text-mute">
                  {addOn.description}
                </p>
              </Card>
            ))}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="text-center">
          <div className="inline-flex items-center gap-8 px-8 py-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-border-soft mb-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-brand-primary mb-1">14</div>
              <div className="text-sm text-text-mute">Days Free Trial</div>
            </div>
            <div className="w-px h-8 bg-border-soft"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-brand-primary mb-1">30</div>
              <div className="text-sm text-text-mute">Days Money Back</div>
            </div>
            <div className="w-px h-8 bg-border-soft"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-brand-primary mb-1">24/7</div>
              <div className="text-sm text-text-mute">Support</div>
            </div>
          </div>

          <div className="text-sm text-text-mute">
            {t.advancedPricing?.disclaimer || 'No setup fees, no hidden costs. Cancel anytime.'}
          </div>
        </div>
      </div>
    </section>
  );
}

