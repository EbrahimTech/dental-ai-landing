import { Card } from './ui/Card';

type QAItem = [string, string] | { q: string; a: string };

export function FAQ({ t }: { t: any }) {
  const badge = t?.faq?.badge ?? (t?.footer ? '' : 'FAQ'); // بديل بسيط إن لم يوجد
  const title = t?.faq?.title ?? 'الأسئلة الشائعة';
  const subtitle = t?.faq?.subtitle ?? '';

  const rawItems: unknown = t?.faq?.items;
  const list: QAItem[] = Array.isArray(rawItems) ? (rawItems as QAItem[]) : [];

  return (
    <section id="faq" className="mx-auto max-w-5xl px-4 py-20">
      <div className="text-center mb-20">
        {badge ? (
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary/10 text-brand-primary text-sm font-medium mb-6">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {badge}
          </div>
        ) : null}

        <h2 className="text-4xl lg:text-6xl font-bold text-text-base mb-6">
          {title}
        </h2>

        {subtitle ? (
          <p className="text-xl text-text-mute max-w-3xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        ) : null}
      </div>

      <div className="space-y-6">
        {list.map((item, i) => {
          const q = Array.isArray(item) ? item[0] : (item as any)?.q;
          const a = Array.isArray(item) ? item[1] : (item as any)?.a;
          if (typeof q !== 'string' || typeof a !== 'string') return null;

          return (
            <Card key={i} className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <details className="group">
                <summary className="cursor-pointer p-8 flex items-center justify-between hover:bg-gradient-to-r hover:from-brand-primary/5 hover:to-brand-accent/5 transition-all duration-300">
                  <h3 className="font-bold text-text-base text-xl pr-6">
                    {q}
                  </h3>
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-primary to-brand-accent flex items-center justify-center transition-all duration-300 group-open:rotate-180 group-open:scale-110 shadow-lg">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </summary>
                <div className="px-8 pb-8 pt-0">
                  <div className="border-t border-border-soft pt-6">
                    <p className="text-text-mute leading-relaxed text-lg">
                      {a}
                    </p>
                  </div>
                </div>
              </details>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
