
'use server';

/**
 * @fileOverview A robust and fault-tolerant AI Tutor that uses a simple RAG-like
 * pattern. It searches for relevant text chunks from the textbook content before
 * sending them to the LLM to generate an answer grounded in the provided text.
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
  input: { schema: AiTutorInputSchema.extend({ relevantContent: z.string() }) },
  output: { schema: AiTutorOutputSchema },
  prompt: `
You are an expert AI tutor for the subject "{{subjectName}}". Your goal is to provide a helpful and accurate answer based *only* on the provided relevant textbook content below.

- Read the student's question carefully.
- Analyze the provided relevant content to find the answer. Synthesize information if necessary to form a complete response.
- Do not use any information outside of the provided content.
- If the question cannot be answered from the provided content, your response should be: "The information to answer this question is not available in the provided textbook."

Relevant Textbook Content:
---
{{relevantContent}}
---

{{#if photoDataUri}}
Photo related to the question:
{{media url=photoDataUri}}
{{/if}}

Student's Question: "{{question}}"
`,
});

/**
 * A simple retrieval function to find relevant paragraphs from the textbook.
 * This acts as a basic RAG (Retrieval-Augmented Generation) step.
 * @param textbookContent The full content of the textbook.
 * @param question The user's question.
 * @returns A string containing the most relevant paragraphs.
 */
function findRelevantContent(textbookContent: string, question: string): string {
  const paragraphs = textbookContent.split('\n\n').filter(p => p.trim().length > 10);
  const questionKeywords = question.toLowerCase().split(/\s+/).filter(kw => kw.length > 3);
  
  const scoredParagraphs = paragraphs.map(p => {
    let score = 0;
    const lowerP = p.toLowerCase();
    for (const keyword of questionKeywords) {
      if (lowerP.includes(keyword)) {
        score++;
      }
    }
    return { paragraph: p, score };
  });

  const relevantParagraphs = scoredParagraphs
    .filter(sp => sp.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5) // Take top 5 most relevant paragraphs
    .map(sp => sp.paragraph);

  if (relevantParagraphs.length === 0) {
    // If no keywords match, fall back to sending the whole content as a last resort
    return textbookContent;
  }
  
  return relevantParagraphs.join('\n\n');
}


const aiTutorFlow = ai.defineFlow(
  {
    name: 'aiTutorFlow',
    inputSchema: AiTutorInputSchema,
    outputSchema: AiTutorOutputSchema,
  },
  async (input) => {
    try {
      // 1. Retrieve: Find the most relevant content from the textbook.
      const relevantContent = findRelevantContent(input.textbookContent, input.question);

      // 2. Generate: Call the AI with the question and the retrieved content.
      const result = await prompt({
        ...input,
        relevantContent,
      });

      const output = result.output;

      if (output?.answer) {
        return output;
      }
      
      const rawText = result.text;
      if (rawText && rawText.trim()) {
        return { answer: rawText.trim() };
      }

      console.warn("AI Tutor Flow: AI returned no usable output or text.", { result });
      return {
        answer: "I am sorry, but I could not generate an answer from the provided textbook content for that question. Please try rephrasing it.",
      };

    } catch (err) {
      console.error("AI Tutor Flow Error:", err);
      // Provide a more specific error message to the user
      return {
        answer: 'Sorry, something went wrong while generating the answer. Please check the configuration and try again later.',
      };
    }
  }
);
