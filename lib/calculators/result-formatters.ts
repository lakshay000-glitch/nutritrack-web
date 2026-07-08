import type { CalculatorResult } from "@/types/calculator";

export function formatCalculatorResult(calculatorSlug: string, result: CalculatorResult) {
  switch (calculatorSlug) {
    case "bmi-calculator":
      return `BMI ${result.bmi} - ${result.category}`;
    case "bmr-calculator":
      return `${result.bmr} kcal/day`;
    case "tdee-calculator":
      return `${result.tdee} kcal/day maintenance`;
    case "daily-calorie-calculator":
      return `${result.targetCalories} kcal/day target`;
    case "macro-calculator":
      return `${result.proteinGrams}g protein, ${result.carbsGrams}g carbs, ${result.fatGrams}g fat`;
    case "protein-calculator":
      return `${result.dailyProtein} g/day`;
    case "water-intake-calculator":
      return `${result.waterLitres} L/day`;
    case "weight-loss-goal-calculator":
      return `${result.dailyCalorieDeficit} kcal/day deficit`;
    default:
      return "Saved calculator result";
  }
}
