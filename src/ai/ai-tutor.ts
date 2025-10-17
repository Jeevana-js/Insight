
'use server';

import OpenAI from 'openai';
import { VectorDB } from './vectorDB';
import { getEmbeddings } from './embeddings';
import path from 'path';
import { loadPDF } from './embeddings';
import { z } from 'zod';


const AiTutorInputSchema = z.object({
  question: z.string(),
  // photoDataUri: z.string().optional(), // Image support can be added later
});
export type AiTutorInput = z.infer<typeof AiTutorInputSchema>;

const AiTutorOutputSchema = z.object({
    answer: z.string(),
});
export type AiTutorOutput = z.infer<typeof AiTutorOutputSchema>;

// --- Singleton setup for our AI Tutor ---
let tutor: AITutor | null = null;
let tutorPromise: Promise<AITutor> | null = null;

async function initializeTutor(): Promise<AITutor> {
    console.log("Initializing AI Tutor...");
    // We will use the social science textbook as the default for the tutor for now.
    const pdfPath = path.resolve(process.cwd(), './src/pdfs/class10_social_science.pdf');
    const pdfChunks = await loadPDF(pdfPath);
    console.log(`Loaded ${pdfChunks.length} chunks from PDF.`);
    
    const pdfEmbeddings = await getEmbeddings(pdfChunks);
    console.log(`Generated ${pdfEmbeddings.length} embeddings.`);

    const vectorDB = new VectorDB();
    const chunks = pdfChunks.map((text, i) => ({ text, embedding: pdfEmbeddings[i] })).filter(c => c.embedding);
    vectorDB.addChunks(chunks);
    console.log("Vector DB is ready.");

    return new AITutor(vectorDB);
}

function getTutor(): Promise<AITutor> {
    if (tutor) {
        return Promise.resolve(tutor);
    }
    if (!tutorPromise) {
        tutorPromise = initializeTutor().then(initializedTutor => {
            tutor = initializedTutor;
            return tutor;
        });
    }
    return tutorPromise;
}
// --- End Singleton setup ---


class AITutor {
  private vectorDB: VectorDB;
  private openai: OpenAI;

  constructor(vectorDB: VectorDB) {
    this.vectorDB = vectorDB;
    this.openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  }

  async answerQuestion(question: string): Promise<string> {
    // 1. Embed the user's question
    const qEmbeddingRes = await this.openai.embeddings.create({
      model: 'text-embedding-3-small',
      input: question,
    });
    const qEmbedding = qEmbeddingRes.data[0].embedding;

    // 2. Retrieve relevant chunks from the vector database
    const relevantChunks = this.vectorDB.search(qEmbedding, 3);
    
    if (relevantChunks.length === 0) {
        return "I could not find any relevant information in the textbook to answer your question. Please try rephrasing it.";
    }

    // 3. Build the prompt for the LLM
    const prompt = `
You are an expert AI tutor for Class 10 Social Science. Your task is to answer the student's question based *only* on the provided textbook content. Do not use any external knowledge.

If the provided content does not contain the answer, state that the information is not available in the provided text.

--- TEXTBOOK CONTENT ---
${relevantChunks.join('\n\n')}
--- END OF CONTENT ---

Question: ${question}

Answer clearly and concisely based only on the provided textbook content:
`;

    // 4. Generate the final answer
    try {
        const response = await this.openai.chat.completions.create({
            model: 'gpt-4-turbo',
            messages: [{ role: 'user', content: prompt }],
            temperature: 0.2, // Lower temperature for more factual answers
            max_tokens: 500,
        });

        return response.choices[0].message?.content || 'The AI could not generate an answer based on the provided content.';
    } catch (error) {
        console.error("Error calling OpenAI ChatCompletions:", error);
        return "Sorry, an unexpected error occurred while generating the answer. Please try again later.";
    }
  }
}

// This is the public function that will be called by our server actions/pages
export async function aiTutor(input: AiTutorInput): Promise<AiTutorOutput> {
    try {
        const tutorInstance = await getTutor();
        const answer = await tutorInstance.answerQuestion(input.question);
        return { answer };
    } catch (error) {
        console.error("Error in aiTutor function:", error);
        return {
            answer: "There was an error initializing the AI Tutor. Please check the server logs."
        }
    }
}
