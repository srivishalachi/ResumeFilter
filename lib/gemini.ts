import { GoogleGenerativeAI, GenerativeModel } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.error("GEMINI_API_KEY is not set in environment variables.");
}

const genAI = new GoogleGenerativeAI(apiKey || "");

let model: GenerativeModel;

export function getGeminiModel(): GenerativeModel {
  if (!model) {
    model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
      generationConfig: {
        responseMimeType: "application/json",
        temperature: 0.3,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 8192,
      },
    });
  }
  return model;
}

export async function analyzeWithGemini(prompt: string): Promise<string> {
  const geminiModel = getGeminiModel();
  const result = await geminiModel.generateContent(prompt);
  const response = result.response;
  return response.text();
}
