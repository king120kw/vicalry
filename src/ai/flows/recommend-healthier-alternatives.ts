'use server';

/**
 * @fileOverview Recommends healthier alternatives to a scanned product.
 *
 * - recommendHealthierAlternatives - A function that handles the recommendation process.
 * - RecommendHealthierAlternativesInput - The input type for the recommendHealthierAlternatives function.
 * - RecommendHealthierAlternativesOutput - The return type for the recommendHealthierAlternatives function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendHealthierAlternativesInputSchema = z.object({
  productName: z.string().describe('The name of the product scanned.'),
  nutritionFacts: z.string().describe('The nutrition facts of the product scanned.'),
});
export type RecommendHealthierAlternativesInput = z.infer<typeof RecommendHealthierAlternativesInputSchema>;

const RecommendHealthierAlternativesOutputSchema = z.object({
  healthierAlternatives: z.array(
    z.object({
      name: z.string().describe('The name of the healthier alternative.'),
      reason: z.string().describe('The reason why this product is a healthier alternative.'),
    })
  ).describe('A list of healthier alternatives to the scanned product.'),
});
export type RecommendHealthierAlternativesOutput = z.infer<typeof RecommendHealthierAlternativesOutputSchema>;

export async function recommendHealthierAlternatives(input: RecommendHealthierAlternativesInput): Promise<RecommendHealthierAlternativesOutput> {
  return recommendHealthierAlternativesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendHealthierAlternativesPrompt',
  input: {schema: RecommendHealthierAlternativesInputSchema},
  output: {schema: RecommendHealthierAlternativesOutputSchema},
  prompt: `You are an AI assistant specialized in recommending healthier alternatives to food products.

  Based on the following product name and nutrition facts, suggest up to 3 healthier alternatives.

  Product Name: {{{productName}}}
  Nutrition Facts: {{{nutritionFacts}}}

  Format your response as a list of JSON objects, each containing the 'name' of the alternative and a 'reason' why it is healthier.
  `,
});

const recommendHealthierAlternativesFlow = ai.defineFlow(
  {
    name: 'recommendHealthierAlternativesFlow',
    inputSchema: RecommendHealthierAlternativesInputSchema,
    outputSchema: RecommendHealthierAlternativesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

