
import fs from 'fs';
import pdf from 'pdf-parse';
import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// Load and chunk PDF text
export async function loadPDF(filePath: string) {
  const dataBuffer = fs.readFileSync(filePath);
  const pdfData = await pdf(dataBuffer);

  // Split into chunks (e.g., by paragraphs or character count)
  const chunks = pdfData.text
    .split('\n\n') // Split by double newline, a common paragraph separator
    .map(chunk => chunk.trim())
    .filter(chunk => chunk.length > 50); // Filter out very short chunks

  return chunks;
}

// Get embeddings for each chunk
export async function getEmbeddings(chunks: string[]) {
  const embeddings = [];
  for (const chunk of chunks) {
    try {
        const res = await openai.embeddings.create({
            model: 'text-embedding-3-small', // Using a smaller, efficient model
            input: chunk,
        });
        embeddings.push(res.data[0].embedding);
    } catch(error) {
        console.error("Error generating embedding for chunk:", chunk.substring(0,100), error);
        // Skip chunk on error
    }
  }
  return embeddings;
}
