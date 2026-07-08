import { calculateCalorieGoal } from "@/lib/calculators/calorieGoal";
import { getFeatureAccess } from "@/lib/calculators/featureAccess";
import { calculateMacroGoals } from "@/lib/calculators/macros";
import { calculateProgressInsight } from "@/lib/calculators/progressInsight";
import { rankMealSuggestions } from "@/lib/calculators/mealSuggestion";
import { scaleFoodNutrition } from "@/lib/calculators/foodScaling";
import {
  BarcodeLookupProvider,
  DashboardSummary,
  FeatureKey,
  Food,
  FoodLog,
  MealType,
  ProfileInput,
  SubscriptionTier,
  WaterLog,
  WeightLog
} from "@/types";

export const profileSetupDefaults: ProfileInput = {
  name: "Aarav",
  age: 29,
  gender: "male",
  heightCm: 176,
  currentWeightKg: 74.8,
  targetWeightKg: 70,
  activityLevel: "moderate",
  goalType: "weight_loss",
  dietPreference: "indian_diet",
  allergies: [],
  medicalNotes: "",
  workoutFrequency: "4x weekly"
};

export const mockProfile = profileSetupDefaults;
export const mockSubscriptionTier: SubscriptionTier = "free";

export const mockFoods: Food[] = [
  {
    id: "food-roti",
    name: "Roti",
    barcode: "890100000001",
    servingSize: 1,
    servingUnit: "piece",
    calories: 120,
    proteinG: 3.1,
    carbsG: 18.4,
    fatG: 3.7,
    fiberG: 2.4,
    sugarG: 0.8,
    source: "LOCAL"
  },
  {
    id: "food-dal",
    name: "Dal",
    barcode: "890100000002",
    servingSize: 1,
    servingUnit: "bowl",
    calories: 180,
    proteinG: 10,
    carbsG: 24,
    fatG: 4,
    fiberG: 7.2,
    sugarG: 2.1,
    source: "LOCAL"
  },
  {
    id: "food-rice",
    name: "Rice",
    barcode: "890100000003",
    servingSize: 1,
    servingUnit: "bowl",
    calories: 210,
    proteinG: 4.3,
    carbsG: 45,
    fatG: 0.5,
    fiberG: 0.7,
    sugarG: 0.1,
    source: "LOCAL"
  },
  {
    id: "food-paneer",
    name: "Paneer Bhurji",
    barcode: "890100000004",
    servingSize: 1,
    servingUnit: "cup",
    calories: 260,
    proteinG: 18,
    carbsG: 7,
    fatG: 18,
    fiberG: 1.2,
    sugarG: 3.8,
    source: "LOCAL"
  },
  {
    id: "food-yogurt",
    name: "Greek Yogurt",
    barcode: "890100000005",
    servingSize: 1,
    servingUnit: "cup",
    calories: 130,
    proteinG: 17,
    carbsG: 9,
    fatG: 3,
    fiberG: 0,
    sugarG: 6,
    source: "LOCAL"
  },
  {
    id: "food-oats",
    name: "Oats",
    barcode: "890100000006",
    servingSize: 1,
    servingUnit: "cup",
    calories: 150,
    proteinG: 5,
    carbsG: 27,
    fatG: 3,
    fiberG: 4,
    sugarG: 1,
    source: "LOCAL"
  }
];

export const mockFoodLogs: FoodLog[] = [
  {
    id: "log-1",
    foodId: "food-roti",
    foodName: "Roti",
    mealType: "breakfast",
    quantity: 2,
    unit: "piece",
    logDate: "2026-07-01",
    calories: 240,
    proteinG: 6.2,
    carbsG: 36.8,
    fatG: 7.4,
    fiberG: 4.8,
    sugarG: 1.6
  },
  {
    id: "log-2",
    foodId: "food-dal",
    foodName: "Dal",
    mealType: "lunch",
    quantity: 1,
    unit: "bowl",
    logDate: "2026-07-02",
    calories: 180,
    proteinG: 10,
    carbsG: 24,
    fatG: 4,
    fiberG: 7.2,
    sugarG: 2.1
  },
  {
    id: "log-3",
    foodId: "food-rice",
    foodName: "Rice",
    mealType: "lunch",
    quantity: 1,
    unit: "bowl",
    logDate: "2026-07-03",
    calories: 210,
    proteinG: 4.3,
    carbsG: 45,
    fatG: 0.5,
    fiberG: 0.7,
    sugarG: 0.1
  },
  {
    id: "log-4",
    foodId: "food-paneer",
    foodName: "Paneer Bhurji",
    mealType: "dinner",
    quantity: 1,
    unit: "cup",
    logDate: "2026-07-04",
    calories: 260,
    proteinG: 18,
    carbsG: 7,
    fatG: 18,
    fiberG: 1.2,
    sugarG: 3.8
  },
  {
    id: "log-5",
    foodId: "food-yogurt",
    foodName: "Greek Yogurt",
    mealType: "snacks",
    quantity: 1,
    unit: "cup",
    logDate: "2026-07-05",
    calories: 130,
    proteinG: 17,
    carbsG: 9,
    fatG: 3,
    fiberG: 0,
    sugarG: 6
  },
  {
    id: "log-6",
    foodId: "food-oats",
    foodName: "Oats",
    mealType: "breakfast",
    quantity: 1,
    unit: "cup",
    logDate: "2026-07-06",
    calories: 150,
    proteinG: 5,
    carbsG: 27,
    fatG: 3,
    fiberG: 4,
    sugarG: 1
  },
  {
    id: "log-7",
    foodId: "food-paneer",
    foodName: "Paneer Bhurji",
    mealType: "dinner",
    quantity: 1,
    unit: "cup",
    logDate: "2026-07-07",
    calories: 260,
    proteinG: 18,
    carbsG: 7,
    fatG: 18,
    fiberG: 1.2,
    sugarG: 3.8
  }
];

