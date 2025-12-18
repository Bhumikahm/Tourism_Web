import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import type { ImagePlaceholder } from '@/lib/placeholder-images';

interface ImageCardProps {
  item: ImagePlaceholder;
  title: string;
  description: string;
}

export default function ImageCard({ item, title, description }: ImageCardProps) {
  return (
    <Card className="overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1">
      <CardHeader className="p-0">
        <div className="aspect-[3/2] w-full overflow-hidden">
          <Image
            src={item.imageUrl}
            alt={item.description}
            width={600}
            height={400}
            data-ai-hint={item.imageHint}
            className="h-full w-full object-cover transition-transform duration-300 ease-in-out hover:scale-105"
          />
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <CardTitle className="text-xl font-semibold mb-1">{title}</CardTitle>
        <CardDescription className="text-sm text-muted-foreground">{description}</CardDescription>
      </CardContent>
    </Card>
  );
}
