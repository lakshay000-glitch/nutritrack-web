import { calculateBmi } from "@/lib/calculators/bmi";
import { calculateBmr } from "@/lib/calculators/bmr";
import { calculateCalorieGoal } from "@/lib/calculators/calorieGoal";
import { calculateMacroGoals } from "@/lib/calculators/macros";
import { calculateProtein } from "@/lib/calculators/protein";
import { calculateTdee } from "@/lib/calculators/tdee";
import { calculateWaterIntake } from "@/lib/calculators/water";
import { calculateWeightLossGoal } from "@/lib/calculators/weightLossGoal";
import type {
  BmiCalculatorInput,
  BmrCalculatorInput,
  CalculatorFormulaKey,
  CalculatorResult,
  DailyCalorieCalculatorInput,
  MacroCalculatorInput,
  ProteinCalculatorInput,
  TdeeCalculatorInput,
  WaterCalculatorInput,
  WeightLossGoalCalculatorInput
} from "@/types/calculator";

export function calculateByFormulaKey(formulaKey: CalculatorFormulaKey, input: Record<string, string | number>): CalculatorResult {
  switch (formulaKey) {
    case "BMI":
      return calculateBmi(input as unknown as BmiCalculatorInput);
    case "BMR": {
      const bmr = Math.round(calculateBmr(input as unknown as BmrCalculatorInput));
      return { bmr, unit: "kcal/day" };
    }
    case "TDEE": {
      const tdee = Math.round(calculateTdee(input as unknown as TdeeCalculatorInput));
      return { tdee, unit: "kcal/day" };
    }
    case "DAILY_CALORIE": {
      const source = input as unknown as DailyCalorieCalculatorInput;
      const maintenanceCalories = Math.round(calculateTdee(source));
      const targetCalories = calculateCalorieGoal(source);
      return {
        maintenanceCalories,
        targetCalories,
        warning: targetCalories <= 1200 ? "This calorie target may be too low. Please consult a professional." : "Calorie target calculated from your current goal."
      };
    }
    case "MACRO": {
      const source = input as unknown as MacroCalculatorInput;
      const macros = calculateMacroGoals(source.goalType, source.dietPreference, source.dailyCalories);
      return {
        proteinGrams: macros.proteinGoalG,
        carbsGrams: macros.carbsGoalG,
        fatGrams: macros.fatGoalG,
        proteinPercent: `${Math.round(macros.proteinPercent * 100)}%`,
        carbsPercent: `${Math.round(macros.carbsPercent * 100)}%`,
        fatPercent: `${Math.round(macros.fatPercent * 100)}%`
      };
    }
    case "PROTEIN":
      return calculateProtein(input as unknown as ProteinCalculatorInput);
    case "WATER":
      return calculateWaterIntake(input as unknown as WaterCalculatorInput);
    case "WEIGHT_LOSS_GOAL":
      return calculateWeightLossGoal(input as unknown as WeightLossGoalCalculatorInput);
    default:
      throw new Error("Unsupported calculator formula");
  }
}
