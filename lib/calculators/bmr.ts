import { CalculatorProfileInput } from "@/types";

export function calculateBmr(profile: Pick<CalculatorProfileInput, "currentWeightKg" | "heightCm" | "age" | "gender">) {
  const base = 10 * profile.currentWeightKg + 6.25 * profile.heightCm - 5 * profile.age;

  if (profile.gender === "male") {
    return base + 5;
  }

  if (profile.gender === "female") {
    return base - 161;
  }

  return base;
}
