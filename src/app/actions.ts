'use server';

import { z } from 'zod';

const planSchema = z.object({
  interests: z.string().min(10, { message: "Please describe your interests in a bit more detail." }).max(500),
  duration: z.string().min(1, { message: "Please enter the duration of your stay." }).max(50),
});

// This is a mock AI function. In a real app, this would call a GenAI model.
async function mockAIPlanner(interests: string, duration: string) {
  await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate AI processing time
  
  const dayCount = parseInt(duration.match(/\d+/)?.[0] || '2');

  const itinerary = [];
  for (let i = 1; i <= dayCount; i++) {
    itinerary.push(
      {
        day: i,
        timeOfDay: 'Morning',
        activity: `Visit ${i === 1 ? 'Lalbagh' : 'Cubbon Park'}`,
        description: `Based on your interest in nature, start Day ${i} with a refreshing walk.`,
      },
      {
        day: i,
        timeOfDay: 'Afternoon',
        activity: 'Explore a local market',
        description: `For your interest in shopping, visit Commercial Street or Chickpet Market.`,
      },
      {
        day: i,
        timeOfDay: 'Evening',
        activity: 'Dinner at a local restaurant',
        description: `Enjoy authentic Karnataka cuisine, aligning with your food interests.`,
      }
    );
  }
  return { itinerary };
}


export async function planTripAction(prevState: any, formData: FormData) {
  const validatedFields = planSchema.safeParse({
    interests: formData.get('interests'),
    duration: formData.get('duration'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Invalid form data.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await mockAIPlanner(validatedFields.data.interests, validatedFields.data.duration);
    return { message: 'success', data: result };
  } catch (e) {
    return { message: 'error', data: null, errors: { _form: ['Failed to generate itinerary. Please try again.'] } };
  }
}
