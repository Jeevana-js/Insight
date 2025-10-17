
import { IndexFlatL2 } from 'faiss-node';

interface Chunk {
  text: string;
  embedding: number[];
}

export class VectorDB {
  private index: IndexFlatL2;
  private chunks: Chunk[];
  private isInitialized: boolean = false;

  // text-embedding-3-small uses 1536 dimensions
  constructor(dimension: number = 1536) { 
    this.index = new IndexFlatL2(dimension);
    this.chunks = [];
  }

  addChunks(chunks: Chunk[]) {
    this.chunks.push(...chunks);
    const vectors = chunks.map(c => Float32Array.from(c.embedding));
    if (vectors.length > 0) {
        this.index.add(vectors);
        this.isInitialized = true;
    }
  }

  search(queryEmbedding: number[], topK = 3): string[] {
    if (!this.isInitialized || this.chunks.length === 0) {
        return [];
    }
    const xq = Float32Array.from(queryEmbedding);
    const { labels } = this.index.search(xq, topK);
    // faiss-node can return -1 for labels if there are fewer items than topK
    return labels.filter(i => i !== -1 && this.chunks[i]).map(i => this.chunks[i].text);
  }
}
