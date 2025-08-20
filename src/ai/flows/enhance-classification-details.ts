// src/ai/flows/enhance-classification-details.ts
'use server';

/**
 * @fileOverview Enhances classification results with additional information using an AI tool.
 *
 * - enhanceClassificationDetails - A function that enhances classification details.
 * - EnhanceClassificationDetailsInput - The input type for the enhanceClassificationDetails function.
 * - EnhanceClassificationDetailsOutput - The return type for the enhanceClassificationDetails function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EnhanceClassificationDetailsInputSchema = z.object({
  classification: z.string().describe('The classification result to enhance.'),
});
export type EnhanceClassificationDetailsInput = z.infer<typeof EnhanceClassificationDetailsInputSchema>;

const EnhanceClassificationDetailsOutputSchema = z.object({
  enhancedDetails: z.string().describe('Additional information and context about the classification result.'),
});
export type EnhanceClassificationDetailsOutput = z.infer<typeof EnhanceClassificationDetailsOutputSchema>;

export async function enhanceClassificationDetails(input: EnhanceClassificationDetailsInput): Promise<EnhanceClassificationDetailsOutput> {
  return enhanceClassificationDetailsFlow(input);
}

const enhanceClassificationDetailsPrompt = ai.definePrompt({
  name: 'enhanceClassificationDetailsPrompt',
  input: {schema: EnhanceClassificationDetailsInputSchema},
  output: {schema: EnhanceClassificationDetailsOutputSchema},
  prompt: `Provide additional information and context about the following classification result: {{{classification}}}. Include relevant background details and links if available.`,
});

const enhanceClassificationDetailsFlow = ai.defineFlow(
  {
    name: 'enhanceClassificationDetailsFlow',
    inputSchema: EnhanceClassificationDetailsInputSchema,
    outputSchema: EnhanceClassificationDetailsOutputSchema,
  },
  async input => {
    const {output} = await enhanceClassificationDetailsPrompt(input);
    return output!;
  }
);
