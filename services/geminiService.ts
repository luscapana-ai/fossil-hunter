import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const identifyFossil = async (
  userPrompt: string
): Promise<string> => {
  try {
    const modelId = 'gemini-2.5-flash';
    
    const systemContext = `You are a world-renowned paleontologist and fossil expert. 
    Your goal is to help users identify potential fossils based on their descriptions.
    Analyze the user's description carefully. Look for biological structures, symmetry, texture, and geological context they might mention.
    If the description sounds like a rock (pseudo-fossil), explain why gently.
    If it seems to be a fossil, identify it as closely as possible (Phylum, Class, Genus if you can infer it).
    Provide the geologic age if the user provides location context, otherwise estimate typical ages for such fossils.
    Keep the tone educational, encouraging, and scientific.
    Format your response with clear headings using Markdown.`;

    const contents = `${systemContext}\n\nUser Question: ${userPrompt}`;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: modelId,
      contents: contents,
      config: {
        temperature: 0.4, // Lower temperature for more factual analysis
      }
    });

    return response.text || "I couldn't generate a detailed analysis. Please try again.";

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to contact the fossil identification server.");
  }
};