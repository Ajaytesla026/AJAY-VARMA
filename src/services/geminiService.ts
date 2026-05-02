import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface InventionNews {
  updates: string[];
}

export async function getFuturisticNews(inventionName: string, year: number): Promise<string[]> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate 3 brief, futuristic "one-sentence news updates" for ${inventionName} (originally from ${year}) as if it were May 2026. These should be 2026 breakthroughs, breakthroughs like AI integration, global expansion, or revolutionary new features. Keep them short, high-tech, and punchy.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            updates: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Three one-sentence news updates",
            },
          },
          required: ["updates"],
        },
      },
    });

    const data = JSON.parse(response.text || "{}");
    return data.updates || [
      `${inventionName} reaches new milestones in neuro-link integration.`,
      `Global adoption of ${inventionName} 3.0 exceeds 90% in smart cities.`,
      `New quantum-encrypted updates for ${inventionName} secure global transmissions.`
    ];
  } catch (error) {
    console.error("Error fetching news:", error);
    return [
      `${inventionName} continues to evolve with AI integration.`,
      `New breakthroughs in ${inventionName} performance reported.`,
      `Future versions of ${inventionName} to support holographic interfaces.`
    ];
  }
}
