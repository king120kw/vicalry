'use server';
/**
 * @fileOverview AI-powered food detection and analysis flow.
 *
 * - analyzeFoodFromCamera - Analyzes an image of food to identify the food and provide nutritional information.
 * - AnalyzeFoodFromCameraInput - The input type for the analyzeFoodFromCamera function.
 * - AnalyzeFoodFromCameraOutput - The return type for the analyzeFoodFromCamera function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeFoodFromCameraInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of food, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AnalyzeFoodFromCameraInput = z.infer<typeof AnalyzeFoodFromCameraInputSchema>;

const AnalyzeFoodFromCameraOutputSchema = z.object({
  foodName: z.string().describe('The identified name of the food.'),
  calories: z.number().describe('The estimated calorie count of the food.'),
  nutritionInformation: z
    .string()
    .describe('Detailed nutritional information about the food.'),
  suitable: z.boolean().describe('Whether the food is suitable for the user.'),
});
export type AnalyzeFoodFromCameraOutput = z.infer<typeof AnalyzeFoodFromCameraOutputSchema>;

export async function analyzeFoodFromCamera(
  input: AnalyzeFoodFromCameraInput
): Promise<AnalyzeFoodFromCameraOutput> {
  return analyzeFoodFromCameraFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeFoodFromCameraPrompt',
  input: {schema: AnalyzeFoodFromCameraInputSchema},
  output: {schema: AnalyzeFoodFromCameraOutputSchema},
  prompt: `You are an AI assistant specialized in food recognition and nutrition analysis. Analyze the provided image of food and provide the following information:

1.  **Food Name:** Identify the food item in the image.
2.  **Calories:** Estimate the calorie count of the food.
3.  **Nutrition Information:** Give a brief overview of the nutritional content of the food (e.g., protein, carbohydrates, fats).
4.  **Suitability:** Determine whether the food is suitable for a user who wants to maintain a balanced diet.

Here is the image of the food: {{media url=photoDataUri}}

Ensure that the output is well-structured and easy to understand. Consider factors such as portion size and ingredients when estimating calories and nutritional information.  Make a determination as to whether the food is suitable or not, and set the "suitable" output field appropriately.
`,
});

const analyzeFoodFromCameraFlow = ai.defineFlow(
  {
    name: 'analyzeFoodFromCameraFlow',
    inputSchema: AnalyzeFoodFromCameraInputSchema,
    outputSchema: AnalyzeFoodFromCameraOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
