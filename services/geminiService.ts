import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateSOP = async (
  name: string,
  department: string,
  interests: string
): Promise<string> => {
  try {
    const prompt = `
      Write a professional, first-person Statement of Purpose (SOP) for a student named "${name}" who is applying to the "${department}" department. 
      Their key interests and skills are: "${interests}".
      
      Keep the tone academic, ambitious, and polite. 
      The length should be approximately 150-200 words.
      Do not include placeholders like "[Insert Date]"—make it a ready-to-use draft.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Could not generate SOP. Please try again.";
  } catch (error) {
    console.error("Error generating SOP:", error);
    throw new Error("Failed to contact AI service.");
  }
};

export const analyzeProfile = async (data: string): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `Analyze this student profile JSON data and give a 1-sentence summary of their likely academic strengths: ${data}`,
        });
        return response.text || "";
    } catch (e) {
        return "";
    }
}
