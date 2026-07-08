import { Food, MacroTargets, RankedSuggestion } from "@/types";

function clampScore(score: number) {
  return Math.max(0, Number(score.toFixed(1)));
}

function buildReasons(food: Food, remaining: MacroTargets, overshoots: boolean) {
  const reasons: string[] = [];

  if (food.proteinG >= Math.max(15, remaining.proteinG * 0.25)) {
    reasons.push("High protein for the remaining target");
  }

  if (food.calories <= remaining.calories) {
    reasons.push("Fits your remaining calorie budget");
  }

  if (!overshoots && food.carbsG <= remaining.carbsG && food.fatG <= remaining.fatG) {
    reasons.push("Macro balance stays inside the remaining budget");
  }

  return reasons.length > 0 ? reasons : ["Useful filler item when you need something small and flexible"];
}

export function rankMealSuggestions(remaining: MacroTargets, candidates: Food[]): RankedSuggestion[] {
  return candidates
    .map((food) => {
      // Tunable scoring weights: calories matter most, then protein hit rate, then carb/fat overshoot penalties.
      const calorieOvershoot = Math.max(0, food.calories - remaining.calories);
      const proteinGap = Math.abs(remaining.proteinG - food.proteinG);
      const carbOvershoot = Math.max(0, food.carbsG - remaining.carbsG);
      const fatOvershoot = Math.max(0, food.fatG - remaining.fatG);
      const proteinReward = Math.min(food.proteinG, remaining.proteinG) * 1.6;
      const closenessReward = Math.max(0, 25 - Math.abs(remaining.calories - food.calories) / 8);
      const penalty = calorieOvershoot * 0.45 + proteinGap * 0.5 + carbOvershoot * 0.35 + fatOvershoot * 0.35;
      const score = clampScore(100 + proteinReward + closenessReward - penalty);
      const overshoots = calorieOvershoot > 0 || carbOvershoot > 0 || fatOvershoot > 0;

      return {
        food,
        score,
        overshoots,
        reasons: buildReasons(food, remaining, overshoots)
      };
    })
    .sort((a, b) => b.score - a.score);
}
