import type { ProteinCalculatorInput } from "@/types/calculator";

export function calculateProtein(input: ProteinCalculatorInput) {
  let proteinPerKg = 1.2;

  if (input.goalType === "muscle_gain") {
    proteinPerKg = 1.8;
  } else if (input.goalType === "weight_loss") {
    proteinPerKg = 1.6;
  } else if (input.activityLevel === "athlete") {
    proteinPerKg = 2;
  }

  const dailyProtein = Math.round(input.weightKg * proteinPerKg);

  return {
    dailyProtein,
    proteinPerKg,
    unit: "grams/day"
  };
}
