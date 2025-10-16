
'use server';

/**
 * @fileOverview Stable version of the AI Tutor.
 * This version prevents "Could not generate AI summary" or "No output from AI Tutor" errors
 * by simplifying the AI output schema, loosening strict JSON validation,
 * and adding safe fallback handling.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// ✅ Input schema (no changes)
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

// ✅ Simplified output schema – only the answer field is required
const AiTutorOutputSchema = z.object({
  answer: z.string().describe('A clear, accurate answer to the question.'),
});

export type AiTutorOutput = z.infer<typeof AiTutorOutputSchema>;

// ✅ Main public function
export async function aiTutor(input: AiTutorInput): Promise<AiTutorOutput> {
  return aiTutorFlow(input);
}

// ✅ Simplified, more reliable prompt
const prompt = ai.definePrompt({
  name: 'aiTutorPrompt',
  model: 'gemini-1.5-flash-latest',
  input: { schema: AiTutorInputSchema },
  output: { schema: AiTutorOutputSchema },
  prompt: `
You are an AI tutor for the subject "{{subjectName}}". 
Answer the student's question **only** using the information available in the textbook below.

If the answer is found in the textbook, provide a clear and educational response.
If the answer is NOT in the textbook, your entire response must be ONLY: "The information is not available in the provided textbook."

Textbook Content:
{{{textbookContent}}}

{{#if photoDataUri}}
Image context:
{{media url=photoDataUri}}
{{/if}}

Question: {{question}}
`,
});

// ✅ Safe and fault-tolerant flow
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
    try {
      const result = await prompt(input);
      console.log('🧠 AI raw result:', JSON.stringify(result, null, 2));

      // If the model returned structured output, use it
      if (result?.output && result.output.answer) {
        return result.output;
      }

      // Otherwise, use raw text as answer
      const answerText = result?.text?.trim() || 
        'Sorry, could not generate an answer from the textbook content.';

      return {
        answer: answerText,
      };

    } catch (err) {
      console.error('AI Tutor Flow Error:', err);
      return {
        answer: 'Sorry, something went wrong while generating the answer. Please try again later.',
      };
    }
  }
);
