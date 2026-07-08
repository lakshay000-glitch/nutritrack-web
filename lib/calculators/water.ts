import type { WaterCalculatorInput } from "@/types/calculator";

export function calculateWaterIntake(input: WaterCalculatorInput) {
  let baseWaterMl = input.weightKg * 35;

  if (input.activityLevel === "moderate") {
    baseWaterMl += 300;
  } else if (input.activityLevel === "active") {
    baseWaterMl += 500;
  } else if (input.activityLevel === "athlete") {
    baseWaterMl += 800;
  }

  const workoutExtra = input.workoutMinutes * 10;
  const weatherExtra = input.weather === "hot" ? 500 : 0;
  const waterMl = Math.round(baseWaterMl + workoutExtra + weatherExtra);

  return {
    waterMl,
    waterLitres: Number((waterMl / 1000).toFixed(1)),
    unit: "ml/day"
  };
}
