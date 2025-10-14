import { Card } from './ui/Card';

export function Testimonial({ t }: { t: any }) {
  return (
    <section id="success" className="relative bg-gradient-to-br from-surface-soft via-white to-brand-primary/5 py-24">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      <div className="absolute top-20 right-20 w-40 h-40 bg-brand-primary/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-20 w-32 h-32 bg-brand-accent/10 rounded-full blur-3xl"></div>
      
      <div className="relative mx-auto max-w-7xl px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary/10 text-brand-primary text-sm font-medium mb-6">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            {t.testimonial.badge}
          </div>
          <h2 className="text-4xl lg:text-6xl font-bold text-text-base mb-6">
            {t.testimonial.title}
          </h2>
          <p className="text-xl text-text-mute max-w-3xl mx-auto leading-relaxed">
            {t.testimonial.subtitle}
          </p>
        </div>
        
        <Card className="p-12 md:p-16 bg-gradient-to-br from-white to-surface-soft border-0 shadow-2xl relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-brand-primary/5 to-transparent rounded-full -translate-y-32 translate-x-32"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-brand-accent/5 to-transparent rounded-full translate-y-24 -translate-x-24"></div>
          
          <div className="relative z-10">
            {/* Quote Icon */}
            <div className="w-16 h-16 bg-gradient-to-br from-brand-primary to-brand-accent text-white rounded-2xl flex items-center justify-center text-3xl font-bold shadow-xl mb-8">
              "
            </div>
            
            <blockquote className="text-2xl md:text-3xl leading-relaxed text-text-base mb-8 font-medium italic">
              {t.case.quote}
            </blockquote>
            
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-gradient-to-br from-brand-primary to-brand-accent rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
                {t.case.author.charAt(0)}
              </div>
              <div>
                <div className="text-xl font-bold text-text-base">{t.case.author}</div>
                <div className="text-text-mute">{t.testimonial.authorTitle}</div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
