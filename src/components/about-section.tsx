import { MapPin, Instagram, TrendingUp, Sparkles } from 'lucide-react';

const highlights = [
  { icon: TrendingUp, label: 'BTS', description: 'Behind The Scenes' },
  { icon: Sparkles, label: 'Trends', description: 'Latest Fashion Trends' },
  { icon: Sparkles, label: 'Style', description: 'Styling Tips' },
  { icon: TrendingUp, label: 'Collection', description: 'New Collections' },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-20 lg:py-32 bg-background"
      data-testid="section-about"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Content */}
          <div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Crafted in Ahmedabad,
              <span className="block text-primary mt-2">Delivered Worldwide</span>
            </h2>
            
            <div className="space-y-6 text-lg text-foreground/80 leading-relaxed mb-8">
              <p>
                Women Ethnic by HARDEV nx is a premier B2B ethnic wear manufacturer based in the textile hub of Ahmedabad, Gujarat. We exclusively serve wholesale buyers — retailers, distributors, and resellers seeking authentic Indian craftsmanship at scale.
              </p>
              
              <p>
                Our manufacturing facility combines traditional embroidery techniques with modern production capabilities, allowing us to fulfill bulk orders without compromising on quality. From intricate hand embroidery to premium fabric selection, every piece reflects the rich heritage of Gujarati textile artistry.
              </p>

              <p>
                With over 2,247 posts and 11,000+ followers on Instagram, we maintain an active digital presence showcasing our latest collections, behind-the-scenes manufacturing processes, and style inspiration for our wholesale partners.
              </p>
            </div>

            <div className="flex items-center gap-3 text-muted-foreground mb-8">
              <MapPin className="h-5 w-5 text-primary" />
              <span className="text-base font-medium">Ahmedabad, Gujarat, India</span>
            </div>
          </div>

          {/* Right: Stats & Highlights */}
          <div>
            {/* Instagram Stats */}
            <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-8 mb-8 shadow-lg">
              <div className="flex items-center gap-4 mb-6">
                <Instagram className="h-8 w-8 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground uppercase tracking-wider">
                    Instagram Presence
                  </p>
                  <p className="text-2xl font-bold text-foreground">@we.womenethnics</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-4xl font-bold text-primary">11K+</p>
                  <p className="text-sm text-muted-foreground">Followers</p>
                </div>
                <div>
                  <p className="text-4xl font-bold text-primary">2,247+</p>
                  <p className="text-sm text-muted-foreground">Posts</p>
                </div>
              </div>
            </div>

            {/* Story Highlights */}
            <div className="bg-card rounded-2xl p-8 shadow-lg border border-border">
              <h3 className="text-xl font-bold text-foreground mb-6">
                Story Highlights
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {highlights.map((highlight, index) => {
                  const Icon = highlight.icon;
                  return (
                    <div
                      key={highlight.label}
                      className="flex flex-col items-center text-center p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                      data-testid={`highlight-${index}`}
                    >
                      <Icon className="h-6 w-6 text-primary mb-2" />
                      <p className="font-semibold text-foreground text-sm">
                        {highlight.label}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {highlight.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
