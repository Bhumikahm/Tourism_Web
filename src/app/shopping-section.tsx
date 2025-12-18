import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { SectionWrapper } from '@/components/section-wrapper';

export default function ShoppingSection() {
  const shoppingImage = PlaceHolderImages.find(img => img.id === 'shopping-street');

  return (
    <SectionWrapper id="shopping" className="bg-muted backdrop-blur-sm">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {shoppingImage && (
          <div className="rounded-lg overflow-hidden shadow-lg">
            <Image
              src={shoppingImage.imageUrl}
              alt={shoppingImage.description}
              width={800}
              height={600}
              data-ai-hint={shoppingImage.imageHint}
              className="w-full h-auto"
            />
          </div>
        )}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Retail Paradise</h2>
          <p className="text-lg text-muted-foreground mb-4">
            From bustling street markets to luxurious malls, Bengaluru is a shopper's delight. Discover a world of fashion, crafts, and electronics.
          </p>
          <ul className="list-disc list-inside text-muted-foreground space-y-2">
            <li><span className="font-semibold text-foreground">Commercial Street:</span> A labyrinth of lanes offering everything from trendy clothes to home decor.</li>
            <li><span className="font-semibold text-foreground">Brigade Road:</span> Known for its branded showrooms, street stalls, and vibrant atmosphere.</li>
            <li><span className="font-semibold text-foreground">MG Road:</span> Home to high-end boutiques, traditional handicraft stores, and malls.</li>
          </ul>
        </div>
      </div>
    </SectionWrapper>
  );
}
