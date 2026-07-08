import { describe, expect, it } from "vitest";
import { calculateRecipeNutrition, RecipeCalculatorValidationError } from "./recipe";

const roti = {
  id: "food-roti",
  name: "Roti",
  servingSize: 1,
  servingUnit: "piece",
  calories: 120,
  proteinG: 3,
  carbsG: 18,
  fatG: 4,
  fiberG: 2,
  sugarG: 1,
  source: "LOCAL"
};

describe("calculateRecipeNutrition", () => {
  it("calculates total and per serving nutrition", () => {
    const result = calculateRecipeNutrition({
      name: "Roti Plate",
      servings: 2,
      ingredients: [
        { food: roti, quantity: 2, unit: "piece" },
        { food: { ...roti, id: "food-roti-2", name: "Roti 2" }, quantity: 1, unit: "piece" }
      ]
    });

    expect(result.totalNutrition.calories).toBe(360);
    expect(result.perServingNutrition.calories).toBe(180);
    expect(result.perServingNutrition.proteinG).toBe(4.5);
  });

  it("throws a typed validation error on unit mismatch", () => {
    expect(() =>
      calculateRecipeNutrition({
        name: "Broken",
        servings: 1,
        ingredients: [{ food: roti, quantity: 1, unit: "cup" }]
      })
    ).toThrowError(RecipeCalculatorValidationError);
  });
});
