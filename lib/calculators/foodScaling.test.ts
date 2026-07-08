import { describe, expect, it } from "vitest";
import { scaleFoodNutrition } from "./foodScaling";

const food = {
  id: "food-1",
  name: "Test Food",
  servingSize: 100,
  servingUnit: "g",
  calories: 250,
  proteinG: 10,
  carbsG: 30,
  fatG: 8,
  fiberG: 5,
  sugarG: 3,
  source: "LOCAL"
};

describe("scaleFoodNutrition", () => {
  it("scales calories and macros by quantity", () => {
    expect(scaleFoodNutrition(food, { quantity: 150, unit: "g" })).toEqual({
      quantity: 150,
      unit: "g",
      multiplier: 1.5,
      calories: 375,
      proteinG: 15,
      carbsG: 45,
      fatG: 12,
      fiberG: 7.5,
      sugarG: 4.5
    });
  });

  it("handles zero quantity deterministically", () => {
    expect(scaleFoodNutrition(food, { quantity: 0, unit: "g" }).calories).toBe(0);
  });
});
