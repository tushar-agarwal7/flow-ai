export type Memory = {
  documentId: string;
  chunks: Array<{
    content: string;
    isRelevant: boolean;
    score: number;
  }>;
  score: number;
  metadata: Record<string, any>;
  title: string;
  createdAt: string;
  updatedAt: string;
};

export type SearchResponse = {
  results: Memory[];
  total: number;
  timing: number;
};

export type Message = {
  role: 'user' | 'assistant';
  content: string;
  context?: Memory[];
}; 