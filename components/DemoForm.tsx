'use client';
import { useState } from 'react';
import { Input } from './ui/Input';
import { Button } from './ui/Button';
import { track } from '@/lib/analytics';
import { isE164 } from '@/lib/validators';

type Notice = { type: 'success' | 'error'; message: string } | null;

export function DemoForm({ t, locale }: { t: any; locale: 'ar' | 'en' }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | undefined>();
  const [notice, setNotice] = useState<Notice>(null);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(undefined);
    setNotice(null);

    const fd = new FormData(e.currentTarget);
    const payload = {
      name: (fd.get('name') || '').toString().trim(),
      phone: (fd.get('phone') || '').toString().trim(),
      locale,
      source: 'landing-demo',
    };

    if (!isE164(payload.phone)) {
      setError(
        locale === 'ar'
          ? 'الرجاء إدخال رقم واتساب صالح بصيغة دولية (E.164)، مثل: +9055xxxxxxxx.'
          : 'Please enter a valid WhatsApp number in E.164 format, e.g. +9055xxxxxxxx.'
      );
      return;
    }

    try {
      setLoading(true);
      track('demo_form_submit', { locale, valid_phone: true });

      // في وضع الواجهة فقط: نستدعي مسار المحاكاة/التمرير
      const res = await fetch('/api/leads/demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error('Bad status');

      setNotice({ type: 'success', message: t.demo.success });
      (e.currentTarget as HTMLFormElement).reset();
    } catch (err) {
      setNotice({ type: 'error', message: t.demo.error });
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="demo" className="py-24 bg-gradient-to-br from-brand-secondary/5 via-white to-surface-soft">
      <div className="mx-auto max-w-7xl px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary/10 text-brand-primary text-sm font-medium mb-6">
            <div className="w-2 h-2 bg-brand-primary rounded-full animate-pulse"></div>
            {t.demo.badge}
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-text-base mb-6">
            {t.demo.mainTitle} <span className="gradient-text">{t.demo.mainTitleHighlight}</span>
          </h2>
          <p className="text-xl text-text-mute max-w-3xl mx-auto">
            {t.demo.description}
          </p>
        </div>

        {/* شريط تنبيه بسيط بدل Toast خارجي */}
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

        <div className="grid lg:grid-cols-2 gap-16 items-stretch">
          {/* بطاقة النموذج */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-brand-primary to-brand-accent rounded-3xl blur-2xl opacity-20"></div>
            <div className="relative rounded-3xl border-0 bg-white/80 backdrop-blur-sm p-8 shadow-2xl">
              <h3 className="text-2xl font-bold text-text-base mb-4">{t.demo.formTitle}</h3>
              <p className="text-text-mute mb-8">{t.demo.formSubtitle}</p>

              <form onSubmit={submit} className="grid gap-6">
                <label className="grid gap-2">
                  <span className="text-sm font-medium text-text-base">{t.demo.name}</span>
                  <Input name="name" placeholder={t.demo.namePh} />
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
                    className="h-12 px-4 rounded-xl border border-border-soft bg-white focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 transition-colors"
                  >
                    <option value="ar">العربية</option>
                    <option value="en">English</option>
                  </select>
                </label>

                {error && <div className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">{error}</div>}

                <Button
                  disabled={loading}
                  className={`w-full h-12 bg-gradient-to-r from-brand-primary to-brand-accent text-white font-semibold rounded-xl shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 ${loading ? 'opacity-70' : ''}`}
                >
                  {loading ? t.demo.sending : t.demo.cta}
                </Button>

                <p className="text-xs text-text-light leading-relaxed">{t.demo.privacy}</p>
              </form>
            </div>
          </div>

          {/* بطاقة المعاينة */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-brand-accent to-brand-primary rounded-3xl blur-2xl opacity-20"></div>
            <div className="relative rounded-3xl border-0 bg-white/80 backdrop-blur-sm p-8 shadow-2xl">
              <h3 className="text-2xl font-bold text-text-base mb-6">{t.demo.preview}</h3>
              
              {/* Chat Preview */}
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

              {/* Features */}
              <div className="mt-8 grid grid-cols-2 gap-4">
                {Object.values(t.demo.features).map((feature, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm text-text-mute">
                    <div className="w-2 h-2 bg-brand-primary rounded-full"></div>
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
