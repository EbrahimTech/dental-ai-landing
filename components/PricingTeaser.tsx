import { Button } from './ui/Button';
import { Card } from './ui/Card';

export function PricingTeaser({ t }: { t: any }) {
  return (
    <section id="pricing" className="relative bg-gradient-to-br from-white to-surface-soft py-24">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      <div className="absolute top-0 left-0 w-96 h-96 bg-brand-primary/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-brand-accent/10 rounded-full blur-3xl"></div>
      
      <div className="relative mx-auto max-w-7xl px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary/10 text-brand-primary text-sm font-medium mb-6">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
            </svg>
            {t.pricing.badge}
          </div>
          <h2 className="text-4xl lg:text-6xl font-bold text-text-base mb-6">
            {t.pricing.mainTitle}
            <span className="block gradient-text">{t.pricing.mainTitleHighlight}</span>
          </h2>
          <p className="text-xl text-text-mute max-w-3xl mx-auto leading-relaxed">
            {t.pricing.subtitle}
          </p>
        </div>
        
        <Card className="p-12 md:p-16 bg-gradient-to-br from-white to-surface-soft border-0 shadow-2xl relative overflow-hidden">
          {/* Badge */}
          <div className="absolute top-8 right-8 bg-gradient-to-r from-brand-primary to-brand-accent text-white px-6 py-3 rounded-full text-sm font-bold shadow-lg">
            {t.pricing.mostPopular}
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-br from-brand-primary/5 to-transparent rounded-full -translate-y-32 -translate-x-32"></div>
          <div className="absolute bottom-0 right-0 w-48 h-48 bg-gradient-to-tr from-brand-accent/5 to-transparent rounded-full translate-y-24 translate-x-24"></div>
          
          <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <h3 className="text-4xl font-bold text-text-base">{t.pricing.planTitle}</h3>
                <div className="bg-gradient-to-r from-brand-primary to-brand-accent text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                  Starter
                </div>
              </div>
              <p className="text-xl text-text-mute mb-8 leading-relaxed">
                {t.pricing.planSubtitle}
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-4">
                  <div className="w-6 h-6 bg-gradient-to-br from-brand-primary to-brand-accent rounded-full flex items-center justify-center shadow-lg">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-lg text-text-base font-medium">{t.pricing.features.whatsapp}</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-6 h-6 bg-gradient-to-br from-brand-primary to-brand-accent rounded-full flex items-center justify-center shadow-lg">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-lg text-text-base font-medium">{t.pricing.features.calendar}</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-6 h-6 bg-gradient-to-br from-brand-primary to-brand-accent rounded-full flex items-center justify-center shadow-lg">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-lg text-text-base font-medium">{t.pricing.features.reminders}</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-6 h-6 bg-gradient-to-br from-brand-primary to-brand-accent rounded-full flex items-center justify-center shadow-lg">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-lg text-text-base font-medium">{t.pricing.features.dashboard}</span>
                </div>
              </div>
            </div>
            
            <div className="text-center lg:text-right">
              <div className="mb-8">
                <div className="text-6xl font-bold gradient-text mb-2">
                  {t.pricing.free}
                </div>
                <div className="text-xl text-text-mute">
                  {t.pricing.freePeriod}
                </div>
                <div className="text-sm text-text-mute mt-2">
                  {t.pricing.thenPrice}
                </div>
              </div>
              
              <div className="space-y-4">
                <Button asChild size="lg" className="w-full text-lg py-4 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300">
                  <a href="#book">
                    <span className="flex items-center gap-2">
                      {t.pricing.cta}
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </span>
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg" className="w-full text-lg py-4 border-2 hover:bg-brand-primary hover:text-white transition-all duration-300">
                  <a href="#demo">
                    <span className="flex items-center gap-2">
                      {t.cta.demo}
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                    </span>
                  </a>
                </Button>
              </div>
              
              <p className="text-sm text-text-mute mt-6">
                {t.pricing.noCommitment}
              </p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
