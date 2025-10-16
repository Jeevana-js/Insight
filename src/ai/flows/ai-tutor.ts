
'use server';

/**
 * @fileOverview Provides an AI tutor that answers questions based on the content of a given textbook.
 *
 * - aiTutor - A function that handles the AI tutoring process.
 * - AiTutorInput - The input type for the aiTutor function.
 * - AiTutorOutput - The return type for the aiTutor function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiTutorInputSchema = z.object({
  textbookContent: z
    .string()
    .describe('The content of the official textbook.'),
  question: z.string().describe('The question from the student.'),
  subjectName: z.string().describe('The name of the subject.'),
  photoDataUri: z
    .string()
    .optional()
    .describe(
      "An optional photo related to the question, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AiTutorInput = z.infer<typeof AiTutorInputSchema>;

const AiTutorOutputSchema = z.object({
  answer: z.string().describe('The synthesized answer to the question.'),
});

export type AiTutorOutput = z.infer<typeof AiTutorOutputSchema>;

export async function aiTutor(input: AiTutorInput): Promise<AiTutorOutput> {
  const result = await aiTutorFlow(input);
  if (!result || !result.answer) {
    return { answer: "Sorry, I couldn't generate a proper answer at the moment." };
  }
  return result;
}

const prompt = ai.definePrompt({
  name: 'aiTutorPrompt',
  input: {schema: AiTutorInputSchema},
  output: {schema: AiTutorOutputSchema},
  prompt: `You are an AI tutor for a Class 10 student. Your task is to answer the student's question about the subject "{{subjectName}}" based **only** on the provided textbook content.

If the textbook content does not contain an answer, you must reply with the exact phrase: "The information is not available in the textbook."

Do not use any external knowledge. Do not add any conversational filler. Just provide the answer.

Textbook Content:
{{{textbookContent}}}

{{#if photoDataUri}}
Image context:
{{media url=photoDataUri}}
{{/if}}

Question: {{question}}`,
});

const aiTutorFlow = ai.defineFlow(
  {
    name: 'aiTutorFlow',
    inputSchema: AiTutorInputSchema,
    outputSchema: AiTutorOutputSchema,
    cache: {
      ttl: 60 * 60 * 24, // Cache for 24 hours
      key: (input) => JSON.stringify(input),
    },
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      return { answer: "Sorry, I was unable to generate an answer from the provided content." };
    }
    return output;
  }
);
