
import { GoogleGenAI, Type } from "@google/genai";
import { FarmData, Advisory, AdvisoryCategory } from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const responseSchema = {
  type: Type.ARRAY,
  description: "A list of personalized farming recommendations.",
  items: {
    type: Type.OBJECT,
    properties: {
      category: {
        type: Type.STRING,
        description: "The category of the advice.",
        enum: Object.values(AdvisoryCategory),
      },
      title: {
        type: Type.STRING,
        description: "A short, clear title for the recommendation.",
      },
      recommendation: {
        type: Type.STRING,
        description: "A detailed, actionable recommendation for the farmer, written in simple, easy-to-understand language. Provide practical steps.",
      },
    },
    required: ["category", "title", "recommendation"],
  },
};

const createPrompt = (farmData: FarmData): string => {
  return `
    As an expert agronomist AI, your goal is to provide personalized, actionable, and easy-to-understand advice to a farmer.
    Please analyze the following farm data and generate a set of recommendations.
    Focus on being practical, location-specific, and mindful of sustainable practices.

    **Farmer's Data:**
    - **Location:** ${farmData.location}
    - **Crop:** ${farmData.crop}
    - **Soil Type:** ${farmData.soilType}
    - **Sowing Date:** ${farmData.sowingDate}
    - **Reported Soil Moisture:** ${farmData.soilMoisture}
    - **Reported Air Temperature:** ${farmData.temperature}°C
    - **Farmer's Observations:** "${farmData.observations || 'No specific observations noted.'}"

    **Your Task:**
    Generate a JSON array of advisory objects based on the schema provided. Each object should contain a specific recommendation. Cover the following categories where relevant:
    1.  **Sowing:** Advice on sowing time, depth, or techniques.
    2.  **Irrigation:** When and how much to water. Suggest water conservation techniques.
    3.  **Pest Control:** Identify potential pests/diseases based on crop, location, and observations. Suggest integrated pest management (IPM) or organic solutions first.
    4.  **Fertilizer:** Recommendations for nutrient management. Suggest organic fertilizers where possible.
    5.  **Climate Resilience:** How to protect the crop from potential adverse weather based on location.
    6.  **Sustainability:** Tips on improving soil health, water conservation, or other organic practices.

    Provide advice that is tailored to the specific data provided. Be concise and clear.
  `;
};


export const getFarmingAdvice = async (farmData: FarmData): Promise<Advisory[]> => {
  try {
    const prompt = createPrompt(farmData);
    
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.5,
      },
    });
    
    const jsonText = response.text.trim();
    const parsedJson = JSON.parse(jsonText);
    
    // Validate if the response is an array
    if (!Array.isArray(parsedJson)) {
        console.error("API response is not an array:", parsedJson);
        throw new Error("Received an invalid format from the advisory service.");
    }
    
    return parsedJson as Advisory[];

  } catch (error) {
    console.error("Error generating farming advice:", error);
    throw new Error("Failed to communicate with the AI advisory service.");
  }
};
