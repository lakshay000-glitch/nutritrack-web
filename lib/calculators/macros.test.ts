import { describe, expect, it } from "vitest";
import { calculateMacroGoals } from "./macros";

describe("calculateMacroGoals", () => {
  it("uses weight loss ratios", () => {
    expect(calculateMacroGoals("weight_loss", "indian_diet", 2000)).toEqual({
      proteinGoalG: 175,
      carbsGoalG: 175,
      fatGoalG: 67,
      proteinPercent: 0.35,
      carbsPercent: 0.35,
      fatPercent: 0.3
    });
  });

  it("uses muscle gain ratios", () => {
    expect(calculateMacroGoals("muscle_gain", "indian_diet", 2400)).toEqual({
      proteinGoalG: 180,
      carbsGoalG: 270,
      fatGoalG: 67,
      proteinPercent: 0.3,
      carbsPercent: 0.45,
      fatPercent: 0.25
    });
  });

  it("uses keto override when not on a cut or bulk", () => {
    expect(calculateMacroGoals("maintenance", "keto", 1800)).toEqual({
      proteinGoalG: 113,
      carbsGoalG: 45,
      fatGoalG: 130,
      proteinPercent: 0.25,
      carbsPercent: 0.1,
      fatPercent: 0.65
    });
  });
});
