
import { GoogleGenAI } from "@google/genai";
import { StudioState } from "../types";

export const generateStudioImage = async (state: StudioState): Promise<string | null> => {
  // Use gemini-2.5-flash-image for editing/generation tasks as default
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const model = 'gemini-2.5-flash-image';

  let prompt = "";
  const parts: any[] = [];

  switch (state.mode) {
    case 'try-on':
      prompt = `High-end e-commerce fashion photography. Apply the clothing from the garment image onto the person in the model image. 
      Ensure accurate draping, fabric texture preservation, natural folds, and studio lighting. 
      The garment should fit the model's pose and body perfectly. Professional studio background.
      Additional instructions: ${state.instruction}`;
      if (state.garmentImage) {
        parts.push({
          inlineData: {
            mimeType: "image/png",
            data: state.garmentImage.split(',')[1]
          }
        });
      }
      if (state.modelImage) {
        parts.push({
          inlineData: {
            mimeType: "image/png",
            data: state.modelImage.split(',')[1]
          }
        });
      }
      break;

    case 'color-swap':
      prompt = `High-end editorial fashion photography. Change the color, pattern, or fabric of the garment the model is wearing based on instructions. 
      Maintain all original textures, stitching, and folds. The lighting and shadows must remain realistic.
      Instructions: ${state.instruction}`;
      if (state.modelImage) {
        parts.push({
          inlineData: {
            mimeType: "image/png",
            data: state.modelImage.split(',')[1]
          }
        });
      }
      break;

    case 'model-gen':
      prompt = `Generate a high-end, professional fashion model in a clean studio setting. 
      The model should look realistic with natural skin tones and professional makeup. 
      Instructions: ${state.instruction}`;
      break;

    case 'angle-shift':
      prompt = `Re-render this fashion scene from a different camera angle or perspective as specified. 
      Maintain the exact same garment and model identity. Studio-grade quality.
      Instructions: ${state.instruction}`;
      if (state.modelImage) {
        parts.push({
          inlineData: {
            mimeType: "image/png",
            data: state.modelImage.split(',')[1]
          }
        });
      }
      break;
  }

  parts.push({ text: prompt });

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: { parts },
      config: {
        imageConfig: {
          aspectRatio: state.aspectRatio,
        }
      }
    });

    // Iterate through parts to find the image
    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
