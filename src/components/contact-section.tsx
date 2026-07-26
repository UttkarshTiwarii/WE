import { MessageCircle, Instagram, MapPin, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function ContactSection() {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/919510746876', '_blank', 'noopener,noreferrer');
  };

  const handleInstagramClick = () => {
    window.open('https://instagram.com/we.womenethnics', '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contact"
      className="py-20 lg:py-32 bg-primary/5"
      data-testid="section-contact"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            Let's Talk Wholesale
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            Ready to place a bulk order or discuss partnership opportunities? Reach out via WhatsApp or connect with us on Instagram.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
          {/* WhatsApp Card */}
          <div className="bg-card rounded-2xl p-8 shadow-xl border border-border hover:border-primary/30 transition-all hover:-translate-y-1">
            <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary">
              <MessageCircle className="h-8 w-8" />
            </div>
            
            <h3 className="text-2xl font-bold text-foreground mb-3">
              WhatsApp Business
            </h3>
            
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Fastest way to discuss bulk orders, pricing, and customization options. Our team responds during business hours.
            </p>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-foreground">
                <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                <span className="font-mono text-lg">+91 95107 46876</span>
              </div>
            </div>

            <Button
              onClick={handleWhatsAppClick}
              size="lg"
              className="w-full text-base py-6 h-auto"
              data-testid="button-contact-whatsapp"
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              Message on WhatsApp
            </Button>
          </div>

          {/* Instagram Card */}
          <div className="bg-card rounded-2xl p-8 shadow-xl border border-border hover:border-primary/30 transition-all hover:-translate-y-1">
            <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary">
              <Instagram className="h-8 w-8" />
            </div>
            
            <h3 className="text-2xl font-bold text-foreground mb-3">
              Instagram
            </h3>
            
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Follow us for daily updates on new collections, behind-the-scenes content, styling tips, and fashion trends.
            </p>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-foreground">
                <Instagram className="h-5 w-5 text-primary flex-shrink-0" />
                <span className="font-medium text-lg">@we.womenethnics</span>
              </div>
              <div className="flex gap-4 text-sm text-muted-foreground">
                <span>11K+ Followers</span>
                <span>•</span>
                <span>2,247+ Posts</span>
              </div>
            </div>

            <Button
              onClick={handleInstagramClick}
              size="lg"
              variant="outline"
              className="w-full text-base py-6 h-auto border-2"
              data-testid="button-contact-instagram"
            >
              <Instagram className="mr-2 h-5 w-5" />
              Follow on Instagram
            </Button>
          </div>
        </div>

        {/* Location */}
        <div className="text-center">
          <div className="inline-flex items-center gap-3 px-6 py-4 bg-card rounded-full shadow-lg border border-border">
            <MapPin className="h-5 w-5 text-primary" />
            <span className="text-base font-medium text-foreground">
              Manufacturing Location: Ahmedabad, Gujarat, India
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
