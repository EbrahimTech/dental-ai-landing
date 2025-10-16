import type { Locale, Messages } from '@/lib/i18n';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { FloatingParticles, GradientOrb, RevealOnScroll } from './VisualEffects';

interface HeroProps {
  t: Messages;
  locale: Locale;
}

export function Hero({ t, locale }: HeroProps) {
  const metrics = [
    { value: t.stats.values.s1, label: t.stats.s1 },
    { value: t.stats.values.s2, label: t.stats.s2 },
    { value: t.stats.values.s3, label: t.stats.s3 },
    { value: t.stats.values.s4, label: t.stats.s4 },
  ];

  const contactHref = `/${locale}/contact`;

  return (
    <section id="hero" className="relative min-h-screen overflow-hidden bg-gradient-to-br from-surface-soft via-white to-brand-secondary/5">
      {/* Advanced background effects */}
      <div className="absolute inset-0 bg-dental-pattern opacity-5" />
      
      {/* Gradient orbs */}
      <GradientOrb 
        size={400} 
        color="primary" 
        intensity={0.2} 
        className="top-0 right-0" 
      />
      <GradientOrb 
        size={320} 
        color="accent" 
        intensity={0.15} 
        className="bottom-0 left-0" 
      />
      <GradientOrb 
        size={240} 
        color="green" 
        intensity={0.1} 
        className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" 
      />
      
      {/* Floating particles */}
      <FloatingParticles 
        count={15} 
        color="brand-primary" 
        size={3} 
        speed={4} 
      />
      
      {/* Floating geometric shapes */}
      <div className="absolute top-20 left-10 h-4 w-4 rounded-full bg-brand-primary/30 animate-bounce-gentle" />
      <div className="absolute top-40 right-20 h-6 w-6 rounded-full bg-brand-accent/30 animate-bounce-gentle" style={{ animationDelay: '1s' }} />
      <div className="absolute bottom-40 left-20 h-3 w-3 rounded-full bg-dental-green/40 animate-bounce-gentle" style={{ animationDelay: '2s' }} />

      <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-32 lg:pb-32 lg:pt-40">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div className="space-y-8 animate-fade-in-up">
            {/* Enhanced badge */}
            <div className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-brand-primary/10 to-brand-accent/10 px-6 py-3 text-sm font-semibold text-brand-primary backdrop-blur-sm border border-brand-primary/20 shadow-soft">
              <span className="h-2 w-2 animate-pulse rounded-full bg-brand-primary" />
              <span className="gradient-text-static">{t.hero.badge}</span>
            </div>

            {/* Enhanced title with better typography */}
            <h1 className="text-5xl font-bold leading-tight text-text-base lg:text-7xl font-display">
              <span className="block animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                {t.hero.mainTitle}
              </span>
              <span className="block gradient-text animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                {t.hero.mainTitleHighlight}
              </span>
            </h1>

            {/* Enhanced subtitle */}
            <p className="mt-6 max-w-2xl text-xl leading-relaxed text-text-mute lg:text-2xl animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
              {t.hero.sub}
            </p>

            {/* Enhanced buttons */}
            <div className="flex flex-col gap-4 sm:flex-row animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
              <Button
                asChild
                size="lg"
                className="group relative transform px-8 py-4 text-lg font-semibold shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-glow button-glow overflow-hidden"
              >
                <a href="#demo">
                  <span className="relative flex items-center gap-3">
                    {t.hero.tryNow}
                    <svg className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0-5 5m5-5H6" />
                    </svg>
                  </span>
                </a>
              </Button>

              <Button
                asChild
                variant="outline"
                size="lg"
                className="group border-2 border-brand-primary/30 px-8 py-4 text-lg font-semibold transition-all duration-300 hover:border-brand-primary hover:bg-brand-primary hover:text-white hover:shadow-glow backdrop-blur-sm"
              >
                <a href={contactHref}>
                  <span className="flex items-center gap-3">
                    <svg className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    {t.hero.bookCall}
                  </span>
                </a>
              </Button>
            </div>

            {/* Enhanced metrics */}
            <div className="grid grid-cols-2 gap-6 pt-8 lg:grid-cols-4 animate-fade-in-up" style={{ animationDelay: '1s' }}>
              {metrics.map((metric, index) => (
                <div key={metric.label} className="group text-center p-4 rounded-2xl bg-white/50 backdrop-blur-sm border border-white/20 transition-all duration-300 hover:bg-white/80 hover:shadow-card-strong hover:-translate-y-1">
                  <div className="mb-2 text-3xl font-bold text-brand-primary group-hover:scale-110 transition-transform duration-300">
                    {metric.value}
                  </div>
                  <div className="text-sm font-semibold text-text-mute group-hover:text-text-base transition-colors duration-300">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Enhanced chat demo */}
          <div className="relative animate-fade-in-right" style={{ animationDelay: '0.5s' }}>
            <div className="absolute -inset-6 rounded-4xl bg-gradient-to-r from-brand-primary to-brand-accent opacity-20 blur-3xl animate-glow" />
            <div className="absolute -inset-2 rounded-3xl bg-gradient-to-r from-brand-primary/30 to-brand-accent/30 blur-xl" />
            <Card className="relative border-0 bg-white/90 p-8 shadow-2xl backdrop-blur-xl glass">
              <div className="mb-8 flex items-center gap-4 border-b border-border-soft pb-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-primary to-brand-accent text-xl font-bold text-white shadow-lg animate-bounce-gentle">
                  AI
                </div>
                <div className="flex-1">
                  <div className="text-xl font-bold text-text-base">{t.chat.title}</div>
                  <div className="flex items-center gap-2 text-sm text-green-600">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
                    <span className="font-semibold">{t.chat.online}</span>
                  </div>
                </div>
                <div className="flex gap-1">
                  <span className="h-3 w-3 rounded-full bg-red-500 animate-pulse" />
                  <span className="h-3 w-3 rounded-full bg-yellow-500 animate-pulse" style={{ animationDelay: '0.2s' }} />
                  <span className="h-3 w-3 rounded-full bg-green-500 animate-pulse" style={{ animationDelay: '0.4s' }} />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-start animate-fade-in-left" style={{ animationDelay: '1.5s' }}>
                  <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-gradient-to-br from-surface-soft to-white px-5 py-4 shadow-soft border border-border-soft">
                    <div className="text-sm font-medium text-text-base">{t.chat.hl1}</div>
                    <div className="mt-2 text-xs text-text-mute">10:30</div>
                  </div>
                </div>

                <div className="flex justify-end animate-fade-in-right" style={{ animationDelay: '1.7s' }}>
                  <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-gradient-to-br from-brand-primary to-brand-accent px-5 py-4 text-white shadow-lg">
                    <div className="text-sm font-medium">{t.chat.hl2}</div>
                    <div className="mt-2 text-xs text-white/70">10:31</div>
                  </div>
                </div>

                <div className="flex justify-end animate-fade-in-right" style={{ animationDelay: '1.9s' }}>
                  <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-gradient-to-br from-brand-primary to-brand-accent px-5 py-4 text-white shadow-lg">
                    <div className="text-sm font-medium">{t.chat.hl3}</div>
                    <div className="mt-2 text-xs text-white/70">10:31</div>
                  </div>
                </div>

                <div className="flex justify-start animate-fade-in-left" style={{ animationDelay: '2.1s' }}>
                  <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-gradient-to-br from-surface-soft to-white px-5 py-4 shadow-soft border border-border-soft">
                    <div className="text-sm font-medium text-text-base">{t.chat.hl4}</div>
                    <div className="mt-2 text-xs text-text-mute">10:32</div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2 text-text-mute animate-fade-in-up" style={{ animationDelay: '2.3s' }}>
                <div className="flex gap-1">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-brand-primary" />
                  <span
                    className="h-2 w-2 animate-bounce rounded-full bg-brand-primary"
                    style={{ animationDelay: '0.1s' }}
                  />
                  <span
                    className="h-2 w-2 animate-bounce rounded-full bg-brand-primary"
                    style={{ animationDelay: '0.2s' }}
                  />
                </div>
                <span className="text-xs font-medium">{t.chat.typing}</span>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
