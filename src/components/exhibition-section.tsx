import { Calendar, MapPin, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function ExhibitionSection() {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/919510746876?text=I%20would%20like%20to%20visit%20your%20stall%20at%20IEE', '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="exhibition"
      className="py-20 lg:py-32 bg-gradient-to-br from-primary/10 via-background to-accent/10 relative overflow-hidden"
      data-testid="section-exhibition"
    >
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-card rounded-2xl shadow-2xl border-2 border-primary/20 p-8 lg:p-12">
          {/* Badge */}
          <div className="inline-block mb-6">
            <span className="px-4 py-2 bg-primary text-primary-foreground text-sm font-bold uppercase tracking-wider rounded-full shadow-lg">
              Upcoming Exhibition
            </span>
          </div>

          {/* Title */}
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            International Ethnic Expo
          </h2>

          {/* Details */}
          <div className="space-y-4 mb-8">
            <div className="flex items-start gap-4">
              <MapPin className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <p className="text-lg font-semibold text-foreground">Venue</p>
                <p className="text-muted-foreground">Surat Dreams, Surat</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Tag className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <p className="text-lg font-semibold text-foreground">Stall Number</p>
                <p className="text-3xl font-bold text-primary">840</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Calendar className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <p className="text-lg font-semibold text-foreground">Dates</p>
                <p className="text-2xl font-bold text-foreground">13th & 14th August 2026</p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="border-t border-border pt-8">
            <p className="text-lg text-foreground mb-6">
              Visit our stall to explore our complete wholesale collection. Perfect opportunity for bulk orders and partnership discussions.
            </p>
            <Button
              size="lg"
              onClick={handleWhatsAppClick}
              className="text-base px-8 py-6 h-auto shadow-lg hover:shadow-xl transition-all"
              data-testid="button-exhibition-whatsapp"
            >
              Confirm Your Visit via WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
