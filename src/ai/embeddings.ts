
import { PDFLoader } from "langchain/document_loaders/fs/pdf";
import { RecursiveCharacterTextSplitter } from "langchain/text_splitter";
import type { Document } from "langchain/document";

/**
 * Loads a PDF from the given file path and splits it into smaller documents.
 * @param filePath The path to the PDF file.
 * @returns A promise that resolves to an array of Document objects.
 */
export async function loadAndChunkPDF(filePath: string): Promise<Document[]> {
  try {
    const loader = new PDFLoader(filePath, {
        splitPages: false, // Process the document as a whole
    });

    const docs = await loader.load();

    const textSplitter = new RecursiveCharacterTextSplitter({
      chunkSize: 1000,
      chunkOverlap: 200,
    });

    const chunkedDocs = await textSplitter.splitDocuments(docs);
    
    return chunkedDocs;
  } catch (error) {
    console.error(`Failed to load or chunk PDF from ${filePath}`, error);
    throw new Error("PDF processing failed.");
  }
}
