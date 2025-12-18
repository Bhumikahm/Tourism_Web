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

const ItineraryItemSchema = z.object({
    day: z.number().describe('The day of the activity.'),
    time: z.string().describe('The time of day for the activity (e.g., Morning, Afternoon, Evening).'),
    activity: z.string().describe('The name of the activity or place to visit.'),
    description: z.string().describe("A brief description of the activity and why it fits the user's interests.")
});

const TripPlannerOutputSchema = z.object({
  itinerary: z.array(ItineraryItemSchema).describe('A personalized itinerary with relevant locations and activities for each day. If the interests are very specific (e.g., "food"), the itinerary should focus exclusively on that.'),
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
  Focus the itinerary exclusively on the interests provided. For example, if the user only mentions "food", create a culinary tour.
  Suggest a detailed, day-by-day itinerary that includes relevant locations and activities. Be creative and practical.
  For each item in the itinerary, provide the day, time of day (Morning, Afternoon, Evening), the activity, and a short description.

  Interests: {{{interests}}}
  Duration: {{{duration}}} days

  Generate the itinerary now.`,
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
