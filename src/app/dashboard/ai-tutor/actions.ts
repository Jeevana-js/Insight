
'use server';

import { aiTutor, type AiTutorInput } from '@/ai/ai-tutor';

/**
 * A Server Action that securely calls the AI Tutor on the server.
 * @param input The input for the AI Tutor.
 * @returns The output from the AI Tutor, or an error object.
 */
export async function askAiTutor(input: AiTutorInput) {
  try {
    const result = await aiTutor(input);
    return { answer: result.answer };
  } catch (error: any) {
    console.error("AI Tutor Error:", error.message);
    if (error.message && (error.message.includes('429') || /quota/i.test(error.message))) {
        return { error: 'quota_exceeded' };
    }
    return { error: 'An unexpected error occurred.' };
  }
}
