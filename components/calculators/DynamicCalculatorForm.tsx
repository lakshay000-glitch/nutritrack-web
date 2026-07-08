"use client";

import { useMemo, useState } from "react";
import { calculateByFormulaKey } from "@/lib/calculators/calculator-engine";
import { getDefaultCalculatorFormState, validateCalculatorInput } from "@/lib/calculators/validators";
import type { CalculatorDefinition, CalculatorResult as CalculatorResultValues } from "@/types/calculator";
import { CalculatorResult } from "@/components/calculators/CalculatorResult";

export function DynamicCalculatorForm({ calculator }: { calculator: CalculatorDefinition }) {
  const initialState = useMemo(() => getDefaultCalculatorFormState(calculator), [calculator]);
  const [formData, setFormData] = useState<Record<string, string | number>>(initialState);
  const [result, setResult] = useState<CalculatorResultValues | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);

  function handleChange(name: string, value: string | number) {
    setFormData((current) => ({
      ...current,
      [name]: value
    }));

    setErrors((current) => {
      if (!current[name]) {
        return current;
      }

      const next = { ...current };
      delete next[name];
      return next;
    });
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationErrors = validateCalculatorInput(calculator.inputs, formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setResult(null);
      return;
    }

    try {
      const calculatedResult = calculateByFormulaKey(calculator.formulaKey, formData);
      setResult(calculatedResult);
      setErrors({});
      setSubmitError(null);
    } catch (error) {
      setResult(null);
      setSubmitError(error instanceof Error ? error.message : "Calculation failed.");
    }
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
      <form onSubmit={handleSubmit} className="rounded-3xl border border-line bg-white/70 p-6">
        <div className="grid gap-4 md:grid-cols-2">
          {calculator.inputs.map((input) => (
            <label
              key={input.name}
              className={input.type === "date" ? "grid gap-2 text-sm font-medium md:col-span-2" : "grid gap-2 text-sm font-medium"}
            >
              {input.label}
              {input.type === "number" ? (
                <input
                  type="number"
                  min={input.min}
                  max={input.max}
                  step={input.step ?? "any"}
                  value={formData[input.name]}
                  placeholder={input.placeholder}
                  onChange={(event) => handleChange(input.name, Number(event.target.value))}
                  className="rounded-2xl border border-line bg-white px-4 py-3 font-normal"
                />
              ) : input.type === "select" ? (
                <select
                  value={String(formData[input.name] ?? "")}
                  onChange={(event) => handleChange(input.name, event.target.value)}
                  className="rounded-2xl border border-line bg-white px-4 py-3 font-normal"
                >
                  {input.options?.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type={input.type}
                  value={String(formData[input.name] ?? "")}
                  placeholder={input.placeholder}
                  onChange={(event) => handleChange(input.name, event.target.value)}
                  className="rounded-2xl border border-line bg-white px-4 py-3 font-normal"
                />
              )}
              {errors[input.name] ? <span className="text-sm text-rose-700">{errors[input.name]}</span> : null}
            </label>
          ))}
        </div>
        {submitError ? <p className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{submitError}</p> : null}
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="submit" className="rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-700">
            Calculate
          </button>
          <button
            type="button"
            onClick={() => {
              setFormData(initialState);
              setErrors({});
              setResult(null);
              setSubmitError(null);
            }}
            className="rounded-full border border-line px-5 py-3 text-sm font-semibold text-slate-700"
          >
            Reset
          </button>
        </div>
      </form>

      <div className="space-y-4">
        {result ? (
          <CalculatorResult result={result} calculator={calculator} inputData={formData} />
        ) : (
          <div className="rounded-3xl border border-dashed border-line bg-white/60 p-6">
            <h2 className="text-xl font-semibold">Result Preview</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Enter your details and calculate to see estimated targets, pace, or ranges for this tool.
            </p>
          </div>
        )}
        <div className="rounded-3xl border border-line bg-white/70 p-6">
          <h2 className="text-xl font-semibold">How To Use It</h2>
          <p className="mt-3 text-sm leading-6 text-slate-700">
            Use realistic inputs and treat the result as a planning estimate. For any medical condition or aggressive goal, use these outputs as a starting point rather than a diagnosis.
          </p>
        </div>
      </div>
    </div>
  );
}
