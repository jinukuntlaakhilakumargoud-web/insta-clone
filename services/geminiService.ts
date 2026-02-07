import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Use gemini-2.5-flash-image for generating images
export const generateImage = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: prompt,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
        },
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        const base64EncodeString = part.inlineData.data;
        return `data:image/png;base64,${base64EncodeString}`;
      }
    }
    throw new Error("No image generated.");
  } catch (error) {
    console.error("Error generating image:", error);
    throw error;
  }
};

// Use gemini-3-flash-preview for generating captions
export const generateCaption = async (imageBase64: string, customPrompt?: string): Promise<string> => {
  try {
    // Strip the prefix if it exists to get raw base64
    const base64Data = imageBase64.replace(/^data:image\/\w+;base64,/, "");
    
    const promptText = customPrompt || "Write a creative, engaging Instagram caption for this image. Include emojis and relevant hashtags. Keep it under 50 words.";

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/png', // Assuming PNG from our generation, or standard upload
              data: base64Data
            }
          },
          {
            text: promptText
          }
        ]
      }
    });

    return response.text || "";
  } catch (error) {
    console.error("Error generating caption:", error);
    throw error;
  }
};
