
'use server';

/**
 * @fileOverview A robust and fault-tolerant AI Tutor that can handle various response formats.
 * It uses a flexible prompt to encourage synthesized answers and gracefully falls back
 * from structured JSON to raw text to ensure a response is always provided.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiTutorInputSchema = z.object({
  textbookContent: z.string().describe('The content of the official textbook.'),
  question: z.string().describe('The question from the student.'),
  subjectName: z.string().describe('The name of the subject.'),
  photoDataUri: z
    .string()
    .optional()
    .describe(
      "An optional photo related to the question, as a data URI. Format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AiTutorInput = z.infer<typeof AiTutorInputSchema>;

const AiTutorOutputSchema = z.object({
  answer: z.string().describe('A clear, accurate answer to the question.'),
});
export type AiTutorOutput = z.infer<typeof AiTutorOutputSchema>;

/**
 * Main public function to interact with the AI Tutor.
 * @param input The input data for the AI Tutor.
 * @returns A promise that resolves to the AI's answer.
 */
export async function aiTutor(input: AiTutorInput): Promise<AiTutorOutput> {
  return aiTutorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiTutorPrompt',
  model: 'gemini-pro',
  input: { schema: AiTutorInputSchema },
  output: { schema: AiTutorOutputSchema },
  prompt: `
You are an expert AI tutor for the subject "{{subjectName}}". Your goal is to provide a helpful and accurate answer based *only* on the provided textbook content.

- Read the student's question carefully.
- Analyze the entire textbook content to find relevant information. Synthesize information from multiple parts of the text if necessary to form a complete answer. Do not just search for quotes.
- Provide a clear, educational, and comprehensive response.
- If the question is completely unrelated to the textbook (e.g., asking about physics in a history textbook), your response should be: "The information to answer this question is not available in the provided textbook."

Textbook Content:
---
{{textbookContent}}
---

{{#if photoDataUri}}
Photo related to the question:
{{media url=photoDataUri}}
{{/if}}

Student's Question: "{{question}}"
`,
});

const aiTutorFlow = ai.defineFlow(
  {
    name: 'aiTutorFlow',
    inputSchema: AiTutorInputSchema,
    outputSchema: AiTutorOutputSchema,
  },
  async (input) => {
    try {
      const result = await prompt(input);
      const output = result.output;

      // Happy path: AI returns a valid, structured answer.
      if (output?.answer) {
        return output;
      }
      
      // Fallback 1: AI returns raw text instead of JSON.
      // This is common for simple answers or fallback messages.
      const rawText = result.text;
      if (rawText && rawText.trim()) {
        return { answer: rawText.trim() };
      }

      // Fallback 2: AI returns no structured output and no text.
      // This indicates it could not generate a response.
      console.warn("AI Tutor Flow: AI returned no usable output or text.", { result });
      return {
        answer: "I am sorry, but I could not generate an answer from the provided textbook content for that question. Please try rephrasing it.",
      };

    } catch (err) {
      console.error("AI Tutor Flow Error:", err);
      // This catches underlying API errors (e.g., auth, network, invalid request).
      return {
        answer: 'Sorry, something went wrong while generating the answer. Please check the configuration and try again later.',
      };
    }
  }
);
