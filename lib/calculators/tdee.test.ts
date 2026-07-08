import { describe, expect, it } from "vitest";
import { ACTIVITY_MULTIPLIERS, calculateTdee } from "./tdee";

const baseProfile = { currentWeightKg: 70, heightCm: 175, age: 30, gender: "male" as const };

describe("calculateTdee", () => {
  it("uses the correct multiplier for each activity level", () => {
    for (const [activityLevel, multiplier] of Object.entries(ACTIVITY_MULTIPLIERS)) {
      const result = calculateTdee({ ...baseProfile, activityLevel: activityLevel as keyof typeof ACTIVITY_MULTIPLIERS });
      expect(result).toBe(1648.75 * multiplier);
    }
  });
});
