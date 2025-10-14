import { Card } from './ui/Card';

interface DentalServicesProps {
  t: any;
}

export function DentalServices({ t }: DentalServicesProps) {
  const services = [
    {
      icon: '🦷',
      title: t.dentalServices?.general || 'General Dentistry',
      description: t.dentalServices?.generalDesc || 'Comprehensive dental care including cleanings, fillings, and preventive treatments',
      features: [
        t.dentalServices?.cleaning || 'Teeth Cleaning',
        t.dentalServices?.fillings || 'Fillings',
        t.dentalServices?.rootCanals || 'Root Canals',
        t.dentalServices?.extractions || 'Extractions'
      ]
    },
    {
      icon: '✨',
      title: t.dentalServices?.cosmetic || 'Cosmetic Dentistry',
      description: t.dentalServices?.cosmeticDesc || 'Transform your smile with our advanced cosmetic dental procedures',
      features: [
        t.dentalServices?.whitening || 'Teeth Whitening',
        t.dentalServices?.veneers || 'Veneers',
        t.dentalServices?.crowns || 'Crowns',
        t.dentalServices?.bridges || 'Bridges'
      ]
    },
    {
      icon: '🦴',
      title: t.dentalServices?.orthodontics || 'Orthodontics',
      description: t.dentalServices?.orthodonticsDesc || 'Straighten your teeth with our modern orthodontic treatments',
      features: [
        t.dentalServices?.braces || 'Braces',
        t.dentalServices?.invisalign || 'Invisalign',
        t.dentalServices?.retainers || 'Retainers',
        t.dentalServices?.spaceMaintainers || 'Space Maintainers'
      ]
    },
    {
      icon: '👶',
      title: t.dentalServices?.pediatric || 'Pediatric Dentistry',
      description: t.dentalServices?.pediatricDesc || 'Specialized dental care for children in a comfortable environment',
      features: [
        t.dentalServices?.childCheckups || 'Child Exams',
        t.dentalServices?.sealants || 'Sealants',
        t.dentalServices?.fluoride || 'Fluoride Treatment',
        t.dentalServices?.earlyOrtho || 'Early Orthodontics'
      ]
    },
    {
      icon: '🦷',
      title: t.dentalServices?.surgery || 'Oral Surgery',
      description: t.dentalServices?.surgeryDesc || 'Advanced surgical procedures for complex dental issues',
      features: [
        t.dentalServices?.wisdomTeeth || 'Wisdom Teeth',
        t.dentalServices?.implants || 'Implants',
        t.dentalServices?.gumSurgery || 'Gum Surgery',
        t.dentalServices?.boneGrafts || 'Bone Grafts'
      ]
    },
    {
      icon: '🦷',
      title: t.dentalServices?.emergency || 'Emergency Care',
      description: t.dentalServices?.emergencyDesc || '24/7 emergency dental services for urgent dental problems',
      features: [
        t.dentalServices?.toothPain || 'Tooth Pain',
        t.dentalServices?.brokenTeeth || 'Broken Teeth',
        t.dentalServices?.lostFillings || 'Lost Fillings',
        t.dentalServices?.dentalTrauma || 'Dental Trauma'
      ]
    }
  ];

  return (
    <section id="features" className="py-24 bg-gradient-to-br from-surface-soft via-white to-brand-secondary/5">
      <div className="mx-auto max-w-7xl px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary/10 text-brand-primary text-sm font-medium mb-6">
            <div className="w-2 h-2 bg-brand-primary rounded-full animate-pulse"></div>
            {t.dentalServices?.badge || 'Comprehensive Dental Care'}
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-text-base mb-6">
            {t.dentalServices?.title || 'Complete Dental Services'}
          </h2>
          <p className="text-xl text-text-mute max-w-3xl mx-auto">
            {t.dentalServices?.subtitle || 'From routine cleanings to complex procedures, we provide comprehensive dental care for the whole family'}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="p-8 hover:shadow-card-hover transition-all duration-300 group border-0 bg-white/80 backdrop-blur-sm"
            >
              <div className="text-center">
                <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-text-base mb-4 group-hover:text-brand-primary transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-text-mute mb-6 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-2 text-sm text-text-secondary">
                      <div className="w-1.5 h-1.5 bg-brand-primary rounded-full"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-4 px-8 py-4 bg-gradient-to-r from-brand-primary to-brand-accent text-white rounded-2xl shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 cursor-pointer">
            <span className="text-lg font-semibold">
              {t.dentalServices?.cta || 'Book Your Appointment Today'}
            </span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

