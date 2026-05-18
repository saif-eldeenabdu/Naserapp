export interface BiasAnalysis {
  biasScore: number;
  biasLevel: "Low" | "Moderate" | "High" | "Very High";
  affiliations: string[];
  historicalContext: string;
  detailedAnalysis: {
    politicalBias: string;
    sourceCredibility: string;
    languageAnalysis: string;
    factualAccuracy: string;
  };
  summary: string;
  analyzedAt: string;
}

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  sourceMaterial?: string;
  authorName?: string;
  analysis?: BiasAnalysis;
  timestamp: number;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  createdAt: number;
  updatedAt: number;
}