export const mockWaterLogs: WaterLog[] = [
  { amountMl: 500, date: "2026-07-07" },
  { amountMl: 800, date: "2026-07-07" },
  { amountMl: 800, date: "2026-07-07" }
];

export const mockWeightLogs: WeightLog[] = [
  { weightKg: 75.6, date: "2026-07-01" },
  { weightKg: 75.4, date: "2026-07-03" },
  { weightKg: 75.1, date: "2026-07-05" },
  { weightKg: 74.8, date: "2026-07-07" }
];

export const mockProgressData = [
  { day: "Mon", calories: 2120, protein: 122, water: 2500 },
  { day: "Tue", calories: 1980, protein: 118, water: 2800 },
  { day: "Wed", calories: 2240, protein: 130, water: 2300 },
  { day: "Thu", calories: 2050, protein: 125, water: 2900 },
  { day: "Fri", calories: 1960, protein: 116, water: 2600 },
  { day: "Sat", calories: 2180, protein: 132, water: 2400 },
  { day: "Sun", calories: 2025, protein: 128, water: 2700 }
];

export function getFoodById(foodId: string) {
  return mockFoods.find((food) => food.id === foodId);
}

export function searchFoods(query: string) {
  if (!query.trim()) {
    return mockFoods;
  }

  const normalized = query.trim().toLowerCase();
  return mockFoods.filter((food) => food.name.toLowerCase().includes(normalized));
}

export function calculateFoodLogNutrition(input: { foodId: string; mealType: MealType; quantity: number; unit: string; date: string }, food: Food) {
  const nutrition = scaleFoodNutrition(food, {
    quantity: input.quantity,
    unit: input.unit
  });

  return {
    foodId: food.id,
    mealType: input.mealType,
    logDate: input.date,
    ...nutrition
  };
}

export function getMockDashboard(): DashboardSummary {
  const calorieGoal = calculateCalorieGoal(mockProfile);
  const macros = calculateMacroGoals(mockProfile.goalType, mockProfile.dietPreference, calorieGoal);

  return {
    goal: {
      calorieGoal,
      proteinGoalG: macros.proteinGoalG,
      carbsGoalG: macros.carbsGoalG,
      fatGoalG: macros.fatGoalG,
      waterGoalMl: 3000
    },
    consumedCalories: 1480,
    burnedCalories: 180,
    remainingCalories: calorieGoal - 1480 + 180,
    protein: 86,
    carbs: 160,
    fat: 42,
    water: 2100,
    mealBreakdown: [
      {
        mealType: "breakfast",
        totalCalories: 420,
        items: [
          { id: "meal-1", foodName: "Poha", quantity: 1, unit: "bowl", calories: 260 },
          { id: "meal-2", foodName: "Tea", quantity: 1, unit: "cup", calories: 160 }
        ]
      },
      {
        mealType: "lunch",
        totalCalories: 640,
        items: [
          { id: "meal-3", foodName: "Roti", quantity: 2, unit: "piece", calories: 240 },
          { id: "meal-4", foodName: "Dal", quantity: 1, unit: "bowl", calories: 180 },
          { id: "meal-5", foodName: "Rice", quantity: 1, unit: "bowl", calories: 220 }
        ]
      },
      {
        mealType: "dinner",
        totalCalories: 420,
        items: [{ id: "meal-6", foodName: "Paneer Bhurji", quantity: 1, unit: "cup", calories: 420 }]
      },
      {
        mealType: "snacks",
        totalCalories: 0,
        items: []
      }
    ]
  };
}

export function getRemainingTargets() {
  const dashboard = getMockDashboard();
  return {
    calories: dashboard.remainingCalories,
    proteinG: Math.max(0, dashboard.goal.proteinGoalG - dashboard.protein),
    carbsG: Math.max(0, dashboard.goal.carbsGoalG - dashboard.carbs),
    fatG: Math.max(0, dashboard.goal.fatGoalG - dashboard.fat),
    fiberG: 20,
    sugarG: 20
  };
}

export function getMockMealSuggestions() {
  return rankMealSuggestions(getRemainingTargets(), mockFoods).slice(0, 5);
}

export function getMockProgressInsight() {
  return calculateProgressInsight(mockWeightLogs, mockFoodLogs, {
    dailyCalorieGoal: getMockDashboard().goal.calorieGoal
  });
}

export function getMockFeatureAccess(feature: FeatureKey) {
  return getFeatureAccess(mockSubscriptionTier, feature);
}

export class MockBarcodeProvider implements BarcodeLookupProvider {
  async lookup(barcode: string) {
    return mockFoods.find((food) => food.barcode === barcode) ?? null;
  }
}


