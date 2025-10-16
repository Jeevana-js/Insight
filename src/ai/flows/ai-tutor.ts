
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
  citations: z
    .array(z.string())
    .optional()
    .default([])
    .describe('Optional direct quotes from the textbook content that support the answer.'),
  chapter: z
    .string()
    .optional()
    .describe('Optional chapter title where the information was found.'),
});

export type AiTutorOutput = z.infer<typeof AiTutorOutputSchema>;

// ✅ Main public function
export async function aiTutor(input: AiTutorInput): Promise<AiTutorOutput> {
  const output = await aiTutorFlow(input);
  if (!output) {
    return {
        answer: "Sorry, I could not get a response from the AI tutor.",
        citations: [],
        chapter: ''
    };
  }
  return output;
}

// ✅ Simplified, more reliable prompt
const prompt = ai.definePrompt({
  name: 'aiTutorPrompt',
  input: { schema: AiTutorInputSchema },
  output: { schema: AiTutorOutputSchema },
  prompt: `
You are an AI tutor for the subject "{{subjectName}}". 
Answer the student's question **only** using the information available in the textbook below.

If the answer is not found in the textbook, respond with:
"The information is not available in the provided textbook."

Provide your answer in a clear and educational style. You may include short quotes or references to support your explanation.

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
      let output = result?.output;

      // If model failed to return structured output, recover gracefully
      if (!output || !output.answer) {
        const fallbackText =
          result?.text?.trim() ||
          'Sorry, I could not generate a proper answer from the textbook content.';
        output = {
          answer: fallbackText,
          citations: [],
          chapter: '',
        };
      }

      return output;
    } catch (error) {
      console.error('AI Tutor Flow Error:', error);
      // Fallback response if AI or parsing fails entirely
      return {
        answer:
          'Sorry, something went wrong while generating the answer. Please try again later.',
        citations: [],
        chapter: '',
      };
    }
  }
);
