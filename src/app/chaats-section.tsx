import { PlaceHolderImages } from '@/lib/placeholder-images';
import ImageCard from '@/components/image-card';
import { SectionWrapper } from '@/components/section-wrapper';

const chaatItems = [
  { id: 'pani-puri', title: 'Pani Puri', description: 'Hollow, crispy spheres filled with tangy water and potatoes.' },
  { id: 'masala-puri', title: 'Masala Puri', description: 'Crushed puris topped with a hot gravy of peas and spices.' },
  { id: 'dahi-puri', title: 'Dahi Puri', description: 'Crispy shells filled with yogurt, potatoes, and chutneys.' },
  { id: 'sev-puri', title: 'Sev Puri', description: 'Flat puris topped with potatoes, onions, and a variety of chutneys.' },
  { id: 'bhel-puri', title: 'Bhel Puri', description: 'A savory snack made of puffed rice, vegetables, and a tangy tamarind sauce.' },
];

export default function ChaatsSection() {
  const chaatImages = PlaceHolderImages.filter(img => chaatItems.some(c => c.id === img.id));

  return (
    <SectionWrapper id="chaats">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-primary">Bengaluru's Chaat Corner</h2>
        <p className="mt-2 text-lg text-muted-foreground">Explore the explosive flavors of local street food.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
        {chaatItems.map(chaat => {
          const image = chaatImages.find(img => img.id === chaat.id);
          if (!image) return null;
          return (
            <ImageCard
              key={chaat.id}
              item={image}
              title={chaat.title}
              description={chaat.description}
            />
          );
        })}
      </div>
    </SectionWrapper>
  );
}
