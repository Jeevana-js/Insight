'use server';
/**
 * @fileOverview Summarizes a chapter's content into key points.
 *
 * - summarizeChapter - A function that handles the chapter summarization process.
 * - SummarizeChapterInput - The input type for the summarizeChapter function.
 * - SummarizeChapterOutput - The return type for the summarizeChapter function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeChapterInputSchema = z.object({
  chapterContent: z.string().describe('The full content of the textbook chapter.'),
});
export type SummarizeChapterInput = z.infer<typeof SummarizeChapterInputSchema>;

const SummarizeChapterOutputSchema = z.object({
  summary: z.array(z.string()).describe('A concise summary of the chapter as a list of bullet points.'),
});
export type SummarizeChapterOutput = z.infer<typeof SummarizeChapterOutputSchema>;

export async function summarizeChapter(input: SummarizeChapterInput): Promise<SummarizeChapterOutput> {
  const { output } = await summarizeChapterFlow(input);
  if (!output) {
    throw new Error("Failed to get a response from the AI summarizer.");
  }
  return output;
}

const prompt = ai.definePrompt({
  name: 'summarizeChapterPrompt',
  input: {schema: SummarizeChapterInputSchema},
  output: {schema: SummarizeChapterOutputSchema},
  system: "You are an expert in creating educational content. Your responses MUST be in valid JSON format that adheres to the provided output schema.",
  prompt: `From the following textbook chapter, please generate a concise summary of the main topics, presented as a list of bullet points.

Chapter Content:
{{chapterContent}}
`,
});

const summarizeChapterFlow = ai.defineFlow(
  {
    name: 'summarizeChapterFlow',
    inputSchema: SummarizeChapterInputSchema,
    outputSchema: SummarizeChapterOutputSchema,
  },
  async input => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error("Failed to generate summary from AI.");
    }
    return output;
  }
);
