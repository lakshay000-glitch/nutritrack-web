import type { CalculatorCategory, CalculatorDefinition } from "@/types/calculator";

const activityOptions = [
  { label: "Sedentary", value: "sedentary" },
  { label: "Lightly active", value: "light" },
  { label: "Moderately active", value: "moderate" },
  { label: "Very active", value: "active" },
  { label: "Athlete", value: "athlete" }
] as const;

const goalOptions = [
  { label: "Weight loss", value: "weight_loss" },
  { label: "Maintenance", value: "maintenance" },
  { label: "Weight gain", value: "weight_gain" },
  { label: "Muscle gain", value: "muscle_gain" },
  { label: "Healthy lifestyle", value: "healthy_lifestyle" }
] as const;

const dietOptions = [
  { label: "Balanced", value: "custom" },
  { label: "Vegetarian", value: "vegetarian" },
  { label: "Vegan", value: "vegan" },
  { label: "Keto", value: "keto" },
  { label: "High protein", value: "high_protein" },
  { label: "Low carb", value: "low_carb" }
] as const;

export const calculatorDefinitions: CalculatorDefinition[] = [
  {
    id: "bmi",
    name: "BMI Calculator",
    slug: "bmi-calculator",
    category: "Body",
    shortDescription: "Calculate your body mass index using height and weight.",
    longDescription:
      "BMI gives a quick screening estimate based on your height and weight. It is useful for trend awareness, but it does not measure body composition directly.",
    formulaKey: "BMI",
    isPremium: false,
    showInNavbar: true,
    canApplyToProfile: false,
    seoTitle: "BMI Calculator - Calculate Your Body Mass Index",
    seoDescription: "Use this free BMI calculator to check your body mass index using height and weight.",
    inputs: [
      { name: "heightCm", label: "Height in cm", type: "number", required: true, min: 80, max: 250, step: 0.1 },
      { name: "weightKg", label: "Weight in kg", type: "number", required: true, min: 20, max: 300, step: 0.1 }
    ]
  },
  {
    id: "bmr",
    name: "BMR Calculator",
    slug: "bmr-calculator",
    category: "Calories",
    shortDescription: "Estimate how many calories your body burns at rest each day.",
    longDescription:
      "BMR estimates your baseline calorie burn before movement and exercise. It is the foundation for TDEE and calorie target planning.",
    formulaKey: "BMR",
    isPremium: false,
    showInNavbar: true,
    canApplyToProfile: false,
    seoTitle: "BMR Calculator - Calculate Basal Metabolic Rate",
    seoDescription: "Calculate your basal metabolic rate using age, gender, height and weight.",
    inputs: [
      { name: "age", label: "Age", type: "number", required: true, min: 13, max: 100 },
      {
        name: "gender",
        label: "Gender",
        type: "select",
        required: true,
        options: [
          { label: "Male", value: "male" },
          { label: "Female", value: "female" },
          { label: "Other", value: "other" }
        ]
      },
      { name: "heightCm", label: "Height in cm", type: "number", required: true, min: 80, max: 250, step: 0.1 },
      { name: "currentWeightKg", label: "Weight in kg", type: "number", required: true, min: 20, max: 300, step: 0.1 }
    ]
  },
  {
    id: "tdee",
    name: "TDEE Calculator",
    slug: "tdee-calculator",
    category: "Calories",
    shortDescription: "Estimate your maintenance calories based on activity level.",
    longDescription:
      "TDEE builds on BMR and multiplies it by your activity level to estimate the calories you need to maintain your current weight.",
    formulaKey: "TDEE",
    isPremium: false,
    showInNavbar: true,
    canApplyToProfile: false,
    seoTitle: "TDEE Calculator - Estimate Maintenance Calories",
    seoDescription: "Estimate your total daily energy expenditure from body stats and activity level.",
    inputs: [
      { name: "age", label: "Age", type: "number", required: true, min: 13, max: 100 },
      {
        name: "gender",
        label: "Gender",
        type: "select",
        required: true,
        options: [
          { label: "Male", value: "male" },
          { label: "Female", value: "female" },
          { label: "Other", value: "other" }
        ]
      },
      { name: "heightCm", label: "Height in cm", type: "number", required: true, min: 80, max: 250, step: 0.1 },
      { name: "currentWeightKg", label: "Weight in kg", type: "number", required: true, min: 20, max: 300, step: 0.1 },
      { name: "activityLevel", label: "Activity level", type: "select", required: true, options: [...activityOptions] }
    ]
  },
  {
    id: "daily-calorie",
    name: "Daily Calorie Calculator",
    slug: "daily-calorie-calculator",
    category: "Calories",
    shortDescription: "Calculate maintenance calories and a target based on your current goal.",
    longDescription:
      "This calculator uses BMR, activity level, and goal type to recommend a practical calorie target for weight loss, maintenance, or gain.",
    formulaKey: "DAILY_CALORIE",
    isPremium: false,
    showInNavbar: true,
    canApplyToProfile: true,
    seoTitle: "Daily Calorie Calculator - Estimate Your Calorie Target",
    seoDescription: "Estimate maintenance calories and daily calorie targets for weight loss, maintenance, or gain.",
    inputs: [
      { name: "age", label: "Age", type: "number", required: true, min: 13, max: 100 },
      {
        name: "gender",
        label: "Gender",
        type: "select",
        required: true,
        options: [
          { label: "Male", value: "male" },
          { label: "Female", value: "female" },
          { label: "Other", value: "other" }
        ]
      },
      { name: "heightCm", label: "Height in cm", type: "number", required: true, min: 80, max: 250, step: 0.1 },
      { name: "currentWeightKg", label: "Weight in kg", type: "number", required: true, min: 20, max: 300, step: 0.1 },
      { name: "activityLevel", label: "Activity level", type: "select", required: true, options: [...activityOptions] },
      { name: "goalType", label: "Goal", type: "select", required: true, options: [...goalOptions] }
    ]
  },
  {
    id: "macro",
    name: "Macro Calculator",
    slug: "macro-calculator",
    category: "Nutrition",
    shortDescription: "Split daily calories into protein, carbs, and fat targets.",
    longDescription:
      "Macro targets help translate a daily calorie goal into practical nutrition goals. This calculator uses your goal type and diet preference to set a default split.",
    formulaKey: "MACRO",
    isPremium: false,
    showInNavbar: true,
    canApplyToProfile: true,
    seoTitle: "Macro Calculator - Protein, Carbs, and Fat Targets",
    seoDescription: "Calculate daily protein, carbs, and fat targets from your calorie goal, objective, and diet preference.",
    inputs: [
      { name: "dailyCalories", label: "Daily calories", type: "number", required: true, min: 1000, max: 6000 },
      { name: "goalType", label: "Goal", type: "select", required: true, options: [...goalOptions] },
      { name: "dietPreference", label: "Diet style", type: "select", required: true, options: [...dietOptions] }
    ]
  },
  {
    id: "protein",
    name: "Protein Calculator",
    slug: "protein-calculator",
    category: "Nutrition",
    shortDescription: "Estimate a daily protein target from body weight, goal, and activity level.",
    longDescription:
      "Protein needs rise for cutting, bulking, and athletic training. This calculator recommends a simple grams-per-day target based on those inputs.",
    formulaKey: "PROTEIN",
    isPremium: false,
    showInNavbar: true,
    canApplyToProfile: true,
    seoTitle: "Protein Calculator - Estimate Daily Protein Needs",
    seoDescription: "Estimate a daily protein goal from your body weight, objective, and activity level.",
    inputs: [
      { name: "weightKg", label: "Weight in kg", type: "number", required: true, min: 20, max: 300, step: 0.1 },
      { name: "goalType", label: "Goal", type: "select", required: true, options: [...goalOptions] },
      { name: "activityLevel", label: "Activity level", type: "select", required: true, options: [...activityOptions] }
    ]
  },
  {
    id: "water",
    name: "Water Intake Calculator",
    slug: "water-intake-calculator",
    category: "Nutrition",
    shortDescription: "Estimate your daily hydration target from weight, training, and weather.",
    longDescription:
      "Water needs change with body size, activity, and heat. This calculator gives a practical hydration estimate you can use as a daily target.",
    formulaKey: "WATER",
    isPremium: false,
    showInNavbar: true,
    canApplyToProfile: true,
    seoTitle: "Water Intake Calculator - Estimate Daily Hydration Needs",
    seoDescription: "Estimate how much water to drink per day based on body weight, exercise, and hot weather.",
    inputs: [
      { name: "weightKg", label: "Weight in kg", type: "number", required: true, min: 20, max: 300, step: 0.1 },
      { name: "activityLevel", label: "Activity level", type: "select", required: true, options: [...activityOptions] },
      { name: "workoutMinutes", label: "Workout minutes today", type: "number", required: true, min: 0, max: 360 },
      {
        name: "weather",
        label: "Weather",
        type: "select",
        required: true,
        options: [
          { label: "Normal", value: "normal" },
          { label: "Hot", value: "hot" }
        ]
      }
    ]
  },
  {
    id: "weight-loss-goal",
    name: "Weight Loss Goal Calculator",
    slug: "weight-loss-goal-calculator",
    category: "Goal",
    shortDescription: "Estimate the weekly pace and deficit needed to reach a goal by a target date.",
    longDescription:
      "This calculator helps you sanity-check the timeline for a cut. It estimates the rate of loss required and warns when the calorie deficit gets aggressive.",
    formulaKey: "WEIGHT_LOSS_GOAL",
    isPremium: false,
    showInNavbar: true,
    canApplyToProfile: true,
    seoTitle: "Weight Loss Goal Calculator - Plan a Goal Timeline",
    seoDescription: "Estimate how much weight you need to lose, the weekly pace required, and the daily calorie deficit.",
    inputs: [
      { name: "currentWeightKg", label: "Current weight in kg", type: "number", required: true, min: 20, max: 300, step: 0.1 },
      { name: "targetWeightKg", label: "Target weight in kg", type: "number", required: true, min: 20, max: 300, step: 0.1 },
      { name: "targetDate", label: "Target date", type: "date", required: true }
    ]
  }
];

export const calculatorCategories: CalculatorCategory[] = ["Body", "Calories", "Nutrition", "Goal"];

export function getAllCalculators() {
  return calculatorDefinitions;
}

export function getCalculatorBySlug(slug: string) {
  return calculatorDefinitions.find((calculator) => calculator.slug === slug);
}

export function getNavbarCalculators() {
  return calculatorDefinitions.filter((calculator) => calculator.showInNavbar);
}

export function getCalculatorsByCategory(category: CalculatorCategory) {
  return calculatorDefinitions.filter((calculator) => calculator.category === category);
}

export function getGroupedNavbarCalculators() {
  return calculatorCategories.map((category) => ({
    category,
    calculators: getCalculatorsByCategory(category).filter((calculator) => calculator.showInNavbar)
  }));
}

export function getRelatedCalculators(slug: string, category: CalculatorCategory) {
  return calculatorDefinitions.filter((calculator) => calculator.slug !== slug && calculator.category === category).slice(0, 3);
}
