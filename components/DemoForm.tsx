'use client';

import { useState } from 'react';

import type { Locale, Messages } from '@/lib/i18n';
import { track } from '@/lib/analytics';
import { isE164 } from '@/lib/validators';

import { Button } from './ui/Button';
import { Input } from './ui/Input';

type Notice = { type: 'success' | 'error'; message: string } | null;

interface DemoFormProps {
  t: Messages;
  locale: Locale;
}

export function DemoForm({ t, locale }: DemoFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | undefined>();
  const [notice, setNotice] = useState<Notice>(null);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(undefined);
    setNotice(null);

    const formData = new FormData(event.currentTarget);
    const payload = {
      name: (formData.get('name') || '').toString().trim(),
      phone: (formData.get('phone') || '').toString().trim(),
      clinic: (formData.get('clinic') || '').toString().trim(),
      locale,
      source: 'landing-demo',
    };

    if (!isE164(payload.phone)) {
      setError(t.demo.invalidPhone);
      return;
    }

    try {
      setLoading(true);
      track('demo_form_submit', { locale, valid_phone: true });

      const response = await fetch('/api/leads/demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('Bad status');
      }

      setNotice({ type: 'success', message: t.demo.success });
      event.currentTarget.reset();
    } catch (err) {
      setNotice({ type: 'error', message: t.demo.error });
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="demo" className="bg-gradient-to-br from-brand-secondary/5 via-white to-surface-soft py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-16 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-brand-primary/10 px-4 py-2 text-sm font-medium text-brand-primary">
            <span className="h-2 w-2 animate-pulse rounded-full bg-brand-primary" />
            {t.demo.badge}
          </div>
          <h2 className="text-4xl font-bold text-text-base lg:text-5xl">
            {t.demo.mainTitle}{' '}
            <span className="gradient-text">{t.demo.mainTitleHighlight}</span>
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-xl text-text-mute">{t.demo.description}</p>
        </div>

        {notice && (
          <div
            className={`mb-6 rounded-xl border px-4 py-3 text-sm ${
              notice.type === 'success'
                ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                : 'border-red-300 bg-red-50 text-red-800'
            }`}
          >
            {notice.message}
          </div>
        )}

        <div className="grid items-stretch gap-16 lg:grid-cols-2">
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-brand-primary to-brand-accent opacity-20 blur-2xl" />
            <div className="relative rounded-3xl border-0 bg-white/80 p-8 shadow-2xl backdrop-blur-sm">
              <h3 className="mb-4 text-2xl font-bold text-text-base">{t.demo.formTitle}</h3>
              <p className="mb-8 text-text-mute">{t.demo.formSubtitle}</p>

              <form onSubmit={submit} className="grid gap-6">
                <label className="grid gap-2">
                  <span className="text-sm font-medium text-text-base">{t.demo.name}</span>
                  <Input name="name" placeholder={t.demo.namePh} required />
                </label>

                <label className="grid gap-2">
                  <span className="text-sm font-medium text-text-base">{t.demo.phone}</span>
                  <Input name="phone" placeholder={t.demo.phonePh} required />
                </label>

                <label className="grid gap-2">
                  <span className="text-sm font-medium text-text-base">{t.demo.clinic}</span>
                  <Input name="clinic" placeholder={t.demo.clinicPh} />
                </label>

                <label className="grid gap-2">
                  <span className="text-sm font-medium text-text-base">{t.demo.lang}</span>
                  <select
                    name="lang"
                    defaultValue={locale}
                    className="h-12 rounded-xl border border-border-soft bg-white px-4 transition-colors focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                  >
                    <option value="ar">{t.demo.langAr}</option>
                    <option value="en">{t.demo.langEn}</option>
                  </select>
                </label>

                {error && <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600">{error}</div>}

                <Button
                  disabled={loading}
                  className={`h-12 w-full rounded-xl bg-gradient-to-r from-brand-primary to-brand-accent text-white shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${
                    loading ? 'opacity-70' : ''
                  }`}
                >
                  {loading ? t.demo.sending : t.demo.cta}
                </Button>

                <p className="text-xs leading-relaxed text-text-light">{t.demo.privacy}</p>
              </form>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-brand-accent to-brand-primary opacity-20 blur-2xl" />
            <div className="relative rounded-3xl border-0 bg-white/80 p-8 shadow-2xl backdrop-blur-sm">
              <h3 className="mb-6 text-2xl font-bold text-text-base">{t.demo.preview}</h3>

              <div className="space-y-4">
                <div className="flex justify-start">
                  <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-surface-soft px-5 py-4 shadow-sm">
                    <div className="text-sm font-medium text-text-base">{t.chat.hl1}</div>
                    <div className="mt-2 text-xs text-text-mute">10:30</div>
                  </div>
                </div>
                <div className="flex justify-end">
                  <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-gradient-to-br from-brand-primary to-brand-accent px-5 py-4 text-white shadow-lg">
                    <div className="text-sm font-medium">{t.chat.hl2}</div>
                    <div className="mt-2 text-xs text-white/70">10:31</div>
                  </div>
                </div>
                <div className="flex justify-end">
                  <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-gradient-to-br from-brand-primary to-brand-accent px-5 py-4 text-white shadow-lg">
                    <div className="text-sm font-medium">{t.chat.hl3}</div>
                    <div className="mt-2 text-xs text-white/70">10:31</div>
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-surface-soft px-5 py-4 shadow-sm">
                    <div className="text-sm font-medium text-text-base">{t.chat.hl4}</div>
                    <div className="mt-2 text-xs text-text-mute">10:32</div>
                  </div>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4">
                {Object.values(t.demo.features).map((feature) => (
                  <div key={feature} className="flex items-center gap-2 text-sm text-text-mute">
                    <span className="h-2 w-2 rounded-full bg-brand-primary" />
                    {feature}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
