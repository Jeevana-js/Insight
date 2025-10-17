
import { MemoryVectorStore } from "langchain/vectorstores/memory";
import { OpenAIEmbeddings } from "@langchain/openai";
import type { Document } from "langchain/document";

export class VectorDB {
  private store: MemoryVectorStore | null = null;
  private isInitialized: boolean = false;

  constructor() {
    // Initialization is deferred to an async method
  }

  /**
   * Initializes the vector store and adds documents to it.
   * @param docs An array of Document objects to add to the store.
   */
  async addDocuments(docs: Document[]) {
    if (this.isInitialized) {
      console.warn("VectorDB has already been initialized. Skipping re-initialization.");
      return;
    }
    
    const embeddings = new OpenAIEmbeddings({ 
        modelName: "text-embedding-3-small",
        openAIApiKey: process.env.OPENAI_API_KEY 
    });

    this.store = await MemoryVectorStore.fromDocuments(docs, embeddings);
    this.isInitialized = true;
    console.log("MemoryVectorStore initialized successfully.");
  }

  /**
   * Searches for documents similar to a query.
   * @param query The search query string.
   * @param topK The number of top results to return.
   * @returns A promise that resolves to an array of relevant documents.
   */
  async search(query: string, topK = 3): Promise<Document[]> {
    if (!this.isInitialized || !this.store) {
      throw new Error("VectorDB is not initialized. Call addDocuments() first.");
    }
    
    const results = await this.store.similaritySearch(query, topK);
    return results;
  }
}
