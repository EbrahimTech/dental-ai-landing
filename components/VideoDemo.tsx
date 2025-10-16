'use client';

import { useState } from 'react';
import type { Messages } from '@/lib/i18n';
import { Brain, Clock, MessageCircle, Sparkles } from 'lucide-react';

import { Card } from './ui/Card';

interface VideoDemoProps {
  t: Messages;
}

const FEATURE_ICONS = [Brain, Sparkles, Clock, MessageCircle] as const;

export function VideoDemo({ t }: VideoDemoProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  const features = [
    {
      title: t.videoDemo.smartUnderstanding,
      description: t.videoDemo.smartUnderstandingDesc,
    },
    {
      title: t.videoDemo.instantResponse,
      description: t.videoDemo.instantResponseDesc,
    },
    {
      title: t.videoDemo.smartBooking,
      description: t.videoDemo.smartBookingDesc,
    },
    {
      title: t.videoDemo.followUp,
      description: t.videoDemo.followUpDesc,
    },
  ];

  return (
    <section id="demo-video" className="bg-gradient-to-br from-brand-secondary/5 via-white to-surface-soft py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-16 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-brand-primary/10 px-4 py-2 text-sm font-medium text-brand-primary">
            <span className="h-2 w-2 animate-pulse rounded-full bg-brand-primary" />
            {t.videoDemo.badge}
          </div>
          <h2 className="mb-6 text-4xl font-bold text-text-base lg:text-5xl">{t.videoDemo.title}</h2>
          <p className="mx-auto max-w-3xl text-xl text-text-mute">{t.videoDemo.subtitle}</p>
        </div>

        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-brand-primary to-brand-accent opacity-20 blur-2xl" />
            <Card className="relative border-0 bg-white/80 p-8 shadow-2xl backdrop-blur-sm">
              <div className="relative mb-6 aspect-video overflow-hidden rounded-2xl bg-gradient-to-br from-brand-primary/10 to-brand-accent/10">
                {!isPlaying ? (
                  <button
                    type="button"
                    onClick={() => setIsPlaying(true)}
                    className="group absolute inset-0 flex items-center justify-center focus:outline-none"
                    aria-label="Play demo video"
                  >
                    <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white/90 text-brand-primary shadow-2xl transition-transform duration-300 group-hover:scale-110">
                      <svg className="ml-1 h-8 w-8" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                  </button>
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-black">
                    <div className="text-center text-white">
                      <div className="mb-4 text-2xl font-semibold">{t.videoDemo.videoTitle}</div>
                      <div className="text-sm opacity-75">{t.videoDemo.videoDescription}</div>
                    </div>
                  </div>
                )}
                <div className="absolute bottom-4 left-4 right-4 flex items-center gap-4">
                  <div className="h-2 flex-1 rounded-full bg-black/40">
                    <div className="h-2 w-1/3 rounded-full bg-brand-primary" />
                  </div>
                  <div className="flex items-center gap-2 text-white">
                    <button
                      type="button"
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 transition-colors hover:bg-white/30"
                      aria-label="Pause"
                    >
                      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M6 4h4v16H6zM14 4h4v16h-4z" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 transition-colors hover:bg-white/30"
                      aria-label="Rewatch"
                    >
                      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2a10 10 0 00-7.09 17.09l-2 2A1 1 0 004 22h6a1 1 0 001-1v-6a1 1 0 00-1.71-.71l-1.57 1.57A6 6 0 1118 12a1 1 0 102 0 8 8 0 00-8-8z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <h3 className="mb-2 text-xl font-bold text-text-base">{t.videoDemo.videoTitle}</h3>
                <p className="text-text-mute">{t.videoDemo.videoDescription}</p>
              </div>
            </Card>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="mb-4 text-3xl font-bold text-text-base">{t.videoDemo.featuresTitle}</h3>
              <p className="text-lg text-text-mute">{t.videoDemo.featuresDescription}</p>
            </div>

            <div className="space-y-4">
              {features.map((feature, index) => {
                const Icon = FEATURE_ICONS[index];
                return (
                  <div
                    key={feature.title}
                    className="flex items-start gap-4 rounded-xl border border-border-soft/60 p-4 transition-colors duration-300 hover:border-brand-primary/40 hover:bg-surface-soft"
                  >
                    <span className="mt-1 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-primary/10 to-brand-accent/10 text-brand-primary">
                      <Icon className="h-6 w-6" strokeWidth={1.8} />
                    </span>
                    <div>
                      <h4 className="mb-2 text-lg font-semibold text-text-base">{feature.title}</h4>
                      <p className="text-text-mute">{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <a
              href="#demo"
              className="inline-flex items-center gap-4 rounded-2xl bg-gradient-to-r from-brand-primary to-brand-accent px-8 py-4 text-lg font-semibold text-white shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
            >
              {t.videoDemo.cta}
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0-5 5m5-5H6" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
