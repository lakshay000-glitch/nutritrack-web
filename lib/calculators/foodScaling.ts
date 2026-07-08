import { Food, FoodScalingInput, FoodScalingResult, NutritionValues } from "@/types";

function roundMacro(value: number | undefined) {
  return value === undefined ? undefined : Number(value.toFixed(1));
}

function scaleOptionalNutrition(food: Food, multiplier: number): Pick<NutritionValues, "fiberG" | "sugarG"> {
  return {
    fiberG: roundMacro(food.fiberG === undefined ? undefined : food.fiberG * multiplier),
    sugarG: roundMacro(food.sugarG === undefined ? undefined : food.sugarG * multiplier)
  };
}

export function scaleFoodNutrition(food: Food, input: FoodScalingInput): FoodScalingResult {
  const multiplier = input.quantity / food.servingSize;

  return {
    quantity: input.quantity,
    unit: input.unit,
    multiplier,
    calories: Math.round(food.calories * multiplier),
    proteinG: Number((food.proteinG * multiplier).toFixed(1)),
    carbsG: Number((food.carbsG * multiplier).toFixed(1)),
    fatG: Number((food.fatG * multiplier).toFixed(1)),
    ...scaleOptionalNutrition(food, multiplier)
  };
}
