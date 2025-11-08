'use server';

/**
 * @fileOverview Generates a daily personalized verse from the Qur'an or Hadith.
 *
 * - generateDailySpiritualVerse - A function that generates a daily personalized verse.
 * - GenerateDailySpiritualVerseInput - The input type for the generateDailySpiritualVerse function.
 * - GenerateDailySpiritualVerseOutput - The return type for the generateDailySpiritualVerse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDailySpiritualVerseInputSchema = z.object({
  userGoals: z
    .string()
    .describe("The user's goals, e.g., 'improve patience', 'increase gratitude'."),
  userProgress: z
    .string()
    .describe("The user's progress, e.g., 'consistent prayer', 'mindful eating'."),
  userMood: z.string().describe("The user's current mood, e.g., 'happy', 'stressed'."),
});
export type GenerateDailySpiritualVerseInput = z.infer<
  typeof GenerateDailySpiritualVerseInputSchema
>;

const GenerateDailySpiritualVerseOutputSchema = z.object({
  verse: z.string().describe('A verse from the Qur’an or Hadith.'),
  source: z.string().describe('The source of the verse (e.g., Qur’an [2:286] or Hadith).'),
  relevanceExplanation: z
    .string()
    .describe('Explanation of why the verse is relevant to the user.'),
});
export type GenerateDailySpiritualVerseOutput = z.infer<
  typeof GenerateDailySpiritualVerseOutputSchema
>;

export async function generateDailySpiritualVerse(
  input: GenerateDailySpiritualVerseInput
): Promise<GenerateDailySpiritualVerseOutput> {
  return generateDailySpiritualVerseFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateDailySpiritualVersePrompt',
  input: {schema: GenerateDailySpiritualVerseInputSchema},
  output: {schema: GenerateDailySpiritualVerseOutputSchema},
  prompt: `You are a spiritual guide providing personalized verses from the Qur'an or Hadith.

  Based on the user's current goals, progress, and mood, select a verse that provides guidance and inspiration.

  Goals: {{{userGoals}}}
  Progress: {{{userProgress}}}
  Mood: {{{userMood}}}

  Verse: {{verse}}
  Source: {{source}}
  Relevance Explanation: {{relevanceExplanation}}`,
});

const generateDailySpiritualVerseFlow = ai.defineFlow(
  {
    name: 'generateDailySpiritualVerseFlow',
    inputSchema: GenerateDailySpiritualVerseInputSchema,
    outputSchema: GenerateDailySpiritualVerseOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
