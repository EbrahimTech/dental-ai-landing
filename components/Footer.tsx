export function Footer({ t }: { t: any }) {
  return (
    <footer id="footer" className="relative bg-gradient-to-br from-surface-soft to-white border-t border-border-soft overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-brand-accent/5 rounded-full blur-3xl"></div>
      
      <div className="relative mx-auto max-w-7xl px-4 py-16">
        <div className="grid lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-brand-primary to-brand-accent rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
                D
              </div>
              <span className="text-2xl font-bold text-text-base">DentSet</span>
            </div>
            <p className="text-lg text-text-mute leading-relaxed max-w-lg mb-6">
              {t.footer.description}
            </p>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gradient-to-br from-brand-primary to-brand-accent rounded-xl flex items-center justify-center text-white shadow-lg">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <div className="font-semibold text-text-base">{t.footer.emailUs}</div>
                <div className="text-text-mute">{t.footer.email}</div>
              </div>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-text-base text-lg mb-6">{t.footer.quickLinks}</h4>
            <div className="space-y-3">
              <a href="#how" className="block text-text-mute hover:text-brand-primary transition-colors text-lg">
                {t.nav.how}
              </a>
              <a href="#integrations" className="block text-text-mute hover:text-brand-primary transition-colors text-lg">
                {t.nav.integrations}
              </a>
              <a href="#pricing" className="block text-text-mute hover:text-brand-primary transition-colors text-lg">
                {t.nav.pricing}
              </a>
              <a href="#faq" className="block text-text-mute hover:text-brand-primary transition-colors text-lg">
                {t.nav.faq}
              </a>
            </div>
          </div>
          
          {/* Legal */}
          <div>
            <h4 className="font-bold text-text-base text-lg mb-6">{t.footer.legal}</h4>
            <div className="space-y-3">
              <a href="/privacy" className="block text-text-mute hover:text-brand-primary transition-colors text-lg">
                {t.footer.privacy}
              </a>
              <a href="/terms" className="block text-text-mute hover:text-brand-primary transition-colors text-lg">
                {t.footer.terms}
              </a>
              <a href="/contact" className="block text-text-mute hover:text-brand-primary transition-colors text-lg">
                {t.footer.contact}
              </a>
            </div>
          </div>
        </div>
        
        {/* Bottom */}
        <div className="pt-8 border-t border-border-soft">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
            <div className="text-text-mute">
              © {new Date().getFullYear()} DentSet — All rights reserved
            </div>
            <div className="flex items-center gap-6 text-text-mute">
              <span className="flex items-center gap-2">
                <span>{t.footer.madeWith}</span>
                <span className="text-red-500">❤️</span>
                <span>{t.footer.inTurkey}</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
