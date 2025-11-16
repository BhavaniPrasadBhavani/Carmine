"use server";

import { db } from "@/lib/db";
import { predictions } from "@/lib/db/schema";
import { z } from "zod";

const inputSchema = z.object({
  nitrogen: z.number().min(0).max(200),
  phosphorus: z.number().min(0).max(200),
  potassium: z.number().min(0).max(200),
  temperature: z.number().min(-10).max(60),
  humidity: z.number().min(0).max(100),
  ph: z.number().min(0).max(14),
  rainfall: z.number().min(0).max(500),
  userId: z.string(),
});

type PredictionInput = z.infer<typeof inputSchema>;

export async function predictCrop(input: PredictionInput) {
  try {
    const validated = inputSchema.parse(input);

    const aiResponse = await callOpenRouterAPI(validated);

    if (!aiResponse.success) {
      return { success: false, error: aiResponse.error };
    }

    const prediction = {
      userId: validated.userId,
      nitrogen: validated.nitrogen,
      phosphorus: validated.phosphorus,
      potassium: validated.potassium,
      temperature: validated.temperature,
      humidity: validated.humidity,
      ph: validated.ph,
      rainfall: validated.rainfall,
      recommendedCrop: aiResponse.data!.recommendedCrop,
      confidence: aiResponse.data!.confidence,
      alternatives: JSON.stringify(aiResponse.data!.alternatives),
    };

    const [result] = await db.insert(predictions).values(prediction).returning();

    return {
      success: true,
      data: {
        ...result,
        alternatives: JSON.parse(result.alternatives),
      },
    };
  } catch (error) {
    console.error("Prediction error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

async function callOpenRouterAPI(input: Omit<PredictionInput, "userId">) {
  const apiKey = process.env.OPENROUTER_API_KEY;

  if (!apiKey) {
    return {
      success: false,
      error: "OpenRouter API key not configured",
    };
  }

  const prompt = `You are an agricultural AI assistant. Based on the following soil and environmental parameters, recommend the best crop to grow. Provide your response in JSON format only, no additional text.

Parameters:
- Nitrogen (N): ${input.nitrogen}
- Phosphorus (P): ${input.phosphorus}
- Potassium (K): ${input.potassium}
- Temperature: ${input.temperature}°C
- Humidity: ${input.humidity}%
- pH: ${input.ph}
- Rainfall: ${input.rainfall}mm

Available crops: rice, wheat, maize, chickpea, kidneybeans, pigeonpeas, mothbeans, mungbean, blackgram, lentil, pomegranate, banana, mango, grapes, watermelon, muskmelon, apple, orange, papaya, coconut, cotton, jute, coffee

Respond with ONLY a JSON object in this exact format:
{
  "recommendedCrop": "crop name",
  "confidence": 85,
  "alternatives": ["alternative1", "alternative2"]
}`;

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "meta-llama/llama-3.3-70b-instruct",
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      return {
        success: false,
        error: `OpenRouter API error: ${response.statusText}`,
      };
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content;

    if (!content) {
      return {
        success: false,
        error: "No response from AI",
      };
    }

    let result;
    try {
      const cleanContent = content
        .replace(/```json\s*/g, "")
        .replace(/```\s*/g, "")
        .trim();
      
      const jsonMatch = cleanContent.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        return {
          success: false,
          error: "Invalid AI response format - no JSON found",
        };
      }

      result = JSON.parse(jsonMatch[0]);
      
      if (!result.recommendedCrop || typeof result.confidence !== 'number' || !Array.isArray(result.alternatives)) {
        return {
          success: false,
          error: "Invalid AI response structure",
        };
      }
    } catch (parseError) {
      return {
        success: false,
        error: "Failed to parse AI response",
      };
    }

    return {
      success: true,
      data: {
        recommendedCrop: result.recommendedCrop.toLowerCase(),
        confidence: result.confidence,
        alternatives: result.alternatives.map((a: string) => a.toLowerCase()),
      },
    };
  } catch (error) {
    console.error("OpenRouter API error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "AI service error",
    };
  }
}

export async function getPredictions(userId: string) {
  try {
    const { eq, desc } = await import("drizzle-orm");
    
    const results = await db
      .select()
      .from(predictions)
      .where(eq(predictions.userId, userId))
      .orderBy(desc(predictions.createdAt));

    return {
      success: true,
      data: results.map((r) => ({
        ...r,
        alternatives: JSON.parse(r.alternatives),
      })),
    };
  } catch (error) {
    console.error("Get predictions error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

export async function deletePrediction(id: string) {
  try {
    const { eq } = await import("drizzle-orm");
    
    await db.delete(predictions).where(eq(predictions.id, id));
    return { success: true };
  } catch (error) {
    console.error("Delete prediction error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}
