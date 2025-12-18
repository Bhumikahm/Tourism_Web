import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { SectionWrapper } from '@/components/section-wrapper';

export default function CultureSection() {
  const cultureImage = PlaceHolderImages.find(img => img.id === 'culture-festival');

  return (
    <SectionWrapper id="culture" className="bg-muted backdrop-blur-sm">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="order-2 lg:order-1">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Culture & Festivals</h2>
          <p className="text-lg text-muted-foreground mb-4">
            Bengaluru is a melting pot of cultures, deeply rooted in the traditions of Karnataka. Kannada, the state language, echoes in its art, theatre, and literature. The city celebrates its heritage with vibrant festivals that bring communities together.
          </p>
          <ul className="list-disc list-inside text-muted-foreground space-y-2">
            <li><span className="font-semibold text-foreground">Ugadi:</span> The Kannada New Year, celebrated with festive foods and family gatherings.</li>
            <li><span className="font-semibold text-foreground">Dasara:</span> A ten-day festival symbolizing the victory of good over evil.</li>
            <li><span className="font-semibold text-foreground">Karaga:</span> One of the oldest festivals, a spectacular nighttime procession honoring Draupadi.</li>
          </ul>
        </div>
        {cultureImage && (
          <div className="order-1 lg:order-2 rounded-lg overflow-hidden shadow-lg">
            <Image
              src={cultureImage.imageUrl}
              alt={cultureImage.description}
              width={800}
              height={600}
              data-ai-hint={cultureImage.imageHint}
              className="w-full h-auto"
            />
          </div>
        )}
      </div>
    </SectionWrapper>
  );
}
