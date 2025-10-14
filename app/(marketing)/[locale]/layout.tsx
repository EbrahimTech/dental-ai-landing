import '../../../styles/globals.css';
import { messages, getDir } from '@/lib/i18n';

export default function RootLayout({ params, children }: { params: { locale: 'ar'|'en' }, children: React.ReactNode }) {
  const locale = params.locale;
  
  return (
    <html lang={locale} dir={getDir(locale)}>
      <head>
        <title>{locale === 'ar' ? 'DentSet AI - مساعد الذكاء الاصطناعي لطب الأسنان' : 'DentSet AI - Advanced Dental AI Assistant'}</title>
        <meta name="description" content={locale === 'ar' ? 'أكثر مساعد ذكي متقدم في العالم لطب الأسنان. حوّل عيادتك مع الذكاء الاصطناعي المتقدم على واتساب.' : 'The world\'s most advanced AI dental assistant. Transform your practice with AI-powered WhatsApp automation.'} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        
        {/* Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link 
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Cairo:wght@300;400;500;600;700;800;900&display=swap" 
          rel="stylesheet" 
        />
      </head>
      <body className={locale === 'ar' ? 'font-arabic' : 'font-english'}>
        {children}
      </body>
    </html>
  );
}
