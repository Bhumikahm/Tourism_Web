import { PlaceHolderImages } from '@/lib/placeholder-images';
import ImageCard from '@/components/image-card';
import { SectionWrapper } from '@/components/section-wrapper';

const attractions = [
  { id: 'lalbagh', title: 'Lalbagh Botanical Garden', description: 'Commissioned by Hyder Ali in 1760 and completed by his son, Tipu Sultan, this garden is a treasure of botanical wonders. It houses a rare collection of tropical and subtropical plants, a serene lake, and the iconic Glass House, modeled after London\'s Crystal Palace, which hosts biannual flower shows.' },
  { id: 'cubbon-park', title: 'Cubbon Park', description: 'Established in 1870 by Sir John Meade, Cubbon Park is a 300-acre green oasis in the heart of the city. It is home to numerous statues of famous personalities, majestic neo-classical buildings like the State Central Library, and a rich diversity of flora, making it a popular spot for relaxation and recreation.' },
  { id: 'bangalore-palace', title: 'Bangalore Palace', description: 'Built in 1887 by King Chamarajendra Wadiyar X, this palace is a magnificent example of Tudor-style architecture, inspired by England\'s Windsor Castle. Its opulent interiors, adorned with elegant woodwork, floral motifs, and priceless paintings, offer a fascinating glimpse into the royal heritage of the Wadiyar dynasty.' },
  { id: 'vidhana-soudha', title: 'Vidhana Soudha', description: 'A monumental Dravidian-style building constructed in 1956. It is the seat of the state legislature of Karnataka and a symbol of state pride.' },
  { id: 'iskcon-temple', title: 'ISKCON Temple', description: 'Opened in 1997, this is one of the largest ISKCON temples in the world, blending modern architecture with traditional spiritual elements.' },
];

export default function AttractionsSection() {
  const attractionImages = PlaceHolderImages.filter(img => attractions.some(a => a.id === img.id));

  return (
    <SectionWrapper id="attractions">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-primary">Tourist Attractions</h2>
        <p className="mt-2 text-lg text-muted-foreground">Discover the iconic landmarks of Bengaluru.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {attractions.map((attraction, index) => {
          const image = attractionImages.find(img => img.id === attraction.id);
          if (!image) return null;
          // For a 5-item grid, make the first two span full width on smaller grids before breaking into 3 columns
          const isFirstTwo = index < 2;
          return (
            <div key={attraction.id} className={isFirstTwo ? 'lg:col-span-1 sm:col-span-2' : 'lg:col-span-1 sm:col-span-2 lg:col-span-1'}>
              <ImageCard
                item={image}
                title={attraction.title}
                description={attraction.description}
              />
            </div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
