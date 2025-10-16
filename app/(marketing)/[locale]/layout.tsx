import '../../../styles/globals.css';

import type { Locale } from '@/lib/i18n';
import { getDir, messages } from '@/lib/i18n';

interface RootLayoutProps {
  params: { locale: Locale };
  children: React.ReactNode;
}

export default function RootLayout({ params, children }: RootLayoutProps) {
  const locale = params.locale;
  const t = messages[locale];
  const dir = getDir(locale);

  return (
    <html lang={locale} dir={dir}>
      <head>
        <title>{t.meta.title}</title>
        <meta name="description" content={t.meta.description} />
        <meta name="keywords" content={t.meta.keywords.join(', ')} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Cairo:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={locale === 'ar' ? 'font-arabic' : 'font-english'}>{children}</body>
    </html>
  );
}
