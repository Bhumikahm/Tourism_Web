'use server';

import { z } from 'zod';
import { planTrip } from '@/ai/ai-trip-planner';

const planSchema = z.object({
  interests: z.string().min(10, { message: "Please describe your interests in a bit more detail." }).max(500),
  duration: z.string().min(1, { message: "Please enter the duration of your stay." }).max(50),
});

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
    const durationNum = parseInt(validatedFields.data.duration.match(/\d+/)?.[0] || '1', 10);
    if (isNaN(durationNum) || durationNum <= 0) {
      return {
        message: 'Invalid form data.',
        errors: { duration: ['Please enter a valid number of days.'] },
      };
    }
    
    const result = await planTrip({
      interests: validatedFields.data.interests,
      duration: durationNum,
    });
    
    return { message: 'success', data: result };
  } catch (e: any) {
    console.error(e);
    return { message: 'error', data: null, errors: { _form: [e.message || 'Failed to generate itinerary. Please try again.'] } };
  }
}
