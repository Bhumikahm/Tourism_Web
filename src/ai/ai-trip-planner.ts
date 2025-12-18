'use server';

/**
 * @fileOverview AI-powered trip planner for Bengaluru, Karnataka.
 *
 * - planTrip - A function that takes user interests and duration of stay as input and suggests a personalized itinerary.
 * - TripPlannerInput - The input type for the planTrip function.
 * - TripPlannerOutput - The return type for the planTrip function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TripPlannerInputSchema = z.object({
  interests: z
    .string()
    .describe('A comma separated list of the tourist attractions the user wants to visit'),
  duration: z.number().describe('The duration of the stay in days.'),
});

export type TripPlannerInput = z.infer<typeof TripPlannerInputSchema>;

const TripPlannerOutputSchema = z.object({
  itinerary: z.string().describe('A personalized itinerary with relevant locations and activities.'),
});

export type TripPlannerOutput = z.infer<typeof TripPlannerOutputSchema>;

export async function planTrip(input: TripPlannerInput): Promise<TripPlannerOutput> {
  return tripPlannerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'tripPlannerPrompt',
  input: {schema: TripPlannerInputSchema},
  output: {schema: TripPlannerOutputSchema},
  prompt: `You are an expert travel guide for Bengaluru, Karnataka.
  A tourist is visiting Bengaluru and wants a personalized itinerary based on their interests and the duration of their stay.
  Suggest an itinerary that includes relevant locations and activities.

  Interests: {{{interests}}}
  Duration: {{{duration}}} days

  Itinerary:`, // No need to HTML escape in .ts files
});

const tripPlannerFlow = ai.defineFlow(
  {
    name: 'tripPlannerFlow',
    inputSchema: TripPlannerInputSchema,
    outputSchema: TripPlannerOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
