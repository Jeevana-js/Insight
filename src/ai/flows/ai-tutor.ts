
'use server';

/**
 * @fileOverview Stable version of the AI Tutor.
 * This version prevents "Could not generate AI summary" or "No output from AI Tutor" errors
 * by simplifying the AI output schema, loosening strict JSON validation,
 * and adding safe fallback handling.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Input schema for the AI Tutor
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

// Simplified output schema, focusing on the core answer
const AiTutorOutputSchema = z.object({
  answer: z.string().describe('A clear, accurate answer to the question.'),
});
export type AiTutorOutput = z.infer<typeof AiTutorOutputSchema>;

/**
 * Main public function to interact with the AI Tutor.
 * It takes the student's question and textbook content and returns an answer.
 * @param input The input data for the AI Tutor.
 * @returns A promise that resolves to the AI's answer.
 */
export async function aiTutor(input: AiTutorInput): Promise<AiTutorOutput> {
  return aiTutorFlow(input);
}

// A more reliable prompt that guides the AI effectively
const prompt = ai.definePrompt({
  name: 'aiTutorPrompt',
  model: 'gemini-1.5-flash-latest',
  input: { schema: AiTutorInputSchema },
  output: { schema: AiTutorOutputSchema },
  prompt: `
You are an expert AI tutor for the subject "{{subjectName}}". 
Your task is to answer the student's question accurately and concisely, using **only** the information available in the textbook content provided below.

- If the answer can be found in the textbook, synthesize the information and provide a clear, educational response.
- If the answer is definitively NOT in the textbook, your entire response must be ONLY: "The information is not available in the provided textbook."
- Do not use any external knowledge. Stick strictly to the provided text.

Textbook Content:
---
{{textbookContent}}
---

{{#if photoDataUri}}
Image context (if relevant):
{{media url=photoDataUri}}
{{/if}}

Student's Question: "{{question}}"
`,
});

// A safe and fault-tolerant flow to handle AI responses
const aiTutorFlow = ai.defineFlow(
  {
    name: 'aiTutorFlow',
    inputSchema: AiTutorInputSchema,
    outputSchema: AiTutorOutputSchema,
  },
  async (input) => {
    try {
      const result = await prompt(input);
      
      // If the model returned structured JSON output, use it
      if (result?.output?.answer) {
        return result.output;
      }

      // Fallback: If the model returned raw text, use that as the answer.
      // This makes the flow resilient to formatting variations from the AI.
      const answerText = result?.text?.trim();
      if (answerText) {
        return { answer: answerText };
      }
      
      // If no output and no text, return a clear message.
      return {
        answer: "Sorry, I could not generate an answer from the provided textbook content. Please try rephrasing your question.",
      };

    } catch (err) {
      console.error('AI Tutor Flow Error:', err);
      // This will catch underlying API errors (e.g., auth issues, network problems)
      return {
        answer: 'Sorry, something went wrong while generating the answer. Please check the configuration and try again later.',
      };
    }
  }
);
