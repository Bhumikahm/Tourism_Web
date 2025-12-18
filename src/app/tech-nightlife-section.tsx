import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { SectionWrapper } from '@/components/section-wrapper';

export default function TechNightlifeSection() {
  const itParkImage = PlaceHolderImages.find(img => img.id === 'it-park');
  const nightlifeImage = PlaceHolderImages.find(img => img.id === 'nightlife');

  return (
    <SectionWrapper id="tech-nightlife">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Tech & Innovation</h2>
          <p className="text-lg text-muted-foreground mb-6">
            Often called the 'Silicon Valley of India', Bengaluru is a bustling hub of technology and startups. Home to countless IT parks and innovative companies, the city fosters a dynamic ecosystem of creativity and progress.
          </p>
          {itParkImage && (
            <div className="rounded-lg overflow-hidden shadow-lg">
              <Image
                src={itParkImage.imageUrl}
                alt={itParkImage.description}
                width={800}
                height={600}
                data-ai-hint={itParkImage.imageHint}
                className="w-full h-auto"
              />
            </div>
          )}
        </div>
        <div className="mt-12 lg:mt-0">
           {nightlifeImage && (
            <div className="rounded-lg overflow-hidden shadow-lg mb-6">
              <Image
                src={nightlifeImage.imageUrl}
                alt={nightlifeImage.description}
                width={800}
                height={600}
                data-ai-hint={nightlifeImage.imageHint}
                className="w-full h-auto"
              />
            </div>
          )}
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Vibrant Nightlife</h2>
          <p className="text-lg text-muted-foreground">
            When the sun sets, Bengaluru comes alive with its energetic nightlife. From trendy pubs in Indiranagar to microbreweries in Koramangala, there's a spot for every mood to unwind and socialize.
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
}
