import type { Locale } from '@/lib/i18n';
import { messages } from '@/lib/i18n';

interface PrivacyPageProps {
  params: { locale: Locale };
}

export default function PrivacyPage({ params }: PrivacyPageProps) {
  const t = messages[params.locale].pages.privacy;

  return (
    <main className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="mb-6 text-3xl font-bold text-text-base">{t.title}</h1>
      <p className="mb-8 text-text-mute">{t.intro}</p>

      <div className="space-y-6 text-text-base">
        {t.sections.map((section) => (
          <section key={section.title} className="space-y-2">
            <h2 className="text-2xl font-semibold text-text-base">{section.title}</h2>
            <p className="leading-relaxed text-text-mute">{section.body}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
