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
            Often called the 'Silicon Valley of India', Bengaluru is a global technology powerhouse. The city is home to sprawling IT parks like Electronic City and Manyata Tech Park, which house multinational corporations and a vibrant startup ecosystem. This culture of innovation drives the city's dynamic, forward-thinking spirit.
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
        <div className="flex flex-col">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Vibrant Nightlife</h2>
          <p className="text-lg text-muted-foreground mb-6">
            When the sun sets, Bengaluru's nightlife comes alive. The city is famous for its countless microbreweries, especially in areas like Koramangala and MG Road. From the trendy pubs and rooftop bars of Indiranagar to live music venues scattered across the city, there's a spot for every mood to unwind and socialize.
          </p>
           {nightlifeImage && (
            <div className="rounded-lg overflow-hidden shadow-lg">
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
        </div>
      </div>
    </SectionWrapper>
  );
}
