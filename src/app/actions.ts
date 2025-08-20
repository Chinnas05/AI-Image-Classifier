
'use server';

import { enhanceClassificationDetails } from '@/ai/flows/enhance-classification-details';
import { z } from 'zod';

const EnhanceDetailsResultSchema = z.union([
  z.object({
    enhancedDetails: z.string(),
    error: z.undefined().optional(),
  }),
  z.object({
    enhancedDetails: z.undefined().optional(),
    error: z.string(),
  }),
]);

type EnhanceDetailsResult = z.infer<typeof EnhanceDetailsResultSchema>;

export async function getEnhancedDetailsAction(
  classification: string
): Promise<EnhanceDetailsResult> {
  try {
    const result = await enhanceClassificationDetails({ classification });
    return { enhancedDetails: result.enhancedDetails };
  } catch (error) {
    console.error('Error enhancing details:', error);
    return { error: 'Failed to enhance details. Please try again.' };
  }
}
