import { Card } from './ui/Card';

export function HowItWorks({ t }: { t: any }) {
  const steps = [
    { 
      number: '01',
      title: t.how.s1t, 
      description: t.how.s1d,
      icon: '🤖',
      color: 'from-blue-500 to-blue-600',
      bgColor: 'from-blue-50 to-blue-100'
    },
    { 
      number: '02',
      title: t.how.s2t, 
      description: t.how.s2d,
      icon: '📅',
      color: 'from-brand-primary to-brand-accent',
      bgColor: 'from-brand-primary/5 to-brand-accent/5'
    },
    { 
      number: '03',
      title: t.how.s3t, 
      description: t.how.s3d,
      icon: '✅',
      color: 'from-green-500 to-green-600',
      bgColor: 'from-green-50 to-green-100'
    },
    { 
      number: '04',
      title: t.how.s4t, 
      description: t.how.s4d,
      icon: '🔄',
      color: 'from-purple-500 to-purple-600',
      bgColor: 'from-purple-50 to-purple-100'
    }
  ];
  
  return (
    <section id="how" className="relative bg-gradient-to-b from-white to-surface-soft py-24">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      <div className="absolute top-20 left-10 w-32 h-32 bg-brand-primary/10 rounded-full blur-2xl"></div>
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-brand-accent/10 rounded-full blur-2xl"></div>
      
      <div className="relative mx-auto max-w-7xl px-4">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary/10 text-brand-primary text-sm font-medium mb-6">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            {t.how.badge}
          </div>
          <h2 className="text-4xl lg:text-6xl font-bold text-text-base mb-6">
            {t.how.title}
          </h2>
          <p className="text-xl text-text-mute max-w-3xl mx-auto leading-relaxed">
            {t.how.subtitle}
          </p>
        </div>
        
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-brand-primary/30 to-transparent transform -translate-y-1/2 z-0"></div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, i) => (
              <div key={i} className="relative group">
                {/* Connection Dots */}
                <div className="hidden lg:block absolute -top-4 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-white border-4 border-brand-primary rounded-full z-20"></div>
                <div className="hidden lg:block absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-white border-4 border-brand-primary rounded-full z-20"></div>
                
                <Card 
                  hover 
                  className={`text-center group relative overflow-hidden bg-gradient-to-br ${step.bgColor} border-0 shadow-xl hover:shadow-2xl transition-all duration-500`}
                  style={{ animationDelay: `${i * 0.2}s` }}
                >
                  {/* Step Number Circle */}
                  <div className={`w-20 h-20 mx-auto mb-8 rounded-full bg-gradient-to-br ${step.color} text-white flex items-center justify-center text-2xl font-bold shadow-2xl group-hover:scale-110 transition-all duration-500 relative z-10`}>
                    {step.number}
                  </div>
                  
                  {/* Icon */}
                  <div className="text-5xl mb-6 group-hover:animate-bounce-gentle relative z-10">
                    {step.icon}
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-2xl font-bold text-text-base mb-4 relative z-10">
                    {step.title}
                  </h3>
                  <p className="text-text-mute leading-relaxed text-lg relative z-10">
                    {step.description}
                  </p>
                  
                  {/* Decorative Elements */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/20 to-transparent rounded-full -translate-y-16 translate-x-16"></div>
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-white/10 to-transparent rounded-full translate-y-12 -translate-x-12"></div>
                </Card>
              </div>
            ))}
          </div>
        </div>
        
        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-lg text-text-mute mb-6">{t.how.ready}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#demo" 
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-brand-primary to-brand-accent text-white font-semibold rounded-2xl shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300"
            >
              {t.cta.demo}
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
