/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI, Type } from "@google/genai";
import { ComparisonResult, Product } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const modelName = "gemini-3-flash-preview";

export async function searchAndCompare(query: string): Promise<ComparisonResult[]> {
  const prompt = `Search for the product: "${query}". 
  1. Find these products on major e-commerce platforms (Amazon, Flipkart, Croma, Reliance).
  2. Group identical products together into clusters.
  3. For each cluster, find the best deal.
  4. Detect fake discounts (original price vs current price trends).
  5. Provide a price history (approximate trends for the last 30 days).
  6. Return the data as a structured JSON array of ComparisonResult objects.`;

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              clusterId: { type: Type.STRING },
              displayName: { type: Type.STRING },
              description: { type: Type.STRING },
              variants: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    name: { type: Type.STRING },
                    price: { type: Type.NUMBER },
                    originalPrice: { type: Type.NUMBER },
                    currency: { type: Type.STRING },
                    platform: { type: Type.STRING },
                    rating: { type: Type.NUMBER },
                    reviewsCount: { type: Type.NUMBER },
                    imageUrl: { type: Type.STRING },
                    productUrl: { type: Type.STRING },
                    deliveryDays: { type: Type.NUMBER },
                  },
                  required: ["id", "name", "price", "platform", "imageUrl", "productUrl"]
                }
              },
              priceHistory: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    date: { type: Type.STRING },
                    price: { type: Type.NUMBER }
                  }
                }
              },
              aiAnalysis: {
                type: Type.OBJECT,
                properties: {
                  bestChoiceReason: { type: Type.STRING },
                  fakeDiscountWarning: { type: Type.BOOLEAN },
                  valuableFeatures: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  },
                  valueScore: { type: Type.NUMBER }
                }
              }
            },
            required: ["clusterId", "displayName", "variants", "priceHistory", "aiAnalysis"]
          }
        },
        tools: [{ googleSearch: {} }],
        // need to specify included tools for hybrid mode if we use it, 
        // but here we just want the model to use its internal grounding or the search tool.
      }
    });

    const result = JSON.parse(response.text || "[]");
    return result;
  } catch (error) {
    console.error("Gemini Search Error:", error);
    return [];
  }
}

export async function getShoppingAssistantResponse(history: any[], lastMessage: string) {
  const chat = ai.chats.create({
    model: modelName,
    config: {
      systemInstruction: "You are the Smart Price Assistant. Help users find the best deals, compare specs, and decide which product to buy. Use data whenever possible.",
      tools: [{ googleSearch: {} }]
    }
  });

  const response = await chat.sendMessage({
    message: lastMessage
  });

  return response.text;
}
