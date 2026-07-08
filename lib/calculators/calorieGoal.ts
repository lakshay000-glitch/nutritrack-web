import { CalorieGoalOptions, CalculatorProfileInput, GoalType } from "@/types";
import { calculateTdee } from "./tdee";

const GOAL_ADJUSTMENTS: Record<GoalType, keyof Required<CalorieGoalOptions> | null> = {
  weight_loss: "deficitKcal",
  weight_gain: "weightGainSurplusKcal",
  maintenance: null,
  muscle_gain: "muscleGainSurplusKcal",
  healthy_lifestyle: null
};

export const DEFAULT_CALORIE_GOAL_OPTIONS: Required<CalorieGoalOptions> = {
  deficitKcal: 500,
  weightGainSurplusKcal: 300,
  muscleGainSurplusKcal: 250,
  minimumCalories: 1200
};

export function calculateCalorieGoal(
  profile: Pick<CalculatorProfileInput, "currentWeightKg" | "heightCm" | "age" | "gender" | "activityLevel" | "goalType">,
  options: CalorieGoalOptions = {}
) {
  const resolved = { ...DEFAULT_CALORIE_GOAL_OPTIONS, ...options };
  const tdee = calculateTdee(profile);
  const adjustmentKey = GOAL_ADJUSTMENTS[profile.goalType];

  let calories = tdee;
  if (adjustmentKey === "deficitKcal") {
    calories -= resolved[adjustmentKey];
  } else if (adjustmentKey) {
    calories += resolved[adjustmentKey];
  }

  return Math.round(Math.max(calories, resolved.minimumCalories));
}
