import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function HeroSection() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-skyline');

  if (!heroImage) {
    return null;
  }

  return (
    <section className="relative h-[60vh] md:h-[80vh] w-full flex items-center justify-center text-center text-white">
      <div className="absolute inset-0 z-0">
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          priority
          className="object-cover"
          data-ai-hint={heroImage.imageHint}
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>
      <div className="relative z-10 p-4">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight drop-shadow-md">
          Bengaluru
        </h1>
        <p className="mt-4 text-xl md:text-2xl font-light max-w-2xl mx-auto drop-shadow-sm">
          Where Tradition Meets Technology
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button size="lg" asChild>
            <Link href="#attractions">Explore Places</Link>
          </Button>
          <Button size="lg" variant="secondary" asChild>
            <Link href="#trip-planner">Plan Your Visit</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
