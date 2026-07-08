import { z } from "zod";

export const profileSetupSchema = z.object({
  name: z.string().min(2),
  age: z.number().min(13).max(100),
  gender: z.enum(["male", "female", "other"]),
  heightCm: z.number().min(80).max(250),
  currentWeightKg: z.number().min(20).max(300),
  targetWeightKg: z.number().min(20).max(300),
  activityLevel: z.enum(["sedentary", "light", "moderate", "active", "athlete"]),
  goalType: z.enum(["weight_loss", "weight_gain", "maintenance", "muscle_gain", "healthy_lifestyle"]),
  dietPreference: z.enum([
    "vegetarian",
    "non_vegetarian",
    "vegan",
    "jain",
    "keto",
    "high_protein",
    "low_carb",
    "indian_diet",
    "diabetic_friendly",
    "custom"
  ]),
  allergies: z.array(z.string()).default([]),
  medicalNotes: z.string().optional(),
  workoutFrequency: z.string().min(1)
});

export const addFoodLogSchema = z.object({
  foodId: z.string().min(1),
  mealType: z.enum(["breakfast", "lunch", "dinner", "snacks"]),
  quantity: z.number().positive(),
  unit: z.string().min(1),
  date: z.string().min(1)
});

export const waterLogSchema = z.object({
  amountMl: z.number().int().positive(),
  date: z.string().min(1)
});

export const weightLogSchema = z.object({
  weightKg: z.number().min(20).max(300),
  date: z.string().min(1),
  note: z.string().optional()
});

export const bmrTdeeSchema = z.object({
  age: z.number().min(13).max(100),
  gender: z.enum(["male", "female", "other"]),
  heightCm: z.number().min(80).max(250),
  currentWeightKg: z.number().min(20).max(300),
  activityLevel: z.enum(["sedentary", "light", "moderate", "active", "athlete"]),
  goalType: z.enum(["weight_loss", "weight_gain", "maintenance", "muscle_gain", "healthy_lifestyle"]),
  dietPreference: z.enum([
    "vegetarian",
    "non_vegetarian",
    "vegan",
    "jain",
    "keto",
    "high_protein",
    "low_carb",
    "indian_diet",
    "diabetic_friendly",
    "custom"
  ])
});

export const recipeCalculatorSchema = z.object({
  name: z.string().min(2),
  servings: z.number().positive(),
  ingredients: z.array(
    z.object({
      foodId: z.string().min(1),
      quantity: z.number().positive(),
      unit: z.string().min(1)
    })
  ).min(1)
});

export const mealSuggestionSchema = z.object({
  calories: z.number().min(0),
  proteinG: z.number().min(0),
  carbsG: z.number().min(0),
  fatG: z.number().min(0)
});

export const progressInsightQuerySchema = z.object({
  dailyCalorieGoal: z.coerce.number().min(1000).max(6000).optional()
});

export const barcodeLookupSchema = z.object({
  barcode: z.string().min(8).max(32)
});
