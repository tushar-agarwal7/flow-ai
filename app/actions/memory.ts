'use server';

import { getSessionUser } from "@/lib/auth/auth";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { headers } from "next/headers";
import fetch from 'node-fetch';
import https from 'https';
import { Memory, SearchResponse } from "@/types/memory";

const SUPERMEMORY_API_KEY = process.env.SUPERMEMORY_API_KEY;
const SUPERMEMORY_API_URL = "https://v2.api.supermemory.ai";
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

if (!GEMINI_API_KEY) {
  throw new Error("Missing GEMINI_API_KEY environment variable");
}

// Initialize Gemini
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

// Initialize rate limiting
const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});

const ratelimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(10, "1 m"),
  analytics: true,
});

// Create a custom agent that ignores SSL certificate errors
const agent = new https.Agent({
  rejectUnauthorized: false
});

type ApiResponse = {
  success: boolean;
  error?: string;
  data?: any;
};

type ChatResponse = {
  success: boolean;
  error?: string;
  answer?: string;
  context?: Memory[];
};

export async function addMemory(type: 'url' | 'pdf' | 'document' | 'text', content: string, metadata?: any): Promise<ApiResponse> {
  try {
    const user = await getSessionUser();
    if (!user?.companyId) {
      return { success: false, error: 'No company ID found' };
    }

    if (!SUPERMEMORY_API_KEY) {
      return { success: false, error: 'API key not configured' };
    }

    const response = await fetch(`${SUPERMEMORY_API_URL}/add`, {
      method: 'POST',
      headers: {
        'x-api-key': SUPERMEMORY_API_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        content,
        type,
        metadata: {
          ...metadata,
          companyId: user.companyId,
        },
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return { 
        success: false, 
        error: `Failed to add memory: ${response.status}` 
      };
    }

    const data = await response.json();
    return { success: true, data };
  } catch (error) {
    console.error('Error adding memory:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Failed to add memory' 
    };
  }
}

export async function searchMemories(query: string): Promise<SearchResponse> {
  try {
    console.log(query);
    console.log(SUPERMEMORY_API_KEY);
  
    const response = await fetch(`${SUPERMEMORY_API_URL}/search`, {
      method: "POST",
      headers: {
        "x-api-key": SUPERMEMORY_API_KEY!,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ q: query }),
    });

    if (!response.ok) {
      throw new Error(`Failed to search memories: ${response.status}`);
    }

    const data = await response.json() as SearchResponse;
    return data;
  } catch (error) {
    console.error("Error searching memories:", error);
    throw error;
  }
}

export async function chatWithMemories(message: string): Promise<{
  success: boolean;
  answer?: string;
  context?: Memory[];
  error?: string;
}> {
  try {
    const memories = await searchMemories(message);
    console.log(memories.results[0].chunks[0].content);
    // Get the model
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    // Prepare the context from memories
    const context = memories.results
      .flatMap(memory => memory.chunks
        .filter(chunk => chunk.isRelevant)
        .map(chunk => chunk.content)
      )
      .join('\n\n');

    // Create the prompt
    const prompt = `You are a helpful AI assistant. Use the following context to answer the question. If the context doesn't contain relevant information, say so.

Context:
${context}

Question: ${message}

Answer in a helpful, professional tone. Use markdown formatting when appropriate.`;

    // Generate response
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const answer = response.text();

    return {
      success: true,
      answer,
      context: memories.results
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to generate response"
    };
  }
} 