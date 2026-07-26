import { MessageCircle, Instagram } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroBgPath from '@assets/generated_images/hero-bg.jpg';

export function HeroSection() {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/919510746876', '_blank', 'noopener,noreferrer');
  };

  const handleInstagramClick = () => {
    window.open('https://instagram.com/we.womenethnics', '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden"
      data-testid="section-hero"
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBgPath}
          alt=""
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/30 to-background/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 text-center">
        <div className="animate-fade-in-up">
          <h1 className="text-5xl sm:text-6xl lg:text-8xl font-bold text-foreground mb-6 tracking-tight">
            Women Ethnic
            <span className="block text-primary mt-2">by HARDEV nx</span>
          </h1>
        </div>

        <div className="animate-fade-in-up stagger-1">
          <p className="text-xl sm:text-2xl lg:text-3xl text-foreground/70 max-w-3xl mx-auto mb-4 leading-relaxed">
            Premium Wholesale Ethnic Wear Manufacturing
          </p>
          <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto mb-12">
            Direct from Ahmedabad, Gujarat — Serving retailers, distributors & resellers across India and internationally
          </p>
        </div>

        <div className="animate-fade-in-up stagger-2 flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <Button
            size="lg"
            onClick={handleWhatsAppClick}
            className="text-base px-8 py-6 h-auto shadow-lg hover:shadow-xl transition-all"
            data-testid="button-hero-whatsapp"
          >
            <MessageCircle className="mr-2 h-5 w-5" />
            WhatsApp for Bulk Orders
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={handleInstagramClick}
            className="text-base px-8 py-6 h-auto border-2"
            data-testid="button-hero-instagram"
          >
            <Instagram className="mr-2 h-5 w-5" />
            Follow on Instagram
          </Button>
        </div>

        <div className="animate-fade-in-up stagger-3 flex items-center justify-center gap-8 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Instagram className="h-4 w-4" />
            <span>11K+ Followers</span>
          </div>
          <div className="h-4 w-px bg-border" />
          <div>2,247+ Posts</div>
          <div className="h-4 w-px bg-border" />
          <div>B2B Only</div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-primary/40 flex items-start justify-center p-2">
          <div className="w-1 h-3 rounded-full bg-primary/60" />
        </div>
      </div>
    </section>
  );
}
