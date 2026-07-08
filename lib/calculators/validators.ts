import type { CalculatorDefinition, CalculatorInput } from "@/types/calculator";

export function validateCalculatorInput(inputs: CalculatorInput[], formData: Record<string, string | number>) {
  const errors: Record<string, string> = {};

  for (const input of inputs) {
    const value = formData[input.name];

    if (input.required && (value === undefined || value === "" || value === null || Number.isNaN(value))) {
      errors[input.name] = `${input.label} is required`;
      continue;
    }

    if (input.type === "number" && value !== undefined && value !== "") {
      if (typeof value !== "number" || Number.isNaN(value)) {
        errors[input.name] = `${input.label} must be a valid number`;
        continue;
      }

      if (input.min !== undefined && value < input.min) {
        errors[input.name] = `${input.label} must be at least ${input.min}`;
      } else if (input.max !== undefined && value > input.max) {
        errors[input.name] = `${input.label} must be at most ${input.max}`;
      }
    }
  }

  return errors;
}

export function getDefaultCalculatorFormState(calculator: CalculatorDefinition) {
  return calculator.inputs.reduce<Record<string, string | number>>((acc, input) => {
    if (input.type === "select") {
      acc[input.name] = input.options?.[0]?.value ?? "";
    } else {
      acc[input.name] = "";
    }

    return acc;
  }, {});
}
