import type { WeightLossGoalCalculatorInput } from "@/types/calculator";

const KCAL_PER_KG = 7700;
const MAX_RECOMMENDED_DAILY_DEFICIT = 1000;

function daysBetween(startDate: Date, targetDate: Date) {
  const diffMs = targetDate.getTime() - startDate.getTime();
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
}

export function calculateWeightLossGoal(input: WeightLossGoalCalculatorInput) {
  const weightToLose = Number((input.currentWeightKg - input.targetWeightKg).toFixed(1));

  if (weightToLose <= 0) {
    throw new Error("Target weight should be lower than current weight.");
  }

  const today = new Date();
  const targetDate = new Date(input.targetDate);
  const daysAvailable = daysBetween(today, targetDate);

  if (!Number.isFinite(targetDate.getTime()) || daysAvailable <= 0) {
    throw new Error("Target date must be in the future.");
  }

  const weeklyLossRequired = Number((weightToLose / (daysAvailable / 7)).toFixed(2));
  const dailyCalorieDeficit = Math.round((weightToLose * KCAL_PER_KG) / daysAvailable);

  return {
    weightToLose,
    daysAvailable,
    weeklyLossRequired,
    dailyCalorieDeficit,
    safetyWarning:
      dailyCalorieDeficit > MAX_RECOMMENDED_DAILY_DEFICIT ? "This target may be too aggressive." : "Within a typical planning range."
  };
}
