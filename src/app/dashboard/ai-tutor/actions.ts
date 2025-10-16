
'use server';

import { aiTutor, type AiTutorInput } from '@/ai/flows/ai-tutor';

/**
 * A Server Action that securely calls the AI Tutor flow on the server.
 * @param input The input for the AI Tutor flow.
 * @returns The output from the AI Tutor.
 */
export async function askAiTutor(input: AiTutorInput) {
  return await aiTutor(input);
}
