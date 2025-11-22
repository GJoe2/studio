'use server';

import {
  suggestOptimalTime,
  type IntelligentTimeSuggestionsInput,
  type IntelligentTimeSuggestionsOutput,
} from '@/ai/flows/intelligent-time-suggestions';
import { calendarDataForAI, timerUsageDataForAI } from '@/lib/data';

export async function getIntelligentTimeSuggestion(
  taskDescription: string,
  durationEstimate: number
): Promise<{
  success: boolean;
  data?: IntelligentTimeSuggestionsOutput;
  error?: string;
}> {
  try {
    const input: IntelligentTimeSuggestionsInput = {
      calendarData: calendarDataForAI,
      timerUsageData: timerUsageDataForAI,
      taskDescription,
      durationEstimate,
    };
    const result = await suggestOptimalTime(input);
    return { success: true, data: result };
  } catch (error) {
    console.error('Error getting intelligent time suggestion:', error);
    return { success: false, error: 'Failed to get a suggestion from AI.' };
  }
}
