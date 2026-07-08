import { DietPreference, GoalType, MacroCalculationResult } from "@/types";

function getMacroRatio(goalType: GoalType, dietPreference: DietPreference) {
  // Product-tuned macro presets: weight loss skews high protein, muscle gain keeps carbs higher,
  // keto overrides the default carb split regardless of non-cut/bulk goal.
  if (goalType === "weight_loss") {
    return { proteinPercent: 0.35, carbsPercent: 0.35, fatPercent: 0.3 };
  }

  if (goalType === "muscle_gain") {
    return { proteinPercent: 0.3, carbsPercent: 0.45, fatPercent: 0.25 };
  }

  if (dietPreference === "keto") {
    return { proteinPercent: 0.25, carbsPercent: 0.1, fatPercent: 0.65 };
  }

  return { proteinPercent: 0.25, carbsPercent: 0.5, fatPercent: 0.25 };
}

export function calculateMacroGoals(goalType: GoalType, dietPreference: DietPreference, calorieGoal: number): MacroCalculationResult {
  const ratios = getMacroRatio(goalType, dietPreference);

  return {
    proteinGoalG: Math.round((calorieGoal * ratios.proteinPercent) / 4),
    carbsGoalG: Math.round((calorieGoal * ratios.carbsPercent) / 4),
    fatGoalG: Math.round((calorieGoal * ratios.fatPercent) / 9),
    proteinPercent: ratios.proteinPercent,
    carbsPercent: ratios.carbsPercent,
    fatPercent: ratios.fatPercent
  };
}
