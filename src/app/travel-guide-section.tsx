import { SectionWrapper } from '@/components/section-wrapper';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const guideItems = [
  {
    value: 'item-1',
    trigger: 'Best Time to Visit',
    content: 'Bengaluru is known for its pleasant weather year-round. However, the best time to visit is from September to February, when the weather is cool and comfortable for sightseeing.',
  },
  {
    value: 'item-2',
    trigger: 'Transportation',
    content: 'The city is well-connected by the BMTC bus service, Namma Metro, and numerous auto-rickshaws. Ride-hailing apps like Ola and Uber are also widely available and convenient.',
  },
  {
    value: 'item-3',
    trigger: 'Local Tips',
    content: 'Always carry a light jacket as evenings can get cool. Try the local street food, but choose hygienic vendors. Bargaining is common in local markets. Learn a few Kannada words like "Namaskara" (hello) and "Dhanyavadagalu" (thank you) to connect with locals.',
  },
];

export default function TravelGuideSection() {
  return (
    <SectionWrapper id="guide">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-primary">Travel Guide</h2>
        <p className="mt-2 text-lg text-muted-foreground">Essential information for a smooth journey.</p>
      </div>
      <div className="max-w-3xl mx-auto">
        <Accordion type="single" collapsible className="w-full">
          {guideItems.map(item => (
            <AccordionItem key={item.value} value={item.value}>
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                {item.trigger}
              </AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground">
                {item.content}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </SectionWrapper>
  );
}
