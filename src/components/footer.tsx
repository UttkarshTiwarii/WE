import { Instagram, MessageCircle } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/919510746876', '_blank', 'noopener,noreferrer');
  };

  const handleInstagramClick = () => {
    window.open('https://instagram.com/we.womenethnics', '_blank', 'noopener,noreferrer');
  };

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-card border-t border-border" data-testid="footer-main">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="mb-4">
              <span className="text-2xl font-serif italic text-primary">We</span>
              <span className="ml-2 text-lg font-normal tracking-wide text-foreground">
                WOMEN ETHNIC
              </span>
            </div>
            <p className="text-sm text-muted-foreground mb-4 max-w-md leading-relaxed">
              Premium wholesale ethnic wear manufacturing from Ahmedabad, Gujarat. Serving retailers, distributors, and resellers across India and internationally.
            </p>
            <div className="flex gap-4">
              <button
                onClick={handleWhatsAppClick}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                data-testid="button-footer-whatsapp"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-5 w-5" />
              </button>
              <button
                onClick={handleInstagramClick}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                data-testid="button-footer-instagram"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => handleNavClick('#hero')}
                  className="text-muted-foreground hover:text-primary transition-colors"
                  data-testid="link-footer-home"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('#collections')}
                  className="text-muted-foreground hover:text-primary transition-colors"
                  data-testid="link-footer-collections"
                >
                  Collections
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('#exhibition')}
                  className="text-muted-foreground hover:text-primary transition-colors"
                  data-testid="link-footer-exhibition"
                >
                  Exhibition
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('#about')}
                  className="text-muted-foreground hover:text-primary transition-colors"
                  data-testid="link-footer-about"
                >
                  About
                </button>
              </li>
              <li>
                <a
                  href="/disclaimer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  data-testid="link-footer-disclaimer"
                >
                  Disclaimer
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-foreground mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Ahmedabad, Gujarat</li>
              <li>India</li>
              <li className="pt-2">
                <a
                  href="https://wa.me/919510746876"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                  data-testid="link-footer-phone"
                >
                  +91 95107 46876
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/we.womenethnics"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                  data-testid="link-footer-instagram-handle"
                >
                  @we.womenethnics
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-border text-center space-y-2">
          <p className="text-sm text-muted-foreground">
            {currentYear} Women Ethnic by HARDEV nx. Wholesale B2B Only.
          </p>
          <p className="text-xs text-muted-foreground/60">
            Website Developed by{' '}
            <a
              href="mailto:info.usherstack@gmail.com"
              className="hover:text-primary transition-colors"
              data-testid="link-footer-usherstack"
            >
              UsherStack
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
