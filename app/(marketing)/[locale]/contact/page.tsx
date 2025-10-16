import type { Locale } from '@/lib/i18n';
import { messages } from '@/lib/i18n';

interface ContactPageProps {
  params: { locale: Locale };
}

export default function ContactPage({ params }: ContactPageProps) {
  const t = messages[params.locale].pages.contact;

  return (
    <main className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="mb-4 text-3xl font-bold text-text-base">{t.title}</h1>
      <p className="mb-8 text-text-mute">{t.intro}</p>

      <div className="space-y-4 text-text-base">
        <p>
          <strong>{t.emailLabel}:</strong> hello@dentset.ai
        </p>
        <p>
          <strong>{t.phoneLabel}:</strong> +971 4 555 0199
        </p>
        <p>
          <strong>{t.whatsappLabel}:</strong> +905 3560 27135
        </p>
      </div>

      <section className="mt-8 space-y-3">
        <h2 className="text-2xl font-semibold text-text-base">{t.hoursTitle}</h2>
        <ul className="list-disc space-y-2 pl-6 text-text-mute">
          {t.hoursItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="mt-10 space-y-2 text-text-mute">
        <h2 className="text-2xl font-semibold text-text-base">{t.addressTitle}</h2>
        {t.addressLines.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </section>

      <p className="mt-10 text-sm text-text-light">{t.cta}</p>
    </main>
  );
}
