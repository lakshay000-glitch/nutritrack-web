import { describe, expect, it } from "vitest";
import { calculateBmr } from "./bmr";

describe("calculateBmr", () => {
  it("calculates male BMR with Mifflin-St Jeor", () => {
    expect(calculateBmr({ currentWeightKg: 70, heightCm: 175, age: 30, gender: "male" })).toBe(1648.75);
  });

  it("calculates female BMR with Mifflin-St Jeor", () => {
    expect(calculateBmr({ currentWeightKg: 60, heightCm: 165, age: 28, gender: "female" })).toBe(1330.25);
  });

  it("handles zero weight input deterministically", () => {
    expect(calculateBmr({ currentWeightKg: 0, heightCm: 170, age: 40, gender: "other" })).toBe(862.5);
  });
});
