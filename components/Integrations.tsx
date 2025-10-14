import { Card } from './ui/Card';

export function Integrations({ t }: { t: any }) {
  const integrations = [
    {
      name: 'WhatsApp Business',
      description: t.integrations.w,
      icon: '💬',
      color: 'from-green-500 to-green-600'
    },
    {
      name: 'Google Calendar',
      description: t.integrations.c,
      icon: '📅',
      color: 'from-blue-500 to-blue-600'
    },
    {
      name: 'Website Forms',
      description: t.integrations.f,
      icon: '📝',
      color: 'from-purple-500 to-purple-600'
    },
    {
      name: 'Zapier/Make',
      description: t.integrations.z,
      icon: '⚡',
      color: 'from-orange-500 to-orange-600'
    }
  ];

  return (
    <section id="integrations" className="bg-white border-y border-border-soft">
      <div className="mx-auto max-w-7xl px-4 py-20">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary/10 text-brand-primary text-sm font-medium mb-6">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
            </svg>
            {t.integrations.badge}
          </div>
          <h2 className="text-4xl lg:text-6xl font-bold text-text-base mb-6">
            {t.integrations.title}
          </h2>
          <p className="text-xl text-text-mute max-w-3xl mx-auto leading-relaxed">
            {t.integrations.subtitle}
          </p>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {integrations.map((integration, i) => (
            <Card 
              key={i} 
              hover 
              className="text-center group relative overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {/* Decorative Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${integration.color} opacity-5 group-hover:opacity-10 transition-opacity duration-500`}></div>
              
              <div className="relative z-10 p-8">
                <div className={`w-20 h-20 mx-auto mb-6 rounded-3xl bg-gradient-to-br ${integration.color} text-white flex items-center justify-center text-3xl shadow-2xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                  {integration.icon}
                </div>
                <h3 className="text-xl font-bold text-text-base mb-3">
                  {integration.name}
                </h3>
                <p className="text-text-mute leading-relaxed">
                  {integration.description}
                </p>
              </div>
              
              {/* Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/5 to-brand-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
