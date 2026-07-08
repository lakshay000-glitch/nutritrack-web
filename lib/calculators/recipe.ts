import { FoodScalingResult, NutritionValues, Recipe, RecipeIngredientInput, RecipeNutritionResult } from "@/types";
import { scaleFoodNutrition } from "./foodScaling";

export class RecipeCalculatorValidationError extends Error {
  readonly code = "UNIT_MISMATCH";
}

function sumNutrition(values: NutritionValues[]) {
  return values.reduce<NutritionValues>(
    (acc, value) => ({
      calories: acc.calories + value.calories,
      proteinG: Number((acc.proteinG + value.proteinG).toFixed(1)),
      carbsG: Number((acc.carbsG + value.carbsG).toFixed(1)),
      fatG: Number((acc.fatG + value.fatG).toFixed(1)),
      fiberG: Number(((acc.fiberG ?? 0) + (value.fiberG ?? 0)).toFixed(1)),
      sugarG: Number(((acc.sugarG ?? 0) + (value.sugarG ?? 0)).toFixed(1))
    }),
    { calories: 0, proteinG: 0, carbsG: 0, fatG: 0, fiberG: 0, sugarG: 0 }
  );
}

function divideNutrition(values: NutritionValues, servings: number): NutritionValues {
  return {
    calories: Math.round(values.calories / servings),
    proteinG: Number((values.proteinG / servings).toFixed(1)),
    carbsG: Number((values.carbsG / servings).toFixed(1)),
    fatG: Number((values.fatG / servings).toFixed(1)),
    fiberG: Number(((values.fiberG ?? 0) / servings).toFixed(1)),
    sugarG: Number(((values.sugarG ?? 0) / servings).toFixed(1))
  };
}

function ensureMatchingUnit(ingredient: RecipeIngredientInput) {
  // TODO: replace this strict match with explicit unit conversions once recipe models support normalized measures.
  if (ingredient.unit !== ingredient.food.servingUnit) {
    throw new RecipeCalculatorValidationError(
      `Ingredient unit '${ingredient.unit}' does not match '${ingredient.food.servingUnit}' for ${ingredient.food.name}.`
    );
  }
}

export function calculateRecipeNutrition(recipe: Recipe): RecipeNutritionResult {
  const ingredients = recipe.ingredients.map((ingredient) => {
    ensureMatchingUnit(ingredient);
    const nutrition = scaleFoodNutrition(ingredient.food, {
      quantity: ingredient.quantity,
      unit: ingredient.unit
    });

    return {
      ...ingredient,
      nutrition
    };
  });

  const totalNutrition = sumNutrition(ingredients.map((ingredient) => ingredient.nutrition));

  return {
    servings: recipe.servings,
    ingredients,
    totalNutrition,
    perServingNutrition: divideNutrition(totalNutrition, recipe.servings)
  };
}
