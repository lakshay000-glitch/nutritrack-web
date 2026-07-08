import type { BmiCalculatorInput } from "@/types/calculator";

export function calculateBmi(input: BmiCalculatorInput) {
  const heightM = input.heightCm / 100;
  const bmi = input.weightKg / (heightM * heightM);

  let category = "Obese";
  if (bmi < 18.5) {
    category = "Underweight";
  } else if (bmi < 25) {
    category = "Normal weight";
  } else if (bmi < 30) {
    category = "Overweight";
  }

  return {
    bmi: Number(bmi.toFixed(1)),
    category
  };
}
