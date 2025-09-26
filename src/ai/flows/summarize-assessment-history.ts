// Summarize assessment history
'use server';
/**
 * @fileOverview Summarizes the user's assessment history.
 *
 * - summarizeAssessmentHistory - A function that summarizes the assessment history.
 * - SummarizeAssessmentHistoryInput - The input type for the summarizeAssessmentHistory function.
 * - SummarizeAssessmentHistoryOutput - The return type for the summarizeAssessmentHistory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeAssessmentHistoryInputSchema = z.object({
  assessmentHistory: z.string().describe('The assessment history of the user.'),
});
export type SummarizeAssessmentHistoryInput = z.infer<typeof SummarizeAssessmentHistoryInputSchema>;

const SummarizeAssessmentHistoryOutputSchema = z.object({
  summary: z.string().describe('The summary of the assessment history.'),
});
export type SummarizeAssessmentHistoryOutput = z.infer<typeof SummarizeAssessmentHistoryOutputSchema>;

export async function summarizeAssessmentHistory(input: SummarizeAssessmentHistoryInput): Promise<SummarizeAssessmentHistoryOutput> {
  return summarizeAssessmentHistoryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeAssessmentHistoryPrompt',
  input: {schema: SummarizeAssessmentHistoryInputSchema},
  output: {schema: SummarizeAssessmentHistoryOutputSchema},
  prompt: `You are an AI assistant that summarizes a user's assessment history, highlighting trends and patterns in their emotional well-being.

  Assessment History: {{{assessmentHistory}}}
  \n  Summary: `,
});

const summarizeAssessmentHistoryFlow = ai.defineFlow(
  {
    name: 'summarizeAssessmentHistoryFlow',
    inputSchema: SummarizeAssessmentHistoryInputSchema,
    outputSchema: SummarizeAssessmentHistoryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
