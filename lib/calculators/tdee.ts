import { ActivityLevel, CalculatorProfileInput } from "@/types";
import { calculateBmr } from "./bmr";

export const ACTIVITY_MULTIPLIERS: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  athlete: 1.9
};

export function calculateTdee(
  profile: Pick<CalculatorProfileInput, "currentWeightKg" | "heightCm" | "age" | "gender" | "activityLevel">
) {
  return calculateBmr(profile) * ACTIVITY_MULTIPLIERS[profile.activityLevel];
}
