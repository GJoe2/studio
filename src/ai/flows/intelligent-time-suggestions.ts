'use server';

/**
 * @fileOverview A flow for suggesting optimal times for scheduling tasks based on user data.
 *
 * - suggestOptimalTime - A function that suggests the best time for a task.
 * - IntelligentTimeSuggestionsInput - The input type for suggestOptimalTime function.
 * - IntelligentTimeSuggestionsOutput - The return type for suggestOptimalTime function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IntelligentTimeSuggestionsInputSchema = z.object({
  calendarData: z
    .string()
    .describe(
      'The user calendar data, including event details, dates, times, and durations.  Must be in JSON format.'
    ),
  timerUsageData: z
    .string()
    .describe(
      'The user timer usage data, including task names, start times, end times and durations. Must be in JSON format.'
    ),
  taskDescription: z.string().describe('The description of the task to schedule.'),
  durationEstimate: z
    .number()
    .describe('Estimated duration of the task in minutes.'),
});
export type IntelligentTimeSuggestionsInput = z.infer<
  typeof IntelligentTimeSuggestionsInputSchema
>;

const IntelligentTimeSuggestionsOutputSchema = z.object({
  suggestedTime: z.string().describe('The suggested optimal time to schedule the task.'),
  reasoning: z
    .string()
    .describe('The reasoning behind the suggested time, based on the user data.'),
});
export type IntelligentTimeSuggestionsOutput = z.infer<
  typeof IntelligentTimeSuggestionsOutputSchema
>;

export async function suggestOptimalTime(
  input: IntelligentTimeSuggestionsInput
): Promise<IntelligentTimeSuggestionsOutput> {
  return intelligentTimeSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'intelligentTimeSuggestionsPrompt',
  input: {schema: IntelligentTimeSuggestionsInputSchema},
  output: {schema: IntelligentTimeSuggestionsOutputSchema},
  prompt: `You are an intelligent scheduling assistant. You are given the following data about the user:

Calendar Data: {{{calendarData}}}

Timer Usage Data: {{{timerUsageData}}}

Task Description: {{{taskDescription}}}

Estimated Duration: {{{durationEstimate}}} minutes

Based on this data, suggest an optimal time to schedule the task. Provide a brief explanation of your reasoning.

Output MUST be in JSON format.
`,
});

const intelligentTimeSuggestionsFlow = ai.defineFlow(
  {
    name: 'intelligentTimeSuggestionsFlow',
    inputSchema: IntelligentTimeSuggestionsInputSchema,
    outputSchema: IntelligentTimeSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
