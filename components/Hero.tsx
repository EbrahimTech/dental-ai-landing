import { Button } from './ui/Button';
import { Card } from './ui/Card';

export function Hero({ t }: { t: any }) {
  return (
        <section id="hero" className="relative overflow-hidden bg-gradient-to-br from-surface-soft via-white to-brand-secondary/5">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-dental-pattern opacity-5"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-primary/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-accent/10 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-dental-blue/5 rounded-full blur-3xl"></div>
      
      <div className="relative mx-auto max-w-7xl px-4 pt-32 pb-24 lg:pt-40 lg:pb-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary/10 text-brand-primary text-sm font-medium">
              <div className="w-2 h-2 bg-brand-primary rounded-full animate-pulse"></div>
              {t.hero.badge}
            </div>
            
            {/* Main Headline */}
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight text-text-base">
              {t.hero.mainTitle}
              <span className="block bg-gradient-to-r from-brand-primary to-brand-accent bg-clip-text text-transparent">
                {t.hero.mainTitleHighlight}
              </span>
            </h1>
            
            {/* Subtitle */}
            <p className="text-xl lg:text-2xl text-text-mute leading-relaxed max-w-2xl mt-6">
              {t.hero.sub}
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="text-lg px-8 py-4 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300">
                <a href="#demo">
                  <span className="flex items-center gap-2">
                    {t.hero.tryNow}
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-lg px-8 py-4 border-2 hover:bg-brand-primary hover:text-white transition-all duration-300">
                <a href="#book">
                  <span className="flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    {t.hero.bookCall}
                  </span>
                </a>
              </Button>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-brand-primary mb-2">≤10s</div>
                <div className="text-sm text-text-mute font-medium">{t.stats.s1}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-brand-primary mb-2">+52%</div>
                <div className="text-sm text-text-mute font-medium">{t.stats.s2}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-brand-primary mb-2">-40%</div>
                <div className="text-sm text-text-mute font-medium">{t.stats.s3}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-brand-primary mb-2">24/7</div>
                <div className="text-sm text-text-mute font-medium">{t.stats.s4}</div>
              </div>
            </div>
          </div>
          
          {/* Right Content - Chat Demo */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-brand-primary to-brand-accent rounded-3xl blur-2xl opacity-20"></div>
            <Card className="relative p-8 shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
              {/* Chat Header */}
              <div className="flex items-center gap-4 mb-8 pb-6 border-b border-border-soft">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-primary to-brand-accent text-white flex items-center justify-center font-bold text-lg shadow-lg">
                  AI
                </div>
                <div className="flex-1">
                  <div className="font-bold text-text-base text-lg">{t.chat.title}</div>
                  <div className="flex items-center gap-2 text-sm text-green-600">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="font-medium">{t.chat.online}</span>
                  </div>
                </div>
                <div className="flex gap-1">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
              </div>
              
              {/* Chat Messages */}
              <div className="space-y-4">
                <div className="flex justify-start">
                  <div className="bg-surface-soft rounded-2xl rounded-tl-sm px-5 py-4 max-w-[85%] shadow-sm">
                    <div className="text-sm text-text-base font-medium">{t.chat.hl1}</div>
                    <div className="text-xs text-text-mute mt-2">10:30 AM</div>
                  </div>
                </div>
                
                <div className="flex justify-end">
                  <div className="bg-gradient-to-br from-brand-primary to-brand-accent text-white rounded-2xl rounded-tr-sm px-5 py-4 max-w-[85%] shadow-lg">
                    <div className="text-sm font-medium">{t.chat.hl2}</div>
                    <div className="text-xs text-white/70 mt-2">10:31 AM</div>
                  </div>
                </div>
                
                <div className="flex justify-end">
                  <div className="bg-gradient-to-br from-brand-primary to-brand-accent text-white rounded-2xl rounded-tr-sm px-5 py-4 max-w-[85%] shadow-lg">
                    <div className="text-sm font-medium">{t.chat.hl3}</div>
                    <div className="text-xs text-white/70 mt-2">10:31 AM</div>
                  </div>
                </div>
                
                <div className="flex justify-start">
                  <div className="bg-surface-soft rounded-2xl rounded-tl-sm px-5 py-4 max-w-[85%] shadow-sm">
                    <div className="text-sm text-text-base font-medium">{t.chat.hl4}</div>
                    <div className="text-xs text-text-mute mt-2">10:32 AM</div>
                  </div>
                </div>
              </div>
              
              {/* Typing Indicator */}
              <div className="mt-6 flex items-center gap-2 text-text-mute">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-brand-primary rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-brand-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-brand-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
                <span className="text-xs">{t.chat.typing}</span>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
