
'use server';
/**
 * @fileOverview Generates a quiz from the official textbook.
 *
 * - generateQuiz - A function that handles the quiz generation process.
 * - GenerateQuizInput - The input type for the generateQuiz function.
 * - GenerateQuizOutput - The return type for the generateQuiz function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateQuizInputSchema = z.object({
  textbookContent: z.string().describe('The content of the official textbook.'),
});
export type GenerateQuizInput = z.infer<typeof GenerateQuizInputSchema>;

const GenerateQuizOutputSchema = z.object({
  flashcards: z.array(z.object({
    front: z.string().describe('The front of the flashcard, containing a key term or a question.'),
    back: z.string().describe('The back of the flashcard, containing the definition or answer.'),
  })).describe('An array of flashcards generated from the textbook content.'),
});
export type GenerateQuizOutput = z.infer<typeof GenerateQuizOutputSchema>;

export async function generateQuiz(input: GenerateQuizInput): Promise<GenerateQuizOutput> {
  return generateQuizFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateQuizPrompt',
  input: {schema: GenerateQuizInputSchema},
  output: {schema: GenerateQuizOutputSchema},
  prompt: `You are a flashcard generator. Your task is to create a set of flashcards based **only** on the provided official textbook content. You must not use any external knowledge.

First, identify the key concepts, definitions, and important facts from the text. Then, for each key point, create a flashcard with a 'front' and a 'back'.

- The 'front' should contain a question, a key term, or a concept.
- The 'back' should contain the corresponding answer, definition, or explanation, sourced directly from the textbook.

Extract at least 5 key points and create flashcards for them.

Textbook Content:
{{{textbookContent}}}
`,
});

const generateQuizFlow = ai.defineFlow(
  {
    name: 'generateQuizFlow',
    inputSchema: GenerateQuizInputSchema,
    outputSchema: GenerateQuizOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
