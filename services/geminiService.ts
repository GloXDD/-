import { GoogleGenAI, Type, Schema } from "@google/genai";
import { SYSTEM_INSTRUCTION } from "../constants";
import { MealPlan, SafetyResult } from "../types";

// Initialize Gemini Client
// NOTE: In a domestic production environment (China), this service layer would be replaced 
// to call APIs like Wenxin Yiyan (Baidu) or Tongyi Qianwen (Alibaba).
// The structure of input/output should remain consistent.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const modelId = "gemini-2.5-flash"; // Fast and efficient for text tasks

// Helper for Dish Schema
const dishSchema = {
  type: Type.OBJECT,
  properties: {
    name: { type: Type.STRING },
    ingredients: { type: Type.ARRAY, items: { type: Type.STRING } },
    cookingTip: { type: Type.STRING, description: "Low sodium cooking advice" }
  },
  required: ["name", "ingredients", "cookingTip"]
};

// Schema for Meal Plan Generation
const mealPlanSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    breakfast: {
      type: Type.ARRAY,
      description: "Generate 2 distinct breakfast options",
      items: {
        type: Type.OBJECT,
        properties: {
          mainDish: dishSchema,
          sideDish: dishSchema
        },
        required: ["mainDish", "sideDish"]
      }
    },
    lunch: {
      type: Type.ARRAY,
      description: "Generate 2 distinct lunch options",
      items: {
        type: Type.OBJECT,
        properties: {
          mainDish: dishSchema,
          vegetableDish: dishSchema,
          staple: { type: Type.STRING }
        },
        required: ["mainDish", "vegetableDish", "staple"]
      }
    },
    dinner: {
      type: Type.ARRAY,
      description: "Generate 2 distinct dinner options",
      items: {
        type: Type.OBJECT,
        properties: {
          mainDish: dishSchema,
          vegetableDish: dishSchema,
          staple: { type: Type.STRING }
        },
        required: ["mainDish", "vegetableDish", "staple"]
      }
    }
  },
  required: ["breakfast", "lunch", "dinner"]
};

// Schema for Safety Search
const safetySchema: Schema = {
  type: Type.OBJECT,
  properties: {
    safetyLevel: {
      type: Type.STRING,
      enum: ["SAFE", "CAUTION", "AVOID", "UNKNOWN"]
    },
    summary: { type: Type.STRING, description: "Short summary like '推荐食用' or '严禁食用'" },
    detailedExplanation: { type: Type.STRING, description: "Explanation considering both Stroke and Meniere's" }
  },
  required: ["safetyLevel", "summary", "detailedExplanation"]
};

export const generateDailyMealPlan = async (): Promise<MealPlan | null> => {
  try {
    // Generate a random seed or timestamp to ensure variety in AI response
    const randomSeed = Date.now().toString() + Math.floor(Math.random() * 1000).toString();
    
    const response = await ai.models.generateContent({
      model: modelId,
      contents: `请为今天生成一份适合脑梗和梅尼埃尔症患者的全天食谱（包含早餐、午餐、晚餐）。
      
      要求：
      1. 每顿饭提供 2 种完全不同的选择（选项A和选项B）。
      2. 严格低钠、清淡、营养均衡。
      3. 严格符合中国家常菜风格。
      4. 随机种子: ${randomSeed} (请根据此随机数生成与以往不同的菜式，不要重复老一套)。
      `,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: mealPlanSchema,
        temperature: 0.85 // Increased temperature for higher variety
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as MealPlan;
    }
    return null;
  } catch (error) {
    console.error("Error generating meal plan:", error);
    throw error;
  }
};

export const checkSafety = async (query: string): Promise<SafetyResult | null> => {
  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: `请分析以下食物/药物对于同时患有脑梗和梅尼埃尔症患者的安全性：${query}`,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: safetySchema,
        temperature: 0.2 // Lower temperature for factual accuracy
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as SafetyResult;
    }
    return null;
  } catch (error) {
    console.error("Error checking safety:", error);
    throw error;
  }
};