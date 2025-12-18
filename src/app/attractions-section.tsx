import { PlaceHolderImages } from '@/lib/placeholder-images';
import ImageCard from '@/components/image-card';
import { SectionWrapper } from '@/components/section-wrapper';

const attractions = [
  { id: 'lalbagh', title: 'Lalbagh Botanical Garden', description: 'A haven for nature lovers with a famous glass house.' },
  { id: 'cubbon-park', title: 'Cubbon Park', description: 'A landmark \'lung\' area of the city, ideal for strolls.' },
  { id: 'bangalore-palace', title: 'Bangalore Palace', description: 'Explore the epitome of grandeur and architecture.' },
  { id: 'vidhana-soudha', title: 'Vidhana Soudha', description: 'An imposing building housing the state legislature.' },
  { id: 'iskcon-temple', title: 'ISKCON Temple', description: 'A blend of modern technology and spiritual harmony.' },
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
