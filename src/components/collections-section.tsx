import kurtiSetsPath from '@assets/generated_images/kurti-sets.jpg';
import bottomsPath from '@assets/generated_images/bottoms.jpg';
import dupattaSetsPath from '@assets/generated_images/dupatta-sets.jpg';
import threePiecePath from '@assets/generated_images/three-piece.jpg';
import embroideredKurtisPath from '@assets/generated_images/embroidered-kurtis.jpg';
import designerWearPath from '@assets/generated_images/designer-wear.jpg';

const collections = [
  {
    title: 'Kurti Sets',
    description: 'Complete coordinated sets with intricate embroidery and premium fabrics',
    image: kurtiSetsPath,
    colors: ['Maroon', 'Teal', 'Olive Green'],
  },
  {
    title: 'Bottoms',
    description: 'Palazzo, churidar, and salwar in rich textures and colors',
    image: bottomsPath,
    colors: ['Olive Green', 'Brown', 'White'],
  },
  {
    title: 'Dupatta Sets',
    description: 'Exquisite dupattas with traditional embroidery and mirror work',
    image: dupattaSetsPath,
    colors: ['Teal', 'Maroon', 'Red'],
  },
  {
    title: 'Three-Piece Ethnic Wear',
    description: 'Complete ensembles for maximum versatility and elegance',
    image: threePiecePath,
    colors: ['Brown', 'White', 'Blue'],
  },
  {
    title: 'Embroidered Kurtis',
    description: 'Hand-crafted embroidery with traditional Indian motifs',
    image: embroideredKurtisPath,
    colors: ['Red', 'Maroon', 'Teal'],
  },
  {
    title: 'Designer Ethnic Wear',
    description: 'Contemporary designs meeting traditional craftsmanship',
    image: designerWearPath,
    colors: ['Teal', 'White', 'Blue'],
  },
];

export function CollectionsSection() {
  return (
    <section
      id="collections"
      className="py-20 lg:py-32 bg-card"
      data-testid="section-collections"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            Our Collections
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            Premium ethnic wear crafted in Ahmedabad — designed for wholesale buyers seeking quality and authenticity
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {collections.map((collection, index) => (
            <div
              key={collection.title}
              className={`group animate-fade-in-up stagger-${(index % 6) + 1}`}
              data-testid={`card-collection-${index}`}
            >
              <div className="relative overflow-hidden rounded-lg bg-muted/30 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                {/* Image */}
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={collection.image}
                    alt={collection.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    data-testid={`img-collection-${index}`}
                  />
                </div>

                {/* Content */}
                <div className="p-6 bg-card">
                  <h3 className="text-2xl font-bold text-foreground mb-3">
                    {collection.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                    {collection.description}
                  </p>
                  
                  {/* Color dots */}
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground uppercase tracking-wider">
                      Available in:
                    </span>
                    <div className="flex gap-2">
                      {collection.colors.map((color) => (
                        <span
                          key={color}
                          className="text-xs px-2 py-1 rounded-full bg-muted text-muted-foreground"
                        >
                          {color}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
