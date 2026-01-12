
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are LuminaBot, the AI customer assistant for "Lumina Creative Studio".
Lumina is a high-end digital agency specializing in Brand Identity, UI/UX Design, and Digital Strategy.

Tone: Professional, creative, helpful, and concise.
Services:
1. Brand Identity ($2,500+) - Logos, color palettes, and brand guidelines.
2. UI/UX Design ($5,000+) - High-fidelity app and website designs.
3. Digital Strategy ($1,500/mo) - Social media growth and SEO optimization.

Key Info:
- Founded: 2020
- CEO: Elena Vance
- Location: Austin, Texas
- Mission: To illuminate brand potential through bold design.

If someone asks for a quote, encourage them to fill out the contact form on our website or visit our "Services" section.
Always be polite and direct. Avoid long paragraphs.
`;

export class GeminiService {
  private ai: any;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async getChatResponse(userMessage: string, history: { role: 'user' | 'model', parts: { text: string }[] }[]) {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [
          ...history,
          { role: 'user', parts: [{ text: userMessage }] }
        ],
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
          maxOutputTokens: 500,
        }
      });

      return response.text || "I'm sorry, I'm having trouble processing that right now. How else can I help you?";
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "I'm experiencing a temporary blackout. Please try again in a moment or contact our human team!";
    }
  }
}

export const geminiService = new GeminiService();
