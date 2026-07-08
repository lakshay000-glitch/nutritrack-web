export type ActivityLevel = "sedentary" | "light" | "moderate" | "active" | "athlete";

export type GoalType =
  | "weight_loss"
  | "weight_gain"
  | "maintenance"
  | "muscle_gain"
  | "healthy_lifestyle";

export type DietPreference =
  | "vegetarian"
  | "non_vegetarian"
  | "vegan"
  | "jain"
  | "keto"
  | "high_protein"
  | "low_carb"
  | "indian_diet"
  | "diabetic_friendly"
  | "custom";

export type Gender = "male" | "female" | "other";
export type MealType = "breakfast" | "lunch" | "dinner" | "snacks";
export type SubscriptionTier = "free" | "premium" | "coach";

export type FeatureKey =
  | "barcodeScanner"
  | "aiPhotoLog"
  | "recipeBuilder"
  | "mealSuggestions"
  | "progressInsights"
  | "coachChat"
  | "advancedReports";

export type NutritionValues = {
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  fiberG?: number;
  sugarG?: number;
};

export type MacroTargets = NutritionValues;

export type ProfileInput = {
  name: string;
  age: number;
  gender: Gender;
  heightCm: number;
  currentWeightKg: number;
  targetWeightKg: number;
  activityLevel: ActivityLevel;
  goalType: GoalType;
  dietPreference: DietPreference;
  allergies: string[];
  medicalNotes?: string;
  workoutFrequency: string;
};

export type CalculatorProfileInput = Pick<
  ProfileInput,
  "age" | "gender" | "heightCm" | "currentWeightKg" | "activityLevel" | "goalType" | "dietPreference"
>;

export type Food = {
  id: string;
  name: string;
  brand?: string;
  barcode?: string;
  category?: string;
  description?: string;
  servingSize: number;
  servingUnit: string;
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  fiberG?: number;
  sugarG?: number;
  source: string;
  verifiedStatus?: string;
};

export type FoodLog = NutritionValues & {
  id: string;
  foodId?: string;
  foodName: string;
  mealType: MealType;
  quantity: number;
  unit: string;
  logDate: string;
  note?: string;
};

export type WaterLog = {
  amountMl: number;
  date: string;
};

export type WeightLog = {
  weightKg: number;
  date: string;
  note?: string;
};

export type DailyGoalSummary = {
  calorieGoal: number;
  proteinGoalG: number;
  carbsGoalG: number;
  fatGoalG: number;
  waterGoalMl: number;
};

export type MealItem = {
  id: string;
  foodName: string;
  quantity: number;
  unit: string;
  calories: number;
};

export type MealBreakdown = {
  mealType: MealType;
  totalCalories: number;
  items: MealItem[];
};

export type DashboardSummary = {
  goal: DailyGoalSummary;
  consumedCalories: number;
  burnedCalories: number;
  remainingCalories: number;
  protein: number;
  carbs: number;
  fat: number;
  water: number;
  mealBreakdown: MealBreakdown[];
};

export type MacroCalculationResult = {
  proteinGoalG: number;
  carbsGoalG: number;
  fatGoalG: number;
  proteinPercent: number;
  carbsPercent: number;
  fatPercent: number;
};

export type CalorieGoalOptions = {
  deficitKcal?: number;
  weightGainSurplusKcal?: number;
  muscleGainSurplusKcal?: number;
  minimumCalories?: number;
};

export type FoodScalingInput = {
  quantity: number;
  unit: string;
};

export type FoodScalingResult = NutritionValues & {
  quantity: number;
  unit: string;
  multiplier: number;
};

export type RecipeIngredientInput = {
  food: Food;
  quantity: number;
  unit: string;
};

export type RecipeIngredientResult = RecipeIngredientInput & {
  nutrition: FoodScalingResult;
};

export type Recipe = {
  name: string;
  servings: number;
  ingredients: RecipeIngredientInput[];
};

export type RecipeNutritionResult = {
  servings: number;
  ingredients: RecipeIngredientResult[];
  totalNutrition: NutritionValues;
  perServingNutrition: NutritionValues;
};

export type RankedSuggestion = {
  food: Food;
  score: number;
  reasons: string[];
  overshoots: boolean;
};

export type ProgressInsight = {
  weightTrend: "losing" | "gaining" | "stable";
  avgWeeklyWeightChange: number;
  avgDailyCalorieIntake: number;
  calorieGoalAdherencePct: number;
  streakDays: number;
  insightMessages: string[];
};

export type FeatureAccessResult = {
  allowed: boolean;
  reason?: string;
  upgradeRequired?: SubscriptionTier;
};

export interface BarcodeLookupProvider {
  lookup(barcode: string): Promise<Food | null>;
}

export type BarcodeMatchResult = {
  barcode: string;
  food: Food | null;
  confidence: number;
  exactMatch: boolean;
  source: "mock" | "provider" | "none";
};
