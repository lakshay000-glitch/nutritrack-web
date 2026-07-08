import { describe, expect, it } from "vitest";
import { calculateCalorieGoal } from "./calorieGoal";

const baseProfile = {
  currentWeightKg: 70,
  heightCm: 175,
  age: 30,
  gender: "male" as const,
  activityLevel: "moderate" as const
};

describe("calculateCalorieGoal", () => {
  it("applies defaults per goal type", () => {
    expect(calculateCalorieGoal({ ...baseProfile, goalType: "weight_loss" })).toBe(2056);
    expect(calculateCalorieGoal({ ...baseProfile, goalType: "weight_gain" })).toBe(2856);
    expect(calculateCalorieGoal({ ...baseProfile, goalType: "maintenance" })).toBe(2556);
    expect(calculateCalorieGoal({ ...baseProfile, goalType: "muscle_gain" })).toBe(2806);
    expect(calculateCalorieGoal({ ...baseProfile, goalType: "healthy_lifestyle" })).toBe(2556);
  });

  it("supports configurable adjustments and minimum calorie floor", () => {
    expect(
      calculateCalorieGoal(
        { currentWeightKg: 40, heightCm: 150, age: 70, gender: "female", activityLevel: "sedentary", goalType: "weight_loss" },
        { deficitKcal: 700, minimumCalories: 1300 }
      )
    ).toBe(1300);
  });
});
