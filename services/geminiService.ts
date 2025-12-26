
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateBlessing = async (name: string, coupleNames: string = "James & Sarah") => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a beautiful, short, and poetic wedding blessing or wish for the couple ${coupleNames} from a guest named ${name}. Keep it under 2 sentences.`,
      config: {
        temperature: 0.8,
        topP: 0.95,
      },
    });
    return response.text.replace(/"/g, '').trim();
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Wishing you both a lifetime of love and happiness!";
  }
};
