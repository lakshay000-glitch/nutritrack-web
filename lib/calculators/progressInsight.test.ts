import { describe, expect, it } from "vitest";
import { calculateProgressInsight } from "./progressInsight";

const weightLogs = [
  { weightKg: 80, date: "2026-07-01" },
  { weightKg: 79.4, date: "2026-07-08" }
];

const foodLogs = [
  { id: "1", foodName: "A", mealType: "breakfast" as const, quantity: 1, unit: "cup", logDate: "2026-07-05", calories: 1950, proteinG: 120, carbsG: 180, fatG: 60 },
  { id: "2", foodName: "B", mealType: "lunch" as const, quantity: 1, unit: "cup", logDate: "2026-07-06", calories: 2050, proteinG: 125, carbsG: 190, fatG: 65 },
  { id: "3", foodName: "C", mealType: "dinner" as const, quantity: 1, unit: "cup", logDate: "2026-07-07", calories: 1980, proteinG: 118, carbsG: 175, fatG: 62 }
];

describe("calculateProgressInsight", () => {
  it("computes deterministic trend and adherence insights", () => {
    const result = calculateProgressInsight(weightLogs, foodLogs, { dailyCalorieGoal: 2000 });
    expect(result.weightTrend).toBe("losing");
    expect(result.avgWeeklyWeightChange).toBeCloseTo(-0.6, 1);
    expect(result.avgDailyCalorieIntake).toBe(1993);
    expect(result.calorieGoalAdherencePct).toBe(100);
    expect(result.streakDays).toBe(3);
    expect(result.insightMessages.length).toBeGreaterThan(0);
  });

  it("handles empty logs safely", () => {
    const result = calculateProgressInsight([], [], { dailyCalorieGoal: 2000 });
    expect(result.avgDailyCalorieIntake).toBe(0);
    expect(result.streakDays).toBe(0);
  });
});
