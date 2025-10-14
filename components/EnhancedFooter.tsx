import { Card } from './ui/Card';

interface EnhancedFooterProps {
  t: any;
}

export function EnhancedFooter({ t }: EnhancedFooterProps) {
  const footerSections = [
    {
      title: t.footer.product,
      links: [
        { label: t.footer.links.features, href: '#features' },
        { label: t.footer.links.pricing, href: '#pricing' },
        { label: t.footer.links.integrations, href: '#integrations' },
        { label: t.footer.links.success, href: '#success' }
      ]
    },
    {
      title: t.footer.company,
      links: [
        { label: t.footer.links.about, href: '#about' },
        { label: t.footer.links.careers, href: '#careers' },
        { label: t.footer.links.blog, href: '#blog' },
        { label: t.footer.links.help, href: '#help' }
      ]
    },
    {
      title: t.footer.legal,
      links: [
        { label: t.footer.links.privacy, href: '/privacy' },
        { label: t.footer.links.terms, href: '/terms' },
        { label: t.footer.links.security, href: '#security' },
        { label: t.footer.links.compliance, href: '#compliance' }
      ]
    }
  ];

  const socialLinks = [
    { name: 'Twitter', icon: '🐦', href: '#' },
    { name: 'LinkedIn', icon: '💼', href: '#' },
    { name: 'Facebook', icon: '📘', href: '#' },
    { name: 'YouTube', icon: '📺', href: '#' }
  ];

  return (
        <footer id="footer" className="bg-gradient-to-br from-text-base via-text-secondary to-text-base text-white">
      <div className="mx-auto max-w-7xl px-4 py-16">
        {/* Main Footer Content */}
        <div className="grid lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-brand-primary to-brand-accent rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
                D
              </div>
              <div className="text-2xl font-bold">
                DentSet <span className="text-brand-primary">AI</span>
              </div>
            </div>
            <p className="text-white/80 leading-relaxed mb-6">
              {t.footer.description}
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-white/70">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="text-sm">{t.footer.email}</span>
              </div>
              <div className="flex items-center gap-2 text-white/70">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span className="text-sm">{t.footer.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-white/70">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-sm">{t.footer.address}</span>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          {footerSections.map((section, index) => (
            <div key={index}>
              <h3 className="text-lg font-semibold mb-6">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href={link.href}
                      className="text-white/70 hover:text-white transition-colors duration-300 text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter Section */}
        <Card className="p-8 mb-12 bg-white/10 backdrop-blur-sm border-0">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">Stay Updated with DentSet AI</h3>
            <p className="text-white/80 mb-6 max-w-2xl mx-auto">
              Get the latest updates on AI dental technology, new features, and industry insights delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-xl border-0 bg-white/20 text-white placeholder-white/70 focus:bg-white/30 focus:ring-2 focus:ring-brand-primary transition-all duration-300"
              />
              <button className="px-6 py-3 bg-gradient-to-r from-brand-primary to-brand-accent text-white font-semibold rounded-xl hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300">
                Subscribe
              </button>
            </div>
          </div>
        </Card>

        {/* Social Links & Bottom */}
        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <span className="text-white/70 text-sm">{t.footer.social}</span>
              <div className="flex items-center gap-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors duration-300"
                  >
                    <span className="text-lg">{social.icon}</span>
                  </a>
                ))}
              </div>
            </div>
            <div className="text-center lg:text-right">
              <p className="text-white/70 text-sm mb-2">{t.footer.madeWith}</p>
              <p className="text-white/50 text-xs">{t.footer.copyright}</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

