'use client';
import { useState } from 'react';
import { Card } from './ui/Card';

interface VideoDemoProps {
  t: any;
}

export function VideoDemo({ t }: VideoDemoProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  const features = [
    {
      icon: '🎯',
      title: t.videoDemo?.smartUnderstanding || 'Smart Understanding',
      description: t.videoDemo?.smartUnderstandingDesc || 'AI instantly recognizes dental terminology and patient needs'
    },
    {
      icon: '⚡',
      title: t.videoDemo?.instantResponse || 'Instant Response',
      description: t.videoDemo?.instantResponseDesc || 'Patients get immediate replies within 10 seconds'
    },
    {
      icon: '📅',
      title: t.videoDemo?.smartBooking || 'Smart Booking',
      description: t.videoDemo?.smartBookingDesc || 'Automatically suggests optimal appointment times'
    },
    {
      icon: '🔄',
      title: t.videoDemo?.followUp || 'Follow-up',
      description: t.videoDemo?.followUpDesc || 'Sends reminders and handles rescheduling'
    }
  ];

  return (
        <section id="how" className="py-24 bg-gradient-to-br from-brand-secondary/5 via-white to-surface-soft">
      <div className="mx-auto max-w-7xl px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary/10 text-brand-primary text-sm font-medium mb-6">
            <div className="w-2 h-2 bg-brand-primary rounded-full animate-pulse"></div>
            {t.videoDemo?.badge || 'See It In Action'}
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-text-base mb-6">
            {t.videoDemo?.title || 'Watch DentSet AI Work Its Magic'}
          </h2>
          <p className="text-xl text-text-mute max-w-3xl mx-auto">
            {t.videoDemo?.subtitle || 'See how our AI transforms patient communication in real-time with this interactive demo'}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Video Section */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-brand-primary to-brand-accent rounded-3xl blur-2xl opacity-20"></div>
            <Card className="relative p-8 shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
              {/* Video Placeholder */}
              <div className="relative bg-gradient-to-br from-brand-primary/10 to-brand-accent/10 rounded-2xl aspect-video mb-6 overflow-hidden">
                {!isPlaying ? (
                  <div 
                    className="absolute inset-0 flex items-center justify-center cursor-pointer group"
                    onClick={() => setIsPlaying(true)}
                  >
                    <div className="w-20 h-20 bg-white/90 rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-300">
                      <svg className="w-8 h-8 text-brand-primary ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                    </div>
                  </div>
                ) : (
                  <div className="absolute inset-0 bg-black flex items-center justify-center">
                    <div className="text-white text-center">
                      <div className="text-2xl mb-4">🎬 Demo Video Playing</div>
                      <div className="text-sm opacity-75">Interactive AI demonstration</div>
                    </div>
                  </div>
                )}
                
                {/* Video Controls */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center gap-4">
                  <div className="flex-1 bg-black/50 rounded-full h-2">
                    <div className="bg-brand-primary h-2 rounded-full w-1/3"></div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/>
                      </svg>
                    </button>
                    <button className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>

              {/* Video Info */}
              <div className="text-center">
                <h3 className="text-xl font-bold text-text-base mb-2">
                  {t.videoDemo?.videoTitle || 'Live AI Demo'}
                </h3>
                <p className="text-text-mute">
                  {t.videoDemo?.videoDescription || 'Watch how DentSet AI handles real patient inquiries'}
                </p>
              </div>
            </Card>
          </div>

          {/* Features Section */}
          <div className="space-y-8">
            <div>
              <h3 className="text-3xl font-bold text-text-base mb-4">
                {t.videoDemo?.featuresTitle || 'Key Features in Action'}
              </h3>
              <p className="text-lg text-text-mute mb-8">
                {t.videoDemo?.featuresDescription || 'See how our AI handles every aspect of patient communication'}
              </p>
            </div>

            <div className="space-y-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-4 p-4 rounded-xl hover:bg-surface-soft transition-colors duration-300">
                  <div className="text-3xl group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-text-base mb-2">
                      {feature.title}
                    </h4>
                    <p className="text-text-mute">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="pt-6">
              <div className="inline-flex items-center gap-4 px-8 py-4 bg-gradient-to-r from-brand-primary to-brand-accent text-white rounded-2xl shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 cursor-pointer">
                <span className="text-lg font-semibold">
                  {t.videoDemo?.cta || 'Try It Yourself'}
                </span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

