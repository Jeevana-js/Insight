
'use server';
/**
 * @fileOverview An AI tutor that answers questions based on provided textbook context.
 *
 * - aiTutor - A function that handles answering a student's question.
 * - AiTutorInput - The input type for the aiTutor function.
 * - AiTutorOutput - The return type for the aiTutor function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {subjects} from '@/lib/data';

const AiTutorInputSchema = z.object({
  question: z.string().describe('The student\'s question.'),
  // We'll use the full textbook content for now. A vector DB could optimize this.
  // subjectSlug: z.string().describe('The slug of the subject being asked about.'),
});
export type AiTutorInput = z.infer<typeof AiTutorInputSchema>;

const AiTutorOutputSchema = z.object({
  answer: z
    .string()
    .describe('The AI tutor\'s answer to the student\'s question.'),
});
export type AiTutorOutput = z.infer<typeof AiTutorOutputSchema>;

// This is the public function that will be called by our server actions
export async function aiTutor(input: AiTutorInput): Promise<AiTutorOutput> {
  const {output} = await aiTutorFlow(input);
  if (!output) {
    throw new Error('The AI tutor failed to generate an answer.');
  }
  return output;
}

// For now, we'll hardcode the social science textbook content.
// In a real application, you might fetch this based on a subject slug.
const textbookContent = subjects.find(s => s.slug === 'social-science')?.textbookContent || '';

const prompt = ai.definePrompt({
  name: 'aiTutorPrompt',
  model: 'gemini-pro',
  input: {schema: AiTutorInputSchema},
  output: {schema: AiTutorOutputSchema},
  prompt: `You are an expert AI tutor for Class 10 Social Science. Your task is to answer the student's question based *only* on the provided textbook content. Do not use any external knowledge.

If the provided content does not contain the answer, state that the information is not available in the provided text. Keep your answer clear, concise, and helpful for a student.

--- TEXTBOOK CONTENT ---
${textbookContent}
--- END OF CONTENT ---

Question: {{{question}}}

Answer:`,
});

const aiTutorFlow = ai.defineFlow(
  {
    name: 'aiTutorFlow',
    inputSchema: AiTutorInputSchema,
    outputSchema: AiTutorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('Failed to get a response from the AI tutor prompt.');
    }
    return output;
  }
);
