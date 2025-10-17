
'use server';

import { aiTutor, type AiTutorInput } from '@/ai/ai-tutor';

/**
 * A Server Action that securely calls the AI Tutor on the server.
 * @param input The input for the AI Tutor.
 * @returns The output from the AI Tutor.
 */
export async function askAiTutor(input: AiTutorInput) {
  return await aiTutor(input);
}
