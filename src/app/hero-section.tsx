'use client';

import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function HeroSection() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'vidhana-soudha');

  return (
    <section className="relative h-[70vh] md:h-[90vh] w-full flex items-center justify-center text-center text-white">
      {heroImage && (
        <div className="absolute inset-0 z-0">
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            priority
            className="object-cover"
            data-ai-hint={heroImage.imageHint}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
        </div>
      )}
      <div className="relative z-10 p-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight drop-shadow-lg leading-tight">
          Discover Bengaluru
        </h1>
        <p className="mt-6 text-xl md:text-2xl font-light max-w-3xl mx-auto drop-shadow-md">
          The Garden City where vibrant traditions blend seamlessly with cutting-edge technology.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-6">
          <Button size="lg" asChild className="rounded-full px-10 py-6 text-lg transition-transform hover:scale-105 shadow-lg">
            <Link href="#attractions">Explore Places</Link>
          </Button>
          <Button size="lg" variant="secondary" asChild className="rounded-full px-10 py-6 text-lg transition-transform hover:scale-105 shadow-lg">
            <Link href="#trip-planner">Plan Your Visit</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
