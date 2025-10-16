import { AdvancedIntegrations } from '@/components/AdvancedIntegrations';
import { AdvancedPricing } from '@/components/AdvancedPricing';
import { AdvancedStats } from '@/components/AdvancedStats';
import { Certifications } from '@/components/Certifications';
import { DemoForm } from '@/components/DemoForm';
import { DentalServices } from '@/components/DentalServices';
import { EnhancedFooter } from '@/components/EnhancedFooter';
import { FAQ } from '@/components/FAQ';
import { Hero } from '@/components/Hero';
import { HowItWorks } from '@/components/HowItWorks';
import { Navigation } from '@/components/Navigation';
import { Testimonial } from '@/components/Testimonial';
import { TrustBadges } from '@/components/TrustBadges';
import { ValueHighlights } from '@/components/ValueHighlights';
import { VideoDemo } from '@/components/VideoDemo';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';
import { ScrollProgress } from '@/components/VisualEffects';
import { messages, type Locale } from '@/lib/i18n';

interface PageProps {
  params: { locale: Locale };
}

export default function Page({ params }: PageProps) {
  const t = messages[params.locale];

  return (
    <>
      <ScrollProgress />
      <Navigation t={t} locale={params.locale} />
      <main>
        <Hero t={t} locale={params.locale} />
        <AdvancedStats t={t} />
        <ValueHighlights t={t} />
        <DentalServices t={t} />
        <HowItWorks t={t} />
        <VideoDemo t={t} />
        <DemoForm t={t} locale={params.locale} />
        <AdvancedIntegrations t={t} />
        <TrustBadges t={t} />
        <Testimonial t={t} />
        <AdvancedPricing t={t} />
        <Certifications t={t} />
        <FAQ t={t} />
        <EnhancedFooter t={t} locale={params.locale} />
      </main>
      <WhatsAppFloat t={t} locale={params.locale} />
    </>
  );
}
