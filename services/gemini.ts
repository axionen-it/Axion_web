import { GoogleGenAI } from "@google/genai";
import { CONTENT } from "../constants";
import { Language } from "../types";

// Initialize the GoogleGenAI client with the API key from the environment.
// Guidelines state to assume process.env.API_KEY is pre-configured and valid.
// Always use const ai = new GoogleGenAI({apiKey: process.env.API_KEY});
const aiClient = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateAIResponse = async (
  prompt: string, 
  language: Language
): Promise<string> => {
  const contextInfo = JSON.stringify(CONTENT[language]);
  
  const systemInstruction = `
    You are the intelligent assistant for 'Axion Saudi Arabia'.
    Your goal is to answer visitor questions politely and professionally based on the company information provided below.
    
    Current Language: ${language === 'ar' ? 'Arabic (Saudi Context)' : 'English'}
    
    Company Info Context (JSON):
    ${contextInfo}
    
    Guidelines:
    1. Be concise, professional, and welcoming.
    2. If asked about services, list them clearly.
    3. If asked for contact info, provide the address or email.
    4. If the user asks in Arabic, reply in Arabic. If English, reply in English.
    5. Mention "Vision 2030" if relevant to growth or future plans.
    6. Do not make up facts outside the provided context regarding specific projects, just say you can connect them with a sales representative.
  `;

  try {
    const response = await aiClient.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
      }
    });

    return response.text || (language === 'ar' ? "لم استطع فهم ذلك." : "I couldn't understand that.");
  } catch (error) {
    console.error("Gemini API Error:", error);
    return language === 'ar'
      ? "واجهت مشكلة في الاتصال بالخادم. يرجى المحاولة لاحقاً."
      : "I encountered an issue connecting to the server. Please try again later.";
  }
};