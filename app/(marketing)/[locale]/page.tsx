import { messages } from '@/lib/i18n';
import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/Hero';
import { ValueHighlights } from '@/components/ValueHighlights';
import { HowItWorks } from '@/components/HowItWorks';
import { DemoForm } from '@/components/DemoForm';
import { Integrations } from '@/components/Integrations';
import { Testimonial } from '@/components/Testimonial';
import { PricingTeaser } from '@/components/PricingTeaser';
import { FAQ } from '@/components/FAQ';
import { Footer } from '@/components/Footer';
import { EnhancedFooter } from '@/components/EnhancedFooter';
import { DentalServices } from '@/components/DentalServices';
import { Certifications } from '@/components/Certifications';
import { AdvancedStats } from '@/components/AdvancedStats';
import { VideoDemo } from '@/components/VideoDemo';
import { AdvancedIntegrations } from '@/components/AdvancedIntegrations';
import { AdvancedPricing } from '@/components/AdvancedPricing';
import { TrustBadges } from '@/components/TrustBadges';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';

export default function Page({ params }: { params: { locale: 'ar'|'en' } }) {
  const t = messages[params.locale];
  return (
    <>
      <Navigation t={t} locale={params.locale} />
      <main>
        <Hero t={t} />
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
        <EnhancedFooter t={t} />
      </main>
      <WhatsAppFloat t={t} locale={params.locale} />
    </>
  );
}
