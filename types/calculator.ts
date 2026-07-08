import type { ActivityLevel, DietPreference, Gender, GoalType } from "@/types";

export type CalculatorCategory = "Body" | "Calories" | "Nutrition" | "Goal";

export type CalculatorInputType = "number" | "select" | "text" | "date";

export type CalculatorFormulaKey =
  | "BMI"
  | "BMR"
  | "TDEE"
  | "DAILY_CALORIE"
  | "MACRO"
  | "PROTEIN"
  | "WATER"
  | "WEIGHT_LOSS_GOAL";

export type CalculatorInputOption = {
  label: string;
  value: string;
};

export type CalculatorInput = {
  name: string;
  label: string;
  type: CalculatorInputType;
  required?: boolean;
  placeholder?: string;
  min?: number;
  max?: number;
  options?: CalculatorInputOption[];
  step?: number;
};

export type CalculatorDefinition = {
  id: string;
  name: string;
  slug: string;
  category: CalculatorCategory;
  shortDescription: string;
  longDescription?: string;
  formulaKey: CalculatorFormulaKey;
  isPremium: boolean;
  showInNavbar: boolean;
  canApplyToProfile: boolean;
  inputs: CalculatorInput[];
  seoTitle: string;
  seoDescription: string;
};

export type CalculatorResultValue = string | number | boolean | null | undefined;

export type CalculatorResult = Record<string, CalculatorResultValue>;

export type BmiCalculatorInput = {
  heightCm: number;
  weightKg: number;
};

export type BmrCalculatorInput = {
  age: number;
  gender: Gender;
  heightCm: number;
  currentWeightKg: number;
};

export type TdeeCalculatorInput = BmrCalculatorInput & {
  activityLevel: ActivityLevel;
};

export type DailyCalorieCalculatorInput = TdeeCalculatorInput & {
  goalType: GoalType;
};

export type MacroCalculatorInput = {
  dailyCalories: number;
  goalType: GoalType;
  dietPreference: DietPreference;
};

export type ProteinCalculatorInput = {
  weightKg: number;
  goalType: GoalType;
  activityLevel: ActivityLevel;
};

export type WaterCalculatorInput = {
  weightKg: number;
  activityLevel: ActivityLevel;
  workoutMinutes: number;
  weather: "normal" | "hot";
};

export type WeightLossGoalCalculatorInput = {
  currentWeightKg: number;
  targetWeightKg: number;
  targetDate: string;
};
