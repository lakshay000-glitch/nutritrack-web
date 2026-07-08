import { describe, expect, it } from "vitest";
import { rankMealSuggestions } from "./mealSuggestion";

const candidates = [
  { id: "1", name: "Greek Yogurt", servingSize: 1, servingUnit: "cup", calories: 130, proteinG: 17, carbsG: 9, fatG: 3, source: "LOCAL" },
  { id: "2", name: "Cake", servingSize: 1, servingUnit: "slice", calories: 420, proteinG: 4, carbsG: 55, fatG: 20, source: "LOCAL" }
];

describe("rankMealSuggestions", () => {
  it("ranks better fitting foods ahead of poor fits", () => {
    const result = rankMealSuggestions({ calories: 300, proteinG: 25, carbsG: 30, fatG: 12, fiberG: 0, sugarG: 0 }, candidates);
    expect(result[0].food.name).toBe("Greek Yogurt");
    expect(result[0].score).toBeGreaterThan(result[1].score);
  });
});
