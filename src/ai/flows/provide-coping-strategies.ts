// src/ai/flows/provide-coping-strategies.ts
'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing coping strategies based on quiz results.
 *
 * - provideCopingStrategies - A function that takes quiz results as input and returns tailored coping strategies.
 * - ProvideCopingStrategiesInput - The input type for the provideCopingStrategies function.
 * - ProvideCopingStrategiesOutput - The return type for the provideCopingStrategies function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProvideCopingStrategiesInputSchema = z.object({
  quizResults: z.string().describe('The results from the mental health quiz.'),
});
export type ProvideCopingStrategiesInput = z.infer<typeof ProvideCopingStrategiesInputSchema>;

const ProvideCopingStrategiesOutputSchema = z.object({
  copingStrategies: z
    .string()
    .describe('A list of coping strategies tailored to the quiz results.'),
});
export type ProvideCopingStrategiesOutput = z.infer<typeof ProvideCopingStrategiesOutputSchema>;

export async function provideCopingStrategies(
  input: ProvideCopingStrategiesInput
): Promise<ProvideCopingStrategiesOutput> {
  return provideCopingStrategiesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'provideCopingStrategiesPrompt',
  input: {schema: ProvideCopingStrategiesInputSchema},
  output: {schema: ProvideCopingStrategiesOutputSchema},
  prompt: `Based on the following quiz results: {{{quizResults}}}, provide a list of coping strategies and techniques the user can employ to proactively manage their mental well-being.  Tailor the advice to the specific issues identified in the quiz results.`,
});

const provideCopingStrategiesFlow = ai.defineFlow(
  {
    name: 'provideCopingStrategiesFlow',
    inputSchema: ProvideCopingStrategiesInputSchema,
    outputSchema: ProvideCopingStrategiesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
