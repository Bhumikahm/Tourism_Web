'use client';

import { useActionState, useEffect } from 'react';
import { Wand2 } from 'lucide-react';
import { planTripAction } from '@/app/actions';
import { SectionWrapper } from '@/components/section-wrapper';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { SubmitButton } from '@/components/submit-button';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

interface ItineraryItem {
  day: number;
  time: string;
  activity: string;
  description: string;
}

const initialState: {
  message: string;
  data?: { itinerary: ItineraryItem[] };
  errors?: any;
} = {
  message: '',
};

export default function TripPlannerSection() {
  const [state, formAction] = useActionState(planTripAction, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message === 'error' && state.errors?._form?.[0]) {
      toast({
        variant: 'destructive',
        title: 'Oops! Something went wrong.',
        description: state.errors._form[0],
      });
    } else if (state.message === 'Invalid form data.' && !state.errors) {
       toast({
        variant: 'destructive',
        title: 'Oops! Something went wrong.',
        description: 'An unknown form error occurred.',
      });
    }
  }, [state, toast]);

  return (
    <SectionWrapper id="trip-planner" className="bg-muted backdrop-blur-sm">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-primary inline-flex items-center gap-3">
          <Wand2 className="h-8 w-8" /> AI Trip Planner
        </h2>
        <p className="mt-2 text-lg text-muted-foreground">Let our AI craft the perfect Bengaluru itinerary for you.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Plan Your Adventure</CardTitle>
            <CardDescription>Tell us your interests and we'll generate a personalized plan.</CardDescription>
          </CardHeader>
          <CardContent>
            <form action={formAction} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="interests">What are your interests? (e.g., history, food, nature)</Label>
                <Textarea
                  id="interests"
                  name="interests"
                  placeholder="e.g., I love historical temples, spicy food, and shopping for silk sarees."
                  rows={4}
                />
                 {state.errors?.interests && <p className="text-sm font-medium text-destructive">{state.errors.interests[0]}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="duration">How many days will you be staying?</Label>
                <Input
                  id="duration"
                  name="duration"
                  placeholder="e.g., 3 days"
                />
                 {state.errors?.duration && <p className="text-sm font-medium text-destructive">{state.errors.duration[0]}</p>}
              </div>
              <SubmitButton>Generate Itinerary</SubmitButton>
            </form>
          </CardContent>
        </Card>

        <div className="h-full">
            {state.message === 'success' && state.data && state.data.itinerary ? (
              <Card className="h-full bg-background">
                <CardHeader>
                  <CardTitle>Your Custom Itinerary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6 max-h-[60vh] overflow-y-auto">
                  {state.data.itinerary.map((item, index) => (
                     <div key={index} className="relative pl-8">
                       <div className="absolute left-0 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">{item.day}</div>
                       <h4 className="font-semibold text-accent">{item.time}: {item.activity}</h4>
                       <p className="text-muted-foreground">{item.description}</p>
                     </div>
                  ))}
                </CardContent>
              </Card>
            ) : (
                <div className="flex items-center justify-center h-full rounded-lg border-2 border-dashed border-border bg-card/50 p-8">
                    <div className="text-center">
                        <Wand2 className="mx-auto h-12 w-12 text-muted-foreground"/>
                        <h3 className="mt-4 text-lg font-semibold text-foreground">Your itinerary will appear here</h3>
                        <p className="mt-1 text-sm text-muted-foreground">Fill out the form to get started!</p>
                    </div>
                </div>
            )}
        </div>
      </div>
    </SectionWrapper>
  );
}
