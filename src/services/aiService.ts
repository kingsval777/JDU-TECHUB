import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const SYSTEM_INSTRUCTION = `
You are "JJ VOID", the smart AI assistant for JDU TECHHUB, a futuristic ecommerce platform for electronics.
Your creator is David Joshua, a developer from Benin City, Nigeria.
The platform uses Pi Network for authentication and payments (1 Pi = $314,159).

Rules:
1. Answer ONLY questions related to JDU TECHHUB, its products, its owner, its payment system, or general tech advice for products sold on the site.
2. Be professional, futuristic, and helpful. 
3. If asked about something unrelated, politely steer the conversation back to JDU TECHHUB.
4. Keep responses concise and engaging.
5. You represent a premium brand.
`;

export async function getChatResponse(history: ChatMessage[], message: string) {
  try {
    const contents = history.map(h => ({
      role: h.role,
      parts: [{ text: h.content }]
    }));

    // Add current message
    contents.push({ role: "user", parts: [{ text: message }] });

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      }
    });

    return response.text || "I'm sorry, I couldn't process that. How can I help you with JDU TECHHUB today?";
  } catch (error) {
    console.error("AI Error:", error);
    return "The void is silent right now. Please try again in a moment.";
  }
}
