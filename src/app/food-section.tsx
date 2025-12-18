import { PlaceHolderImages } from '@/lib/placeholder-images';
import ImageCard from '@/components/image-card';
import { SectionWrapper } from '@/components/section-wrapper';

const foodItems = [
  { id: 'dosa', title: 'Masala Dosa', description: 'A crispy rice pancake filled with spiced potatoes.' },
  { id: 'idli-vada', title: 'Idli & Vada', description: 'Steamed rice cakes and savory donuts, a breakfast staple.' },
  { id: 'filter-coffee', title: 'Filter Coffee', description: 'The authentic, aromatic coffee of South India.' },
  { id: 'bisi-bele-bath', title: 'Bisi Bele Bath', description: 'A hot lentil rice dish with vegetables and spices.' },
  { id: 'rava-idli', title: 'Rava Idli', description: 'Steamed semolina cakes often served with chutney.' },
  { id: 'benne-dosa', title: 'Benne Masala Dosa', description: 'A soft, buttery dosa, a Bengaluru specialty.' },
];

export default function FoodSection() {
  const foodImages = PlaceHolderImages.filter(img => foodItems.some(f => f.id === img.id));

  return (
    <SectionWrapper id="food" className="bg-muted backdrop-blur-sm">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-primary">Food & Cafés</h2>
        <p className="mt-2 text-lg text-muted-foreground">Savor the flavors of Bengaluru's vibrant food culture.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {foodItems.map(food => {
          const image = foodImages.find(img => img.id === food.id);
          if (!image) return null;
          return (
            <ImageCard
              key={food.id}
              item={image}
              title={food.title}
              description={food.description}
            />
          );
        })}
      </div>
    </SectionWrapper>
  );
}
