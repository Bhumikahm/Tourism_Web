import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { SectionWrapper } from '@/components/section-wrapper';

export default function HistorySection() {
  const historyImage = PlaceHolderImages.find(img => img.id === 'kempegowda-fort');

  return (
    <SectionWrapper id="history" className="bg-muted backdrop-blur-sm">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {historyImage && (
          <div className="rounded-lg overflow-hidden shadow-lg">
            <Image
              src={historyImage.imageUrl}
              alt={historyImage.description}
              width={800}
              height={600}
              data-ai-hint={historyImage.imageHint}
              className="w-full h-auto"
            />
          </div>
        )}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">History of Bengaluru</h2>
          <p className="text-lg text-muted-foreground mb-4">
            Bengaluru's history dates back to a 9th-century Ganga dynasty inscription. The modern city was founded in 1537 by Kempe Gowda I, who built a mud fort and established a thriving trading town.
          </p>
          <p className="text-lg text-muted-foreground">
            Over the centuries, it was ruled by various dynasties, including the Marathas and Mughals, before coming under British colonial rule. The British established a cantonment in 1809, which shaped the city's development. Post-independence, Bengaluru evolved into India's leading IT hub, earning the nickname "Silicon Valley of India."
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
}
