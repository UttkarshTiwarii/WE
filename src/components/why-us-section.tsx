import { Factory, TrendingDown, Package, Sparkles, MapPin, Users } from 'lucide-react';

const reasons = [
  {
    icon: Factory,
    title: 'Direct Manufacturer',
    description: 'No middlemen — get factory-direct pricing for maximum margins on your retail business.',
  },
  {
    icon: TrendingDown,
    title: 'Competitive Wholesale Rates',
    description: 'Volume-based pricing that scales with your order size. Built for retailers and distributors.',
  },
  {
    icon: Package,
    title: 'Bulk Order Capability',
    description: 'From 50 pieces to 5,000+ — our production capacity handles orders of all sizes with consistent quality.',
  },
  {
    icon: Sparkles,
    title: 'Premium Embroidery & Print Work',
    description: 'In-house embroidery unit ensures intricate detailing, quality control, and faster turnaround.',
  },
  {
    icon: MapPin,
    title: 'Ahmedabad Craftsmanship',
    description: 'Based in the textile capital of India, we blend traditional techniques with modern manufacturing.',
  },
  {
    icon: Users,
    title: 'B2B Partnership Focused',
    description: 'Dedicated support for retailers, distributors, and resellers — we understand wholesale dynamics.',
  },
];

export function WhyUsSection() {
  return (
    <section
      id="why-us"
      className="py-20 lg:py-32 bg-gradient-to-b from-card to-background"
      data-testid="section-why-us"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            Why Wholesale Buyers Choose Us
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            Built for B2B success — Direct manufacturing expertise, competitive pricing, and scalable production for your retail business
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div
                key={reason.title}
                className={`group animate-fade-in-up stagger-${(index % 6) + 1}`}
                data-testid={`feature-${index}`}
              >
                <div className="h-full bg-card rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-border hover:border-primary/30 hover:-translate-y-1">
                  <div className="mb-6 inline-flex items-center justify-center w-14 h-14 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-500">
                    <Icon className="h-7 w-7" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-foreground mb-3">
                    {reason.title}
                  </h3>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
