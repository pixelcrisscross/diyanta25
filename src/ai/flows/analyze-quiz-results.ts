'use server';

/**
 * @fileOverview AI flow for analyzing quiz results and providing personalized advice and resources.
 *
 * - analyzeQuizResults - Analyzes quiz responses and provides personalized advice.
 * - AnalyzeQuizResultsInput - The input type for the analyzeQuizResults function.
 * - AnalyzeQuizResultsOutput - The return type for the analyzeQuizResults function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeQuizResultsInputSchema = z.object({
  quizResponses: z
    .string()
    .describe(
      'The user quiz responses as a stringified JSON object. Each key in the JSON should be the question, and the value should be the user response.'
    ),
});
export type AnalyzeQuizResultsInput = z.infer<typeof AnalyzeQuizResultsInputSchema>;

const AnalyzeQuizResultsOutputSchema = z.object({
  analysis: z
    .string()
    .describe('A concise, 2-3 sentence summary of the quiz responses, identifying key areas of concern.'),
  detailedAnalysis: z.string().describe('A more detailed analysis of the quiz responses, expanding on the key findings.'),
  resources: z
    .array(
      z.object({
        name: z.string().describe('The name of the resource.'),
        url: z.string().describe('The URL for the resource.'),
      })
    )
    .describe('A list of resources that the user can use to get help.'),
});
export type AnalyzeQuizResultsOutput = z.infer<typeof AnalyzeQuizResultsOutputSchema>;

export async function analyzeQuizResults(input: AnalyzeQuizResultsInput): Promise<AnalyzeQuizResultsOutput> {
  return analyzeQuizResultsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeQuizResultsPrompt',
  input: {schema: AnalyzeQuizResultsInputSchema},
  output: {schema: AnalyzeQuizResultsOutputSchema},
  prompt: `You are a mental health expert. Analyze the following quiz responses. 
  1. Provide a short, 2-3 sentence 'analysis' summary of the key concerns.
  2. Provide a 'detailedAnalysis' that expands on the summary.
  3. Provide a list of 'resources' based on the identified areas of concern.
  
  Quiz Responses: {{{quizResponses}}}`,
});

const analyzeQuizResultsFlow = ai.defineFlow(
  {
    name: 'analyzeQuizResultsFlow',
    inputSchema: AnalyzeQuizResultsInputSchema,
    outputSchema: AnalyzeQuizResultsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
